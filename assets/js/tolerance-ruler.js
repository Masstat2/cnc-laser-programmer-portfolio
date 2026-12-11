/* Real-size ".003 inch" ruler. Loaded only by the home page (README.md).
   Step 1: match a box to a real bank card, so the page knows pixels per inch.
   Step 2: draw real-size lines (.001, .003, hair, paper, 22 gauge).
   Step 3: a zoomed-in scale (50x, 100x, 200x) so the tiny sizes can be compared.
   No libraries. Uses only the numbers written below. */
(function () {
  'use strict';

  var root = document.getElementById('tolerance-ruler');
  if (!root) { return; }
  var app = root.querySelector('[data-tr-app]');
  if (!app) { return; }

  var CARD_LONG = 3.370;   /* inches (85.60 mm), ISO/IEC 7810 ID-1 card */
  var CARD_SHORT = 2.125;  /* inches (53.98 mm) */
  var PPI_DEFAULT = 96;
  var PPI_MIN = 60;
  var PPI_MAX = 400;
  var STORE_KEY = 'tolerance-ruler-ppi';
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* thou = thousandths of an inch */
  var ITEMS = [
    { id: 'thou',  thou: 1,  short: '.001\u2033', name: 'One thousandth of an inch', note: 'The smallest size here.', cls: 'tr-c-plain' },
    { id: 'shop',  thou: 3,  short: '.003\u2033', name: 'My shop tolerance', note: 'The tolerance I work within at Metalworking Solutions.', cls: 'tr-c-shop', hi: true },
    { id: 'hair',  thou: 3,  short: '~.003\u2033', name: 'Average human hair', note: 'About the same. Hair is a little different on every person.', cls: 'tr-c-hair' },
    { id: 'paper', thou: 4,  short: '.004\u2033', name: 'Copy paper', note: 'One sheet of standard copy paper, about.', cls: 'tr-c-paper' },
    { id: 'ga22',  thou: 30, short: '.030\u2033', name: '22 gauge steel sheet', note: 'About the thinnest sheet I usually cut.', cls: 'tr-c-steel' }
  ];
  /* The 1/16 inch reference is only used in the zoom view. */
  var SIXTEENTH = { thou: 62.5, short: '1/16\u2033 (.0625\u2033)', name: 'Reference' };

  var state = { ppi: PPI_DEFAULT, zoom: 100, portrait: false, ppiMax: PPI_MAX, dpr: window.devicePixelRatio || 1 };

  try {
    var saved = parseInt(window.localStorage.getItem(STORE_KEY), 10);
    if (saved >= PPI_MIN && saved <= PPI_MAX) { state.ppi = saved; }
  } catch (e) { /* private browsing: just use the default */ }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) { n.setAttribute(k, attrs[k]); } }
    return n;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function thouText(t) {
    var s = String(Math.round(t));
    while (s.length < 3) { s = '0' + s; }
    return '.' + s + '\u2033';
  }

  /* ---------- Build the page parts ---------- */
  app.textContent = '';
  app.classList.add('tr-ready');

  /* Step 1 */
  var step1 = el('div', 'tr-step');
  var h1 = el('h3', 'tr-step-title');
  h1.appendChild(el('span', 'tr-step-num', '1'));
  h1.appendChild(document.createTextNode(' Match the box to your card'));
  step1.appendChild(h1);
  step1.appendChild(el('p', 'tr-step-help', 'Hold any bank or credit card up to your screen and drag the slider until the box matches your card.'));

  var stage = el('div', 'tr-stage');
  var card = el('div', 'tr-card');
  card.setAttribute('role', 'img');
  card.setAttribute('aria-label', 'Box the size of a bank card: 3.370 inches by 2.125 inches');
  var chip = el('span', 'tr-card-chip');
  chip.setAttribute('aria-hidden', 'true');
  var cardText = el('span', 'tr-card-text');
  cardText.appendChild(el('strong', null, 'Match your card to this box'));
  cardText.appendChild(el('span', 'tr-card-size', '3.370 \u00D7 2.125 in  (85.60 \u00D7 53.98 mm)'));
  card.appendChild(chip);
  card.appendChild(cardText);
  stage.appendChild(card);
  step1.appendChild(stage);

  var controls = el('div', 'tr-controls');
  var minus = el('button', 'tr-btn tr-btn-nudge', '\u2212');
  minus.type = 'button';
  minus.setAttribute('aria-label', 'Make the box a little smaller');
  var plus = el('button', 'tr-btn tr-btn-nudge', '+');
  plus.type = 'button';
  plus.setAttribute('aria-label', 'Make the box a little bigger');
  var slider = el('input', 'tr-slider');
  slider.type = 'range';
  slider.min = String(PPI_MIN);
  slider.max = String(PPI_MAX);
  slider.step = '1';
  slider.id = 'tr-slider';
  slider.setAttribute('aria-label', 'Box size. Drag until the box matches your card.');
  var sliderWrap = el('div', 'tr-slider-wrap');
  sliderWrap.appendChild(minus);
  sliderWrap.appendChild(slider);
  sliderWrap.appendChild(plus);
  controls.appendChild(sliderWrap);

  var meta = el('div', 'tr-meta');
  var readout = el('p', 'tr-readout');
  readout.setAttribute('aria-live', 'polite');
  var reset = el('button', 'tr-btn tr-btn-reset', 'Reset (96 PPI)');
  reset.type = 'button';
  meta.appendChild(readout);
  meta.appendChild(reset);
  controls.appendChild(meta);
  var hint = el('p', 'tr-hint');
  hint.hidden = true;
  controls.appendChild(hint);
  var zoomWarn = el('p', 'tr-hint tr-hint-warn', 'Your browser zoom changed. Do Step 1 again so the sizes stay real.');
  zoomWarn.hidden = true;
  controls.appendChild(zoomWarn);
  step1.appendChild(controls);
  app.appendChild(step1);

  /* Step 2 */
  var step2 = el('div', 'tr-step');
  var h2 = el('h3', 'tr-step-title');
  h2.appendChild(el('span', 'tr-step-num', '2'));
  h2.appendChild(document.createTextNode(' Real size, side by side'));
  step2.appendChild(h2);
  step2.appendChild(el('p', 'tr-step-help', 'Each line below is as thick as the real thing, and 1 inch long. The amber line is .003 inch, my shop tolerance.'));
  var rows = el('ul', 'tr-rows');
  var rowRefs = [];
  ITEMS.forEach(function (it) {
    var li = el('li', 'tr-row ' + it.cls + (it.hi ? ' tr-row-hi' : ''));
    var label = el('div', 'tr-row-label');
    var top = el('div', 'tr-row-top');
    top.appendChild(el('strong', 'tr-row-val', it.short));
    top.appendChild(el('span', 'tr-row-name', it.name));
    label.appendChild(top);
    label.appendChild(el('span', 'tr-row-note', it.note));
    var zone = el('div', 'tr-row-zone');
    var line = el('span', 'tr-line');
    line.setAttribute('aria-hidden', 'true');
    zone.appendChild(line);
    var px = el('span', 'tr-row-px');
    zone.appendChild(px);
    li.appendChild(label);
    li.appendChild(zone);
    rows.appendChild(li);
    rowRefs.push({ item: it, line: line, px: px, row: li });
  });
  step2.appendChild(rows);
  var minNote = el('p', 'tr-min-note', 'Shown at 1 pixel minimum on screen \u2014 use the magnifier below to compare exact widths.');
  step2.appendChild(minNote);
  app.appendChild(step2);

  /* Step 3 */
  var step3 = el('div', 'tr-step');
  var h3 = el('h3', 'tr-step-title');
  h3.appendChild(el('span', 'tr-step-num', '3'));
  h3.appendChild(document.createTextNode(' Zoom in to see the difference'));
  step3.appendChild(h3);
  step3.appendChild(el('p', 'tr-step-help', 'Now everything is blown up so you can see it. Pick how much to zoom. The bars are as long as each thing is thick.'));
  var zoomBar = el('div', 'tr-zoombar');
  zoomBar.setAttribute('role', 'group');
  zoomBar.setAttribute('aria-label', 'Zoom amount');
  var zoomBtns = [50, 100, 200].map(function (z) {
    var b = el('button', 'tr-btn tr-btn-zoom', z + '\u00D7');
    b.type = 'button';
    b.setAttribute('data-zoom', String(z));
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', 'Zoom ' + z + ' times');
    zoomBar.appendChild(b);
    return b;
  });
  step3.appendChild(zoomBar);
  var scope = el('div', 'tr-scope');
  step3.appendChild(scope);
  var scopeCaption = el('p', 'tr-scope-caption');
  scopeCaption.setAttribute('aria-live', 'polite');
  step3.appendChild(scopeCaption);
  app.appendChild(step3);

  app.appendChild(el('p', 'tr-fine', 'This is a picture, not a measuring tool. Screens and cards are not perfect. If you zoom your browser or move to a different screen, do Step 1 again. Sizes: .001, .003 (shop tolerance), human hair and paper are about; 22 gauge steel is about .030 inch.'));
  app.appendChild(el('p', 'tr-demo', 'Demo picture: made from the numbers on this page. It is not a drawing of a real part.'));

  /* ---------- Layout and drawing ---------- */
  function availWidth() { return Math.max(240, Math.floor(stage.clientWidth || app.clientWidth || 320)); }

  function applyLayout() {
    var w = availWidth();
    state.portrait = w < 560;
    var side = state.portrait ? CARD_SHORT : CARD_LONG;
    state.ppiMax = clamp(Math.floor(w / side), PPI_MIN + 1, PPI_MAX);
    slider.max = String(state.ppiMax);
    state.ppi = clamp(state.ppi, PPI_MIN, state.ppiMax);
    card.classList.toggle('is-portrait', state.portrait);
    drawAll();
  }

  function drawCard() {
    var wIn = state.portrait ? CARD_SHORT : CARD_LONG;
    var hIn = state.portrait ? CARD_LONG : CARD_SHORT;
    card.style.width = (wIn * state.ppi).toFixed(2) + 'px';
    card.style.height = (hIn * state.ppi).toFixed(2) + 'px';
    card.style.borderRadius = (0.125 * state.ppi).toFixed(2) + 'px';
    stage.style.minHeight = (hIn * state.ppi + 24).toFixed(0) + 'px';
    slider.value = String(state.ppi);
    var pct = ((state.ppi - PPI_MIN) / (state.ppiMax - PPI_MIN)) * 100;
    slider.style.setProperty('--tr-fill', clamp(pct, 0, 100).toFixed(1) + '%');
    readout.textContent = '';
    readout.appendChild(el('strong', null, state.ppi + ' PPI'));
    readout.appendChild(document.createTextNode(' \u00B7 box is ' + Math.round(wIn * state.ppi) + ' \u00D7 ' + Math.round(hIn * state.ppi) + ' pixels'));
    minus.disabled = state.ppi <= PPI_MIN;
    plus.disabled = state.ppi >= state.ppiMax;
    var atEnd = state.ppi >= state.ppiMax && state.ppiMax < PPI_MAX && state.portrait;
    hint.hidden = !atEnd;
    hint.textContent = atEnd ? 'The slider is at the end for this narrow screen. If your card is still bigger than the box, turn your phone sideways.' : '';
  }

  function drawRows() {
    var dpr = state.dpr;
    var minPx = 1 / dpr;
    var anyMin = false;
    var zoneLen = Math.min(state.ppi, Math.max(60, rows.clientWidth * 0.5));
    rowRefs.forEach(function (r) {
      var real = r.item.thou / 1000 * state.ppi;
      var shown = Math.max(real, minPx);
      var clamped = real < minPx - 1e-9;
      if (clamped) { anyMin = true; }
      r.line.style.height = shown.toFixed(3) + 'px';
      r.line.style.width = zoneLen.toFixed(1) + 'px';
      r.row.classList.toggle('is-min', clamped);
      var realTxt = real < 10 ? real.toFixed(2) : real.toFixed(1);
      r.px.textContent = clamped ? ('real: ' + realTxt + ' px \u00B7 shown at 1 pixel') : ('about ' + realTxt + ' px thick');
    });
    minNote.hidden = !anyMin;
  }

  var NICE = [1, 2, 5, 10, 20, 50, 100, 200, 500];
  function drawScope() {
    var Z = state.zoom;
    var W = Math.max(260, Math.floor(scope.clientWidth || 320));
    var padL = 4, padR = 8;
    var k = Z * state.ppi / 1000;            /* screen pixels per thousandth, at this zoom */
    var usable = W - padL - padR;
    var maxThou = usable / k;
    var step = NICE[NICE.length - 1];
    for (var i = 0; i < NICE.length; i++) { if (NICE[i] * k >= 50) { step = NICE[i]; break; } }

    var labels = [
      { it: ITEMS[0], text: '.001\u2033  One thousandth' },
      { it: ITEMS[1], text: '.003\u2033  My shop tolerance' },
      { it: ITEMS[2], text: '~.003\u2033  Average human hair' },
      { it: ITEMS[3], text: '.004\u2033  Copy paper' },
      { it: SIXTEENTH, text: '1/16\u2033 = .0625\u2033' }
    ];
    var rowH = 50, top = 36, barH = 18;
    var H = top + labels.length * rowH + 12;

    var svg = svgEl('svg', { 'class': 'tr-svg', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Zoomed ' + Z + ' times: bars as long as each thickness. .001 inch is the shortest, then .003 inch shop tolerance and human hair the same, then .004 inch paper, then 1/16 inch.' });

    /* ruler */
    svg.appendChild(svgEl('line', { 'class': 'tr-ruler-base', x1: padL, y1: 22, x2: W - padR, y2: 22 }));
    for (var t = 0; t <= maxThou + 1e-9; t += step) {
      var x = padL + t * k;
      svg.appendChild(svgEl('line', { 'class': 'tr-tick', x1: x, y1: 22, x2: x, y2: 14 }));
      var tx = svgEl('text', { 'class': 'tr-tick-text', x: Math.min(x, W - padR - 14), y: 10, 'text-anchor': t === 0 ? 'start' : 'middle' });
      tx.textContent = t === 0 ? '0' : thouText(t);
      svg.appendChild(tx);
    }
    /* small ticks every 1 thou when there is room */
    if (k >= 6 && step > 1) {
      for (var m = 1; m * k <= usable; m++) {
        if (m % step === 0) { continue; }
        svg.appendChild(svgEl('line', { 'class': 'tr-tick tr-tick-minor', x1: padL + m * k, y1: 22, x2: padL + m * k, y2: 18 }));
      }
    }

    /* guide lines for .001 and .003 */
    [{ t: 1, c: 'tr-guide' }, { t: 3, c: 'tr-guide tr-guide-shop' }].forEach(function (g) {
      var gx = padL + g.t * k;
      if (gx < W - padR) {
        svg.appendChild(svgEl('line', { 'class': g.c, x1: gx, y1: 24, x2: gx, y2: H - 8 }));
      }
    });

    /* bars */
    labels.forEach(function (L, idx) {
      var y = top + idx * rowH;
      var cls = L.it.cls || 'tr-c-ref';
      var g = svgEl('g', { 'class': 'tr-bar-group ' + cls });
      var label = svgEl('text', { 'class': 'tr-bar-label', x: padL, y: y + 12 });
      label.textContent = L.text;
      g.appendChild(label);
      var len = L.it.thou * k;
      var cut = len > usable;
      var drawLen = cut ? usable : len;
      g.appendChild(svgEl('rect', { 'class': 'tr-bar', x: padL, y: y + 18, width: Math.max(drawLen, 1).toFixed(2), height: barH, rx: 1 }));
      if (cut) {
        /* a "break" mark, so you know the bar keeps going */
        var bx = W - padR - 22;
        g.appendChild(svgEl('polygon', { 'class': 'tr-break', points: (bx) + ',' + (y + 16) + ' ' + (bx + 9) + ',' + (y + 16) + ' ' + (bx + 3) + ',' + (y + 18 + barH + 2) + ' ' + (bx - 6) + ',' + (y + 18 + barH + 2) }));
        var inches = L.it.thou / 1000 * Z;
        var cont = svgEl('text', { 'class': 'tr-cont', x: W - padR, y: y + 12, 'text-anchor': 'end' });
        cont.textContent = 'keeps going \u00B7 ' + (inches < 20 ? inches.toFixed(1) : Math.round(inches)) + ' in at ' + Z + '\u00D7';
        g.appendChild(cont);
      }
      svg.appendChild(g);
    });

    scope.textContent = '';
    scope.appendChild(svg);

    var pxPerThou = k;
    scopeCaption.textContent = 'At ' + Z + '\u00D7, one thousandth of an inch (.001) is ' + (pxPerThou < 10 ? pxPerThou.toFixed(1) : Math.round(pxPerThou)) + ' pixels wide, so my .003 tolerance is ' + (3 * pxPerThou < 10 ? (3 * pxPerThou).toFixed(1) : Math.round(3 * pxPerThou)) + ' pixels wide. A human hair is about the same width, and copy paper is only one thousandth more.';
    zoomBtns.forEach(function (b) {
      var on = parseInt(b.getAttribute('data-zoom'), 10) === Z;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function drawAll() { drawCard(); drawRows(); drawScope(); }

  /* ---------- Controls ---------- */
  function setPpi(v, fromUser) {
    state.ppi = clamp(Math.round(v), PPI_MIN, state.ppiMax);
    if (fromUser) {
      try { window.localStorage.setItem(STORE_KEY, String(state.ppi)); } catch (e) { /* ignore */ }
    }
    drawAll();
  }
  slider.addEventListener('input', function () { setPpi(parseFloat(slider.value), true); });
  minus.addEventListener('click', function () { setPpi(state.ppi - 1, true); });
  plus.addEventListener('click', function () { setPpi(state.ppi + 1, true); });
  reset.addEventListener('click', function () {
    try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    state.dpr = window.devicePixelRatio || 1;
    zoomWarn.hidden = true;
    state.ppi = PPI_DEFAULT;
    applyLayout();
  });
  zoomBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.zoom = parseInt(b.getAttribute('data-zoom'), 10);
      drawScope();
    });
  });

  var lastW = 0;
  function onResize() {
    var w = Math.round(app.clientWidth);
    var dprNow = window.devicePixelRatio || 1;
    if (Math.abs(dprNow - state.dpr) > 0.01) {
      zoomWarn.hidden = false;
      state.dpr = dprNow;
    }
    if (w !== lastW) { lastW = w; applyLayout(); } else { drawRows(); }
  }
  if ('ResizeObserver' in window) {
    new ResizeObserver(onResize).observe(app);
  }
  window.addEventListener('resize', onResize);

  lastW = Math.round(app.clientWidth);
  applyLayout();
})();
