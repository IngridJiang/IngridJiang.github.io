/* The book: the sections become pages of a tabbed book, with a cat on its edge. Without JavaScript the page stays one long scroll. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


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

  {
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
        '<span class="book__folio">— ' + names[i] + " —</span>" +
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
      '<svg class="cat__sitter" viewBox="0 0 120 120" aria-hidden="true"><g data-part="belly"><path class="cat__fur" d="M60 50 C 40 50, 31 72, 32 94 C 33 108, 40 116, 50 116 L 72 116 C 84 116, 90 106, 88 92 C 87 72, 80 50, 60 50 Z"/><path class="cat__white" d="M60 62 C 52 64, 49 78, 53 92 C 55 99, 65 99, 67 92 C 71 78, 68 64, 60 62 Z"/></g><g data-part="paw"><ellipse class="cat__white cat__toes" cx="52" cy="114" rx="6.5" ry="3.6"/></g><g class="cat__paw" data-part="paw"><ellipse class="cat__white cat__toes" cx="67" cy="114" rx="6.5" ry="3.6"/></g><g class="cat__tail" data-part="tail"><path class="cat__tailpath" d="M86 100 C 100 100, 104 112, 92 115 C 80 117, 60 117, 44 116"/><path class="cat__tailtip" d="M50 116 C 46 116, 42 116, 40 115"/></g><g class="cat__head" data-part="head"><g class="cat__ear cat__ear--l" data-part="ear"><path class="cat__fur" d="M40 34 C 39 24, 41 15, 44 11 C 50 14, 55 20, 57 25 Z"/><path class="cat__inner" d="M43 29 C 43 23, 44 18, 46 16 C 49 18, 52 21, 53 24 Z"/></g><g class="cat__ear cat__ear--r" data-part="ear"><path class="cat__fur" d="M80 34 C 81 24, 79 15, 76 11 C 70 14, 65 20, 63 25 Z"/><path class="cat__inner" d="M77 29 C 77 23, 76 18, 74 16 C 71 18, 68 21, 67 24 Z"/></g><ellipse class="cat__fur" cx="60" cy="38" rx="23" ry="18.5"/><path class="cat__stripe" d="M55 22 C 55 25, 56 27, 57 28 M60 21 L 60 27 M65 22 C 65 25, 64 27, 63 28"/><ellipse class="cat__white" cx="60" cy="46" rx="9" ry="6"/><ellipse class="cat__blush" cx="47" cy="44" rx="3.6" ry="2"/><ellipse class="cat__blush" cx="73" cy="44" rx="3.6" ry="2"/><g class="cat__eyes"><ellipse class="cat__eye" cx="51" cy="37" rx="2.7" ry="3.3"/><ellipse class="cat__eye" cx="69" cy="37" rx="2.7" ry="3.3"/><circle class="cat__glint" cx="51.9" cy="35.9" r=".95"/><circle class="cat__glint" cx="69.9" cy="35.9" r=".95"/></g><g data-part="nose"><path class="cat__nose" d="M58.2 43.2 L 61.8 43.2 L 60 45.4 Z"/><path class="cat__line" d="M57.4 47.6 Q 58.7 49.2 60 47.6 Q 61.3 49.2 62.6 47.6"/></g><path class="cat__whisk" d="M49 45 L 37 43.5 M49 47.5 L 37 49 M71 45 L 83 43.5 M71 47.5 L 83 49"/></g><path class="cat__collar" d="M46 58 Q 60 64 74 58"/><circle class="cat__bell" cx="60" cy="62.4" r="2.8"/></svg>';
    book.appendChild(cat);
    var lines = ["mrrp!", "meow", "purr…", "nya~", "mrrrow~", "prrt?"];
    var pageLine = { about: "mew!", news: "mew?", publications: "nyaa…", service: "prrt~" };
    var spot = { about: .62, news: .34, publications: .12, service: .5 };
    var sayT, n0 = 0, cx = null, walkT, held = null;
    /* the page may be scaled up on large screens: screen pixels / zoom = CSS pixels */
    function zoom() { return parseFloat(getComputedStyle(document.documentElement).zoom) || 1; }
    function room() { return Math.max(0, book.querySelector(".book__pages").clientWidth - cat.offsetWidth); }
    /* a spot on the top edge, nearest to the wish, where the cat covers nothing of the hero */
    function freeX(want) {
      var k = zoom();
      function css(r) { return { left: r.left / k, right: r.right / k, top: r.top / k, bottom: r.bottom / k, width: r.width / k }; }
      var br = css(book.getBoundingClientRect()), w = cat.offsetWidth, h = cat.offsetHeight, top = br.top + cat.offsetTop;
      var rects = [].map.call(document.querySelectorAll(".collage > *"), function (el) { return css(el.getBoundingClientRect()); })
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
      var ms = reduce || !walk ? 0 : Math.min(900, 280 + Math.abs(d) * 6);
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
      cat.classList.remove("is-toot"); void cat.offsetWidth; cat.classList.add("is-toot"); mood("smug", 1600);
      setTimeout(function () { cat.classList.remove("is-toot"); }, 1600);
      if (!quiet) say(["…mew?", "prrp!", "…mew?"][Math.floor(Math.random() * 3)]);
    }
    /* faces: drawn over the head, one shown at a time through data-mood */
    var EYE = "#2b3442";
    function heart(x, y) { return "M" + x + " " + (y + 2.6) + " C" + (x - 4.2) + " " + (y - .6) + "," + (x - 2.6) + " " + (y - 4.4) + "," + x + " " + (y - 1.8) + " C" + (x + 2.6) + " " + (y - 4.4) + "," + (x + 4.2) + " " + (y - .6) + "," + x + " " + (y + 2.6) + "Z"; }
    cat.querySelector(".cat__head").insertAdjacentHTML("beforeend",
      '<g class="cat__f f-happy"><path class="cat__fl" d="M47.6 38.2 Q51 33.6 54.4 38.2 M65.6 38.2 Q69 33.6 72.4 38.2"/><path class="cat__fm" d="M56.8 47.4 Q60 52.4 63.2 47.4 Z"/></g>' +
      '<g class="cat__f f-sleepy f-yawn"><path class="cat__fl" d="M47.6 37.2 Q51 40 54.4 37.2 M65.6 37.2 Q69 40 72.4 37.2"/></g>' +
      '<g class="cat__f f-yawn"><ellipse class="cat__fm" cx="60" cy="49.6" rx="3.2" ry="4.2"/><ellipse class="cat__ft" cx="60" cy="52" rx="2" ry="1.5"/></g>' +
      '<g class="cat__f f-love"><path class="cat__fh" d="' + heart(51, 37) + " " + heart(69, 37) + '"/></g>' +
      '<g class="cat__f f-shock"><circle class="cat__fw" cx="51" cy="37" r="3.9"/><circle class="cat__fw" cx="69" cy="37" r="3.9"/><circle class="cat__fp" cx="51" cy="37" r="1.5"/><circle class="cat__fp" cx="69" cy="37" r="1.5"/><ellipse class="cat__fm" cx="60" cy="49.2" rx="1.7" ry="2.3"/></g>' +
      '<g class="cat__f f-angry"><path class="cat__fl cat__brow" d="M45.4 31.4 L54.6 34.4 M74.6 31.4 L65.4 34.4"/><path class="cat__fl" d="M56.4 49.2 Q60 46.6 63.6 49.2"/><path class="cat__fang" d="M57.7 48.2 L58.2 50 L58.8 47.8 Z M61.2 47.8 L61.8 50 L62.3 48.2 Z"/></g>' +
      '<g class="cat__f f-smug"><path class="cat__lid" d="M47.4 32.8 L54.6 32.8 L54.6 37.2 Q51 36.2 47.4 37.2 Z M65.4 32.8 L72.6 32.8 L72.6 37.2 Q69 36.2 65.4 37.2 Z"/><path class="cat__fl" d="M47.4 37.2 Q51 36.2 54.6 37.2 M65.4 37.2 Q69 36.2 72.6 37.2 M57 47.6 Q60.6 49.4 63.6 46.6"/></g>' +
      '<g class="cat__f f-blep"><path class="cat__ft" d="M58.9 48.2 Q58.9 51.6 60 51.6 Q61.1 51.6 61.1 48.2 Z"/></g>' +
      '<g class="cat__f f-dizzy"><path class="cat__fl" d="M48.6 34.6 L53.4 39.4 M53.4 34.6 L48.6 39.4 M66.6 34.6 L71.4 39.4 M71.4 34.6 L66.6 39.4 M56.4 48 Q58.2 46.6 60 48 Q61.8 49.4 63.6 48"/></g>');
    var moodT;
    function mood(m, ms) {
      clearTimeout(moodT);
      if (m) cat.dataset.mood = m; else delete cat.dataset.mood;
      if (m && ms) moodT = setTimeout(function () { delete cat.dataset.mood; }, ms);
    }
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

    /* mischief, every so often while the cat is on screen and nobody is playing with it */
    var napping = false, napT, justWoke = false, lastPoke = Date.now(), lastMis = "";
    function onScreen() { var r = cat.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
    function wake(cross) {
      if (!napping) return;
      napping = false; clearTimeout(napT); cat.classList.remove("is-napping");
      if (cross) { mood("angry", 1700); poke("is-pounce", pick(["hmph!", "MRAOW.", "grr.", "five more minutes…"])); }
      else { mood("yawn", 1300); say("mrrrow~"); }
    }
    /* cats push things off ledges: a ball of yarn appears, gets a look, then goes over the edge */
    function knock() { if (toy && !toy.hidden && !toyBusy) fetchToy(); else knockTemp(); }
    function knockTemp() {
      var y = document.createElement("span"); y.className = "cat__yarn"; y.setAttribute("aria-hidden", "true");
      cat.appendChild(y); mood("smug");
      setTimeout(function () { say("…"); }, 500);
      setTimeout(function () {
        poke("is-pounce"); y.classList.add("is-falling");
        say(pick(["oops.", "…wasn't me", "mrrp?"]));
      }, 1500);
      setTimeout(function () { y.remove(); mood(null); }, 3300);
    }
    function scratch() {
      mood("angry", 1900); poke("is-trap", pick(["mine!", "hehe."]));
      var s = document.createElement("span"); s.className = "cat__scratch"; s.setAttribute("aria-hidden", "true"); s.innerHTML = "<i></i><i></i><i></i>";
      cat.appendChild(s); setTimeout(function () { s.remove(); }, 3200);
    }
    /* walk over to the page title and bat it */
    function bonk() {
      var hd = book.querySelector(".book__page:not([hidden]) .heading");
      if (!hd) return knock();
      var k = zoom(), br = book.getBoundingClientRect(), hr = hd.getBoundingClientRect();
      var tx = (hr.left + hr.width * .55 - br.left) / k - cat.offsetWidth / 2;
      mood("smug");
      onArrive = function () {
        poke("is-pounce", pick(["boop!", "hehe.", "tilted. better."]));
        hd.classList.remove("is-bonked"); void hd.offsetWidth; hd.classList.add("is-bonked");
        setTimeout(function () { hd.classList.remove("is-bonked"); mood(null); }, 1400);
      };
      if (!place(freeX(tx), true)) arrive();
    }
    var MIS = {
      nap: function () { napping = true; mood("sleepy"); cat.classList.add("is-napping"); say("nap time…"); napT = setTimeout(function () { wake(false); }, 10000); },
      yawn: function () { mood("yawn", 1500); say("nyaaa…"); },
      blep: function () { mood("blep", 3500); },
      stare: function () { mood("smug", 2600); say(pick(["…", "hmm."])); },
      knock: knock, knock2: knock,
      scratch: scratch,
      bonk: bonk,
      toot: function () { toot(false); },
      groom: function () { mood("happy", 1600); poke("is-paw", "mrrp."); },
      shove: function () { shove(); },
      tabsit: function () { tabsit(); }
    };
    var CALM = ["nap", "yawn", "blep", "stare"];
    (function idle() {
      setTimeout(function () {
        if (!document.hidden && !held && !napping && !sitting && !toyBusy && onScreen() && Date.now() - lastPoke > 6000) {
          var keys = (reduce ? CALM : Object.keys(MIS)).filter(function (k) { return k !== lastMis && k.replace("2", "") !== lastMis.replace("2", ""); });
          lastMis = pick(keys); MIS[lastMis]();
        }
        idle();
      }, 11000 + Math.random() * 12000);
    })();

    /* eyes follow the pointer; a pointer moving along the ledge gets pounced on */
    var lookRAF = 0, px = 0, py = 0, lastChase = 0, crouching = false;
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      px = e.clientX; py = e.clientY;
      if (!lookRAF) lookRAF = requestAnimationFrame(look);
    }, { passive: true });
    function look() {
      lookRAF = 0;
      var r = cat.getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .32), d = Math.hypot(dx, dy) || 1, s = Math.min(1, d / 120);
      var ex = dx / d * 1.5 * s, ey = dy / d * 1.2 * s;
      if (cat.classList.contains("is-left")) ex = -ex;
      cat.style.setProperty("--ex", ex.toFixed(2) + "px"); cat.style.setProperty("--ey", ey.toFixed(2) + "px");
      chase(dx, dy);
    }
    function chase(dx, dy) {
      if (reduce || held || napping || crouching || sitting || toyBusy || cat.classList.contains("is-walking")) return;
      var k = zoom(); dx /= k; dy /= k;
      if (Math.abs(dy) > 70 || Math.abs(dx) < 80 || Math.abs(dx) > 420) return;
      var now = Date.now(); if (now - lastChase < 9000) return; lastChase = now;
      if (Math.random() < .45) return;
      crouching = true; cat.classList.toggle("is-left", dx < 0); cat.classList.add("is-crouch"); say("!");
      setTimeout(function () {
        cat.classList.remove("is-crouch"); crouching = false;
        onArrive = function () { poke("is-pounce", pick(["aw…", "got it!", "mrrp!", "where'd it go?"])); mood("happy", 1400); };
        if (!place(freeX((cx || 0) + dx), true)) arrive();
      }, 650);
    }
    /* fast scrolling makes the cat hold on */
    var lastY = scrollY, lastWhoa = 0;
    addEventListener("scroll", function () {
      var v = Math.abs(scrollY - lastY); lastY = scrollY;
      if (v < 120 || reduce || held || !onScreen() || Date.now() - lastWhoa < 7000) return;
      lastWhoa = Date.now();
      if (napping) { wake(true); return; }
      mood("shock", 1100); cat.classList.remove("is-whoa"); void cat.offsetWidth; cat.classList.add("is-whoa");
      say(pick(["whoa!", "eek!", "slow down!"]));
      setTimeout(function () { cat.classList.remove("is-whoa"); }, 900);
    }, { passive: true });
    /* selected text is something shiny */
    var lastSel = 0;
    document.addEventListener("selectionchange", function () {
      var t = String(window.getSelection()); if (t.length < 3 || held || napping || !onScreen() || Date.now() - lastSel < 15000) return;
      lastSel = Date.now(); mood("shock", 700);
      setTimeout(function () { mood("happy", 1300); say(pick(["ooh, shiny ✿", "ooh!"])); }, 700);
    });
    /* ── a toy on the ledge: drag it next to the cat (or press it) and the cat pushes it off ── */
    var toy = document.createElement("button");
    toy.type = "button"; toy.className = "toy"; toy.hidden = true;
    toy.setAttribute("aria-label", "A toy for the cat: drag it next to the cat, or press it");
    book.appendChild(toy);
    var KINDS = ["yarn", "pearl", "petal"], kindI = 0, tx = 0, toyBusy = false, tHeld = null;
    function pagesW() { return book.querySelector(".book__pages").clientWidth; }
    function setToy(x) { tx = Math.max(0, Math.min(pagesW() - 16, x)); toy.style.setProperty("--tx", tx + "px"); }
    function spawnToy() {
      var w = cat.offsetWidth, max = room(), x = 0;
      for (var i = 0; i < 16; i++) {
        x = Math.random() * max;
        if (Math.abs(x - (cx || 0)) > w * 1.5 && Math.abs(freeX(x) - x) < 8) break;
      }
      toy.dataset.kind = KINDS[kindI++ % KINDS.length];
      toy.classList.remove("is-falling"); toy.style.removeProperty("--fx");
      setToy(Math.min(x + w * .86, pagesW() - 16)); toy.hidden = false; toyBusy = false;
      toy.classList.add("is-new"); setTimeout(function () { toy.classList.remove("is-new"); }, 700);
    }
    function fetchToy() {
      if (toyBusy || toy.hidden || held || sitting) return;
      toyBusy = true; if (napping) wake(false);
      var w = cat.offsetWidth, right = tx + 7 > (cx || 0) + w / 2;
      var x = Math.max(0, Math.min(room(), right ? tx - w * .86 : tx + 14 - w * .14));
      onArrive = function () {
        cat.classList.toggle("is-left", !right); mood("smug"); say("…");
        setTimeout(function () {
          poke("is-pounce"); toy.style.setProperty("--fx", (right ? 18 : -18) + "px"); toy.classList.add("is-falling");
          say(pick(["oops.", "…wasn't me", "gravity works.", "mrrp?"]));
          setTimeout(function () { toy.hidden = true; mood(null); setTimeout(spawnToy, 6000); }, 1500);
        }, reduce ? 300 : 900);
      };
      if (!place(x, true)) arrive();
    }
    toy.addEventListener("pointerdown", function (e) {
      if (toyBusy) return;
      tHeld = { x0: e.clientX, t0: tx, moved: false }; toy.setPointerCapture(e.pointerId);
    });
    toy.addEventListener("pointermove", function (e) {
      if (!tHeld) return;
      var dx = (e.clientX - tHeld.x0) / zoom();
      if (!tHeld.moved && Math.abs(dx) > 4) { tHeld.moved = true; toy.classList.add("is-held"); }
      if (tHeld.moved) setToy(tHeld.t0 + dx);
    });
    function toyDrop() {
      if (!tHeld) return;
      var m = tHeld.moved; tHeld = null; toy.classList.remove("is-held"); toy.dataset.dragged = m ? "1" : "";
      if (!m) return;
      lastPoke = Date.now();
      if (Math.abs(tx + 7 - ((cx || 0) + cat.offsetWidth / 2)) < cat.offsetWidth * 1.4) fetchToy();
      else if (Math.random() < .5) { mood("shock", 700); say("!"); }
    }
    toy.addEventListener("pointerup", toyDrop);
    toy.addEventListener("pointercancel", toyDrop);
    toy.addEventListener("click", function () {
      if (toy.dataset.dragged === "1") { toy.dataset.dragged = ""; return; }
      lastPoke = Date.now(); fetchToy();
    });

    /* ── nudge a hero card that hangs just above the ledge, so it sits crooked for a moment ── */
    function shove() {
      if (reduce) return knock();
      var k = zoom(), br = book.getBoundingClientRect(), catTop = cat.getBoundingClientRect().top / k, w = cat.offsetWidth, best = null, bd = 1e9;
      [].forEach.call(document.querySelectorAll(".collage > *"), function (el) {
        if (el.matches(".sheet--sky, .cut--halo, .sheet--strip") || !el.offsetWidth) return;
        var r = el.getBoundingClientRect(), bottom = r.bottom / k;
        if (bottom < catTop - 80 || bottom > catTop + 4) return;
        var d = Math.abs(((r.left + r.right) / 2 - br.left) / k - w / 2 - (cx || 0));
        if (d < bd) { bd = d; best = { el: el, l: (r.left - br.left) / k, r: (r.right - br.left) / k }; }
      });
      if (!best) return knock();
      var fromLeft = (cx || 0) + w / 2 < (best.l + best.r) / 2;
      var x = Math.max(0, Math.min(room(), fromLeft ? best.l - w * .3 : best.r - w * .7));
      mood("smug");
      onArrive = function () {
        cat.classList.toggle("is-left", !fromLeft);
        poke("is-paw", pick(["crooked. better.", "hmm.", "oops."]));
        var el = best.el, sgn = fromLeft ? 1 : -1;
        el.style.animation = "none";
        el.style.transition = "rotate .45s cubic-bezier(.3,1.5,.5,1), translate .45s cubic-bezier(.3,1.5,.5,1)";
        el.style.rotate = sgn * 4 + "deg"; el.style.translate = sgn * 10 + "px -4px";
        setTimeout(function () {
          el.style.rotate = ""; el.style.translate = ""; mood(null);
          setTimeout(function () { el.style.transition = ""; }, 600);
        }, 1700);
      };
      if (!place(x, true)) arrive();
    }

    /* ── hop up and sit on a tab, which bends a little under the weight ── */
    var sitting = null, sitT;
    function jumpTo(x, y, ms, done) {
      cat.classList.toggle("is-left", x < (cx || 0)); cat.classList.add("is-running");
      cat.style.transitionDuration = ms + "ms"; cat.style.setProperty("--cx", x + "px"); cx = x; setY(y);
      setTimeout(function () { cat.classList.remove("is-running"); if (done) done(); }, ms);
    }
    function tabsit() {
      var all = [].slice.call(tabs.querySelectorAll(".book__tab")), vertical = getComputedStyle(tabs).flexDirection === "column";
      var choices = vertical ? all.slice(0, 1) : all.filter(function (t) { return t.getAttribute("aria-selected") !== "true"; });
      if (!choices.length) return knock();
      var t = pick(choices), k = zoom(), br = book.getBoundingClientRect(), r = t.getBoundingClientRect();
      if (r.top < 70 || r.top > innerHeight - 20) return knock();
      var w = cat.offsetWidth, h = cat.offsetHeight;
      var x = ((r.left + r.right) / 2 - br.left) / k - w / 2, y = (r.top - br.top) / k + 9 - cat.offsetTop - h;
      sitting = t; mood("happy"); say(pick(["up!", "mrrp!"]));
      jumpTo(x, y, reduce ? 0 : 650, function () {
        if (sitting !== t) return;
        t.classList.add("is-sat"); mood("smug", 2000); poke("is-pounce", pick(["comfy.", "my tab.", "comfy.", "this one's mine"]));
      });
      sitT = setTimeout(function () { hopOff(); }, 7000);
    }
    function hopOff(quiet) {
      if (!sitting) return;
      clearTimeout(sitT); sitting.classList.remove("is-sat"); sitting = null;
      var x = freeX(Math.max(0, Math.min(room(), cx || 0)));
      if (quiet) { cat.style.transitionDuration = "0ms"; cat.style.setProperty("--cx", x + "px"); cx = x; setY(0); return; }
      jumpTo(x, 0, reduce ? 0 : 650, function () { mood(null); });
    }

    /* ── where the cat is as you scroll: on the ledge, or lying on the book's spine ── */
    function sayOn(el, t) {
      var b = el.querySelector(".cat__say"); b.textContent = t; el.classList.add("is-talking");
      clearTimeout(el._sayT); el._sayT = setTimeout(function () { el.classList.remove("is-talking"); }, 1700);
    }
    function wiggle(el) { el.classList.remove("is-pat"); void el.offsetWidth; el.classList.add("is-pat"); setTimeout(function () { el.classList.remove("is-pat"); }, 700); }
    var spineCat = document.createElement("button");
    spineCat.type = "button"; spineCat.className = "cat cat-spine";
    spineCat.setAttribute("aria-label", "The cat, lying on the book's spine");
    spineCat.innerHTML = '<span class="cat__say" aria-live="polite"></span><svg viewBox="0 0 120 96" aria-hidden="true">' +
      '<g class="cs-tail"><path class="cat__tailpath" d="M94 84 C 110 84, 114 70, 106 62"/><path class="cat__tailtip" d="M107.5 65 C 107 63.6, 106.6 62.8, 106 62"/></g>' +
      '<path class="cat__fur" d="M22 88 C 18 68, 32 52, 60 52 C 88 52, 102 68, 98 88 Z"/>' +
      '<path class="cat__white" d="M60 60 C 50 62, 46 72, 48 86 L 72 86 C 74 72, 70 62, 60 60 Z"/>' +
      '<g class="cs-head"><g class="cat__ear cat__ear--l"><path class="cat__fur" d="M40 36 C 39 26, 41 17, 44 13 C 50 16, 55 22, 57 27 Z"/><path class="cat__inner" d="M43 31 C 43 25, 44 20, 46 18 C 49 20, 52 23, 53 26 Z"/></g>' +
      '<g class="cat__ear cat__ear--r"><path class="cat__fur" d="M80 36 C 81 26, 79 17, 76 13 C 70 16, 65 22, 63 27 Z"/><path class="cat__inner" d="M77 31 C 77 25, 76 20, 74 18 C 71 20, 68 23, 67 26 Z"/></g>' +
      '<ellipse class="cat__fur" cx="60" cy="40" rx="23" ry="18.5"/><ellipse class="cat__white" cx="60" cy="48" rx="9" ry="6"/>' +
      '<ellipse class="cat__blush" cx="47" cy="46" rx="3.6" ry="2"/><ellipse class="cat__blush" cx="73" cy="46" rx="3.6" ry="2"/>' +
      '<path class="cat__fl cs-down" d="M47.6 39.4 Q51 42.4 54.4 39.4 M65.6 39.4 Q69 42.4 72.4 39.4"/>' +
      '<g class="cs-open"><ellipse class="cat__eye" cx="51" cy="39" rx="2.7" ry="3.3"/><ellipse class="cat__eye" cx="69" cy="39" rx="2.7" ry="3.3"/><circle class="cat__glint" cx="51.9" cy="37.9" r=".95"/><circle class="cat__glint" cx="69.9" cy="37.9" r=".95"/></g>' +
      '<path class="cat__nose" d="M58.2 45.2 L 61.8 45.2 L 60 47.4 Z"/><path class="cat__line" d="M57.4 49.6 Q 58.7 51.2 60 49.6 Q 61.3 51.2 62.6 49.6"/>' +
      '<path class="cat__whisk" d="M49 47 L 37 45.5 M49 49.5 L 37 51 M71 47 L 83 45.5 M71 49.5 L 83 51"/></g>' +
      '<path class="cat__collar" d="M47 58.6 Q 60 64.4 73 58.6"/><circle class="cat__bell" cx="60" cy="62.8" r="2.6"/>' +
      '<g class="cs-book"><path class="cs-cover" d="M60 72 C 50 68, 40 68, 32 70.5 L 34.5 89 C 44 87, 53 87, 60 90 C 67 87, 76 87, 85.5 89 L 88 70.5 C 80 68, 70 68, 60 72 Z"/>' +
      '<path class="cs-page" d="M60 72.5 C 52 69.5, 43 69.5, 36 71.5 L 38 86.5 C 45 85, 53 85, 60 87.5 Z"/><path class="cs-page" d="M60 72.5 C 68 69.5, 77 69.5, 84 71.5 L 82 86.5 C 75 85, 67 85, 60 87.5 Z"/>' +
      '<path class="cs-lines" d="M41 75 C 46 74, 51 74, 56 75.4 M41.5 78.4 C 46 77.4, 51 77.4, 56 78.8 M42 81.8 C 46 80.8, 50 80.8, 54 82 M64 75.4 C 69 74, 74 74, 79 75 M64 78.8 C 69 77.4, 74 77.4, 78.5 78.4 M66 82 C 70 80.8, 74 80.8, 78 81.8"/></g>' +
      '<ellipse class="cat__white cat__toes" cx="40" cy="88.5" rx="7" ry="4"/><ellipse class="cat__white cat__toes" cx="80" cy="88.5" rx="7" ry="4"/>' +
      '<path class="cs-toe" d="M38 87.2 L 38 89.6 M42 87.2 L 42 89.6 M78 87.2 L 78 89.6 M82 87.2 L 82 89.6"/></svg>';
    document.body.appendChild(spineCat);
    spineCat.addEventListener("click", function () {
      wiggle(spineCat);
      sayOn(spineCat, spineCat.dataset.page === "publications" ? pick(["shh, reading", "one more page…", "good paper.", "nice paper ♥"]) : pick(["mrrp?", "mrrp.", "prrt", "still here ♥"]));
    });
    var pose = "", poseRAF = 0;
    /* lie on the spine if the left margin has room; else in the strip beside the tabs; else nowhere (never over text) */
    function spineSpot() {
      var k = zoom(), br = book.getBoundingClientRect(), sec = book.querySelector(".book__page:not([hidden]) > section");
      if (!sec) return null;
      var bl = br.left / k, left = Math.max(2, bl - 26), contentL = sec.getBoundingClientRect().left / k + parseFloat(getComputedStyle(sec).paddingLeft);
      var w = Math.min(58, contentL + 8 - left);
      if (w >= 42) return { left: left, w: w };
      var pr = book.querySelector(".book__pages").getBoundingClientRect().right / k, gut = br.right / k - pr, tb = tabs.getBoundingClientRect().bottom / k;
      w = Math.min(58, gut + 10);
      if (w >= 42 && tb < innerHeight / k - 18 - w * .8 - 10) return { left: pr + (gut - w) / 2, w: w };
      return null;
    }
    function updatePose() {
      poseRAF = 0;
      var cr = cat.getBoundingClientRect(), br = book.getBoundingClientRect();
      var ledge = cr.bottom > 0 && cr.top < innerHeight, p = "", sl = null;
      if (!ledge && !held && !sitting) {
        if (br.top < 0 && br.bottom > innerHeight * .4 && innerWidth > 760 && (sl = spineSpot()) !== null) p = "spine";
      }
      if (p === "spine") { spineCat.style.left = sl.left + "px"; spineCat.style.width = sl.w + "px"; spineCat.style.height = sl.w * .8 + "px"; spineCat.dataset.page = current; }
      if (p === pose) return;
      pose = p;
      spineCat.classList.toggle("is-here", p === "spine");
      if (p === "spine") setTimeout(function () { if (pose === "spine") sayOn(spineCat, current === "publications" ? "reading…" : "hi ♥"); }, 700);
      if (ledge) hello();
    }
    function askPose() { if (!poseRAF) poseRAF = setTimeout(updatePose, 60); }
    addEventListener("scroll", askPose, { passive: true });
    addEventListener("resize", askPose);
    book.addEventListener("pageturn", function () { setTimeout(askPose, 700); });

    /* ── remembers a returning visitor (stored only in the visitor's own browser) ── */
    var visits = 0;
    try { visits = +localStorage.getItem("cat-visits") || 0; localStorage.setItem("cat-visits", String(visits + 1)); } catch (e) {}
    var helloPending = visits > 0;
    function hello() {
      if (!helloPending || !onScreen() || held) return;
      helloPending = false;
      setTimeout(function () { mood("love", 2400); say(visits > 3 ? pick(["you again! ♥", "missed you ♥", "my favourite human!"]) : "you're back!"); hearts(4); }, 900);
    }
    setTimeout(function () { hello(); spawnToy(); askPose(); }, 1600);

    /* page turns: a pounce, then a little walk to its spot on the new page, then a hello */
    book.addEventListener("pageturn", function (e) {
      var id = current; wake(false); hopOff(true);
      poke("is-pounce", Math.random() < .5 ? "!" : "mrrp?");
      setTimeout(function () {
        onArrive = function () { say(pageLine[id] || "mrrp!"); hearts(3); mood("love", 1800); };
        var step = (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 18);
        if (!place(freeX((cx || 0) + step), true)) arrive();
      }, reduce ? 0 : 650);
    });
    /* drag it along the top edge; a plain click is a pat */
    var lastPart = null;
    var REACT = {
      head: ["is-pat", ["purr…", "prrrr ♥", "nya~", "more pets!"], 3, false, "happy"],
      ear: ["is-ear", ["mrr!", "hey!", "mrr?"], 0, false, "angry"],
      nose: ["is-boop", ["mew?", "achoo!", "mew?"], 1, false, "blep"],
      belly: ["is-trap", ["hssss~", "gotcha!", "nope!"], 0, false, "angry"],
      paw: ["is-paw", ["hi!", "mrrp", "prrr…"], 2, false, "love"],
      tail: ["is-tail", ["…mew?", "prrp!", "…mew?"], 0, true],
      crown: ["is-glow", ["achoo!", "nya ✿", "pretty?"], 4],
      halo: ["is-glow", ["…?", "prrt ✦"], 3]
    };
    var cy = 0, runT;
    function setY(y) { cy = y; cat.style.setProperty("--cy", y + "px"); }
    cat.addEventListener("pointerdown", function (e) {
      lastPoke = Date.now();
      if (napping) { wake(true); justWoke = true; return; }
      if (sitting) { hopOff(); say(pick(["fine.", "hmph."])); justWoke = true; return; }
      var p = e.target.closest && e.target.closest("[data-part]"); lastPart = p ? p.getAttribute("data-part") : null;
      held = { x0: e.clientX, y0: e.clientY, c0: cx || 0, moved: false, off: false };
      clearTimeout(runT); cat.classList.remove("is-running");
      cat.setPointerCapture(e.pointerId);
    });
    cat.addEventListener("pointermove", function (e) {
      if (!held) return;
      var k = zoom(), dx = (e.clientX - held.x0) / k, dy = (e.clientY - held.y0) / k;
      if (!held.moved && Math.hypot(dx, dy) > 5) { held.moved = true; cat.classList.add("is-held"); say("MEW?!"); mood("shock"); }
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
      if (!off) { mood("smug", 1400); poke("is-pounce", "phew."); return; }
      /* let go: land, then scramble back up to the ledge */
      cat.classList.add("is-landed"); mood("dizzy");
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
          mood(pick(["angry", "smug", "dizzy"]), 1500);
          poke("is-pounce", ["phew.", "hmph.", "mrrp."][Math.floor(Math.random() * 3)]);
        }, ms + 30);
      }, reduce ? 0 : 260);
    }
    cat.addEventListener("pointerup", drop);
    cat.addEventListener("pointercancel", drop);
    cat.addEventListener("click", function () {
      if (cat.dataset.dragged === "1") { cat.dataset.dragged = ""; return; }
      if (justWoke) { justWoke = false; return; }
      lastPoke = Date.now();
      var part = lastPart || "head"; lastPart = null;
      var r = REACT[part] || REACT.head;
      poke(r[0], typeof r[1] === "string" ? r[1] : r[1][n0++ % r[1].length]);
      if (r[2]) hearts(r[2]);
      if (r[3]) toot(true);
      if (r[4]) mood(r[4], 1700);
    });
    cat.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); place((cx || 0) + (e.key === "ArrowLeft" ? -60 : 60), true); }
    });
    cat.setAttribute("aria-label", "Cat: click to pet, drag or use arrow keys to move it");
    window.addEventListener("resize", function () { hopOff(true); place(freeX(cx || 0), false); setToy(tx); });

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
    /* fonts and images change the hero's size: look again once everything has loaded */
    window.addEventListener("load", function () { place(freeX(cx || 0), false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(freeX(cx || 0), false); });
  }

})();
