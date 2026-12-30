/* ══════════════════════════════════════════════════════════════════
   New Year closure screen.

   While the shop is closed this covers every page with a full-screen
   greeting: fireworks that open as flowers, a 2027 written in sparks, and
   a bouquet for a finale. Outside the dates below it does nothing at all.

   It loads in the <head>, not deferred, so the shop never flashes up
   before the greeting does. It switches itself on and off, including in a
   tab that was already open at midnight.

   To see it at any time, add ?closure=preview to any address.
   To reuse it next year, change START, END, YEAR and the dates in TEXT.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* Midnight in Tirana is 23:00 UTC the evening before (winter time).
     Written in UTC so a visitor abroad sees the change at the same moment. */
  var START = Date.UTC(2026, 11, 30, 23, 0, 0);   // 31 December 2026, 00:00
  var END   = Date.UTC(2027,  0,  3, 23, 0, 0);   //  4 January  2027, 00:00
  var YEAR  = "2027";

  /* Same public number as contactWhatsapp in js/config.js, which has not
     loaded yet when this runs and is not on every page. */
  var WHATSAPP = "355698576569";

  var TEXT = {
    sq: {
      thanks: "Faleminderit të gjithëve për këtë vit.",
      wish: "Gëzuar Vitin e Ri!",
      closed: "Jemi të mbyllur nga 31 dhjetori deri më 3 janar.",
      back: "Hapemi sërish të hënën, më 4 janar.",
      ask: "Na shkruani në WhatsApp"
    },
    en: {
      thanks: "Thank you for this year, everybody.",
      wish: "Happy New Year!",
      closed: "We are closed from 31 December to 3 January.",
      back: "We are back on Monday, 4 January.",
      ask: "Message us on WhatsApp"
    },
    it: {
      thanks: "Grazie a tutti per quest’anno.",
      wish: "Buon Anno!",
      closed: "Siamo chiusi dal 31 dicembre al 3 gennaio.",
      back: "Riapriamo lunedì 4 gennaio.",
      ask: "Scriveteci su WhatsApp"
    }
  };

  var preview = /[?&]closure=preview(&|$)/.test(location.search);
  var root = document.documentElement;
  var shown = false;

  function check() {
    var now = Date.now();
    var closed = preview || (now >= START && now < END);
    if (closed && !shown) open();
    else if (!closed && shown) { location.reload(); return; }
    if (preview) return;
    var next = now < START ? START : now < END ? END : 0;
    /* setTimeout overflows past ~24 days, so far-off dates re-check daily. */
    clearTimeout(check.timer);
    if (next) check.timer = setTimeout(check, Math.min(next - now + 250, 864e5));
  }
  check();
  /* Timers sleep with the phone; look again whenever the page comes back. */
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
  window.addEventListener("pageshow", check);

  /* ── The screen ─────────────────────────────────────────────────── */
  function open() {
    shown = true;

    var css = document.createElement("style");
    css.textContent = [
      "html.pf-closed{overflow:hidden!important;background:#16040b}",
      "html.pf-closed body{visibility:hidden!important;overflow:hidden!important}",
      ".nyc{position:fixed;inset:0;z-index:2147483000;overflow:hidden auto;color:#fff6f1;",
        "background:linear-gradient(180deg,#10030a 0%,#24060f 46%,#4a0d20 80%,#7a1c33 100%);",
        "font-family:var(--font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased}",
      ".nyc canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}",
      ".nyc-in{position:relative;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;",
        "padding:clamp(20px,3.4vw,44px) clamp(20px,5vw,84px) calc(15vh + 12px)}",
      ".nyc-top{display:flex;justify-content:space-between;align-items:center;gap:20px}",
      ".nyc-top img{height:34px;width:auto;filter:brightness(0) invert(1)}",
      ".nyc-lang{display:flex;margin-right:-10px}",
      ".nyc-lang button{min-width:44px;min-height:44px;padding:0 10px;border:0;background:none;cursor:pointer;",
        "font:600 13px/1 var(--font-body,system-ui,sans-serif);color:#fff6f1;opacity:.72}",
      ".nyc-lang button[aria-pressed=true]{opacity:1;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}",
      ".nyc-msg{margin:auto 0;max-width:min(46vw,680px)}",
      ".nyc h1{margin:0;font:700 clamp(34px,4.5vw,74px)/1.08 var(--font-head,Georgia,serif);letter-spacing:-.015em;text-wrap:balance;color:#fff6f1}",
      ".nyc h1 span{display:block}",
      ".nyc h1 .w{color:#ffcf8f;margin-top:.12em}",
      ".nyc p{margin:clamp(18px,2.6vh,30px) 0 0;font-size:clamp(17px,1.35vw,21px);line-height:1.5}",
      ".nyc p span{display:block;text-wrap:balance}.nyc p .b{font-weight:700}",
      ".nyc-wa{display:inline-flex;align-items:center;gap:10px;min-height:50px;margin-top:clamp(20px,3.2vh,34px);padding:0 24px;",
        "border-radius:999px;background:#fff6f1;color:#6e0a20;font-weight:700;font-size:16px;text-decoration:none;transition:background .2s}",
      ".nyc-wa:hover{background:#ffdfb4}.nyc-wa svg{width:20px;height:20px;flex:none}",
      ".nyc a:focus-visible,.nyc button:focus-visible{outline:2px solid #ffcf8f;outline-offset:3px}",
      ".nyc-r{animation:nyc-r 1s cubic-bezier(.16,1,.3,1) both}",
      "@keyframes nyc-r{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}",
      /* Portrait: sky on top, words underneath it. */
      "@media (max-aspect-ratio:1/1){.nyc-msg{max-width:620px;margin:auto 0 0;padding-top:40vh}.nyc h1{font-size:clamp(31px,8.4vw,60px)}.nyc-in{padding-bottom:calc(11vh + 14px)}}",
      "@media (max-height:480px) and (min-aspect-ratio:1/1){.nyc h1{font-size:28px}.nyc p{font-size:15px;margin-top:10px}.nyc-wa{margin-top:12px;min-height:44px}.nyc-in{padding-bottom:20px}}",
      "@media (prefers-reduced-motion:reduce){.nyc-r{animation:none}}"
    ].join("");
    document.head.appendChild(css);
    root.classList.add("pf-closed");

    var el = document.createElement("main");
    el.className = "nyc";
    el.innerHTML =
      '<canvas class="nyc-bg" aria-hidden="true"></canvas><canvas class="nyc-fx" aria-hidden="true"></canvas>' +
      '<div class="nyc-in"><div class="nyc-top"><img src="/assets/amelia-wordmark.png" alt="Amelia Flowers" width="1100" height="336">' +
      '<div class="nyc-lang"><button type="button" data-l="sq" aria-label="Shqip">AL</button>' +
      '<button type="button" data-l="en" aria-label="English">EN</button><button type="button" data-l="it" aria-label="Italiano">IT</button></div></div>' +
      '<div class="nyc-msg"><h1><span class="nyc-r" data-t="thanks"></span><span class="w nyc-r" data-t="wish" style="animation-delay:.25s"></span></h1>' +
      '<p class="nyc-r" style="animation-delay:.5s"><span data-t="closed"></span><span class="b" data-t="back"></span></p>' +
      '<a class="nyc-wa nyc-r" style="animation-delay:.7s" target="_blank" rel="noopener" href="https://wa.me/' + WHATSAPP + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"/></svg>' +
      '<span data-t="ask"></span></a></div></div>';
    root.appendChild(el);

    function say(lang) {
      el.lang = lang;
      el.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = TEXT[lang][n.dataset.t]; });
      el.querySelectorAll("[data-l]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.l === lang); });
    }
    var m = location.pathname.match(/^\/(en|it)(\/|$)/);
    say(m ? m[1] : "sq");
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-l]");
      if (b) say(b.dataset.l);
    });

    /* The shop stays in the document, for search engines, but out of reach.
       The hero clip is 4 MB nobody would see, so it goes before main.js
       (deferred, so later than this) can start downloading it. */
    function seal() {
      if (!document.body) return;
      document.body.inert = true;
      var clip = document.querySelector(".hero-video");
      if (clip) clip.remove();
    }
    if (document.readyState === "loading") document.addEventListener("readystatechange", seal);
    seal();

    show(el);
  }

  /* ── The fireworks ──────────────────────────────────────────────────
     Every spark's position is worked out from its age alone, so frames can
     be skipped, or a single one drawn, without anything drifting. */
  function show(el) {
    var bg = el.querySelector(".nyc-bg"), fx = el.querySelector(".nyc-fx");
    var c = fx.getContext("2d");
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    var TAU = Math.PI * 2, W, H, D, wide, blooms = [], petals = [], digits = [], sprites = {};

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function smooth(v) { v = clamp(v); return v * v * (3 - 2 * v); }

    function sprite(rgb) {
      if (sprites[rgb]) return sprites[rgb];
      var s = document.createElement("canvas"); s.width = s.height = 64;
      var g = s.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, "rgba(255,255,255,1)");
      r.addColorStop(.16, "rgba(" + rgb + ",1)");
      r.addColorStop(.42, "rgba(" + rgb + ",.26)");
      r.addColorStop(1, "rgba(" + rgb + ",0)");
      g.fillStyle = r; g.fillRect(0, 0, 64, 64);
      return (sprites[rgb] = s);
    }

    /* Flowers, drawn as points inside a circle of radius 1. */
    var GOLD = "255,200,110", CREAM = "255,238,214", RED = "255,52,82", PINK = "255,128,160",
        BLUE = "86,140,255", ICE = "176,212,255", MAG = "240,96,214", LILAC = "214,170,255", CORAL = "255,128,84";

    function petal(out, a, from, len, w, n, col, tip) {
      var ca = Math.cos(a), sa = Math.sin(a);
      for (var i = 0; i <= n; i++) for (var s = -1; s <= 1; s += 2) {
        var t = i / n, u = from + len * t, v = s * w * Math.sin(Math.PI * Math.pow(t, .8));
        out.push([ca * u - sa * v, sa * u + ca * v, t > .72 && tip ? tip : col]);
      }
    }
    function heart(out, r, n, col) {
      for (var i = 0; i < n; i++) {
        var q = r * Math.sqrt((i + .5) / n), a = i * 2.39996;
        out.push([q * Math.cos(a), q * Math.sin(a), col]);
      }
    }
    var FLOWERS = {
      rose: function (a, b) {
        var o = [], rings = [[.16, 3, 14], [.36, 4, 28], [.58, 5, 44], [.8, 5, 60], [1, 6, 76]];
        rings.forEach(function (g, j) {
          for (var i = 0; i < g[2]; i++) {
            var th = i / g[2] * TAU, r = g[0] * (.8 + .2 * Math.abs(Math.sin(g[1] * th / 2 + j * 1.1)));
            o.push([r * Math.cos(th), r * Math.sin(th), j > 2 ? b : a]);
          }
        });
        return o;
      },
      daisy: function (a, b) {
        var o = [], i;
        for (i = 0; i < 13; i++) petal(o, i / 13 * TAU, .26, .74, .115, 8, a, b);
        heart(o, .2, 26, GOLD);
        return o;
      },
      dahlia: function (a, b) {
        var o = [], i;
        for (i = 0; i < 12; i++) petal(o, i / 12 * TAU, .5, .5, .12, 5, b, CREAM);
        for (i = 0; i < 9; i++) petal(o, i / 9 * TAU + .2, .22, .44, .1, 5, a);
        heart(o, .15, 14, GOLD);
        return o;
      },
      orchid: function (a, b) {
        var o = [];
        [-90, 35, 145].forEach(function (d) { petal(o, d * Math.PI / 180, .1, .88, .19, 14, b); });
        [-14, 194].forEach(function (d) { petal(o, d * Math.PI / 180, .06, .94, .36, 20, a, b); });
        petal(o, Math.PI / 2, .02, .46, .15, 9, GOLD);
        return o;
      },
      /* The tulip from the logo, seen from the side. */
      tulip: function (a, b) {
        var o = [], base = .85, i, s, t;
        for (i = 0; i <= 26; i++) for (s = -1; s <= 1; s += 2) {
          t = i / 26;
          o.push([s * .36 * Math.sin(Math.PI * Math.pow(t, .72)), base - 1.72 * t, b]);
          o.push([s * (.62 * Math.pow(Math.sin(Math.PI * Math.pow(t, .62) * .82), .8) + .06 * t), base - 1.55 * t, a]);
        }
        for (i = 0; i < 12; i++) o.push([0, base - .3 - i * .085, a]);
        return o;
      }
    };
    var KINDS = [["rose", RED, PINK], ["tulip", RED, CORAL], ["daisy", CREAM, CREAM], ["rose", BLUE, ICE],
                 ["orchid", MAG, LILAC], ["dahlia", CORAL, GOLD], ["tulip", PINK, CREAM], ["rose", PINK, CREAM]];

    var RISE = 1.15;
    function bloom(o) {
      var k = KINDS[o.kind % KINDS.length], side = k[0] === "tulip";
      var tilt = side ? rnd(-.12, .12) : rnd(0, TAU), sq = side || k[0] === "orchid" ? 1 : rnd(.78, .96);
      if (k[0] === "orchid") tilt = rnd(-.2, .2);
      if (o.lean !== undefined && (side || k[0] === "orchid")) tilt = o.lean;
      var ct = Math.cos(tilt), st = Math.sin(tilt);
      o.pts = FLOWERS[k[0]](k[1], k[2]).map(function (p) {
        return { x: p[0] * ct - p[1] * st, y: (p[0] * st + p[1] * ct) * sq, s: sprite(p[2]),
                 z: rnd(.8, 1.25), f: rnd(.5, 1.3), w: rnd(0, TAU), l: rnd(.8, 1) };
      });
      o.glow = sprite(k[1]);
      /* Where the stem meets the flower. */
      var dx = o.mx - o.x, dy = (o.sy + o.y) / 2 - o.y, far = Math.hypot(dx, dy) || 1, gap = o.r * (k[0] === "orchid" ? .3 : .93);
      o.jx = side ? o.x - st * o.r * .85 : o.x + dx / far * gap;
      o.jy = side ? o.y + ct * o.r * .85 : o.y + dy / far * gap;
      o.hold = o.hold || 1.5;
      blooms.push(o);
    }

    /* A quadratic curve from the ground to the flower. */
    function stemAt(o, t, out) {
      var u = 1 - t, mx = o.mx, my = (o.sy + o.jy) / 2;
      out[0] = u * u * o.sx + 2 * u * t * mx + t * t * o.jx;
      out[1] = u * u * o.sy + 2 * u * t * my + t * t * o.jy;
      return out;
    }
    function dot(s, x, y, size, a) {
      c.globalAlpha = a; c.drawImage(s, x - size / 2, y - size / 2, size, size);
    }

    function drawBloom(o, now) {
      var t = now - o.at, p = [0, 0], q = [0, 0], i;
      if (t < 0) return true;
      var life = o.hold + 2.4, age = t - RISE;
      if (age > life) return false;
      var head = age < 0 ? 1 - Math.pow(1 - t / RISE, 2.2) : 1;
      var gone = 1 - smooth((age - o.hold * .8) / 1.7);

      /* The stem, brightest at the flower, dissolving towards the ground. */
      var from = o.full ? 0 : Math.max(0, head - (wide ? .5 : .24)), N = 22;
      c.lineCap = "butt";
      for (i = 0; i < N; i++) {
        var a = from + (head - from) * i / N, b = from + (head - from) * (i + 1) / N;
        stemAt(o, a, p); stemAt(o, b, q);
        c.globalAlpha = gone * (o.full ? .75 : .8 * Math.pow((i + 1) / N, 1.4));
        c.strokeStyle = age < 0 && i > N - 7 ? "rgb(255,214,140)" : "rgb(126,190,110)";
        c.lineWidth = o.r * .014 + 1;
        c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      }
      if (age < 0) {
        stemAt(o, head, p);
        dot(sprite(GOLD), p[0], p[1], 26, 1);
        for (i = 0; i < 9; i++) {
          stemAt(o, Math.max(0, head - i * .022), q);
          dot(sprite(GOLD), q[0] + Math.sin(i * 7 + t * 40) * i * .8, q[1] + i * 2, 9 - i * .6, .7 - i * .07);
        }
        return true;
      }

      /* Leaves unfold from the stem as the flower opens. */
      var lg = smooth(age / 1.1) * o.r * .62;
      if (!o.bare) for (i = -1; i <= 1; i += 2) {
        var at = (wide || o.full ? .8 : .92) - (i < 0 ? 0 : wide || o.full ? .08 : .03);
        stemAt(o, at, p); stemAt(o, at + .04, q);
        var dir = Math.atan2(q[1] - p[1], q[0] - p[0]) + i * .62, cx = Math.cos(dir), sy = Math.sin(dir);
        c.globalAlpha = gone * .5; c.fillStyle = "rgb(96,160,92)";
        c.beginPath(); c.moveTo(p[0], p[1]);
        c.quadraticCurveTo(p[0] + cx * lg * .5 - sy * lg * .2, p[1] + sy * lg * .5 + cx * lg * .2, p[0] + cx * lg, p[1] + sy * lg);
        c.quadraticCurveTo(p[0] + cx * lg * .5 + sy * lg * .2, p[1] + sy * lg * .5 - cx * lg * .2, p[0], p[1]);
        c.fill();
      }

      /* Light on the sky. */
      dot(o.glow, o.x, o.y, o.r * 6, .3 * Math.exp(-age * 1.5) + .1 * gone);

      var e = 1 - Math.exp(-age * 3.4), e0 = 1 - Math.exp(-Math.max(0, age - .07) * 3.4);
      var fall = Math.max(0, age - o.hold), R = o.r, size = Math.max(5.5, R * .1);
      for (i = 0; i < o.pts.length; i++) {
        var s = o.pts[i];
        var al = (1 - smooth(fall / (2.3 * s.l))) * (.78 + .22 * Math.sin(now * 9 * s.f + s.w));
        if (al <= .01) continue;
        var dy = fall * fall * 26 * s.f, dx = Math.sin(fall * 2 + s.w) * fall * 7;
        var x = o.x + s.x * R * (e + fall * .05) + dx, y = o.y + s.y * R * (e + fall * .05) + dy;
        if (age < .7) {                                   /* streaks while it bursts */
          dot(s.s, o.x + s.x * R * e0, o.y + s.y * R * e0, size * .8, al * .4);
          dot(s.s, o.x + s.x * R * (e + e0) / 2, o.y + s.y * R * (e + e0) / 2, size * .9, al * .6);
        }
        dot(s.s, x, y, size * s.z, al);
      }
      return true;
    }

    /* The year, sampled from the headline typeface. */
    function makeDigits() {
      var z = sky(), w = Math.round(Math.min(z.x1 - z.x0, H * .95)), h = Math.round(w * .5);
      var s = document.createElement("canvas"); s.width = w; s.height = h;
      var g = s.getContext("2d", { willReadFrequently: true });
      var fs = w * .42;
      g.font = '700 ' + fs + 'px "Playfair Display","Times New Roman",serif';
      fs *= w * .96 / g.measureText(YEAR).width;
      g.font = '700 ' + fs + 'px "Playfair Display","Times New Roman",serif';
      g.textAlign = "center"; g.textBaseline = "alphabetic";
      var m = g.measureText(YEAR), asc = m.actualBoundingBoxAscent, des = m.actualBoundingBoxDescent;
      g.fillText(YEAR, w / 2, (h + asc - des) / 2);
      var d = g.getImageData(0, 0, w, h).data, step = Math.max(4, w / 92), all = [];
      for (var y = 0; y < h; y += step) for (var x = 0; x < w; x += step) {
        var X = Math.round(x), Y = Math.round(y);
        if (X < w && Y < h && d[(Y * w + X) * 4 + 3] > 120) all.push([X - w / 2 + rnd(-.8, .8), Y - h / 2 + rnd(-.8, .8)]);
      }
      var cols = [GOLD, GOLD, CREAM, CORAL, PINK];
      digits = all.map(function (p) {
        return { x: p[0], y: p[1], s: sprite(cols[Math.random() * cols.length | 0]), f: rnd(.6, 1.4), w: rnd(0, TAU), d: rnd(0, .25), z: rnd(.8, 1.3) };
      });
      digits.size = step * 2;
      digits.cx = (z.x0 + z.x1) / 2; digits.cy = wide ? H * .36 : (z.y0 + z.y1) / 2;
    }
    var YEAR_FOR = 5.6;
    function drawYear(t) {
      var cx = digits.cx, cy = digits.cy, i;
      if (t < 0 || t > YEAR_FOR + 2.6) return;
      if (t < 1) {
        var h = 1 - Math.pow(1 - t, 2.2);
        for (i = 0; i < 16; i++) dot(sprite(GOLD), cx + Math.sin(i * 5 + t * 50) * i * .5, H + (cy - H) * Math.max(0, h - i * .013), 28 - i * 1.4, 1 - i / 16);
        return;
      }
      t -= 1;
      dot(sprite(GOLD), cx, cy, Math.min(W, H) * 1.5, .34 * Math.exp(-t * 1.8) + .07 * (1 - smooth((t - YEAR_FOR + 1) / 2)));
      for (i = 0; i < digits.length; i++) {
        var p = digits[i], a = Math.max(0, t - p.d), e = 1 - Math.exp(-a * 4), f = Math.max(0, t - (YEAR_FOR - 1) - p.d * 2);
        var al = (1 - smooth(f / 1.9)) * (.72 + .28 * Math.sin(t * 6 * p.f + p.w));
        if (al <= .01) continue;
        var x = cx + p.x * e + Math.sin(f * 2 + p.w) * f * 12, y = cy + p.y * e + f * f * 34 * p.f;
        dot(p.s, x, y, digits.size * p.z, al);
      }
    }

    /* Where flowers may open: beside the words, or above them. */
    function sky() {
      return wide ? { x0: W * .54, x1: W * .95, y0: H * .16, y1: H * .56 }
                  : { x0: W * .1, x1: W * .9, y0: H * .13, y1: H * .34 };
    }
    function unit() { return wide ? Math.min(W * .4, H) : Math.min(W, H * .5); }

    /* One round of the show, in seconds: the year, a garden, a bouquet. */
    var ROUND = 27, recent = [], turn = 0;
    function garden(at) {
      var z = sky(), best, far = -1, u = unit(), r = u * rnd(.13, .2);
      for (var i = 0; i < 10; i++) {
        var x = rnd(z.x0 + r, z.x1 - r), y = rnd(z.y0 + r * .6, z.y1), near = 1e9;
        recent.forEach(function (q) { near = Math.min(near, Math.hypot(q[0] - x, q[1] - y)); });
        if (near > far) { far = near; best = [x, y]; }
      }
      recent.push(best); if (recent.length > 3) recent.shift();
      var sx = best[0] + rnd(-.12, .12) * u;
      bloom({ kind: turn++, at: at, x: best[0], y: best[1], r: r, sx: sx, sy: H * .93, mx: sx + rnd(-.1, .1) * u });
    }
    var tie = null;
    function bouquet(at) {
      var z = sky(), u = unit(), cx = (z.x0 + z.x1) / 2, ty = wide ? H * .78 : H * .43, len = wide ? u * .56 : H * .25;
      /* angle, distance, size, kind: outer flowers first so the middle sits on top */
      [[-52, .8, .1, 2], [52, .8, .1, 5], [-31, 1.02, .125, 4], [31, 1.02, .125, 3],
       [-15, .66, .125, 6], [17, .68, .125, 7], [0, 1.08, .15, 1]].forEach(function (f, i) {
        var a = f[0] * Math.PI / 180, x = cx + Math.sin(a) * len * f[1], y = ty - Math.cos(a) * len * f[1];
        bloom({ kind: f[3], at: at + i * .28, x: x, y: y, r: u * f[2], sx: cx, sy: ty, mx: cx + Math.sin(a) * len * f[1] * .32,
                full: true, bare: i > 3, lean: a * .7, hold: 5.2 - i * .28 });
      });
      tie = { at: at, x: cx, y: ty, r: u * .1 };
    }
    /* A gold ribbon, and the cut ends of the stems below it. */
    function drawTie(now) {
      if (!tie) return;
      var t = now - tie.at, g = smooth(t / 1.2) * (1 - smooth((t - 6) / 1.6)), x = tie.x, y = tie.y, r = tie.r, i;
      if (t > 8) { tie = null; return; }
      if (g <= 0) return;
      c.globalAlpha = g * .7; c.strokeStyle = "rgb(126,190,110)"; c.lineWidth = 1.6;
      for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - i * r * .2, y + r * (1.05 - Math.abs(i) * .06) * g); c.stroke(); }
      for (i = 0; i < 74; i++) {
        var a = i / 74 * TAU, k = Math.sin(a), px, py;
        if (i % 74 < 74) {                                 /* two loops */
          px = x + r * 1.05 * Math.cos(a) * g; py = y - r * .62 * Math.sin(2 * a) * .8 * g;
          dot(sprite(GOLD), px, py, 7, g * (.75 + .25 * Math.sin(now * 7 + i)));
        }
        if (i < 32) {                                      /* two tails */
          k = (i >> 1) / 16; var s = i % 2 ? 1 : -1;
          dot(sprite(GOLD), x + s * r * (.62 * k + .1 * Math.sin(k * 6)) * g, y + r * 1.15 * k * g, 6, g * .85);
        }
      }
    }

    /* Loose petals, always drifting down. */
    function makePetals() {
      petals = [];
      for (var i = 0, n = wide ? 30 : 18; i < n; i++)
        petals.push({ x: rnd(0, 1), y: rnd(0, 1), v: rnd(.022, .05), s: rnd(4, 10), w: rnd(0, TAU), c: ["#c4213f", "#e8738d", "#ffd9c7", "#9c0f2e"][i % 4] });
    }
    function drawPetals(now) {
      petals.forEach(function (p) {
        var y = ((p.y + now * p.v) % 1.1 - .05) * H, x = p.x * W + Math.sin(now * .6 + p.w) * 34;
        c.save(); c.translate(x, y); c.rotate(now * .5 + p.w); c.scale(1, .35 + .5 * Math.abs(Math.sin(now * .9 + p.w)));
        c.globalAlpha = .5; c.fillStyle = p.c;
        c.beginPath(); c.moveTo(-p.s, 0); c.quadraticCurveTo(-p.s * .2, -p.s, p.s, 0); c.quadraticCurveTo(-p.s * .2, p.s, -p.s, 0); c.fill();
        c.restore();
      });
    }

    /* The backdrop, painted once: stars, Mount Dajti, and Tirana with its
       clock tower, the Et'hem Bey minaret and the Pyramid. */
    function backdrop() {
      var g = bg.getContext("2d"), i, x, seed = 7;
      function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
      for (i = 0; i < W * H / 5200; i++) {
        g.globalAlpha = .15 + r() * .55; g.fillStyle = "#ffe9dc";
        g.beginPath(); g.arc(r() * W, r() * H * .7, .4 + r() * .8, 0, TAU); g.fill();
      }
      g.globalAlpha = 1;
      var u = Math.min(H * .15, 130), ground = H;
      g.fillStyle = "#3a0a1a"; g.beginPath(); g.moveTo(0, H);
      for (x = 0; x <= W + 8; x += 8) {
        var n = x / Math.max(W, 700);
        g.lineTo(x, H - u * (.62 + .42 * Math.exp(-Math.pow((n - .72) / .2, 2)) + .2 * Math.exp(-Math.pow((n - .3) / .16, 2)) + .035 * Math.sin(n * 31) + .02 * Math.sin(n * 77)));
      }
      g.lineTo(W, H); g.fill();

      g.fillStyle = "#17040c";
      var lit = [];
      for (x = -10; x < W;) {
        var bw = u * (.16 + r() * .26), bh = u * (.2 + r() * .36);
        g.fillRect(x, ground - bh, bw + 1, bh);
        for (var wy = ground - bh + 6; wy < ground - 5; wy += 8) for (var wx = x + 5; wx < x + bw - 4; wx += 7) if (r() < .24) lit.push([wx, wy]);
        x += bw;
      }
      g.fillStyle = "#ffc27a";
      lit.forEach(function (p) { g.globalAlpha = .35 + r() * .5; g.fillRect(p[0], p[1], 2, 3); });
      g.globalAlpha = 1; g.fillStyle = "#17040c";
      var cx = wide ? W * .72 : W * .66, tw = u * .15;
      function poly(p) { g.beginPath(); p.forEach(function (q, j) { g[j ? "lineTo" : "moveTo"](q[0], q[1]); }); g.fill(); }
      /* clock tower */
      g.fillRect(cx, H - u * .92, tw, u * .92); g.fillRect(cx - 2, H - u * .8, tw + 4, 3);
      poly([[cx - 1, H - u * .92], [cx + tw / 2, H - u * 1.18], [cx + tw + 1, H - u * .92]]);
      g.fillStyle = "#ffd9a0"; g.beginPath(); g.arc(cx + tw / 2, H - u * .7, tw * .27, 0, TAU); g.fill(); g.fillStyle = "#17040c";
      /* mosque and minaret */
      var mx = cx - u * .52;
      g.fillRect(mx, H - u * .36, u * .4, u * .36);
      g.beginPath(); g.arc(mx + u * .2, H - u * .36, u * .17, Math.PI, 0); g.fill();
      g.fillRect(mx - u * .05, H - u * .84, u * .055, u * .84); g.fillRect(mx - u * .07, H - u * .66, u * .095, 3);
      poly([[mx - u * .055, H - u * .84], [mx - u * .022, H - u * 1.04], [mx + u * .01, H - u * .84]]);
      /* the Pyramid */
      var px = wide ? W * .24 : W * .2;
      poly([[px - u * .85, H], [px - u * .12, H - u * .56], [px + u * .12, H - u * .56], [px + u * .85, H]]);
      g.strokeStyle = "rgba(255,194,122,.3)"; g.lineWidth = 1;
      for (i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(px + i * u * .04, H - u * .56); g.lineTo(px + i * u * .24, H); g.stroke(); }
    }

    function frame(now) {
      c.setTransform(D, 0, 0, D, 0, 0);
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = "source-over";
      drawPetals(now);
      c.globalCompositeOperation = "lighter";
      blooms = blooms.filter(function (o) { return drawBloom(o, now); });
      drawTie(now);
      c.globalAlpha = 1;
    }

    /* Which round is running, and how much of it has been launched. */
    var clock = 0, last = 0, raf = 0, cue = 0, round = 0;
    function cues() {
      var list = [];
      for (var t = 7; t < 16.2; t += 1.05) list.push([t, garden]);
      list.push([18, bouquet]);
      return list;
    }
    var script = cues();
    function tick(ms) {
      raf = requestAnimationFrame(tick);
      var dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms; clock += dt;
      var t = clock - round * ROUND;
      while (cue < script.length && t >= script[cue][0]) { script[cue][1](clock); cue++; }
      if (t >= ROUND) { round++; cue = 0; t -= ROUND; }
      frame(clock);
      c.globalCompositeOperation = "lighter"; drawYear(t - .3); c.globalAlpha = 1;
    }

    /* Asked for less motion: one finished picture, the bouquet in bloom. */
    function poster() {
      blooms = []; tie = null; bouquet(0); frame(4);
    }
    function start() {
      cancelAnimationFrame(raf);
      if (still.matches) { poster(); return; }
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    function fit() {
      var w = el.clientWidth || innerWidth, h = innerHeight;
      if (w === W && Math.abs(h - H) < 120 && H) return;   /* a phone's address bar sliding away */
      W = w; H = h; wide = W > H; D = Math.min(window.devicePixelRatio || 1, 2);
      [bg, fx].forEach(function (k) { k.width = W * D; k.height = H * D; k.style.height = H + "px"; });
      blooms = []; tie = null; recent = [];
      makePetals(); makeDigits(); backdrop();
      if (still.matches) poster();
    }

    fit(); start();
    window.addEventListener("resize", fit);
    document.addEventListener("visibilitychange", start);
    if (still.addEventListener) still.addEventListener("change", start);
    if (document.fonts && document.fonts.load) {
      var again = function () { document.fonts.load('700 80px "Playfair Display"', YEAR).then(function (f) { if (f.length) makeDigits(); }, function () {}); };
      if (document.readyState === "complete") again(); else window.addEventListener("load", again);
    }
  }
})();
