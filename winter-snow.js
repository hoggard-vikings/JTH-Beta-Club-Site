// Seasonal winter snow for the JTH Beta Club site. Plain JS, no dependencies, independent of the React app.
// Runs Nov 15 - Feb 28 on its own. To force it: add ?snow=on to the URL (?snow=off hides it).
// To turn off for good: set WINTER_SNOW_ENABLED to false, or delete the winter-snow.js <script> tag in index.html.
// This script also switches the festive home hero (festive-hero.jsx) via window.NHS_WINTER.
// It anchors to inert data-snow markers in the page: "logo" (header), "box" (home sign-up box), "footer" (snowman).
(function () {
  'use strict';

  var WINTER_SNOW_ENABLED = true;

  var override = /[?&]snow=(on|off)\b/.exec(window.location.search);
  var now0 = new Date(), month = now0.getMonth(), dayOfMonth = now0.getDate();
  var inSeason = month === 11 || month === 0 || month === 1 || (month === 10 && dayOfMonth >= 15);
  // The festive home hero (festive-hero.jsx) reads this flag, so one switch controls the whole winter theme.
  window.NHS_WINTER = WINTER_SNOW_ENABLED && (override ? override[1] === 'on' : inSeason);
  if (!window.NHS_WINTER) return;

  var NS = 'http://www.w3.org/2000/svg';
  var EDGE = '#b4c1d1';
  var NAVY = '#04294e';
  var YELLOW = '#FFD140';
  var GRAVITY = 100;
  var DRAG = 1.6;
  var FLURRY_EVERY_MS = 10000;

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var smallMQ = window.matchMedia('(max-width: 600px)');
  var motionOK = !reduceMQ.matches;
  var wasSmall = smallMQ.matches;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function randInt(a, b) { return Math.floor(rand(a, b + 1)); }
  function clampV(v) { return Math.max(-700, Math.min(700, v)); }
  // Small seeded generator so a drift keeps the same shape when it is redrawn at a new width.
  function seeded(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var style = document.createElement('style');
  style.textContent =
    '.nhs-snow,.nhs-snow *{pointer-events:none!important}' +
    '@keyframes nhs-wave{0%,100%{transform:rotate(0deg)}50%{transform:rotate(7deg)}}' +
    '.nhs-scarf-tail{transform-box:fill-box;transform-origin:top left;animation:nhs-wave 3.4s ease-in-out infinite}' +
    '@media (prefers-reduced-motion:reduce){.nhs-scarf-tail{animation:none}}' +
    '@media print{.nhs-snow{display:none!important}}';
  document.head.appendChild(style);

  function makeLayer(css) {
    var d = document.createElement('div');
    d.className = 'nhs-snow';
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText = css;
    return d;
  }
  // The header drift lives inside the sticky header so it always moves with it (no drift on mobile scroll).
  // The box drift and snowman live in document coordinates so they scroll natively (and slide under the header).
  // Falling flakes live in viewport coordinates above everything.
  var fixedLayer = makeLayer('position:fixed;inset:0;overflow:hidden;z-index:60;');
  var docLayer = makeLayer('position:absolute;left:0;top:0;width:0;height:0;z-index:40;');
  var headerLayer = makeLayer('position:absolute;left:0;top:0;width:0;height:0;z-index:1;');
  document.body.appendChild(docLayer);
  document.body.appendChild(fixedLayer);

  var flakes = new Set();
  var drifts = { header: null, box: null };
  var snowman = null;
  var logoEl = null, barEl = null, headerEl = null, boxEl = null, footerEl = null;
  var raf = 0, lastT = 0, flurryTimer = 0, gradId = 0;
  var mx = 0, my = 0, mvx = 0, mvy = 0, lastMove = 0;

  // Turn a list of points into a smooth closed outline.
  function smoothPath(pts) {
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length - 1; i++) {
      var mxp = (pts[i][0] + pts[i + 1][0]) / 2, myp = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mxp.toFixed(1) + ',' + myp.toFixed(1);
    }
    var last = pts[pts.length - 1];
    return d + ' L' + last[0].toFixed(1) + ',' + last[1].toFixed(1) + ' Z';
  }

  // A snow drift of width w sitting on an edge at y=0: tops[] is the height above the edge, and the
  // underside drapes a little below the edge with rounded drips (plus icicles on the box).
  function driftGeometry(w, kind, seed) {
    var R = seeded(seed);
    function rr(a, b) { return a + R() * (b - a); }
    // A few big mounds plus small lumps so the top looks pillowy rather than flat.
    var mounds;
    if (kind === 'header') {
      // A snow ledge along the whole header edge: soft rolling mounds (lower on phones) plus small lumps.
      var sc = w < 600 ? 0.65 : 1, count = Math.max(3, Math.round(w / 150));
      mounds = [];
      for (var k = 0; k < count; k++) mounds.push({ c: (k + rr(0.1, 0.9)) / count, s: rr(34, 70) / w, h: rr(5, 11) * sc });
      for (var q = 0; q < Math.round(w / 90); q++) mounds.push({ c: rr(0, 1), s: rr(10, 18) / w, h: rr(1, 2.4) });
    } else {
      mounds = [{ c: rr(0.16, 0.3), s: 0.12, h: rr(9, 13) }, { c: rr(0.6, 0.8), s: 0.09, h: rr(6, 9) }];
      for (var m = 0; m < 6; m++) mounds.push({ c: rr(0.04, 0.96), s: rr(0.025, 0.045), h: rr(1.5, 3.2) });
    }
    var base = kind === 'header' ? 3.4 : rr(3.5, 5);
    var drips = [], icicles = [];
    for (var x = rr(4, 12); x < w - 6; x += rr(12, 26)) {
      var drip = { x: x, d: rr(1.5, kind === 'box' ? 5 : 3.5), hw: rr(3, 5.5) };
      drips.push(drip);
      if (R() < (kind === 'box' ? 0.5 : 0.2)) {
        icicles.push({ x: x, len: kind === 'box' ? rr(8, 16) : rr(6, 11), hw: rr(1.3, 2), top: 1.6 + drip.d - 0.6 });
      }
    }
    var n = Math.max(8, Math.round(w / 3)), tops = [], bottoms = [];
    for (var i = 0; i <= n; i++) {
      var u = i / n, px = u * w;
      var taper = kind === 'header' ? 1 : Math.min(1, px / 7, (w - px) / 7);
      var h = base;
      mounds.forEach(function (m) { h += m.h * Math.exp(-Math.pow((u - m.c) / m.s, 2)); });
      h += (R() - 0.5) * (kind === 'header' ? 0.5 : 1.1);
      tops.push(Math.max(0, h * taper));
      var b = 1.6;
      drips.forEach(function (dp) {
        var t = (px - dp.x) / dp.hw;
        if (Math.abs(t) < 1) b += dp.d * (Math.cos(Math.PI * t) + 1) / 2;
      });
      bottoms.push(Math.max(0, b * taper));
    }
    var outline = tops.map(function (t, k) { return [k / n * w, -t]; })
      .concat(bottoms.map(function (b, k) { return [k / n * w, b]; }).reverse());
    var H = Math.max.apply(null, tops) + 2;
    var D = Math.max.apply(null, bottoms.concat(icicles.map(function (c) { return c.top + c.len; }))) + 2;
    return { d: smoothPath(outline), icicles: icicles, tops: tops, H: H, D: D };
  }

  function renderDrift(dr) {
    var g = driftGeometry(dr.w, dr.kind, dr.seed);
    dr.tops = g.tops;
    dr.H = g.H;
    var id = 'nhs-snow-fill-' + (++gradId);
    dr.el.setAttribute('width', dr.w.toFixed(1));
    dr.el.setAttribute('height', (g.H + g.D).toFixed(1));
    dr.el.setAttribute('viewBox', '0 ' + (-g.H).toFixed(1) + ' ' + dr.w.toFixed(1) + ' ' + (g.H + g.D).toFixed(1));
    var ice = g.icicles.map(function (c) {
      return '<path d="M' + (c.x - c.hw).toFixed(1) + ',' + c.top.toFixed(1) + ' L' + c.x.toFixed(1) + ',' + (c.top + c.len).toFixed(1) +
        ' L' + (c.x + c.hw).toFixed(1) + ',' + c.top.toFixed(1) + ' Z" fill="#eef5fb" stroke="' + EDGE + '" stroke-width="0.6" stroke-linejoin="round"/>';
    }).join('');
    dr.el.innerHTML =
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/>' +
      '<stop offset="0.55" stop-color="#f6f9fc"/><stop offset="1" stop-color="#d9e3ee"/></linearGradient></defs>' + ice +
      '<path d="' + g.d + '" fill="url(#' + id + ')" stroke="' + EDGE + '" stroke-width="1" stroke-linejoin="round"/>';
  }

  function makeDrift(kind, w) {
    var el = document.createElementNS(NS, 'svg');
    el.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 1px 1.6px rgba(25,40,70,.3));';
    var dr = { el: el, kind: kind, w: w, seed: Math.floor(Math.random() * 1e9), ax: 0, x: 0, edge: 0, H: 0, tops: [], cool: 0 };
    renderDrift(dr);
    return dr;
  }

  function removeDrift(key) {
    if (drifts[key]) drifts[key].el.remove();
    drifts[key] = null;
  }

  function topAt(dr, lx) {
    var n = dr.tops.length - 1;
    return dr.tops[Math.max(0, Math.min(n, Math.round(lx / dr.w * n)))];
  }

  function placeDrift(dr) {
    dr.el.style.transform = 'translate(' + dr.x.toFixed(1) + 'px,' + (dr.edge - dr.H).toFixed(1) + 'px)';
  }

  // The home page's "Up next" sticker overlaps the right side of the sign-up box, so the box drift
  // only spans the part of the top edge to the left of it (and is hidden if there is no room).
  function boxDriftWidth(box) {
    var sticker = boxEl && boxEl.previousElementSibling, avail = box.width * 0.7;
    if (sticker && sticker.getBoundingClientRect) {
      var sr = sticker.getBoundingClientRect();
      if (sr.width && sr.bottom > box.top) avail = Math.min(avail, sr.left - box.left - 18);
    }
    return Math.max(0, Math.min(avail, 320));
  }

  // ------------------------------------------------------------- snowman (stands on top of the footer)
  function snowmanSvg() {
    var id = 'nhs-man-fill-' + (++gradId);
    var ball = 'fill="url(#' + id + ')" stroke="' + EDGE + '" stroke-width="1"';
    return '<defs><radialGradient id="' + id + '" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="#ffffff"/>' +
      '<stop offset="0.6" stop-color="#f3f7fb"/><stop offset="1" stop-color="#d3deea"/></radialGradient></defs>' +
      // base mound the snowman sits in
      '<ellipse cx="32" cy="88" rx="30" ry="5" ' + ball + '/>' +
      // twig arms behind the body
      '<g fill="none" stroke="#6b4a2b" stroke-width="1.7" stroke-linecap="round">' +
      '<path d="M17,50 L5,41 M8,43 L4,38 M8,43 L4,45"/><path d="M47,50 L59,41 M56,43 L60,38 M56,43 L60,45"/></g>' +
      '<circle cx="32" cy="71" r="19" ' + ball + '/>' +
      '<circle cx="32" cy="48" r="14" ' + ball + '/>' +
      '<circle cx="32" cy="26" r="11" ' + ball + '/>' +
      // coal buttons
      '<g fill="' + NAVY + '"><circle cx="32" cy="55" r="1.5"/><circle cx="32" cy="62" r="1.6"/><circle cx="32" cy="70" r="1.7"/></g>' +
      // face
      '<g fill="' + NAVY + '"><circle cx="28" cy="23.5" r="1.3"/><circle cx="36.5" cy="23.5" r="1.3"/>' +
      '<circle cx="26.5" cy="29" r="0.8"/><circle cx="29.2" cy="31" r="0.8"/><circle cx="32.2" cy="31.7" r="0.8"/>' +
      '<circle cx="35.2" cy="31" r="0.8"/><circle cx="37.8" cy="29" r="0.8"/></g>' +
      '<path d="M31,26.3 L43,28.4 L31,29.9 Z" fill="#f08a24" stroke="#c96a10" stroke-width="0.5" stroke-linejoin="round"/>' +
      // navy beanie with a yellow band and pom-pom
      '<path d="M21.5,20 C21.5,9.5 42.5,9.5 42.5,20 Z" fill="' + NAVY + '"/>' +
      '<rect x="20.5" y="18" width="23" height="4.2" rx="1.6" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="0.8"/>' +
      '<circle cx="32" cy="10.6" r="2.6" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="0.8"/>' +
      // yellow scarf
      '<path d="M21,35.5 Q32,41 43,35.5 L43.4,39.6 Q32,45 20.6,39.6 Z" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="0.8" stroke-linejoin="round"/>' +
      '<g class="nhs-scarf-tail"><path d="M37,40.6 L43.5,40 L46.5,55 L39.6,56 Z" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="0.8" stroke-linejoin="round"/>' +
      '<path d="M40,46.5 L45,46 M40.7,51 L45.8,50.5" stroke="' + NAVY + '" stroke-width="0.7" fill="none"/></g>';
  }

  function buildSnowman() {
    if (snowman) { snowman.remove(); snowman = null; }
    if (!footerEl) return;
    var el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', '0 0 64 92');
    el.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 1.5px 2px rgba(25,40,70,.3));';
    el.innerHTML = snowmanSvg();
    snowman = el;
    docLayer.appendChild(el);
    layout();
  }

  function rects() {
    return {
      bar: barEl && barEl.getBoundingClientRect(),
      logo: logoEl && logoEl.getBoundingClientRect(),
      hdr: headerEl && headerEl.getBoundingClientRect(),
      box: boxEl && boxEl.getBoundingClientRect(),
      foot: footerEl && footerEl.getBoundingClientRect(),
    };
  }

  function layout() {
    var r = rects();
    var h = drifts.header;
    if (h && r.hdr) {
      // The snow rests on top of the header's bottom border line and drapes over it.
      if (Math.abs(r.hdr.width - h.w) > 0.5) { h.w = r.hdr.width; renderDrift(h); }
      h.x = 0;
      h.edge = r.hdr.height - (parseFloat(getComputedStyle(headerEl).borderBottomWidth) || 0);
      placeDrift(h);
    }
    var b = drifts.box;
    if (b && r.box) {
      var w = boxDriftWidth(r.box);
      if (w < 60) {
        b.el.style.display = 'none';
      } else {
        b.el.style.display = '';
        w += 6;
        if (Math.abs(w - b.w) > 0.5) { b.w = w; renderDrift(b); }
        b.x = r.box.left + window.scrollX - 3;
        b.edge = r.box.top + window.scrollY;
        placeDrift(b);
      }
    }
    if (snowman && r.foot) {
      // Short on phones so it fits the gap above the footer; sits a few px into the footer's top edge.
      var hgt = smallMQ.matches ? 60 : 84, wid = hgt * 64 / 92;
      snowman.setAttribute('width', wid.toFixed(1));
      snowman.setAttribute('height', hgt.toFixed(1));
      var x = r.foot.right + window.scrollX - (smallMQ.matches ? 20 : 64) - wid;
      var y = r.foot.top + window.scrollY - hgt + 5;
      snowman.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    }
  }

  function buildHeader() {
    removeDrift('header');
    if (!logoEl || !barEl) return;
    var dr = makeDrift('header', Math.max(80, headerEl.getBoundingClientRect().width));
    drifts.header = dr;
    headerLayer.appendChild(dr.el);
    layout();
  }

  function buildBox() {
    removeDrift('box');
    if (!boxEl) return;
    var dr = makeDrift('box', Math.max(60, boxDriftWidth(boxEl.getBoundingClientRect())) + 6);
    drifts.box = dr;
    docLayer.appendChild(dr.el);
    layout();
  }

  var ro = new ResizeObserver(layout);
  ro.observe(document.body);

  function refreshAnchors() {
    var logo = document.querySelector('[data-snow="logo"]');
    if (logo !== logoEl) {
      if (logoEl) { ro.unobserve(logoEl); ro.unobserve(barEl); }
      logoEl = logo;
      barEl = logo ? logo.parentElement : null;
      headerEl = logo ? logo.closest('header') : null;
      if (logoEl) { ro.observe(logoEl); ro.observe(barEl); }
      if (headerEl && headerLayer.parentNode !== headerEl) headerEl.appendChild(headerLayer);
      buildHeader();
    }
    var box = document.querySelector('[data-snow="box"]');
    if (box !== boxEl) {
      if (boxEl) { ro.unobserve(boxEl); if (boxEl.previousElementSibling) ro.unobserve(boxEl.previousElementSibling); }
      boxEl = box;
      if (boxEl) { ro.observe(boxEl); if (boxEl.previousElementSibling) ro.observe(boxEl.previousElementSibling); }
      buildBox();
    }
    var foot = document.querySelector('[data-snow="footer"]');
    if (foot !== footerEl) {
      if (footerEl) ro.unobserve(footerEl);
      footerEl = foot;
      if (footerEl) ro.observe(footerEl);
      buildSnowman();
    }
  }

  // Six-armed crystal, drawn twice (soft dark outline under white) so it reads on light and dark backgrounds.
  var ARM = 'M0,0 L0,-5 M0,-3 L-1.5,-4.3 M0,-3 L1.5,-4.3';
  var CRYSTAL = [0, 60, 120, 180, 240, 300].map(function (a) { return '<path transform="rotate(' + a + ')" d="' + ARM + '"/>'; }).join('');

  function makeFlake(size, crystal) {
    var el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', '-6 -6 12 12');
    el.setAttribute('width', size.toFixed(1));
    el.setAttribute('height', size.toFixed(1));
    el.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;transform-origin:50% 50%;will-change:transform,opacity;';
    el.innerHTML = crystal
      ? '<g fill="none" stroke-linecap="round" stroke="rgba(80,100,130,.45)" stroke-width="2.4">' + CRYSTAL + '</g>' +
        '<g fill="none" stroke-linecap="round" stroke="#ffffff" stroke-width="1.2">' + CRYSTAL + '</g>'
      : '<circle r="4.2" fill="#ffffff" stroke="rgba(90,110,140,.5)" stroke-width="0.9"/>';
    var f = {
      el: el, s: size, x: 0, y: 0, vx: 0, vy: 0, a: rand(0, 360), av: rand(-40, 40),
      gravity: GRAVITY, sway: rand(50, 110), omega: rand(0.8, 1.6), phase: rand(0, 6.283),
      time: 0, born: performance.now(), life: 7, fadeAt: 0, opacity: 1, cool: 0,
    };
    flakes.add(f);
    fixedLayer.appendChild(el);
    return f;
  }

  function applyFlake(f) {
    var h = f.s / 2;
    f.el.style.transform = 'translate(' + (f.x - h).toFixed(1) + 'px,' + (f.y - h).toFixed(1) + 'px) rotate(' + f.a.toFixed(1) + 'deg)';
    f.el.style.opacity = Math.max(0, f.opacity).toFixed(2);
  }

  function removeFlake(f) {
    f.el.remove();
    flakes.delete(f);
  }

  // Lifetime and fade use the wall clock, so a slow frame rate can't stretch a flurry into the next one.
  function stepFlake(f, dt, now, vw, vh) {
    f.time += dt;
    f.vx += (f.sway * Math.sin(f.time * f.omega + f.phase) - DRAG * f.vx) * dt;
    f.vy += (f.gravity - DRAG * f.vy) * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.a += f.av * dt;
    if (!f.fadeAt && ((now - f.born) / 1000 > f.life || f.y > vh * 0.75)) f.fadeAt = now;
    if (f.fadeAt) f.opacity = 1 - (now - f.fadeAt) / 1200;
    if (f.opacity <= 0 || f.y > vh + 20 || f.x < -20 || f.x > vw + 20) return removeFlake(f);
    applyFlake(f);
  }

  function wake() {
    if (!raf && motionOK && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function frame(t) {
    raf = 0;
    var dt = lastT ? Math.min((t - lastT) / 1000, 0.05) : 1 / 60;
    lastT = t;
    var vw = window.innerWidth, vh = window.innerHeight;
    flakes.forEach(function (f) { stepFlake(f, dt, t, vw, vh); });
    if (flakes.size) raf = requestAnimationFrame(frame);
    else lastT = 0;
  }

  // Each flurry is spawned within 1.5s and fades by ~9.5s, so flurries 10s apart never overlap.
  function dropFlake(vw, spread) {
    if (!motionOK || document.hidden) return;
    var crystal = Math.random() < 0.35;
    var f = makeFlake(crystal ? rand(10, 15) : rand(5, 9), crystal);
    f.x = vw - rand(24, spread);
    f.y = -12;
    f.vx = rand(-10, 4);
    f.vy = rand(20, 45);
    f.gravity = GRAVITY * rand(0.8, 1.15);
    f.life = 7;
    applyFlake(f);
    wake();
  }

  function flurry() {
    if (!motionOK || document.hidden || smallMQ.matches) return;
    var vw = window.innerWidth, spread = Math.min(300, vw * 0.28), n = randInt(6, 9);
    for (var i = 0; i < n; i++) setTimeout(dropFlake, rand(0, 1500), vw, spread);
  }

  function scheduleFlurry() {
    clearTimeout(flurryTimer);
    if (!motionOK || document.hidden) return;
    flurryTimer = setTimeout(function () {
      flurry();
      scheduleFlurry();
    }, FLURRY_EVERY_MS);
  }

  // A fast mouse sweep across a drift kicks up a small puff of snow; the drift itself stays.
  function puffFrom(dr, now, speed) {
    if (!dr || dr.cool > now || dr.el.style.display === 'none') return;
    var ox, oy;
    if (dr.kind === 'header') {
      var hr = headerEl.getBoundingClientRect();
      ox = hr.left; oy = hr.top;
    } else {
      ox = -window.scrollX; oy = -window.scrollY;
    }
    var lx = mx - ox - dr.x;
    if (lx < 0 || lx > dr.w) return;
    var surface = oy + dr.edge - topAt(dr, lx);
    if (my < surface - 16 || my > oy + dr.edge + 6) return;
    dr.cool = now + 280;
    var n = randInt(3, 5);
    for (var i = 0; i < n; i++) {
      var f = makeFlake(rand(4.5, 7), false);
      f.x = Math.max(ox + dr.x + 2, Math.min(ox + dr.x + dr.w - 2, mx + rand(-8, 8)));
      f.y = surface + rand(-1, 2);
      f.vx = clampV(mvx * 0.18 + rand(-35, 35));
      f.vy = -(50 + Math.min(speed, 1200) * 0.07) - rand(0, 30);
      f.gravity = 150;
      f.sway = rand(20, 50);
      f.life = 1.3;
      applyFlake(f);
    }
    wake();
  }

  function gust() {
    var speed = Math.hypot(mvx, mvy);
    if (speed < 40) return;
    var now = performance.now(), moved = false;
    flakes.forEach(function (f) {
      if (f.cool > now) return;
      var dx = f.x - mx, dy = f.y - my, d = Math.hypot(dx, dy), reach = 40;
      if (d > reach) return;
      var k = Math.min(speed, 1200) * (1 - d / reach);
      f.vx = clampV(f.vx + (mvx / speed) * k * 0.45 + (d > 0.5 ? dx / d : 0) * k * 0.1);
      f.vy = clampV(f.vy + (mvy / speed) * k * 0.3 - k * 0.08);
      f.cool = now + 90;
      moved = true;
    });
    if (speed > 220) {
      puffFrom(drifts.header, now, speed);
      puffFrom(drifts.box, now, speed);
    }
    if (moved) wake();
  }

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var dt = (e.timeStamp - lastMove) / 1000;
    if (lastMove && dt <= 0) return;
    if (lastMove && dt < 0.12) {
      mvx = mvx * 0.35 + ((e.clientX - mx) / dt) * 0.65;
      mvy = mvy * 0.35 + ((e.clientY - my) / dt) * 0.65;
    } else {
      mvx = 0;
      mvy = 0;
    }
    mx = e.clientX;
    my = e.clientY;
    lastMove = e.timeStamp;
    if (motionOK && !document.hidden) gust();
  }, { passive: true });

  window.addEventListener('resize', function () {
    if (smallMQ.matches !== wasSmall) {
      wasSmall = smallMQ.matches;
      buildHeader();
    }
    layout();
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      lastT = 0;
      clearTimeout(flurryTimer);
    } else {
      scheduleFlurry();
      wake();
    }
  });

  reduceMQ.addEventListener('change', function () {
    motionOK = !reduceMQ.matches;
    if (motionOK) {
      scheduleFlurry();
      return;
    }
    cancelAnimationFrame(raf);
    raf = 0;
    lastT = 0;
    clearTimeout(flurryTimer);
    Array.from(flakes).forEach(removeFlake);
  });

  // Fonts and images shift the layout after first paint, so measure again once they settle.
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  // The app swaps pages by re-rendering, so watch for anchors appearing and disappearing.
  new MutationObserver(refreshAnchors).observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  refreshAnchors();
  scheduleFlurry();
})();
