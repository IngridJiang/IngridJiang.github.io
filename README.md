# IngridJiang.github.io

Personal academic site of Bowen Jiang (KIT, KASTEL). Plain HTML/CSS/JS, no build step.

## Structure
- `index.html`: the page. Under the poster, the sections become pages of a tabbed book (`assets/js/layouts.js`, `assets/css/layouts.css`); without JavaScript it reads as one long page.
- `assets/js/site.js`: drawings (poster flora, rose window, seal, stamp, garland) and the publication views.
- `assets/js/publications.js`: research lines, papers and news.

## Update publications
Edit `assets/js/publications.js`. Each paper is one object: `album` picks its research line,
`type` is `journal` / `conference` / `workshop` / `preprint`, `tags` lists its topics, and `links` can hold `doi`, `arxiv`, `repo`, `pdf`, `code`, `artifact`, `slides`.
BibTeX for the "Cite" button is generated automatically. News items live in `NEWS` in the same file.

`index.html#by-year` opens the chronological list directly.

### ORCID sync
`.github/workflows/orcid-sync.yml` runs `scripts/orcid_sync.py` every Monday (or by hand under Actions → ORCID sync → Run workflow).
It compares the public ORCID record with `publications.js`:
- a paper not on the site yet is added with title, authors, venue, year and DOI; its line and type are guessed, and tags and summary are left empty to write by hand;
- a published version of a paper listed as a preprint updates that entry's venue, type, year and DOI, and keeps its line, tags and summary.

The changes arrive as a pull request with a checklist for each paper; nothing goes live until it is merged.
Needs, under Settings → Actions → General, "Allow GitHub Actions to create and approve pull requests".
`python scripts/orcid_sync.py --dry-run` lists what would change without editing files.

## Deploy
Push to the repository `IngridJiang/IngridJiang.github.io`; GitHub Pages serves `index.html` from the default branch.
