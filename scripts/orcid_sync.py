"""
Weekly ORCID sync for assets/js/publications.js.

1. Reads the public ORCID record and the papers already on the site.
2. A work that is not on the site yet becomes a new entry with title, authors,
   venue, year and DOI filled in. The research line and type are guessed from
   the title and venue; tags and summary are left empty to be written by hand.
3. A published version of a paper that is on the site as a preprint updates
   that entry (venue, type, year, DOI). Line, tags and summary stay as they are.

Nothing is published directly: the workflow opens a pull request with the
changes and PR_BODY lists what to check and fill in for each paper.

Usage:
  python scripts/orcid_sync.py            # edit publications.js and write PR_BODY
  python scripts/orcid_sync.py --dry-run  # only list what would change, no writes
"""

import difflib
import html
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBS = os.path.join(ROOT, "assets", "js", "publications.js")
ORCID_ID = os.environ.get("ORCID_ID", "0009-0001-8168-0866")
PR_BODY = os.environ.get("PR_BODY", os.path.join(ROOT, "pr-body.md"))
UA = {"User-Agent": "academic-site-orcid-sync/1.0"}


# ── fetching ──────────────────────────────────────────────────────────────

def get(url, accept="application/json"):
    req = urllib.request.Request(url, headers={**UA, "Accept": accept})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")


def orcid_works():
    data = json.loads(get(f"https://pub.orcid.org/v3.0/{ORCID_ID}/works"))
    works = []
    for group in data.get("group", []):
        s = group["work-summary"][0]  # ORCID lists the preferred source first
        ids = {}
        for e in (s.get("external-ids") or {}).get("external-id", []):
            ids.setdefault(e["external-id-type"], e["external-id-value"])
        year = ((s.get("publication-date") or {}).get("year") or {}).get("value")
        works.append({
            "title": s["title"]["title"]["value"].strip(),
            "orcid_type": s.get("type") or "",
            "year": int(year) if year else None,
            "journal": ((s.get("journal-title") or {}).get("value") or "").strip(),
            "doi": (ids.get("doi") or "").strip().lower(),
            "arxiv": (ids.get("arxiv") or "").strip(),
        })
    return works


def arxiv_id(work):
    if work["arxiv"]:
        return re.sub(r"^arxiv:", "", work["arxiv"], flags=re.I)
    m = re.match(r"10\.48550/arxiv\.(.+)", work["doi"])
    return m.group(1) if m else ""


def metadata(work):
    """Authors, venue and abstract from arXiv or Crossref; empty fields when unavailable."""
    meta = {"authors": [], "venue": work["journal"], "abstract": ""}
    aid = arxiv_id(work)
    try:
        if aid:
            xml = get("http://export.arxiv.org/api/query?id_list=" + urllib.parse.quote(aid), "application/atom+xml")
            ns = {"a": "http://www.w3.org/2005/Atom"}
            entry = ET.fromstring(xml).find("a:entry", ns)
            if entry is not None:
                meta["authors"] = [a.findtext("a:name", "", ns).strip() for a in entry.findall("a:author", ns)]
                meta["abstract"] = " ".join((entry.findtext("a:summary", "", ns) or "").split())
                meta["venue"] = meta["venue"] or "arXiv preprint"
        elif work["doi"]:
            m = json.loads(get("https://api.crossref.org/works/" + urllib.parse.quote(work["doi"])))["message"]
            meta["authors"] = [" ".join(x for x in (a.get("given"), a.get("family")) if x) for a in m.get("author", [])]
            event = (m.get("event") or {}).get("name", "")
            titles = m.get("container-title") or [""]
            meta["venue"] = meta["venue"] or event or titles[-1]  # the conference name, not the book series
            meta["abstract"] = " ".join(html.unescape(re.sub(r"<[^>]+>", " ", m.get("abstract", ""))).split())
    except Exception as e:  # metadata is a help for the draft, never a reason to stop
        print(f"  metadata lookup failed for {work['title'][:60]}: {e}")
    return meta


# ── the site's current papers ─────────────────────────────────────────────

def site_data():
    js = "global.window={};require(process.argv[1]);console.log(JSON.stringify({albums:window.ALBUMS,pubs:window.PUBLICATIONS}))"
    out = subprocess.run(["node", "-e", js, PUBS], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def norm(title):
    return re.sub(r"[^a-z0-9]+", " ", title.lower()).strip()


def doi_of(url):
    return re.sub(r"^https?://(dx\.)?doi\.org/", "", url or "", flags=re.I).lower()


def match(work, pubs):
    for p in pubs:
        links = p.get("links", {})
        if work["doi"] and work["doi"] == doi_of(links.get("doi")):
            return p
        aid = arxiv_id(work)
        if aid and aid in (links.get("arxiv") or ""):
            return p
        if difflib.SequenceMatcher(None, norm(work["title"]), norm(p["title"])).ratio() >= 0.9:
            return p
    return None


# ── first guesses a person checks in the pull request ─────────────────────

LINE_WORDS = [  # first match wins
    ("agents", r"\bagent"),
    ("consistency", r"consisten"),
    ("llm-mde", r"\bllms?\b|language model|\bgpt"),
    ("models-code", r"domain-driven|\bddd\b|round-?trip|model(l)?ing|\bmodels?\b"),
]
ORCID_TYPE = {"journal-article": "journal", "conference-paper": "conference", "preprint": "preprint"}


def guess_line(title):
    for line, pattern in LINE_WORDS:
        if re.search(pattern, title, re.I):
            return line, True
    return LINE_WORDS[0][0], False


def guess_type(work, venue):
    if re.search(r"workshop|companion|-c\b", venue, re.I):
        return "workshop"
    return ORCID_TYPE.get(work["orcid_type"], "conference")


# ── editing publications.js ───────────────────────────────────────────────

def object_span(src, inside):
    """Start and end (exclusive) of the {...} entry that contains index `inside`."""
    start = src.rfind("\n  {", 0, inside) + 3
    depth, i, quote = 0, start, None
    while i < len(src):
        c = src[i]
        if quote:
            if c == "\\":
                i += 1
            elif c == quote:
                quote = None
        elif c in "\"'`":
            quote = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return start, i + 1
        i += 1
    raise ValueError("unbalanced entry in publications.js")


def js(value):
    return json.dumps(value, ensure_ascii=False)


def entry_text(e):
    links = ", ".join(f"{k}: {js(v)}" for k, v in e["links"].items())
    return (
        "  {\n"
        f"    album: {js(e['album'])},\n"
        f"    title: {js(e['title'])},\n"
        f"    authors: {js(e['authors'])},\n"
        f"    venue: {js(e['venue'])},\n"
        f"    venueShort: {js(e['venueShort'])},\n"
        f"    year: {e['year']},\n"
        f"    type: {js(e['type'])},\n"
        f"    tags: {js(e['tags'])},\n"
        "    summary:\n"
        f"      {js(e['summary'])},\n"
        f"    links: {{ {links} }},\n"
        "  },\n"
    )


def insert_new(src, entry):
    last = [m.start() for m in re.finditer(r'album: "%s"' % re.escape(entry["album"]), src)]
    if last:
        _, end = object_span(src, last[-1])
        end = src.index("\n", end) + 1  # after the "}," line
    else:
        end = src.index("\n];", src.index("window.PUBLICATIONS")) + 1
    return src[:end] + entry_text(entry) + src[end:]


def upgrade(src, pub, work, d):
    at = src.find("title: " + js(pub["title"]))
    if at < 0:
        at = src.find(pub["title"])
    start, end = object_span(src, at)
    obj = src[start:end]
    string = r'"(?:[^"\\]|\\.)*"'
    obj = re.sub(r"venue: " + string, "venue: " + js(d["venue"]), obj, count=1)
    obj = re.sub(r"venueShort: " + string, "venueShort: " + js(d["venueShort"]), obj, count=1)
    obj = re.sub(r'type: "preprint"', "type: " + js(d["type"]), obj, count=1)
    if work["year"]:
        obj = re.sub(r"year: \d+", f"year: {work['year']}", obj, count=1)
    if work["doi"] and "doi:" not in obj:
        obj = obj.replace("links: { ", 'links: { doi: "https://doi.org/%s", ' % work["doi"], 1)
    return src[:start] + obj + src[end:]


# ── main ──────────────────────────────────────────────────────────────────

def main():
    dry = "--dry-run" in sys.argv
    site = site_data()
    albums, pubs = site["albums"], site["pubs"]
    line_title = {a["id"]: a["title"] for a in albums}

    new, upgrades, seen = [], [], set()
    for w in orcid_works():
        key = norm(w["title"])
        p = match(w, pubs)
        if p is None:
            if key in seen:  # the same paper twice on ORCID (preprint and published record)
                continue
            seen.add(key)
            new.append(w)
        elif p.get("type") == "preprint" and w["orcid_type"] != "preprint" and not arxiv_id(w):
            upgrades.append((p, w))

    print(f"ORCID: {len(new)} new, {len(upgrades)} published versions of preprints")
    for w in new:
        print("  new:", w["year"], w["orcid_type"], "|", w["title"][:80])
    for p, w in upgrades:
        print("  published:", p["title"][:60], "->", w["journal"] or w["doi"])
    if dry or not (new or upgrades):
        return

    src = open(PUBS, encoding="utf-8").read()
    body = ["Changes found on ORCID. Title, authors, venue, year and DOI are filled in from ORCID, arXiv and Crossref; "
            "the line and type are first guesses. Before merging, edit `assets/js/publications.js` on this branch: "
            "check the line, shorten the venue label, and add the tags and the summary.\n"]

    for w in new:
        meta = metadata(w)
        line, sure = guess_line(w["title"])
        venue = meta["venue"] or ("arXiv preprint" if arxiv_id(w) else "")
        links = {}
        if w["doi"] and not w["doi"].startswith("10.48550/"):
            links["doi"] = "https://doi.org/" + w["doi"]
        if arxiv_id(w):
            links["arxiv"] = "https://arxiv.org/abs/" + arxiv_id(w)
        entry = {
            "album": line, "title": w["title"], "authors": meta["authors"],
            "venue": venue, "venueShort": "arXiv" if arxiv_id(w) else venue, "year": w["year"] or 0,
            "type": guess_type(w, venue), "tags": [], "summary": "", "links": links,
        }
        src = insert_new(src, entry)
        todo = ["add the summary", "add the tags", "shorten `venueShort` (e.g. \"ICSE 2027\")"]
        if not sure:
            todo.insert(0, "no keyword matched; pick the research line")
        if not meta["authors"]:
            todo.append("authors could not be looked up; fill them in")
        if not w["year"]:
            todo.append("the year is missing on ORCID; fill it in")
        body.append(f"### New: {w['title']}\n"
                    f"- **Line (guess):** {line_title[line]}\n"
                    f"- **Venue:** {venue or 'unknown'} · {entry['type']} (guess)\n"
                    + "".join(f"- [ ] {t}\n" for t in todo))

    for p, w in upgrades:
        meta = metadata(w)
        venue = meta["venue"] or w["journal"]
        src = upgrade(src, p, w, {"venue": venue, "venueShort": venue, "type": guess_type(w, venue)})
        body.append(f"### Published: {p['title']}\n"
                    f"- Was a preprint; now {venue or 'see DOI'} ({guess_type(w, venue)}), DOI {w['doi'] or 'not on ORCID'}.\n"
                    f"- Line, tags, summary and the arXiv link are unchanged.\n"
                    f"- [ ] shorten `venueShort`\n")

    open(PUBS, "w", encoding="utf-8", newline="\n").write(src)
    subprocess.run(["node", "-e", "global.window={};require(process.argv[1])", PUBS], check=True)  # still valid JS
    body.append("\nNews items are not added automatically; add one to `window.NEWS` if you want this on the front page.")
    open(PR_BODY, "w", encoding="utf-8").write("\n".join(body))


if __name__ == "__main__":
    main()
