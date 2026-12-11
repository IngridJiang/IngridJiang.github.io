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
      '<svg viewBox="0 0 120 120" aria-hidden="true"><g data-part="belly"><path class="cat__fur" d="M60 50 C 40 50, 31 72, 32 94 C 33 108, 40 116, 50 116 L 72 116 C 84 116, 90 106, 88 92 C 87 72, 80 50, 60 50 Z"/><path class="cat__white" d="M60 62 C 52 64, 49 78, 53 92 C 55 99, 65 99, 67 92 C 71 78, 68 64, 60 62 Z"/></g><g data-part="paw"><ellipse class="cat__white cat__toes" cx="52" cy="114" rx="6.5" ry="3.6"/></g><g class="cat__paw" data-part="paw"><ellipse class="cat__white cat__toes" cx="67" cy="114" rx="6.5" ry="3.6"/></g><g class="cat__tail" data-part="tail"><path class="cat__tailpath" d="M86 100 C 100 100, 104 112, 92 115 C 80 117, 60 117, 44 116"/><path class="cat__tailtip" d="M50 116 C 46 116, 42 116, 40 115"/></g><g class="cat__head" data-part="head"><g class="cat__ear cat__ear--l" data-part="ear"><path class="cat__fur" d="M40 34 C 39 24, 41 15, 44 11 C 50 14, 55 20, 57 25 Z"/><path class="cat__inner" d="M43 29 C 43 23, 44 18, 46 16 C 49 18, 52 21, 53 24 Z"/></g><g class="cat__ear cat__ear--r" data-part="ear"><path class="cat__fur" d="M80 34 C 81 24, 79 15, 76 11 C 70 14, 65 20, 63 25 Z"/><path class="cat__inner" d="M77 29 C 77 23, 76 18, 74 16 C 71 18, 68 21, 67 24 Z"/></g><ellipse class="cat__fur" cx="60" cy="38" rx="23" ry="18.5"/><path class="cat__stripe" d="M55 22 C 55 25, 56 27, 57 28 M60 21 L 60 27 M65 22 C 65 25, 64 27, 63 28"/><ellipse class="cat__white" cx="60" cy="46" rx="9" ry="6"/><ellipse class="cat__blush" cx="47" cy="44" rx="3.6" ry="2"/><ellipse class="cat__blush" cx="73" cy="44" rx="3.6" ry="2"/><g class="cat__eyes"><ellipse class="cat__eye" cx="51" cy="37" rx="2.7" ry="3.3"/><ellipse class="cat__eye" cx="69" cy="37" rx="2.7" ry="3.3"/><circle class="cat__glint" cx="51.9" cy="35.9" r=".95"/><circle class="cat__glint" cx="69.9" cy="35.9" r=".95"/></g><g data-part="nose"><path class="cat__nose" d="M58.2 43.2 L 61.8 43.2 L 60 45.4 Z"/><path class="cat__line" d="M57.4 47.6 Q 58.7 49.2 60 47.6 Q 61.3 49.2 62.6 47.6"/></g><path class="cat__whisk" d="M49 45 L 37 43.5 M49 47.5 L 37 49 M71 45 L 83 43.5 M71 47.5 L 83 49"/></g><path class="cat__collar" d="M46 58 Q 60 64 74 58"/><circle class="cat__bell" cx="60" cy="62.4" r="2.8"/></svg>';
    book.appendChild(cat);
    var lines = ["mrrp!", "meow", "purr…", "nya~", "*stretches*", "prrt?"];
    var pageLine = { about: "mew!", news: "*sniff sniff*", publications: "*yawn*", service: "prrt~" };
    var spot = { about: .62, news: .34, publications: .12, service: .5 };
    var sayT, n0 = 0, cx = null, walkT, held = null;
    function room() { return Math.max(0, book.querySelector(".book__pages").clientWidth - cat.offsetWidth); }
    /* a spot on the top edge, nearest to the wish, where the cat covers nothing of the hero */
    function freeX(want) {
      var br = book.getBoundingClientRect(), w = cat.offsetWidth, h = cat.offsetHeight, top = br.top + cat.offsetTop;
      var rects = [].map.call(document.querySelectorAll(".collage > *, .layout-switch"), function (el) { return el.getBoundingClientRect(); })
        .filter(function (r) { return r.width && r.bottom > top && r.top < top + h; });
      function clear(x) { var l = br.left + x, r = l + w; return rects.every(function (q) { return q.right < l - 6 || q.left > r + 6; }); }
      var max = room(), best = null;
      for (var d = 0; d <= max; d += 8) {
        if (want + d <= max && clear(want + d)) { best = want + d; break; }
        if (want - d >= 0 && clear(want - d)) { best = want - d; break; }
      }
      if (best === null) { /* nowhere clear: give the cat its own shelf */
        var low = Math.max.apply(null, rects.map(function (q) { return q.bottom; }));
        book.style.marginTop = (parseFloat(getComputedStyle(book).marginTop) + (low - top) + 8) + "px";
        best = want;
      }
      return best;
    }
    function place(x, walk) {
      x = Math.max(0, Math.min(room(), x));
      var d = cx === null ? 0 : x - cx;
      if (Math.abs(d) > 2) cat.classList.toggle("is-left", d < 0);
      var ms = reduce || !walk ? 0 : Math.min(2200, 260 + Math.abs(d) * 4.2);
      cat.style.transitionDuration = ms + "ms";
      cat.style.setProperty("--cx", x + "px");
      cx = x;
      if (ms) { cat.classList.add("is-walking"); clearTimeout(walkT); walkT = setTimeout(function () { cat.classList.remove("is-walking"); arrive(); }, ms); }
      return ms;
    }
    var onArrive = null;
    function arrive() { if (onArrive) { var f = onArrive; onArrive = null; f(); } }
    function say(t) {
      var b = cat.querySelector(".cat__say");
      b.textContent = t; cat.classList.add("is-talking");
      clearTimeout(sayT); sayT = setTimeout(function () { cat.classList.remove("is-talking"); }, 1700);
    }
    function poke(cls, t) {
      cat.classList.remove("is-pounce", "is-pat"); void cat.offsetWidth; cat.classList.add(cls);
      setTimeout(function () { cat.classList.remove(cls); }, 900);
      if (t) say(t);
    }
    function hearts(k) {
      if (reduce) return;
      for (var i = 0; i < (k || 3); i++) {
        var h = document.createElement("span"); h.className = "cat__heart"; h.setAttribute("aria-hidden", "true"); h.textContent = i % 2 ? "✿" : "♥";
        h.style.setProperty("--hx", (i - 1) * 16 + "px"); h.style.animationDelay = i * 120 + "ms";
        cat.appendChild(h); setTimeout(function (el) { el.remove(); }.bind(null, h), 1500 + i * 120);
      }
    }
    /* every so often, a small toot: a puff behind, a blush, a look of innocence */
    function toot(quiet) {
      if (held) return;
      var p = document.createElement("span"); p.className = "cat__puff"; p.setAttribute("aria-hidden", "true");
      p.innerHTML = "<i></i><i></i><i></i>";
      cat.appendChild(p); setTimeout(function () { p.remove(); }, 1900);
      cat.classList.remove("is-toot"); void cat.offsetWidth; cat.classList.add("is-toot");
      setTimeout(function () { cat.classList.remove("is-toot"); }, 1600);
      if (!quiet) say(["*pfft*", "*prrrp*", "…mew?"][Math.floor(Math.random() * 3)]);
    }
    (function idleToot() {
      setTimeout(function () { if (!document.hidden && !reduce) toot(false); idleToot(); }, 35000 + Math.random() * 40000);
    })();
    /* page turns: a pounce, then a little walk to its spot on the new page, then a hello */
    book.addEventListener("pageturn", function (e) {
      var id = current;
      poke("is-pounce", Math.random() < .5 ? "!" : "mrrp?");
      setTimeout(function () {
        onArrive = function () { say(pageLine[id] || "mrrp!"); hearts(3); };
        if (!place(freeX(room() * (spot[id] || .5)), true)) arrive();
      }, reduce ? 0 : 650);
    });
    /* drag it along the top edge; a plain click is a pat */
    var lastPart = null;
    var REACT = {
      head: ["is-pat", ["purr…", "prrrr ♥", "nya~", "*leans in*"], 3],
      ear: ["is-ear", ["mrr!", "*flick*", "*twitch*"], 0],
      nose: ["is-boop", ["mew?", "*achoo*", "*sniff sniff*"], 1],
      belly: ["is-trap", ["hssss~", "*grabs*", "*bunny kicks*"], 0],
      paw: ["is-paw", ["*pat*", "mrrp", "*kneads*"], 2],
      tail: ["is-tail", ["*pfft*", "*prrrp*", "…mew?"], 0, true],
      crown: ["is-glow", ["*sneezes at flower*", "nya ✿", "*preens*"], 4],
      halo: ["is-glow", ["*stares at nothing*", "prrt ✦"], 3]
    };
    var cy = 0, runT;
    function setY(y) { cy = y; cat.style.setProperty("--cy", y + "px"); }
    cat.addEventListener("pointerdown", function (e) {
      var p = e.target.closest && e.target.closest("[data-part]"); lastPart = p ? p.getAttribute("data-part") : null;
      held = { x0: e.clientX, y0: e.clientY, c0: cx || 0, moved: false, off: false };
      clearTimeout(runT); cat.classList.remove("is-running");
      cat.setPointerCapture(e.pointerId);
    });
    cat.addEventListener("pointermove", function (e) {
      if (!held) return;
      var dx = e.clientX - held.x0, dy = e.clientY - held.y0;
      if (!held.moved && Math.hypot(dx, dy) > 5) { held.moved = true; cat.classList.add("is-held"); say("MEW?!"); }
      if (!held.moved) return;
      if (!held.off && dy > 22) { /* pulled off the ledge: panic */
        held.off = true; cat.classList.add("is-scared"); say(["!!!", "MRAOW?!", "HSSS!"][Math.floor(Math.random() * 3)]);
      }
      cat.style.transitionDuration = "0ms";
      if (held.off) {
        var x = held.c0 + dx; cx = x; cat.style.setProperty("--cx", x + "px");
        setY(Math.max(-40, Math.min(book.offsetHeight - cat.offsetHeight, dy)));
      } else place(held.c0 + dx, false);
    });
    function drop() {
      if (!held) return;
      var was = held.moved, off = held.off; held = null;
      cat.classList.remove("is-held");
      cat.dataset.dragged = was ? "1" : "";
      if (!was) return;
      if (!off) { poke("is-pounce", "*shakes fur*"); return; }
      /* let go: land, then scramble back up to the ledge */
      cat.classList.add("is-landed");
      setTimeout(function () {
        cat.classList.remove("is-landed");
        var tx = Math.max(0, Math.min(room(), freeX(Math.max(0, Math.min(room(), cx))))), d = Math.hypot(tx - cx, cy);
        var ms = reduce ? 0 : Math.min(1400, 250 + d * 1.6);
        if (Math.abs(tx - cx) > 2) cat.classList.toggle("is-left", tx < cx);
        cat.classList.add("is-running");
        cat.style.transitionDuration = ms + "ms";
        cat.style.setProperty("--cx", tx + "px"); cx = tx; setY(0);
        runT = setTimeout(function () {
          cat.classList.remove("is-running", "is-scared");
          poke("is-pounce", ["*shakes fur*", "hmph.", "*licks paw*"][Math.floor(Math.random() * 3)]);
        }, ms + 30);
      }, reduce ? 0 : 260);
    }
    cat.addEventListener("pointerup", drop);
    cat.addEventListener("pointercancel", drop);
    cat.addEventListener("click", function () {
      if (cat.dataset.dragged === "1") { cat.dataset.dragged = ""; return; }
      var part = lastPart || "head"; lastPart = null;
      var r = REACT[part] || REACT.head;
      poke(r[0], typeof r[1] === "string" ? r[1] : r[1][n0++ % r[1].length]);
      if (r[2]) hearts(r[2]);
      if (r[3]) toot(true);
    });
    cat.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); place((cx || 0) + (e.key === "ArrowLeft" ? -60 : 60), true); }
    });
    cat.setAttribute("aria-label", "Cat: click to pet, drag or use arrow keys to move it");
    window.addEventListener("resize", function () { place(freeX(cx || 0), false); });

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
    requestAnimationFrame(function () { place(freeX(room() * spot[current]), false); });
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
