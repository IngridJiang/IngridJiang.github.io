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
  var names = ["About", "News", "Publications", "Service"];
  var secs = ids.map(function (id) { return document.getElementById(id); });

  function bloom(x, y, r, soft) {
    var o = "";
    for (var k = 0; k < 5; k++) { var a = k * 72 * Math.PI / 180; o += '<circle class="f-petal' + (soft ? " soft" : "") + '" cx="' + (x + Math.sin(a) * r * .62).toFixed(1) + '" cy="' + (y - Math.cos(a) * r * .62).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '"/>'; }
    return o + '<circle class="f-heart" cx="' + x + '" cy="' + y + '" r="' + (r * .3).toFixed(1) + '"/>';
  }
  function lf(x, y, deg, len) { return '<path class="f-leaf" transform="translate(' + x + " " + y + ") rotate(" + deg + ')" d="M0 0 C ' + len * .3 + " -" + len * .28 + ", " + len * .75 + " -" + len * .22 + ", " + len + " 0 C " + len * .75 + " " + len * .22 + ", " + len * .3 + " " + len * .28 + ', 0 0Z"/>'; }
  /* a Mucha corner: whiplash vine from the corner, blossoms and pearls */
  function flourish(pos) {
    return '<svg class="flourish flourish--' + pos + '" viewBox="0 0 160 160" aria-hidden="true">' +
      '<path class="f-stem" d="M156 4 C 120 6, 98 30, 110 54 S 150 74, 128 100 C 112 120, 80 108, 86 88 C 90 76, 104 80, 102 90"/>' +
      '<path class="f-stem" d="M156 4 C 112 2, 74 16, 44 10 C 26 6, 16 16, 24 24 C 30 30, 38 24, 34 18"/>' +
      '<path class="f-hair" d="M150 14 C 130 30, 132 60, 146 80"/><path class="f-hair" d="M140 8 C 110 16, 90 22, 70 22"/>' +
      lf(110, 54, 160, 18) + lf(128, 100, 30, 16) + lf(74, 14, 200, 16) + lf(124, 24, 120, 14) +
      bloom(102, 90, 11) + bloom(34, 18, 8, true) + bloom(146, 82, 7, true) + bloom(156, 4, 9) +
      '<circle class="f-pearl" cx="62" cy="20" r="2.4"/><circle class="f-pearl" cx="118" cy="72" r="2.2"/><circle class="f-pearl" cx="92" cy="40" r="1.8"/>' +
      "</svg>";
  }

  if (mode === "book") {
    root.classList.add("layout-book");
    var award = document.getElementById("award");
    var book = document.createElement("div"); book.className = "book"; book.id = "book";
    var tabs = document.createElement("div"); tabs.className = "book__tabs"; tabs.setAttribute("role", "tablist");
    var pages = document.createElement("div"); pages.className = "book__pages";
    secs.forEach(function (s, i) {
      var p = document.createElement("div"); p.className = "book__page"; p.setAttribute("role", "tabpanel"); p.dataset.page = ids[i];
      p.appendChild(s);
      if (ids[i] === "service" && award) s.insertBefore(award, s.querySelector(".service__grid"));
      var f = document.createElement("nav"); f.className = "book__turn"; f.setAttribute("aria-label", "Turn the page");
      f.innerHTML = (i > 0 ? '<a class="book__prev" href="#' + ids[i - 1] + '"><span aria-hidden="true">←</span> ' + names[i - 1] + "</a>" : "<span></span>") +
        '<span class="book__folio">— ' + (i + 1) + " —</span>" +
        (i < ids.length - 1 ? '<a class="book__next" href="#' + ids[i + 1] + '">' + names[i + 1] + ' <span aria-hidden="true">→</span></a>' : "<span></span>");
      p.appendChild(f);
      p.insertAdjacentHTML("afterbegin", flourish("tr") + flourish("bl"));
      pages.appendChild(p);
      var t = document.createElement("button"); t.type = "button"; t.className = "book__tab"; t.setAttribute("role", "tab");
      t.dataset.page = ids[i]; t.style.setProperty("--k", i);
      t.innerHTML = '<span class="book__tab-flower" aria-hidden="true"></span>' + names[i];
      tabs.appendChild(t);
    });
    book.appendChild(tabs); book.appendChild(pages);
    main.appendChild(book);

    /* a small cat sits on the book's top edge and gets up to things */
    var cat = document.createElement("button");
    cat.type = "button"; cat.className = "cat"; cat.setAttribute("aria-label", "Pet the cat");
    cat.innerHTML = '<span class="cat__say" aria-live="polite"></span>' +
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
        '<g class="cat__tail"><path class="cat__tail-o" d="M44 106 C 24 112, 8 104, 10 88 C 12 74, 26 72, 22 60"/><path class="cat__tail-i" d="M44 106 C 24 112, 8 104, 10 88 C 12 74, 26 72, 22 60"/></g>' +
        '<path class="cat__fur" d="M38 112 C 30 84, 40 62, 60 60 C 80 62, 90 84, 82 112 Z"/>' +
        '<path class="cat__belly" d="M50 112 C 48 94, 52 80, 60 78 C 68 80, 72 94, 70 112 Z"/>' +
        '<ellipse class="cat__fur" cx="50" cy="112" rx="8" ry="4.5"/>' +
        '<g class="cat__paw"><ellipse class="cat__fur" cx="70" cy="112" rx="8" ry="4.5"/></g>' +
        '<g class="cat__head">' +
          '<path class="cat__fur cat__ear cat__ear--l" d="M38 44 L 40 16 L 56 32 Z"/><path class="cat__inner" d="M41 38 L 42 23 L 51 32 Z"/>' +
          '<path class="cat__fur cat__ear cat__ear--r" d="M82 44 L 80 16 L 64 32 Z"/><path class="cat__inner" d="M79 38 L 78 23 L 69 32 Z"/>' +
          '<ellipse class="cat__fur" cx="60" cy="44" rx="25" ry="21"/>' +
          '<ellipse class="cat__blush" cx="45" cy="52" rx="4.5" ry="2.6"/><ellipse class="cat__blush" cx="75" cy="52" rx="4.5" ry="2.6"/>' +
          '<g class="cat__eyes"><ellipse cx="51" cy="43" rx="3.2" ry="3.8"/><ellipse cx="69" cy="43" rx="3.2" ry="3.8"/>' +
            '<circle class="cat__glint" cx="52.2" cy="41.6" r="1.1"/><circle class="cat__glint" cx="70.2" cy="41.6" r="1.1"/></g>' +
          '<path class="cat__nose" d="M57.6 49 L 62.4 49 L 60 51.8 Z"/>' +
          '<path class="cat__line" d="M56 54 Q 58 56.5 60 54 Q 62 56.5 64 54"/>' +
          '<path class="cat__whisk" d="M40 50 L 30 48 M40 53 L 30 55 M80 50 L 90 48 M80 53 L 90 55"/>' +
          '<path class="cat__bow" d="M60 25 L 52 20 L 53 30 Z M60 25 L 68 20 L 67 30 Z"/><circle class="cat__bowknot" cx="60" cy="25" r="2.2"/>' +
        "</g>" +
        '<path class="cat__collar" d="M44 62 Q 60 70 76 62"/><circle class="cat__bell" cx="60" cy="67.5" r="3"/>' +
      "</svg>";
    book.appendChild(cat);
    var lines = ["mrrp!", "meow ✿", "purr…", "nya~", "*stretches*", "read on!"];
    var sayT, n0 = 0;
    function say(t) {
      var b = cat.querySelector(".cat__say");
      b.textContent = t; cat.classList.add("is-talking");
      clearTimeout(sayT); sayT = setTimeout(function () { cat.classList.remove("is-talking"); }, 1600);
    }
    function poke(cls, t) {
      cat.classList.remove("is-pounce", "is-pat"); void cat.offsetWidth; cat.classList.add(cls);
      setTimeout(function () { cat.classList.remove(cls); }, 900);
      if (t) say(t);
    }
    cat.addEventListener("click", function () { poke("is-pat", lines[n0++ % lines.length]); });
    book.addEventListener("pageturn", function () { poke("is-pounce", Math.random() < .5 ? "!" : "mrrp?"); });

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
      document.querySelectorAll(".masthead nav a").forEach(function (a) { a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + id); });
      if (scroll) book.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      if (scroll) book.dispatchEvent(new Event("pageturn"));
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
