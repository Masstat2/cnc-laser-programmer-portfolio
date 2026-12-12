/* Gauge Thickness Side View. Loaded only by /materials/.
   Draws two sheets edge-on at the same scale so you can see how thick they are
   next to each other. Uses only the numbers below. Nothing is sent anywhere. */
(function () {
  'use strict';

  var root = document.getElementById('gauge-side-view');
  if (!root) return;

  var TOL = 0.003; // shop tolerance, inches
  var MM = 25.4;

  // Nominal thicknesses in inches, from The Engineering Toolbox "Weight vs. Gauges Chart".
  var METALS = {
    steel: {
      name: 'Steel (HRPO / Cold Rolled / Galvanized)',
      short: 'Steel',
      option: 'Steel \u2014 HRPO / Cold Rolled / Galvanized',
      scale: 'Manufacturers\u2019 Standard Gauge',
      grad: 'steel',
      gauges: { 22: 0.0299, 20: 0.0359, 18: 0.0478, 16: 0.0598, 14: 0.0747, 12: 0.1046, 11: 0.1196, 10: 0.1345 }
    },
    ss: {
      name: '304 Stainless Steel',
      short: '304 Stainless',
      option: '304 Stainless Steel',
      scale: 'stainless steel gauge (U.S. Standard)',
      grad: 'ss',
      gauges: { 22: 0.0312, 20: 0.0375, 18: 0.0500, 16: 0.0625, 14: 0.0781, 12: 0.1094, 11: 0.1250, 10: 0.1406 }
    },
    al: {
      name: '5052 Aluminum',
      short: '5052 Aluminum',
      option: '5052 Aluminum',
      scale: 'Brown & Sharpe (AWG)',
      grad: 'al',
      gauges: { 22: 0.0253, 20: 0.0320, 18: 0.0403, 16: 0.0508, 14: 0.0641, 12: 0.0808, 11: 0.0907, 10: 0.1019 }
    }
  };
  var GAUGE_ORDER = [22, 20, 18, 16, 14, 12, 11, 10];
  var PLATES = [
    { key: 'f0.125', label: '1/8"', value: 0.125 },
    { key: 'f0.1875', label: '3/16"', value: 0.1875 },
    { key: 'f0.25', label: '1/4"', value: 0.25 },
    { key: 'f0.75', label: '3/4"', value: 0.75 }
  ];

  var PRESETS = [
    { label: '22 ga vs 10 ga', sub: 'Usual range', a: ['steel', 'g22'], b: ['steel', 'g10'] },
    { label: '14 ga Galvanized vs 1/4" Cold Rolled', sub: 'Two jobs from my photos', a: ['steel', 'g14'], b: ['steel', 'f0.25'] },
    { label: '12 ga HRPO Latch vs 1/8" 304 Washer', sub: 'Two parts from my photos', a: ['steel', 'g12'], b: ['ss', 'f0.125'] },
    { label: '10 ga Steel vs 3/4" HRPO Plate', sub: 'Thin end to thick end', a: ['steel', 'g10'], b: ['steel', 'f0.75'] },
    { label: '11 ga Steel vs 11 ga Stainless', sub: 'Same gauge number, not the same thickness', a: ['steel', 'g11'], b: ['ss', 'g11'] }
  ];

  var els = {
    metalA: document.getElementById('gsv-metal-a'),
    thickA: document.getElementById('gsv-thick-a'),
    metalB: document.getElementById('gsv-metal-b'),
    thickB: document.getElementById('gsv-thick-b'),
    swap: document.getElementById('gsv-swap'),
    presets: document.getElementById('gsv-presets'),
    stage: document.getElementById('gsv-stage'),
    ratio: document.getElementById('gsv-ratio'),
    readA: document.getElementById('gsv-read-a'),
    readB: document.getElementById('gsv-read-b')
  };
  for (var k in els) { if (!els[k]) return; }

  function svgEl(s) { return s; }

  function thickness(metalKey, tKey) {
    if (tKey.charAt(0) === 'g') return METALS[metalKey].gauges[+tKey.slice(1)];
    for (var i = 0; i < PLATES.length; i++) if (PLATES[i].key === tKey) return PLATES[i].value;
    return 0;
  }
  function sizeLabel(tKey) {
    if (tKey.charAt(0) === 'g') return tKey.slice(1) + ' ga';
    for (var i = 0; i < PLATES.length; i++) if (PLATES[i].key === tKey) return PLATES[i].label + ' plate';
    return '';
  }
  function inch(v) { return v.toFixed(4); }
  function mm(v) {
    var s = (v * MM).toFixed(3);
    // 16 ga stainless is 0.0625 in = 1.5875 mm. Binary math stores that a hair under .5,
    // so toFixed(3) shows 1.587. Show 1.588 mm, the same as the Quick Reference table.
    if (Math.abs(v - 0.0625) < 1e-9) s = '1.588';
    return s;
  }

  // ----- Build the pickers -----
  function fillMetal(sel) {
    var html = '';
    ['steel', 'ss', 'al'].forEach(function (m) {
      html += '<option value="' + m + '">' + METALS[m].option + '</option>';
    });
    sel.innerHTML = html;
  }
  function fillThickness(sel, metalKey, keep) {
    var html = '<optgroup label="Sheet gauges (' + METALS[metalKey].scale.replace(/&/g, '&amp;') + ')">';
    GAUGE_ORDER.forEach(function (g) {
      html += '<option value="g' + g + '">' + g + ' ga \u2014 ' + METALS[metalKey].gauges[g].toFixed(4) + ' in</option>';
    });
    html += '</optgroup><optgroup label="Thicker pieces from my photos">';
    PLATES.forEach(function (p) {
      html += '<option value="' + p.key + '">' + p.label + ' \u2014 ' + p.value.toFixed(4) + ' in</option>';
    });
    html += '</optgroup>';
    sel.innerHTML = html;
    sel.value = keep || 'g14';
  }
  fillMetal(els.metalA); fillMetal(els.metalB);
  fillThickness(els.thickA, 'steel', 'g22');
  fillThickness(els.thickB, 'steel', 'g10');

  // ----- State -----
  function readState() {
    return {
      a: { m: els.metalA.value, t: els.thickA.value },
      b: { m: els.metalB.value, t: els.thickB.value }
    };
  }
  function setSide(side, m, t) {
    var metalSel = side === 'a' ? els.metalA : els.metalB;
    var thickSel = side === 'a' ? els.thickA : els.thickB;
    metalSel.value = m;
    fillThickness(thickSel, m, t);
  }

  // ----- Presets -----
  var presetBtns = [];
  PRESETS.forEach(function (p, i) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gsv-btn';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span></span><small></small>';
    b.firstChild.textContent = p.label;
    b.lastChild.textContent = p.sub;
    b.addEventListener('click', function () {
      setSide('a', p.a[0], p.a[1]);
      setSide('b', p.b[0], p.b[1]);
      update(true);
    });
    li.appendChild(b);
    els.presets.appendChild(li);
    presetBtns.push(b);
  });
  function markPresets(s) {
    PRESETS.forEach(function (p, i) {
      var on = s.a.m === p.a[0] && s.a.t === p.a[1] && s.b.m === p.b[0] && s.b.t === p.b[1];
      presetBtns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // ----- Readouts -----
  function ratioText(tA, tB) {
    if (Math.abs(tA - tB) < 0.00005) {
      return 'Sheet A and Sheet B are the <strong>same thickness</strong>.';
    }
    var thick = tB > tA ? 'B' : 'A';
    var thin = tB > tA ? 'A' : 'B';
    var r = Math.max(tA, tB) / Math.min(tA, tB);
    var diff = Math.abs(tB - tA);
    var how;
    var link = 'than';
    if (r < 1.1) how = ((r - 1) * 100).toFixed(1) + '% thicker';
    else if (r < 10) { how = r.toFixed(1) + '\u00d7 as thick'; link = 'as'; }
    else { how = Math.round(r) + '\u00d7 as thick'; link = 'as'; }
    return 'Sheet ' + thick + ' is <strong>' + how + '</strong> ' + link + ' Sheet ' + thin +
      '. That is ' + inch(diff) + ' in (' + mm(diff) + ' mm) more.';
  }
  function tolText(t) {
    var n = t / TOL;
    // One rule: 1 decimal under 10, whole numbers from 10 up.
    // A value like 9.97 rounds to 10.0 with 1 decimal, so show it as 10, never "10.0".
    var oneDecimal = n.toFixed(1);
    var s = (n >= 10 || parseFloat(oneDecimal) >= 10) ? String(Math.round(n)) : oneDecimal;
    return 'About ' + s + ' \u00d7 the .003 in shop tolerance';
  }
  function fillRead(card, label, st, t) {
    card.innerHTML = '<h3></h3><p class="gsv-rname"></p><p class="gsv-rbig"></p><p class="gsv-rtol"></p>';
    card.children[0].textContent = label;
    card.children[1].textContent = METALS[st.m].name + ' \u00b7 ' + sizeLabel(st.t);
    card.children[2].innerHTML = inch(t) + ' in <span>(' + mm(t) + ' mm)</span>';
    card.children[3].textContent = tolText(t);
  }

  // ----- Drawing -----
  var cur = { a: 0.0299, b: 0.1345 };
  var target = { a: 0.0299, b: 0.1345 };
  var stateNow = null;
  var anim = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function niceStep(scale) {
    var steps = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 1];
    for (var i = 0; i < steps.length; i++) if (steps[i] * scale >= 30) return steps[i];
    return 1;
  }
  function fmtTick(v, step) {
    var d = step < 0.01 ? 3 : 2;
    return v.toFixed(d) + '"';
  }
  function gradDefs() {
    var d = '<defs>';
    ['steel', 'ss', 'al'].forEach(function (g) {
      d += '<linearGradient id="gsv-g-' + g + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" class="m-' + g + '-1"/><stop offset="0.45" class="m-' + g + '-2"/>' +
        '<stop offset="1" class="m-' + g + '-3"/></linearGradient>';
    });
    return d + '</defs>';
  }

  function draw(tA, tB) {
    var st = stateNow;
    var W = Math.max(280, Math.round(els.stage.clientWidth || 640));
    var small = W < 520;
    var H = small ? 300 : 330;
    var base = H - 64;
    var maxH = base - 44;
    var rx = small ? 50 : 62;
    var tw = small ? 72 : 96;
    var gap = small ? 12 : 44;
    var x0 = rx + (small ? 12 : 24);
    var x1 = W - tw;
    var slabW = Math.min(250, (x1 - x0 - gap) / 2);
    var used = slabW * 2 + gap;
    var sx = x0 + ((x1 - x0) - used) / 2;
    var scale = Math.min(maxH / Math.max(tA, tB), 1600); // px per inch

    var s = '<svg class="gsv-svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H +
      '" role="img" aria-label="' + svgEl(label(st)) + '" xmlns="http://www.w3.org/2000/svg">' + gradDefs();

    // ruler + grid
    var step = niceStep(scale);
    var top = base - maxH - 8;
    s += '<line class="axis" x1="' + rx + '" y1="' + base + '" x2="' + rx + '" y2="' + top + '"/>';
    s += '<text class="t-dim" x="' + (rx - 8) + '" y="' + (top - 6) + '" text-anchor="end" font-size="11">inches</text>';
    for (var v = step, n = 0; v * scale <= base - top + 1 && n < 40; v += step, n++) {
      var y = base - v * scale;
      s += '<line class="grid" x1="' + rx + '" y1="' + y.toFixed(1) + '" x2="' + x1 + '" y2="' + y.toFixed(1) + '"/>';
      s += '<line class="tick" x1="' + (rx - 6) + '" y1="' + y.toFixed(1) + '" x2="' + rx + '" y2="' + y.toFixed(1) + '"/>';
      s += '<text class="t-dim" x="' + (rx - 9) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11">' + fmtTick(+(v.toFixed(4)), step) + '</text>';
    }
    s += '<text class="t-dim" x="' + (rx - 9) + '" y="' + (base + 4) + '" text-anchor="end" font-size="11">0</text>';

    // slabs
    function slab(x, t, side, m, tKey) {
      var h = t * scale;
      var y = base - h;
      var g = METALS[m].grad;
      var cx = x + slabW / 2;
      var o = '<rect class="slab" x="' + x.toFixed(1) + '" y="' + y.toFixed(2) + '" width="' + slabW.toFixed(1) +
        '" height="' + Math.max(h, 0.8).toFixed(2) + '" fill="url(#gsv-g-' + g + ')"/>';
      o += '<line class="shine" x1="' + (x + 1).toFixed(1) + '" y1="' + (y + 0.5).toFixed(2) + '" x2="' + (x + slabW - 1).toFixed(1) + '" y2="' + (y + 0.5).toFixed(2) + '"/>';
      // thickness label above
      o += '<text class="t-hot" x="' + cx.toFixed(1) + '" y="' + (y - 12).toFixed(1) + '" text-anchor="middle" font-size="14">' + t.toFixed(4) + '"</text>';
      o += '<line class="dim" x1="' + cx.toFixed(1) + '" y1="' + (y - 8).toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + (y - 1).toFixed(1) + '"/>';
      // names below
      o += '<text class="t-b" x="' + cx.toFixed(1) + '" y="' + (base + 22) + '" text-anchor="middle" font-size="14">Sheet ' + side + '</text>';
      o += '<text class="t-muted" x="' + cx.toFixed(1) + '" y="' + (base + 39) + '" text-anchor="middle" font-size="12">' + METALS[m].short + '</text>';
      o += '<text class="t-muted" x="' + cx.toFixed(1) + '" y="' + (base + 54) + '" text-anchor="middle" font-size="12">' + sizeLabel(tKey) + '</text>';
      return o;
    }
    s += slab(sx, tA, 'A', st.a.m, st.a.t);
    s += slab(sx + slabW + gap, tB, 'B', st.b.m, st.b.t);
    s += '<line class="base" x1="' + (rx - 2) + '" y1="' + base + '" x2="' + (x1 + 4) + '" y2="' + base + '"/>';

    // .003 tolerance marker at the same scale
    var tx = x1 + (small ? 20 : 28);
    var th = TOL * scale;
    s += '<rect class="tol" x="' + tx + '" y="' + (base - th).toFixed(2) + '" width="14" height="' + Math.max(th, 0.8).toFixed(2) + '"/>';
    s += '<circle class="halo" cx="' + (tx + 7) + '" cy="' + (base - th / 2).toFixed(2) + '" r="14"/>';
    s += '<line class="tol-line" x1="' + (tx + 7) + '" y1="' + (base - th / 2 - 16).toFixed(1) + '" x2="' + (tx + 7) + '" y2="' + (base - 40) + '"/>';
    s += '<text class="t-hot" x="' + (tx + 7) + '" y="' + (base - 72) + '" text-anchor="middle" font-size="13">.003"</text>';
    s += '<text class="t-muted" x="' + (tx + 7) + '" y="' + (base - 59) + '" text-anchor="middle" font-size="11">shop</text>';
    s += '<text class="t-muted" x="' + (tx + 7) + '" y="' + (base - 47) + '" text-anchor="middle" font-size="11">tolerance</text>';
    s += '<text class="t-dim" x="' + (tx + 7) + '" y="' + (base + 22) + '" text-anchor="middle" font-size="11">same scale</text>';
    s += '</svg>';
    els.stage.innerHTML = s;
  }

  function label(st) {
    return 'Side view drawing. Sheet A: ' + METALS[st.a.m].name + ', ' + sizeLabel(st.a.t) + ', ' +
      inch(thickness(st.a.m, st.a.t)) + ' inches thick. Sheet B: ' + METALS[st.b.m].name + ', ' +
      sizeLabel(st.b.t) + ', ' + inch(thickness(st.b.m, st.b.t)) + ' inches thick. Both drawn at the same scale.';
  }

  function ease(p) { return 1 - Math.pow(1 - p, 3); }
  function animateTo() {
    if (anim) cancelAnimationFrame(anim);
    var from = { a: cur.a, b: cur.b };
    if (reduce) { cur.a = target.a; cur.b = target.b; draw(cur.a, cur.b); return; }
    var t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / 420);
      var e = ease(p);
      cur.a = from.a + (target.a - from.a) * e;
      cur.b = from.b + (target.b - from.b) * e;
      draw(cur.a, cur.b);
      if (p < 1) anim = requestAnimationFrame(frame); else anim = null;
    }
    anim = requestAnimationFrame(frame);
  }

  function update(animate) {
    var s = readState();
    stateNow = s;
    var tA = thickness(s.a.m, s.a.t), tB = thickness(s.b.m, s.b.t);
    target.a = tA; target.b = tB;
    fillRead(els.readA, 'Sheet A', s.a, tA);
    fillRead(els.readB, 'Sheet B', s.b, tB);
    els.ratio.innerHTML = ratioText(tA, tB);
    markPresets(s);
    if (animate) animateTo();
    else { cur.a = tA; cur.b = tB; draw(tA, tB); }
  }

  els.metalA.addEventListener('change', function () { fillThickness(els.thickA, els.metalA.value, els.thickA.value); update(true); });
  els.metalB.addEventListener('change', function () { fillThickness(els.thickB, els.metalB.value, els.thickB.value); update(true); });
  els.thickA.addEventListener('change', function () { update(true); });
  els.thickB.addEventListener('change', function () { update(true); });
  els.swap.addEventListener('click', function () {
    var s = readState();
    setSide('a', s.b.m, s.b.t);
    setSide('b', s.a.m, s.a.t);
    update(true);
  });

  var lastW = 0;
  function onResize() {
    var w = els.stage.clientWidth;
    if (w === lastW) return;
    lastW = w;
    if (!anim) draw(cur.a, cur.b);
  }
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(els.stage);
  else window.addEventListener('resize', onResize);

  // Start on the 22 ga vs 10 ga "usual range" picture.
  update(false);
  root.classList.add('is-ready');
})();
