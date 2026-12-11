(function () {
  "use strict";

  var ME = "Bowen Jiang";
  var TYPE_LABEL = { journal: "Journal", conference: "Conference", workshop: "Workshop & challenge", preprint: "Preprint" };
  var LINK_LABEL = { doi: "DOI", arxiv: "arXiv", repo: "KITopen", pdf: "PDF", code: "Code", artifact: "Artifact", slides: "Slides" };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var lines = window.ALBUMS || [];
  var pubs = window.PUBLICATIONS || [];
  pubs.forEach(function (p, i) { p.key = "p" + i; });

  /* ───────── helpers ───────── */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rad(deg) { return (deg * Math.PI) / 180; }
  function pt(cx, cy, r, deg) { return [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))]; }
  function f(n) { return Math.round(n * 100) / 100; }
  function P(p) { return f(p[0]) + " " + f(p[1]); }
  function lineById(id) { return lines.filter(function (l) { return l.id === id; })[0]; }
  function pubsOf(id) { return pubs.filter(function (p) { return p.album === id; }); }
  function leaf(x, y, deg, len, cls) {
    var L = len;
    return '<path class="' + cls + '" transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(deg) + ')" d="M0 0 C' +
      f(L * 0.3) + " " + f(-L * 0.32) + "," + f(L * 0.7) + " " + f(-L * 0.32) + "," + L + " 0 C" +
      f(L * 0.7) + " " + f(L * 0.32) + "," + f(L * 0.3) + " " + f(L * 0.32) + ',0 0Z"/>';
  }
  function blossom(x, y, r, petalCls, heartCls) {
    var s = "";
    for (var i = 0; i < 5; i++) {
      var p = pt(x, y, r * 0.62, i * 72 - 90);
      s += '<circle class="' + petalCls + '" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * 0.55) + '"/>';
    }
    return s + '<circle class="' + heartCls + '" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.3) + '"/>';
  }
  function star(cx, cy, R, r, n) {
    var d = "";
    for (var i = 0; i < n * 2; i++) d += (i ? "L" : "M") + P(pt(cx, cy, i % 2 ? r : R, (i * 180) / n - 90));
    return d + "Z";
  }

  /* ───────── Plate I: the lettered halo ───────── */
  function buildHalo(svg) {
    if (!svg) return;
    var c = 300, o = [];
    o.push(
      "<defs>" +
        '<radialGradient id="haloFill" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" class="stop-a"/><stop offset="55%" class="stop-b"/><stop offset="86%" class="stop-c"/><stop offset="100%" class="stop-d"/>' +
        "</radialGradient>" +
        '<path id="inscriptionPath" d="M300 300 m-262 0 a262 262 0 1 1 524 0 a262 262 0 1 1 -524 0"/>' +
      "</defs>"
    );
    o.push('<circle class="h-band fade" cx="300" cy="300" r="284"/>');
    o.push('<circle class="h-line draw" cx="300" cy="300" r="296"/>');
    o.push('<circle class="h-line soft draw" cx="300" cy="300" r="284"/>');
    o.push('<circle class="h-line soft draw" cx="300" cy="300" r="254"/>');

    var words = ["Models", "Consistency", "Language Models", "Coding Agents"], txt = "";
    for (var r = 0; r < 2; r++) words.forEach(function (w) { txt += esc(w) + ' <tspan class="h-star">✦</tspan> '; });
    o.push('<g class="inscription"><text class="h-text"><textPath href="#inscriptionPath" textLength="1640" lengthAdjust="spacing">' + txt + "</textPath></text></g>");

    var dots = [];
    for (var i = 0; i < 72; i++) {
      var p = pt(c, c, 246, i * 5);
      dots.push('<circle class="h-dot" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i % 6 === 0 ? 3 : 1.6) + '"/>');
    }
    o.push('<g class="fade">' + dots.join("") + "</g>");

    var ticks = [];
    for (var j = 0; j < 144; j++) {
      var a = j * 2.5, p1 = pt(c, c, j % 6 === 0 ? 210 : 222, a), p2 = pt(c, c, 238, a);
      ticks.push('<line class="h-tick" x1="' + f(p1[0]) + '" y1="' + f(p1[1]) + '" x2="' + f(p2[0]) + '" y2="' + f(p2[1]) + '"/>');
    }
    o.push('<g class="spin">' + ticks.join("") + "</g>");

    o.push('<circle class="h-disc fade" cx="300" cy="300" r="206"/>');
    o.push('<circle class="h-line draw" cx="300" cy="300" r="207"/>');

    var petals = [];
    for (var k = 0; k < 20; k++) {
      var ang = k * 18;
      var a0 = pt(c, c, 172, ang - 6), tip = pt(c, c, 203, ang), a1 = pt(c, c, 172, ang + 6);
      var cA = pt(c, c, 198, ang - 8), cB = pt(c, c, 198, ang + 8);
      petals.push('<path class="h-petal" d="M' + P(a0) + " Q" + P(cA) + " " + P(tip) + " Q" + P(cB) + " " + P(a1) + '"/>');
    }
    o.push('<g class="fade">' + petals.join("") + '<circle class="h-petal" cx="300" cy="300" r="171"/></g>');
    svg.innerHTML = o.join("");
  }

  /* ───────── Plate I: vines, blossoms and whiplash lines for each card ───────── */
  function vineSide() {
    var side = [];
    side.push('<path class="pa-stem" d="M60 800 C 52 700, 140 650, 112 548 S 52 392, 128 312 S 236 196, 196 122 C 178 88, 128 96, 138 130 C 144 150, 170 146, 168 132"/>');
    side.push('<path class="pa-stem sky" d="M116 800 C 126 716, 206 690, 196 600 S 156 470, 226 420 C 266 392, 298 420, 283 446 C 272 464, 250 454, 256 440"/>');
    side.push('<path class="pa-stem" d="M24 800 C 36 702, 14 642, 52 560 S 104 452, 66 380 C 50 350, 20 360, 28 384"/>');
    side.push('<path class="pa-hair" d="M330 800 C 292 700, 372 640, 322 560 S 244 430, 306 356 C 330 330, 360 348, 350 372"/>');
    [
      [100, 600, -130, 34, "pa-leaf"], [124, 520, -40, 30, "pa-leaf"], [84, 450, -150, 30, "pa-leaf light"],
      [150, 330, -30, 28, "pa-leaf"], [200, 206, -62, 26, "pa-leaf light"], [190, 640, -30, 30, "pa-leaf light"],
      [176, 520, -140, 28, "pa-leaf"], [240, 410, -20, 24, "pa-leaf"], [40, 622, -150, 28, "pa-leaf"], [70, 470, -30, 26, "pa-leaf light"],
    ].forEach(function (l) { side.push(leaf(l[0], l[1], l[2], l[3], l[4])); });
    side.push('<g class="bloom">' +
      blossom(168, 132, 11, "pa-petal", "pa-heart") + blossom(256, 440, 9, "pa-petal", "pa-heart") +
      blossom(28, 384, 8, "pa-petal", "pa-heart") + blossom(112, 548, 6, "pa-petal", "pa-heart") + "</g>");
    return side.join("");
  }
  function buildLeafArt() {
    var s = vineSide();
    [].forEach.call(document.querySelectorAll("[data-leaf-art]"), function (svg) {
      svg.innerHTML =
        '<path class="pa-ground" d="M0 1000 V 930 Q 200 880 400 930 V 1000 Z"/>' +
        '<g transform="translate(-8 560) scale(.55)">' + s + "</g>" +
        '<g transform="translate(408 560) scale(-.55 .55)">' + s + "</g>";
    });
  }

  /* ───────── Plate I: the back of a card, a gilt rose on night blue ───────── */
  function buildCardBacks() {
    var o = [], c = [150, 260];
    o.push('<rect class="cb-line" x="14" y="14" width="272" height="492" rx="6"/>');
    o.push('<rect class="cb-soft" x="22" y="22" width="256" height="476" rx="4"/>');
    for (var y = 40; y < 500; y += 26) for (var x = 40; x < 280; x += 26) {
      if (Math.hypot(x - c[0], y - c[1]) > 118) o.push('<path class="cb-star" d="' + star(x + ((y / 26) % 2 ? 13 : 0), y, 2.6, 1, 4) + '"/>');
    }
    o.push('<circle class="cb-line" cx="150" cy="260" r="112"/><circle class="cb-soft" cx="150" cy="260" r="104"/>');
    for (var k = 0; k < 12; k++) {
      var ang = k * 30 - 90, t = pt(150, 260, 96, ang), l = pt(150, 260, 30, ang - 13), r = pt(150, 260, 30, ang + 13);
      var c1 = pt(150, 260, 84, ang - 12), c2 = pt(150, 260, 84, ang + 12);
      o.push('<path class="cb-glass" d="M' + P(l) + " Q" + P(c1) + " " + P(t) + " Q" + P(c2) + " " + P(r) + ' Z"/>');
    }
    o.push('<circle class="cb-sky" cx="150" cy="260" r="26"/><circle class="cb-line" cx="150" cy="260" r="26"/>');
    o.push('<path class="cb-star" d="' + star(150, 260, 14, 5, 8) + '"/>');
    o.push('<path class="cb-line" d="M150 40 V 134 M150 386 V 480"/><path class="cb-star" d="' + star(150, 40, 6, 2, 4) + '"/><path class="cb-star" d="' + star(150, 480, 6, 2, 4) + '"/>');
    var html = o.join("");
    [].forEach.call(document.querySelectorAll("[data-card-back]"), function (svg) { svg.innerHTML = html; });
  }

  /* ───────── Plate I: a gilt pointer walks the research lines ───────── */
  function linePointer() {
    var ol = document.querySelector(".lines-card__list"), ptr = ol && ol.querySelector(".lines__pointer");
    if (!ptr) return;
    var links = [].slice.call(ol.querySelectorAll("a")), i = 0, held = false;
    function point(k) {
      i = k;
      var a = links[k];
      ptr.style.setProperty("--py", f(a.offsetTop + a.offsetHeight / 2 - ptr.offsetHeight / 2) + "px");
      links.forEach(function (l, j) { l.classList.toggle("is-pointed", j === k); });
    }
    links.forEach(function (a, k) {
      a.addEventListener("pointerenter", function () { held = true; point(k); });
      a.addEventListener("focus", function () { held = true; point(k); });
      a.addEventListener("pointerleave", function () { held = false; });
      a.addEventListener("blur", function () { held = false; });
    });
    point(0);
    window.addEventListener("resize", function () { point(i); });
    if (!reduceMotion) setInterval(function () { if (!held && !document.hidden) point((i + 1) % links.length); }, 2600);
  }

  /* ───────── Plate I: a modern Mucha poster — flat blooms, leaves and two whiplash stems ───────── */
  function geoBloom(x, y, r, tone, i) {
    return '<g class="gb" style="--i:' + i + '"><circle class="gb-disc ' + tone + '" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '"/>' +
      '<path class="gb-half" d="M' + f(x - r * .62) + " " + f(y) + " A" + f(r * .62) + " " + f(r * .62) + " 0 0 1 " + f(x + r * .62) + " " + f(y) + 'Z"/>' +
      '<circle class="gb-dot" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .2) + '"/></g>';
  }
  function geoStar(x, y, r, i) { // a five-petal blossom of overlapping discs
    var o = '<g class="gb" style="--i:' + i + '">';
    for (var k = 0; k < 5; k++) { var p = pt(x, y, r * .58, k * 72 - 90); o += '<circle class="gb-petal" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * .5) + '"/>'; }
    return o + '<circle class="gb-dot" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .26) + '"/></g>';
  }
  function geoLeaf(x, y, deg, rx, i, tone) {
    return '<g class="gl" style="--i:' + i + '" transform="translate(' + f(x) + " " + f(y) + ") rotate(" + deg + ')"><ellipse class="gb-leaf' + (tone ? " " + tone : "") + '" cx="' + f(rx) + '" cy="0" rx="' + f(rx) + '" ry="' + f(rx * .38) + '"/></g>';
  }
  function buildPosterArt(svg) {
    if (!svg) return;
    var W = 720, o = [], side = [], n = 0;
    function L(x, y, deg, len, cls) { return '<g class="gl" style="--i:' + (n++ % 9) + '">' + leaf(x, y, deg, len, cls) + "</g>"; }
    function B(x, y, r, tone) { return '<g class="gb" style="--i:' + (n++ % 9) + '">' + blossom(x, y, r, "pa-petal" + (tone ? " " + tone : ""), "pa-heart") + "</g>"; }
    function Bud(x, y, deg) { return '<g class="gb" style="--i:' + (n++ % 9) + '"><path class="pa-bud" transform="translate(' + x + " " + y + ") rotate(" + deg + ')" d="M0 0 C -7 -6, -6 -16, 0 -22 C 6 -16, 7 -6, 0 0Z"/></g>'; }
    function Spark(x, y, r) { return '<path class="pa-spark" style="--i:' + (n++ % 7) + '" d="' + star(x, y, r, r * .28, 4) + '"/>'; }
    o.push('<path class="pa-arch-fill" d="M70 760 V 330 A 290 270 0 0 1 650 330 V 760 Z"/>');
    o.push('<path class="pa-frame" d="M70 760 V 330 A 290 270 0 0 1 650 330 V 760"/>');
    o.push('<circle class="pa-sun" cx="360" cy="330" r="250"/><circle class="pa-sun" cx="360" cy="330" r="272"/>');
    side.push('<path class="pa-stem" d="M118 760 C 96 650, 190 600, 150 500 S 60 360, 120 280 C 140 252, 176 262, 168 290 C 162 310, 140 306, 142 292"/>');
    side.push('<path class="pa-stem sky" d="M176 760 C 168 690, 226 650, 206 590 C 196 560, 222 540, 236 556"/>');
    side.push('<path class="pa-stem" d="M40 760 C 50 690, 20 640, 44 560 S 92 470, 70 410 C 62 390, 44 396, 48 410"/>');
    side.push('<path class="pa-hair" d="M250 760 C 220 680, 280 640, 244 570 S 196 470, 236 420"/>');
    side.push('<path class="pa-hair" d="M290 760 C 270 710, 306 676, 286 630"/>');
    side.push(L(138, 560, -130, 34, "pa-leaf") + L(150, 500, -40, 30, "pa-leaf") + L(112, 430, -150, 30, "pa-leaf light") +
      L(122, 360, -30, 28, "pa-leaf") + L(160, 470, -10, 24, "pa-leaf light") + L(90, 520, -160, 26, "pa-leaf") +
      L(196, 640, -60, 28, "pa-leaf") + L(60, 470, -30, 24, "pa-leaf light") + L(44, 620, -150, 28, "pa-leaf") +
      L(220, 700, -100, 24, "pa-leaf light") + L(100, 660, -20, 26, "pa-leaf") + L(150, 300, -80, 22, "pa-leaf light"));
    side.push(B(142, 292, 14) + B(236, 556, 11, "soft") + B(48, 410, 10, "soft") + B(150, 500, 8) + B(96, 668, 13) +
      B(206, 600, 9, "soft") + B(70, 560, 7) + B(236, 420, 8) + B(170, 710, 10, "soft") + B(30, 720, 11) +
      Bud(118, 352, -20) + Bud(188, 540, 25) + Bud(60, 500, -35) + Bud(260, 650, 15));
    side.push(Spark(110, 240, 7) + Spark(250, 330, 5) + Spark(60, 330, 4) + Spark(280, 520, 4));
    var sd = side.join("");
    o.push('<g class="bloom">' + sd + '</g><g class="bloom" transform="matrix(-1 0 0 1 ' + W + ' 0)">' + sd + "</g>");
    o.push('<rect class="pa-band" x="0" y="736" width="720" height="24"/>');
    for (var x = 12, j = 0; x < W; x += 20, j++) o.push('<circle class="pa-tile' + (j % 3 === 1 ? " sky" : j % 3 === 2 ? " rose" : "") + '" cx="' + x + '" cy="748" r="3.4"/>');
    svg.innerHTML = o.join("");
  }

  function buildGarland(svg) {
    if (!svg) return;
    var o = [], half = [], n = 0;
    function L(x, y, d, l, c) { return '<g class="gl" style="--i:' + (n++ % 9) + '">' + leaf(x, y, d, l, c) + "</g>"; }
    function B(x, y, r, t) { return '<g class="gb" style="--i:' + (n++ % 9) + '">' + blossom(x, y, r, "pa-petal" + (t ? " " + t : ""), "pa-heart") + "</g>"; }
    half.push('<path class="pa-stem" d="M450 52 C 400 30, 360 70, 300 56 S 200 24, 140 48 S 60 70, 20 40"/>');
    half.push('<path class="pa-hair" d="M430 60 C 390 78, 330 76, 290 64"/>');
    half.push(L(390, 44, -150, 18, "pa-leaf") + L(330, 64, 30, 16, "pa-leaf light") + L(262, 44, -160, 18, "pa-leaf") +
      L(200, 34, 20, 15, "pa-leaf light") + L(120, 54, -150, 16, "pa-leaf") + L(70, 60, 40, 14, "pa-leaf light"));
    half.push(B(352, 50, 8) + B(232, 38, 7, "soft") + B(160, 44, 6) + B(96, 58, 7, "soft") + B(22, 40, 6));
    var h = half.join("");
    o.push('<g>' + h + '</g><g transform="matrix(-1 0 0 1 900 0)">' + h + "</g>");
    o.push(B(450, 48, 12));
    o.push('<path class="pa-spark" style="--i:1" d="' + star(450, 18, 6, 1.7, 4) + '"/>');
    svg.innerHTML = o.join("");
  }

  /* ───────── Plate I: the jewelled medallion ───────── */
  function buildMedallion(svg, btn) {
    if (svg) {
      var c = 150, o = [];
      o.push('<circle class="m-ring" cx="150" cy="150" r="117"/>');
      o.push('<circle class="m-ring soft" cx="150" cy="150" r="123"/>');
      for (var i = 0; i < 40; i++) {
        var p = pt(c, c, 131, i * 9);
        o.push('<circle class="m-bead' + (i % 2 ? " sky" : "") + '" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i % 2 ? 2 : 3) + '"/>');
      }
      o.push('<circle class="m-ring soft" cx="150" cy="150" r="139"/>');
      o.push(leaf(150, 14, -160, 30, "m-leaf") + leaf(150, 14, -20, 30, "m-leaf"));
      o.push(blossom(124, 20, 8, "m-petal", "m-bead") + blossom(176, 20, 8, "m-petal", "m-bead") + blossom(150, 12, 12, "m-petal", "m-bead"));
      o.push(leaf(150, 288, 160, 26, "m-leaf") + leaf(150, 288, 20, 26, "m-leaf"));
      o.push('<circle class="m-bead" cx="150" cy="289" r="4"/>');
      svg.innerHTML = o.join("");
    }
    if (btn) {
      btn.addEventListener("click", function () {
        var on = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", on ? "false" : "true");
        btn.setAttribute("aria-label", on ? "Show the portrait in colour" : "Show the portrait as a lithograph");
      });
    }
  }

  /* ───────── Plate II: the arc from models to agents ───────── */
  function bloomSVG(kind) {
    var o = ['<svg viewBox="0 0 104 104" aria-hidden="true">'];
    if (kind === "bud") {
      o.push('<circle class="b-halo soft" cx="52" cy="52" r="40"/>');
      o.push('<path class="b-sepal" d="M52 70 C 40 66, 33 56, 33 46 C 43 50, 50 58, 52 70Z"/><path class="b-sepal" d="M52 70 C 64 66, 71 56, 71 46 C 61 50, 54 58, 52 70Z"/>');
      o.push('<path class="b-petal" d="M52 26 C 40 40, 41 58, 52 66 C 63 58, 64 40, 52 26Z"/>');
    } else if (kind === "half") {
      o.push('<circle class="b-halo soft" cx="52" cy="52" r="44"/><circle class="b-halo" cx="52" cy="52" r="40"/>');
      o.push('<path class="b-sepal" d="M52 74 C 40 72, 30 64, 28 54 C 40 56, 49 64, 52 74Z"/><path class="b-sepal" d="M52 74 C 64 72, 74 64, 76 54 C 64 56, 55 64, 52 74Z"/>');
      o.push('<path class="b-petal sky" d="M52 64 C 36 62, 24 50, 22 36 C 36 38, 48 48, 52 64Z"/><path class="b-petal sky" d="M52 64 C 68 62, 80 50, 82 36 C 68 38, 56 48, 52 64Z"/>');
      o.push('<path class="b-petal" d="M52 64 C 40 50, 42 32, 52 20 C 62 32, 64 50, 52 64Z"/>');
    } else {
      for (var i = 0; i < 24; i++) {
        var a = pt(52, 52, 42, i * 15), b = pt(52, 52, 50, i * 15);
        o.push('<line class="b-ray" x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '"/>');
      }
      o.push('<circle class="b-halo" cx="52" cy="52" r="40"/>');
      for (var k = 0; k < 8; k++) {
        var ang = k * 45 - 90, t = pt(52, 52, 37, ang), l = pt(52, 52, 14, ang - 26), r = pt(52, 52, 14, ang + 26);
        var c1 = pt(52, 52, 34, ang - 22), c2 = pt(52, 52, 34, ang + 22);
        o.push('<path class="b-petal' + (k % 2 ? " sky" : "") + '" d="M' + P(l) + " Q" + P(c1) + " " + P(t) + " Q" + P(c2) + " " + P(r) + ' Z"/>');
      }
      o.push('<circle class="b-heart" cx="52" cy="52" r="8"/>');
    }
    o.push("</svg>");
    return o.join("");
  }
  function buildArc() {
    var vine = document.getElementById("arc-vine");
    if (vine) {
      vine.setAttribute("viewBox", "0 0 1200 104");
      vine.innerHTML =
        '<path class="v-twin" pathLength="1" d="M0 30 C 90 90, 150 60, 200 52 S 320 4, 400 46 S 520 96, 600 52 S 740 6, 820 48 S 940 92, 1000 52 S 1120 10, 1200 64"/>' +
        '<path class="v-main" pathLength="1" d="M0 74 C 100 20, 150 52, 200 52 S 330 98, 400 60 S 520 8, 600 52 S 760 100, 820 56 S 940 16, 1000 52 S 1140 92, 1200 36"/>';
    }
    [].forEach.call(document.querySelectorAll(".arc__bloom"), function (el) { el.innerHTML = bloomSVG(el.getAttribute("data-bloom")); });
    var arc = document.getElementById("arc");
    if (!arc) return;
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { arc.classList.add("is-grown"); io.disconnect(); } });
      }, { threshold: 0.35 });
      io.observe(arc);
    } else arc.classList.add("is-grown");
  }

  /* ───────── Plate III: news ───────── */
  function buildNews() {
    var ol = document.getElementById("news-list");
    if (!ol) return;
    ol.innerHTML = (window.NEWS || []).map(function (n) {
      var d = String(n.date).split(" ");
      return '<li><span class="news__date" aria-label="' + esc(n.date) + '"><b>' + esc(d[0]) + "</b>" + esc(d[1] || "") + '</span><p>' + n.html + "</p></li>";
    }).join("");
  }

  /* ───────── Plate IV: the laurel seal ───────── */
  function sealMarkup(pid) {
    var c = 200, R = 112, o = [];
    o.push('<defs><path id="' + pid + '" d="M200 200 m-166 0 a166 166 0 1 1 332 0 a166 166 0 1 1 -332 0"/></defs>');
    o.push('<circle class="s-ring" cx="200" cy="200" r="196"/><circle class="s-ring soft" cx="200" cy="200" r="190"/>');
    o.push('<circle class="s-ring" cx="200" cy="200" r="150"/><circle class="s-ring soft" cx="200" cy="200" r="144"/>');
    o.push('<text class="s-text"><textPath href="#' + pid + '" textLength="1036" lengthAdjust="spacing">Best Paper Award ✦ ECMFA 2026 ✦ Rennes ✦ LLM4MTLs ✦ </textPath></text>');
    function branch(from, to, dir) {
      var a0 = pt(c, c, R, from), a1 = pt(c, c, R, to);
      var s = '<path class="s-stem" d="M' + P(a0) + " A" + R + " " + R + " 0 0 " + (dir > 0 ? 1 : 0) + " " + P(a1) + '"/>';
      for (var a = from, n = 0; dir > 0 ? a <= to : a >= to; a += dir * 13, n++) {
        var p = pt(c, c, R, a), tangent = a + dir * 90;
        s += leaf(p[0], p[1], tangent - 34, 24, "s-leaf" + (n % 2 ? " hi" : ""));
        s += leaf(p[0], p[1], tangent + 34, 24, "s-leaf" + (n % 2 ? "" : " hi"));
      }
      return s;
    }
    o.push(branch(102, 246, 1));
    o.push(branch(78, -66, -1));
    o.push('<circle class="s-ring" cx="200" cy="186" r="44"/>');
    o.push('<path class="s-star" d="' + star(200, 186, 34, 11, 8) + '"/>');
    o.push('<text class="s-year" x="200" y="266" text-anchor="middle">MMXXVI</text>');
    return o.join("");
  }
  function buildSeal(svg) { if (svg) svg.innerHTML = sealMarkup("sealPath"); }

  /* ───────── Plate I: a perforated postage stamp carrying the seal ───────── */
  function buildStamp(svg) {
    if (!svg) return;
    var W = 240, H = 290, r = 6, step = 16, holes = "";
    for (var x = step / 2; x < W; x += step) holes += '<circle cx="' + x + '" cy="0" r="' + r + '"/><circle cx="' + x + '" cy="' + H + '" r="' + r + '"/>';
    for (var y = step / 2; y < H; y += step) holes += '<circle cx="0" cy="' + y + '" r="' + r + '"/><circle cx="' + W + '" cy="' + y + '" r="' + r + '"/>';
    svg.innerHTML =
      '<defs><mask id="perf"><rect width="' + W + '" height="' + H + '" fill="#fff"/><g fill="#000">' + holes + "</g></mask></defs>" +
      '<rect class="st-paper" width="' + W + '" height="' + H + '" mask="url(#perf)"/>' +
      '<rect class="st-frame" x="16" y="16" width="' + (W - 32) + '" height="' + (H - 32) + '"/>' +
      '<g transform="translate(30 26) scale(.45)">' + sealMarkup("stampPath") + "</g>" +
      '<text class="st-text" x="120" y="236" text-anchor="middle" font-size="15">Best Paper</text>' +
      '<text class="st-small" x="120" y="258" text-anchor="middle" font-size="13">ECMFA 2026</text>';
  }

  /* ───────── collage: blossom stickers and torn paper edges ───────── */
  function buildStickers() {
    [].forEach.call(document.querySelectorAll("[data-sticker]"), function (el) {
      var inner = bloomSVG(el.getAttribute("data-sticker")).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
      el.innerHTML = '<circle class="b-halo" cx="52" cy="52" r="50" style="fill: var(--paper-hi); stroke: none"/>' + inner;
    });
  }
  /* the poster as an arched window: round top, a cream frame with a keystone, and a sill (redrawn on resize) */
  function archTear(el, rnd) {
    for (var i = 0; i <= 44; i++) rnd(); /* keep the other torn edges as they were */
    var sheet = el.parentNode, NS = "http://www.w3.org/2000/svg";
    var frame = document.createElementNS(NS, "svg");
    frame.setAttribute("class", "window-frame"); frame.setAttribute("aria-hidden", "true");
    sheet.appendChild(frame);
    function draw() {
      var w = sheet.offsetWidth, h = sheet.offsetHeight;
      if (!w || !h) return;
      var H = h - 10, R = Math.min(w / 2, H * .6), rx = w / 2, c = w / 2;
      function arch(i) { return "M" + f(i) + " " + f(H) + " L" + f(i) + " " + f(R) + " A" + f(rx - i) + " " + f(R - i) + " 0 0 1 " + f(w - i) + " " + f(R) + " L" + f(w - i) + " " + f(H); }
      el.style.clipPath = "path('M0 " + f(H) + " L0 " + f(R) + " A" + f(rx) + " " + f(R) + " 0 0 1 " + f(w) + " " + f(R) + " L" + f(w) + " " + f(H) + " Z')";
      frame.setAttribute("viewBox", "0 0 " + f(w) + " " + f(h));
      /* the old poster's band of alternating beads, now on the front of the sill */
      var tiles = "";
      for (var x = -6, j = 0; x < w + 10; x += 20, j++) tiles += '<circle class="pa-tile' + (j % 3 === 1 ? " sky" : j % 3 === 2 ? " rose" : "") + '" cx="' + f(x) + '" cy="' + f(H + 11) + '" r="3.4"/>';
      frame.innerHTML =
        '<path class="wf-wood" d="' + arch(0) + '"/>' +
        '<path class="wf-gilt" d="' + arch(9) + '"/><path class="wf-gilt soft" d="' + arch(-8) + '"/>' +
        '<path class="wf-key" d="M' + f(c - 16) + " -12 L" + f(c + 16) + " -12 L" + f(c + 11) + " 18 L" + f(c - 11) + ' 18 Z"/>' +
        '<path class="wf-star" d="' + star(c, 3, 7, 2.1, 4) + '"/>' +
        '<rect class="wf-shade" x="-12" y="' + f(H + 18) + '" width="' + f(w + 24) + '" height="8" rx="4"/>' +
        '<rect class="pa-band" x="-16" y="' + f(H + 2) + '" width="' + f(w + 32) + '" height="18" rx="2"/>' + tiles +
        '<rect class="wf-sill" x="-20" y="' + f(H - 6) + '" width="' + f(w + 40) + '" height="9" rx="3"/>' +
        '<path class="wf-gilt" d="M-18 ' + f(H - 3) + " H" + f(w + 18) + '"/>';
    }
    draw();
    window.addEventListener("resize", draw);
  }

  /* more leaves and blossoms along the poster's gilt vines; everything then grows in from the ground up */
  function growVines() {
    [].forEach.call(document.querySelectorAll(".poster-art, .spill"), function (svg) {
      var vb = svg.viewBox && svg.viewBox.baseVal, H = vb && vb.height ? vb.height : 760, n = 0, spill = svg.classList.contains("spill");
      [].forEach.call(svg.querySelectorAll(".pa-stem, .pa-hair, .pa-whip"), function (p) {
        var len = p.getTotalLength(), dur = 3 + len / 700, d0 = .2 + (n++ % 4) * .18;
        p.style.setProperty("--len", f(len)); p.style.setProperty("--dur", f(dur) + "s"); p.style.setProperty("--d", f(d0) + "s");
        p.classList.add("gx-stem");
        if (!p.classList.contains("pa-stem") || p.classList.contains("sky") || spill) return;
        var out = "", side = 1;
        for (var at = 30; at < len - 20; at += 34) {
          var a = p.getPointAtLength(at), b = p.getPointAtLength(Math.min(len, at + 2));
          var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, d = d0 + (at / len) * dur, k = Math.round(at / 34);
          side = -side;
          out += '<g transform="translate(' + f(a.x) + " " + f(a.y) + ") rotate(" + f(ang + side * 55) + ')"><path class="pa-leaf' + (side > 0 ? " light" : "") + ' gx-leaf" style="--d:' + f(d) + 's" d="M0 0 C6 -6,15 -6,21 0 C15 6,6 6,0 0Z"/></g>';
          if (k % 3 === 0) {
            var rad = ang * Math.PI / 180, nx = -Math.sin(rad) * side * 13, ny = Math.cos(rad) * side * 13;
            out += '<g transform="translate(' + f(a.x + nx) + " " + f(a.y + ny) + ')"><g class="gx-bloom" style="--d:' + f(d + .35) + 's">' +
              blossom(0, 0, 6 + (Math.round(at) % 5), "pa-petal" + (k % 2 ? " soft" : ""), "pa-heart") + "</g></g>";
          }
        }
        p.insertAdjacentHTML("afterend", out);
      });
      [].forEach.call(svg.querySelectorAll(".gb, .gl"), function (g) {
        var bb = g.getBBox(), t = Math.max(0, 1 - (bb.y + bb.height / 2) / H), bl = g.classList.contains("gb");
        g.style.setProperty("--d", f(.4 + t * 4 + (bl ? .35 : 0)) + "s");
      });
    });
    document.documentElement.classList.add("gx-on");
  }

  /* vines that grow out past the poster's edge */
  function buildSpill() {
    var sheet = document.querySelector(".sheet--sky");
    if (!sheet) return;
    var n = 0;
    function L(x, y, d, l, c) { return '<g class="gl" style="--i:' + (n++ % 9) + '">' + leaf(x, y, d, l, c) + "</g>"; }
    function B(x, y, r, t) { return '<g class="gb" style="--i:' + (n++ % 9) + '">' + blossom(x, y, r, "pa-petal" + (t ? " " + t : ""), "pa-heart") + "</g>"; }
    var right = '<svg class="spill spill--r" viewBox="0 0 220 240" aria-hidden="true">' +
      '<path class="pa-stem" d="M4 200 C 40 190, 60 150, 50 120 S 70 60, 120 58 C 150 57, 168 80, 156 98 C 148 110, 132 104, 136 94"/>' +
      '<path class="pa-hair" d="M10 214 C 60 214, 90 196, 110 170 S 160 150, 190 160"/>' +
      L(50, 126, -150, 26, "pa-leaf") + L(62, 92, -30, 22, "pa-leaf light") + L(96, 62, -100, 22, "pa-leaf") + L(150, 158, -20, 20, "pa-leaf light") + L(34, 178, 30, 22, "pa-leaf") +
      B(136, 94, 12) + B(190, 160, 9, "soft") + B(84, 66, 7, "soft") + "</svg>";
    var tl = '<svg class="spill spill--tl" viewBox="0 0 200 240" aria-hidden="true">' +
      '<path class="pa-stem" d="M132 240 C 128 214, 112 186, 96 160 C 82 136, 64 112, 46 94 C 30 78, 16 62, 22 48 C 27 37, 42 38, 40 50"/>' +
      '<path class="pa-stem" d="M78 128 C 92 100, 118 78, 150 66 C 170 59, 186 60, 190 70"/>' +
      '<path class="pa-hair" d="M104 172 C 92 150, 80 140, 66 136"/>' +
      L(98, 164, 200, 20, "pa-leaf") + L(64, 114, 150, 20, "pa-leaf light") + L(40, 86, 220, 18, "pa-leaf") + L(122, 84, 230, 18, "pa-leaf light") + L(160, 64, 160, 16, "pa-leaf") + L(24, 60, 120, 16, "pa-leaf light") +
      B(40, 50, 10) + B(190, 70, 8, "soft") + B(66, 136, 6, "soft") +
      '<path class="pa-spark" d="' + star(14, 22, 5, 1.5, 4) + '"/><path class="pa-spark" d="' + star(74, 30, 6, 1.7, 4) + '"/><path class="pa-spark" d="' + star(118, 40, 3.5, 1, 4) + '"/>' +
      "</svg>";
    /* a long vine that reaches from the window towards the cards on the right, slipping behind them */
    var reach = '<svg class="spill spill--reach" viewBox="0 0 320 200" aria-hidden="true">' +
      '<path class="pa-stem" d="M0 132 C 36 112, 58 72, 104 78 S 170 122, 214 96 S 268 36, 312 46 C 324 49, 322 66, 308 64"/>' +
      '<path class="pa-hair" d="M10 146 C 60 150, 110 132, 150 118 S 220 116, 262 132"/>' +
      L(30, 118, -40, 20, "pa-leaf") + L(70, 84, -150, 22, "pa-leaf light") + L(122, 84, 20, 20, "pa-leaf") + L(168, 112, -130, 20, "pa-leaf light") +
      L(214, 96, -60, 20, "pa-leaf") + L(256, 54, -170, 18, "pa-leaf light") + L(290, 42, -20, 16, "pa-leaf") + L(236, 128, 30, 16, "pa-leaf light") +
      B(104, 78, 9) + B(190, 110, 7, "soft") + B(250, 62, 8) + B(308, 64, 10) + B(150, 118, 6, "soft") + B(262, 132, 7, "soft") + "</svg>";
    sheet.insertAdjacentHTML("beforeend", right + tl + reach);
  }

  function tear() {
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    [].forEach.call(document.querySelectorAll("[data-torn]"), function (el) {
      var m = el.getAttribute("data-torn");
      if (m === "arch") { archTear(el, rnd); return; }
      var T = m === "all" || m === "y" || m === "top", B = m === "all" || m === "y" || m === "bottom";
      var L = m === "all" || m === "x", R = m === "all" || m === "x";
      var amp = 6, pts = [], i, n = 44, k = 12;
      for (i = 0; i <= n; i++) pts.push(f((i / n) * 100) + "% " + (T ? f(rnd() * amp) : 0) + "px");
      for (i = 1; i < k; i++) pts.push((R ? "calc(100% - " + f(rnd() * amp) + "px)" : "100%") + " " + f((i / k) * 100) + "%");
      for (i = n; i >= 0; i--) pts.push(f((i / n) * 100) + "% " + (B ? "calc(100% - " + f(rnd() * amp) + "px)" : "100%"));
      for (i = k - 1; i > 0; i--) pts.push((L ? f(rnd() * amp) + "px" : "0") + " " + f((i / k) * 100) + "%");
      el.style.clipPath = "polygon(" + pts.join(",") + ")";
    });
  }

  /* ───────── tracks ───────── */
  function authorsHTML(p) {
    var list = p.authors.map(function (a) { return a === ME ? '<span class="me">' + esc(a) + "</span>" : esc(a); });
    var s = list.length > 1 ? list.slice(0, -1).join(", ") + (p.etAl ? ", " : " and ") + list[list.length - 1] : list[0];
    if (p.etAl) s += ", et al.";
    return s;
  }
  function bibtex(p) {
    var last = p.authors[0].split(" ").pop().normalize("NFD").replace(/[^\w]/g, "").toLowerCase();
    var word = p.title.split(/[^A-Za-z0-9]+/).filter(function (w) { return w.length > 3; })[0] || "paper";
    var kind = p.type === "journal" ? "article" : p.type === "preprint" ? "misc" : "inproceedings";
    var out = ["@" + kind + "{" + last + p.year + word.toLowerCase() + ","];
    out.push("  title     = {" + p.title + "},");
    out.push("  author    = {" + p.authors.join(" and ") + (p.etAl ? " and others" : "") + "},");
    if (kind === "article") out.push("  journal   = {" + p.venue.replace(/\s+\d+\(\d+\)$/, "") + "},");
    else if (kind === "inproceedings") out.push("  booktitle = {" + p.venue + "},");
    out.push("  year      = {" + p.year + "},");
    var l = p.links || {};
    if (l.doi) out.push("  doi       = {" + l.doi.replace("https://doi.org/", "") + "},");
    if (kind === "misc" && l.arxiv) { out.push("  eprint    = {" + l.arxiv.split("/abs/")[1] + "},"); out.push("  archivePrefix = {arXiv},"); }
    out[out.length - 1] = out[out.length - 1].replace(/,$/, "");
    out.push("}");
    return out.join("\n");
  }
  var AWARD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + star(12, 12, 11, 4.5, 8) + '"/></svg>';
  var uid = 0;
  function trackHTML(p, n, showLine) {
    var id = "bib-" + uid++;
    var links = Object.keys(p.links || {}).map(function (k) { return '<a href="' + esc(p.links[k]) + '">' + (LINK_LABEL[k] || esc(k)) + "</a>"; });
    links.push('<button type="button" class="cite-btn" aria-expanded="false" aria-controls="' + id + '">Cite</button>');
    var line = showLine ? lineById(p.album) : null;
    return (
      '<li class="track" data-key="' + p.key + '">' +
        '<span class="track__no" aria-hidden="true">' + n + "</span>" +
        "<div>" +
          '<p class="track__title">' + esc(p.title) + "</p>" +
          (p.summary ? '<p class="track__summary">' + esc(p.summary) + "</p>" : "") +
          (p.tags && p.tags.length ? '<ul class="tags" aria-label="Topics">' + p.tags.map(function (t) { return '<li data-tag="' + esc(t) + '">' + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
          '<p class="track__authors">' + authorsHTML(p) + "</p>" +
          '<p class="track__venue">' +
            (p.award ? '<span class="award">' + AWARD_ICON + esc(p.award) + "</span>" : "") +
            '<span class="badge" data-type="' + p.type + '" title="' + TYPE_LABEL[p.type] + '">' + esc(p.venueShort) + "</span>" +
            "<i>" + esc(p.venue) + "</i>" +
            (p.venueShort.indexOf(String(p.year)) === -1 ? "<span>" + p.year + "</span>" : "") +
            (p.note ? '<span class="track__note">' + esc(p.note) + "</span>" : "") +
            (line ? '<span class="track__note track__line">Research line ' + line.numeral + ", " + esc(line.title) + "</span>" : "") +
          "</p>" +
          '<p class="track__links">' + links.join("") + "</p>" +
          '<div class="bib-wrap" id="' + id + '" hidden><pre class="bib">' + esc(bibtex(p)) + '</pre><button type="button" class="bib-copy">Copy</button></div>' +
        "</div>" +
      "</li>"
    );
  }

  /* ───────── Plate V: the rose window ───────── */
  var rose = document.getElementById("rose");
  var caption = document.getElementById("rose-caption");
  var liner = document.getElementById("liner");
  var active = null;

  function lineCaption(id) {
    var l = lineById(id), n = pubsOf(id).length;
    return l ? "Research line " + l.numeral + ", " + esc(l.title) + "<em>" + n + (n === 1 ? " paper" : " papers") + ". Choose a pane to find one.</em>" : "";
  }

  function buildRose() {
    if (!rose) return;
    var c = 300, o = [];
    o.push(
      "<defs>" +
        '<radialGradient id="glassSheen" cx="50%" cy="28%" r="70%"><stop offset="0%" class="stop-w0"/><stop offset="100%" class="stop-w1"/></radialGradient>' +
        '<linearGradient id="giltGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="stop-g1"/><stop offset="100%" class="stop-g2"/></linearGradient>' +
        // label paths: clockwise from the bottom (left, top, right), and anticlockwise from the top (for the lower sector)
        '<path id="rp-cw" d="M300 562 A262 262 0 1 1 300 38 A262 262 0 1 1 300 562"/>' +
        '<path id="rp-ccw" d="M300 24 A276 276 0 1 0 300 576 A276 276 0 1 0 300 24"/>' +
      "</defs>"
    );
    o.push('<circle class="r-band" cx="300" cy="300" r="290"/>');
    o.push('<circle class="r-frame" cx="300" cy="300" r="296"/><circle class="r-frame soft" cx="300" cy="300" r="290"/>');
    o.push('<circle cx="300" cy="300" r="252" style="fill: var(--night)"/>');

    lines.forEach(function (l, i) {
      var mid = -90 + 90 * i, start = mid - 42, span = 84;
      var list = pubsOf(l.id), n = list.length || 1, w = span / n;
      var g = ['<g class="sector" data-line="' + l.id + '">'];
      list.forEach(function (p, k) {
        var a0 = start + k * w + 1.4, a1 = start + (k + 1) * w - 1.4, am = (a0 + a1) / 2;
        var r0 = 94, rs = 194, r1 = 244;
        var d = "M" + P(pt(c, c, r0, a0)) + " L" + P(pt(c, c, rs, a0)) +
          " Q" + P(pt(c, c, r1 - 8, a0)) + " " + P(pt(c, c, r1, am)) +
          " Q" + P(pt(c, c, r1 - 8, a1)) + " " + P(pt(c, c, rs, a1)) +
          " L" + P(pt(c, c, r0, a1)) + " A" + r0 + " " + r0 + " 0 0 0 " + P(pt(c, c, r0, a0)) + "Z";
        var first = p.authors[0] === ME;
        var label = p.title + ", " + p.venueShort + (p.venueShort.indexOf(String(p.year)) === -1 ? " " + p.year : "") + (p.award ? ", " + p.award : "") + (first ? ", first-authored" : "");
        var jewel = pt(c, c, 152, am);
        g.push(
          '<g class="pane' + (p.award ? " is-award" : "") + '" data-line="' + l.id + '" data-key="' + p.key + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
            '<path class="glass" d="' + d + '"/><path class="r-sheen" d="' + d + '"/><path class="r-lead" d="' + d + '"/>' +
            (p.award ? '<path class="r-jewel" d="' + star(jewel[0], jewel[1], 9, 3.6, 8) + '"/>' : first ? '<circle class="r-jewel" cx="' + f(jewel[0]) + '" cy="' + f(jewel[1]) + '" r="5.5"/>' : "") +
          "</g>"
        );
      });
      var bottom = mid === 90;
      var offset = bottom ? 50 : (((mid - 90 + 720) % 360) / 360) * 100;
      g.push('<text class="r-label" text-anchor="middle" tabindex="0" role="button" data-line="' + l.id + '" aria-label="Open research line ' + l.numeral + ", " + esc(l.title) + '">' +
        '<textPath href="#' + (bottom ? "rp-ccw" : "rp-cw") + '" startOffset="' + f(offset) + '%">' + l.numeral + " ✦ " + esc(l.short) + "</textPath></text>");
      g.push("</g>");
      o.push(g.join(""));
    });

    for (var m = 0; m < 4; m++) {
      var a = -135 + 90 * m, p1 = pt(c, c, 86, a), p2 = pt(c, c, 290, a);
      o.push('<line class="r-mullion" x1="' + f(p1[0]) + '" y1="' + f(p1[1]) + '" x2="' + f(p2[0]) + '" y2="' + f(p2[1]) + '"/>');
    }
    o.push('<circle class="r-frame" cx="300" cy="300" r="252"/>');
    o.push('<circle cx="300" cy="300" r="88" style="fill: var(--night)"/><circle class="r-center" cx="300" cy="300" r="82"/>');
    for (var q = 0; q < 24; q++) {
      var dp = pt(c, c, 70, q * 15);
      o.push('<circle class="r-heart" cx="' + f(dp[0]) + '" cy="' + f(dp[1]) + '" r="' + (q % 2 ? 1.4 : 2.4) + '"/>');
    }
    o.push('<text id="rose-num" x="300" y="314" text-anchor="middle" style="font-family: var(--font-display); font-size: 40px; fill: var(--ink)"></text>');
    rose.innerHTML = o.join("");

    rose.addEventListener("click", function (e) {
      var pane = e.target.closest(".pane");
      if (pane) return openLine(pane.getAttribute("data-line"), pane.getAttribute("data-key"));
      var lab = e.target.closest(".r-label");
      if (lab) openLine(lab.getAttribute("data-line"));
    });
    rose.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var t = e.target.closest(".pane, .r-label");
      if (!t) return;
      e.preventDefault();
      openLine(t.getAttribute("data-line"), t.classList.contains("pane") ? t.getAttribute("data-key") : null);
    });
    function show(e) {
      var pane = e.target.closest && e.target.closest(".pane");
      if (!pane) return;
      var p = pubs.filter(function (x) { return x.key === pane.getAttribute("data-key"); })[0];
      caption.innerHTML = esc(p.title) + "<em>" + esc(p.venueShort) + (p.venueShort.indexOf(String(p.year)) === -1 ? ", " + p.year : "") + (p.award ? ", " + esc(p.award) : "") + "</em>";
    }
    function restore() { caption.innerHTML = lineCaption(active); }
    rose.addEventListener("mouseover", show);
    rose.addEventListener("focusin", show);
    rose.addEventListener("mouseleave", restore);
    rose.addEventListener("focusout", restore);
  }

  (function buildLineIndex() {
    var hint = document.querySelector(".rose__hint");
    if (!hint || !lines.length) return;
    var ul = document.createElement("ul");
    ul.className = "rose__lines"; ul.setAttribute("aria-label", "Research lines");
    ul.innerHTML = lines.map(function (l) {
      return '<li><a href="#publications" data-open-album="' + l.id + '" style="--line-colour: var(--l-' + l.id + ')"><i>' + l.numeral + "</i><span>" + esc(l.title) + "</span><b>" + pubsOf(l.id).length + "</b></a></li>";
    }).join("");
    hint.parentNode.insertBefore(ul, hint);
  })();

  function openLine(id, key) {
    var l = lineById(id);
    if (!l || !liner) return;
    var changed = active !== id;
    active = id;
    if (rose) {
      [].forEach.call(rose.querySelectorAll(".sector"), function (s) { s.classList.toggle("is-active", s.getAttribute("data-line") === id); });
      if (!reduceMotion) {
        var lit = key ? rose.querySelectorAll('.pane[data-key="' + key + '"]') : rose.querySelectorAll('.sector[data-line="' + id + '"] .pane');
        [].forEach.call(lit, function (g) { g.classList.remove("is-flash"); void g.getBoundingClientRect(); g.classList.add("is-flash"); setTimeout(function () { g.classList.remove("is-flash"); }, 900); });
      }
      var num = document.getElementById("rose-num");
      if (num) num.textContent = l.numeral;
    }
    if (caption) caption.innerHTML = lineCaption(id);
    [].forEach.call(document.querySelectorAll(".rose__lines a"), function (a) { a.setAttribute("aria-current", String(a.getAttribute("data-open-album") === id)); });
    if (changed) {
      liner.innerHTML =
        '<header class="liner__head" style="--line-colour: var(--l-' + l.id + ')">' +
          '<span class="liner__num" aria-hidden="true">' + l.numeral + "</span>" +
          "<h3>" + esc(l.title) + "</h3>" +
          "<p>" + esc(l.blurb) + "</p>" +
        "</header>" +
        '<ol class="tracks">' + pubsOf(id).map(function (p, i) { return trackHTML(p, i + 1, false); }).join("") + "</ol>";
      if (!reduceMotion) { liner.classList.remove("is-entering"); void liner.offsetWidth; liner.classList.add("is-entering"); }
    }
    if (key) {
      var li = liner.querySelector('[data-key="' + key + '"]');
      if (li) {
        li.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        li.classList.add("is-lit");
        setTimeout(function () { li.classList.remove("is-lit"); }, 1600);
      }
    }
  }

  /* ───────── by-year view ───────── */
  var filterBox = document.getElementById("filters");
  var yearList = document.getElementById("yearlist");
  var activeType = "all";
  function renderFilters() {
    if (!filterBox) return;
    filterBox.innerHTML = ["all", "journal", "conference", "workshop", "preprint"].map(function (t) {
      var n = t === "all" ? pubs.length : pubs.filter(function (p) { return p.type === t; }).length;
      if (!n) return "";
      return '<button type="button" data-type="' + t + '" aria-pressed="' + (t === activeType) + '">' + (t === "all" ? "All" : TYPE_LABEL[t]) + "<span>" + n + "</span></button>";
    }).join("");
    filterBox.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      activeType = b.getAttribute("data-type");
      [].forEach.call(filterBox.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderYears();
    });
  }
  function renderYears() {
    if (!yearList) return;
    var list = pubs.filter(function (p) { return activeType === "all" || p.type === activeType; });
    var years = {};
    list.forEach(function (p) { (years[p.year] = years[p.year] || []).push(p); });
    var keys = Object.keys(years).sort(function (a, b) { return b - a; });
    yearList.innerHTML = keys.length
      ? keys.map(function (y) {
          return '<section class="year" aria-label="' + y + '"><h3>' + y + '</h3><ol class="tracks">' +
            years[y].map(function (p, i) { return trackHTML(p, i + 1, true); }).join("") + "</ol></section>";
        }).join("")
      : '<p class="empty">No papers of this type yet.</p>';
  }

  /* ───────── view switch ───────── */
  var layout = document.getElementById("rose-layout");
  var byYear = document.getElementById("byyear");
  function setView(v) {
    [].forEach.call(document.querySelectorAll(".view-switch button"), function (b) {
      b.setAttribute("aria-checked", b.getAttribute("data-view") === v ? "true" : "false");
    });
    layout.hidden = v !== "window";
    byYear.hidden = v !== "years";
  }
  var vs = document.querySelector(".view-switch");
  if (vs) {
    vs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setView(b.getAttribute("data-view")); });
    vs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var bs = vs.querySelectorAll("button"), next = document.activeElement === bs[0] ? bs[1] : bs[0];
      next.focus(); setView(next.getAttribute("data-view"));
    });
  }

  /* links elsewhere on the page that open a research line */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-open-album]");
    if (a) { setView("window"); openLine(a.getAttribute("data-open-album")); }
  });

  /* ───────── cite toggles ───────── */
  document.addEventListener("click", function (e) {
    var c = e.target.closest(".cite-btn");
    if (c) {
      var box = document.getElementById(c.getAttribute("aria-controls"));
      var open = c.getAttribute("aria-expanded") === "true";
      c.setAttribute("aria-expanded", open ? "false" : "true");
      box.hidden = open;
      return;
    }
    var cp = e.target.closest(".bib-copy");
    if (cp) {
      var text = cp.previousElementSibling.textContent;
      var done = function () { cp.textContent = "Copied"; setTimeout(function () { cp.textContent = "Copy"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { cp.textContent = "Select and copy"; });
      else cp.textContent = "Select and copy";
    }
  });

  /* ───────── masthead ───────── */
  var mast = document.querySelector(".masthead");
  function onScroll() { mast.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.45); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  window.addEventListener("hashchange", onScroll);
  onScroll();
  var navLinks = [].slice.call(document.querySelectorAll(".masthead nav a"));
  if ("IntersectionObserver" in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "news", "publications", "service"].forEach(function (id) { var s = document.getElementById(id); if (s) nio.observe(s); });
  }

  /* ───────── go ───────── */
  buildHalo(document.getElementById("halo"));
  buildPosterArt(document.getElementById("poster-art"));
  buildLeafArt();
  buildCardBacks();
  buildMedallion(document.getElementById("medallion-ring"), null);
  buildArc();
  buildNews();
  buildSeal(document.getElementById("seal"));
  buildStamp(document.getElementById("stamp"));
  buildStickers();
  tear();
  linePointer();
  buildRose();
  buildGarland(document.getElementById("garland"));
  buildSpill();
  growVines();
  (function latest() {
    var ol = document.getElementById("latest"), news = window.NEWS || [];
    if (!ol) return;
    ol.innerHTML = news.slice(0, 2).map(function (n) { return '<li><span class="latest__date">' + esc(n.date) + "</span><span>" + n.html + "</span></li>"; }).join("");
  })();
  (function petals() {
    var box = document.createElement("div"); box.className = "petals"; box.setAttribute("aria-hidden", "true");
    var h = "";
    for (var i = 0; i < 22; i++) {
      var x = (i * 61 + 7) % 100, s = 9 + (i * 7) % 8, t = 13 + (i * 5) % 10, d = -((i * 3.7) % 20), dr = (i % 2 ? -1 : 1) * (30 + (i * 13) % 50);
      h += '<i style="--x:' + x + "%;--s:" + s + "px;--t:" + t + "s;--d:" + d.toFixed(1) + "s;--drift:" + dr + 'px"></i>';
    }
    box.innerHTML = h; document.body.appendChild(box);
  })();
  openLine(lines[0] && lines[0].id);
  renderFilters();
  renderYears();
  if (location.hash === "#by-year") setView("years");
})();

