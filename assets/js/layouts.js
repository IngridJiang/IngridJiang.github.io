/* Layout preview: ?layout=book (tabbed book) or ?layout=frames (framed plates). Default: the long scroll. */
(function () {
  "use strict";
  var mode = (new URLSearchParams(location.search).get("layout") || "scroll").toLowerCase();
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* a small switcher so the three can be compared (preview only) */
  var sw = document.createElement("nav");
  sw.className = "layout-switch"; sw.setAttribute("aria-label", "Layout preview");
  sw.innerHTML = '<span>Layout</span>' + [["scroll", "Scroll"], ["book", "Book"], ["frames", "Frames"]].map(function (p) {
    return '<a href="?layout=' + p[0] + '"' + (p[0] === mode ? ' aria-current="true"' : "") + ">" + p[1] + "</a>";
  }).join("");
  document.body.appendChild(sw);

  var main = document.getElementById("main");
  var ids = ["about", "news", "publications", "service"];
  var secs = ids.map(function (id) { return document.getElementById(id); });

  if (mode === "book") {
    root.classList.add("layout-book");
    var award = document.getElementById("award");
    var book = document.createElement("div"); book.className = "book"; book.id = "book";
    var tabs = document.createElement("div"); tabs.className = "book__tabs"; tabs.setAttribute("role", "tablist");
    var pages = document.createElement("div"); pages.className = "book__pages";
    var names = ["About", "News", "Publications", "Service"];
    secs.forEach(function (s, i) {
      var p = document.createElement("div"); p.className = "book__page"; p.setAttribute("role", "tabpanel"); p.dataset.page = ids[i];
      p.appendChild(s);
      if (ids[i] === "news" && award) p.appendChild(award);
      var f = document.createElement("p"); f.className = "book__folio"; f.textContent = "— " + (i + 1) + " —"; p.appendChild(f);
      pages.appendChild(p);
      var t = document.createElement("button"); t.type = "button"; t.className = "book__tab"; t.setAttribute("role", "tab");
      t.dataset.page = ids[i]; t.style.setProperty("--k", i); t.textContent = names[i];
      tabs.appendChild(t);
    });
    book.appendChild(tabs); book.appendChild(pages);
    main.appendChild(book);

    var current = null;
    function show(id, scroll) {
      if (id === current) { if (scroll) book.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
      var dir = current && ids.indexOf(id) < ids.indexOf(current) ? "back" : "fwd";
      current = id;
      pages.querySelectorAll(".book__page").forEach(function (p) {
        var on = p.dataset.page === id;
        p.hidden = !on;
        p.classList.remove("turn-fwd", "turn-back");
        if (on && !reduce) { void p.offsetWidth; p.classList.add("turn-" + dir); }
      });
      tabs.querySelectorAll(".book__tab").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.page === id)); });
      if (scroll) book.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      var arc = document.getElementById("arc"); if (id === "about" && arc) arc.classList.add("is-grown");
    }
    tabs.addEventListener("click", function (e) { var t = e.target.closest(".book__tab"); if (t) show(t.dataset.page, true); });
    /* any in-page link that points into a page opens that page first */
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var target = document.getElementById(a.getAttribute("href").slice(1)); if (!target) return;
      var pg = target.closest(".book__page"); if (!pg) return;
      e.preventDefault(); show(pg.dataset.page, true);
      if (target.id !== pg.dataset.page && target.id !== ids[0]) setTimeout(function () { target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 450);
    }, true);
    var h = location.hash.slice(1), start = h && document.getElementById(h) && document.getElementById(h).closest(".book__page");
    show(start ? start.dataset.page : "about", false);
  }

  if (mode === "frames") {
    root.classList.add("layout-frames");
    secs.forEach(function (s, i) {
      var f = document.createElement("div"); f.className = "plate"; f.style.setProperty("--k", i);
      s.parentNode.insertBefore(f, s); f.appendChild(s);
      ["tl", "tr", "bl", "br"].forEach(function (c) { var o = document.createElement("span"); o.className = "plate__corner plate__corner--" + c; o.setAttribute("aria-hidden", "true"); f.appendChild(o); });
      var n = document.createElement("p"); n.className = "plate__folio"; n.textContent = "— " + (i + 1) + " —"; f.appendChild(n);
    });
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: .08 });
      document.querySelectorAll(".plate").forEach(function (p) { io.observe(p); });
    } else document.querySelectorAll(".plate").forEach(function (p) { p.classList.add("is-in"); });
  }
})();
