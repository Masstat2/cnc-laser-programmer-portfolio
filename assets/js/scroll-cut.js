/* "Cut It Yourself" scroll replay (Dec 11). Original code, no libraries.
   Demo illustration only. It is not a real cutting program.

   What it does, in plain words:
   - Works out how far through the demo you are, from 0 (nothing cut) to 1 (part free).
   - Browsers that can do CSS scroll-driven animations (see scroll-cut.css) move that number
     by themselves, and this script just reads it. Every other browser: this script works it
     out from the scroll position, so Safari, Firefox and phones behave the same.
   - Moves the glowing laser dot along the path, updates the step pill, "% cut" and the caption.
   - Play button and slider: lets a visitor run or drag the cut without scrolling. Scrolling
     again hands control back to the page.
   - With reduced motion, no script, or an old browser, the finished outline stays on screen. */
(function () {
  'use strict';
  var root = document.getElementById('cut-it-yourself');
  if (!root || root.__scrollCut) return;
  root.__scrollCut = true;

  var stage = root.querySelector('.sc-stage');
  var runway = root.querySelector('.sc-runway');
  var spacer = root.querySelector('.sc-spacer');
  var dot = root.querySelector('.sc-dot');
  var pill = root.querySelector('.sc-pill-text');
  var pctNum = root.querySelector('.sc-pct-num');
  var caption = root.querySelector('.sc-caption');
  var controls = root.querySelector('.sc-controls');
  var scrub = root.querySelector('.sc-scrub');
  var play = root.querySelector('.sc-play');
  var sr = root.querySelector('.sc-sr');
  var legendItems = root.querySelectorAll('.sc-legend li');
  if (!stage || !runway || !dot || !scrub || !play) return;

  /* Old browsers that cannot do CSS math on variables keep the finished outline. */
  if (!(window.CSS && CSS.supports && CSS.supports('opacity', 'clamp(0, calc(var(--a) * 2), 1)'))) return;

  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var live = !(reduceQuery && reduceQuery.matches);
  var cssDriven = live && CSS.supports('animation-timeline', 'view()') && CSS.supports('timeline-scope', '--sc-t');

  var HOME = { x: 596, y: 364 };
  var STAGES = [
    { name: 'Ready', cap: 'Ready. Scroll down, drag the slider, or press Play.' },
    { name: 'Pierce & inner holes', cap: 'The laser pierces the sheet, then cuts the small inside shapes first.' },
    { name: 'Center slot', cap: 'Next, the long slot in the middle.' },
    { name: 'Outer cut', cap: 'The outside edge goes last, so the part stays held in the sheet.' },
    { name: 'Part free!', cap: 'The part is free! Scroll up to undo the cut.' }
  ];
  var DURATION = 9000; /* Play runs the whole cut in 9 seconds */

  /* ---- read the drawing: each cut has a start, an end and a path ---- */
  var feats = [];
  Array.prototype.forEach.call(root.querySelectorAll('.sc-f'), function (g) {
    var path = g.querySelector('.sc-gap');
    var len = path.getTotalLength();
    feats.push({
      path: path,
      len: len,
      s: parseFloat(g.style.getPropertyValue('--s')),
      e: parseFloat(g.style.getPropertyValue('--e')),
      p0: path.getPointAtLength(0),
      p1: path.getPointAtLength(len)
    });
  });
  if (!feats.length) return;
  feats.sort(function (a, b) { return a.s - b.s; });

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function ease(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; }

  /* where is the laser dot at progress p? returns {x, y, cutting, fade} */
  function place(p) {
    var first = feats[0], last = feats[feats.length - 1], i, f, prev;
    if (p < first.s) {
      return { pt: lerp(HOME, first.p0, ease(p / first.s)), cutting: false, fade: 1 };
    }
    for (i = 0; i < feats.length; i++) {
      f = feats[i];
      if (p <= f.e) {
        if (p >= f.s) {
          var t = (p - f.s) / (f.e - f.s);
          return { pt: f.path.getPointAtLength(f.len * t), cutting: true, fade: 1 };
        }
        prev = feats[i - 1];
        return { pt: lerp(prev.p1, f.p0, ease((p - prev.e) / (f.s - prev.e))), cutting: false, fade: 1 };
      }
    }
    /* after the last cut: the dot fades out as the part comes free */
    return { pt: last.p1, cutting: false, fade: 1 - ease((p - last.e) / (1 - last.e)) };
  }

  function stageOf(p) {
    if (p < 0.03) return 0;
    if (p < 0.28) return 1;
    if (p < 0.52) return 2;
    if (p < 0.985) return 3;
    return 4;
  }

  /* ---- state ---- */
  var manual = !live;      /* with reduced motion, the slider is the only driver */
  var manualP = 1;         /* finished outline to start with */
  var playing = false, playLast = 0, raf = 0, inView = true, dragging = false, manualY = 0;
  var lastP = -1, lastStage = -1, lastPct = -1, lastPlace = '', announced = false, userMoved = false;

  function scrollProgress() {
    var top = parseFloat(getComputedStyle(stage).top) || 0;
    var span = spacer ? spacer.offsetHeight : 0;
    if (span <= 0) return 1;
    return clamp((top - runway.getBoundingClientRect().top) / span, 0, 1);
  }
  function currentP() {
    if (manual) return manualP;
    if (cssDriven) {
      var v = parseFloat(getComputedStyle(stage).getPropertyValue('--cut'));
      return isNaN(v) ? 0 : clamp(v, 0, 1);
    }
    return scrollProgress();
  }

  function render() {
    raf = 0;
    var p = currentP();
    if (manual || !cssDriven) stage.style.setProperty('--cut', p.toFixed(4));

    var pos = place(p);
    var tf = 'translate(' + pos.pt.x.toFixed(1) + ' ' + pos.pt.y.toFixed(1) + ')';
    if (tf !== lastPlace) { dot.setAttribute('transform', tf); lastPlace = tf; }
    dot.style.opacity = pos.fade.toFixed(2);
    dot.classList.toggle('is-cutting', pos.cutting);

    var pct = Math.round(p * 100);
    if (pct !== lastPct) { pctNum.textContent = pct; lastPct = pct; }

    var st = stageOf(p);
    if (!dragging) scrub.value = Math.round(p * 1000);
    if (st !== lastStage) {
      pill.textContent = STAGES[st].name;
      caption.textContent = STAGES[st].cap;
      Array.prototype.forEach.call(legendItems, function (li) {
        li.classList.toggle('is-now', parseInt(li.getAttribute('data-stage'), 10) === st);
      });
      /* tell screen readers about stage changes, but not on page load */
      if (announced && sr) sr.textContent = STAGES[st].name + '.';
      lastStage = st;
    }
    scrub.setAttribute('aria-valuetext', pct + '% cut. ' + STAGES[st].name);
    /* the browser can take a frame to move --cut after a scroll, so look again until it settles */
    if (cssDriven && !manual && Math.abs(p - lastP) > 0.0001) queue();
    lastP = p;
  }
  function queue() { if (!raf) raf = requestAnimationFrame(render); }

  /* ---- manual mode: slider and play ---- */
  function enterManual(p) {
    manual = true;
    manualP = clamp(p, 0, 1);
    manualY = window.pageYOffset || 0;
    root.classList.add('sc-manual');
  }
  function leaveManual() {
    if (!live) return;
    stopPlay();
    manual = false;
    root.classList.remove('sc-manual');
    if (cssDriven) stage.style.removeProperty('--cut');
    queue();
  }
  function setPlayLabel(text, label) {
    play.textContent = text;
    play.setAttribute('aria-label', label);
  }
  function stopPlay(done) {
    playing = false;
    if (done) setPlayLabel('↺ Replay', 'Replay the cut');
    else setPlayLabel('▶ Play', 'Play the cut');
  }
  function tick(now) {
    if (!playing) return;
    manualP = clamp(manualP + (now - playLast) / DURATION, 0, 1);
    playLast = now;
    render();
    if (manualP >= 1) { stopPlay(true); return; }
    requestAnimationFrame(tick);
  }
  play.addEventListener('click', function () {
    userMoved = announced = true;
    if (playing) { stopPlay(); return; }
    var p = currentP();
    enterManual(p >= 0.999 ? 0 : p);
    playing = true;
    setPlayLabel('⏸ Pause', 'Pause the cut');
    playLast = performance.now();
    requestAnimationFrame(tick);
  });
  scrub.addEventListener('pointerdown', function () { dragging = true; });
  ['pointerup', 'pointercancel', 'blur'].forEach(function (n) {
    scrub.addEventListener(n, function () { dragging = false; });
  });
  scrub.addEventListener('input', function () {
    userMoved = announced = true;
    stopPlay();
    enterManual(parseInt(scrub.value, 10) / 1000);
    render();
  });

  /* Scrolling by hand gives control back to the page. Touches and keys on the demo's own
     controls do not count. */
  function handBack(e) {
    if (!manual || !live) return;
    if (e.target && e.target.closest && e.target.closest('.sc-controls')) return;
    leaveManual();
  }
  window.addEventListener('wheel', handBack, { passive: true });
  window.addEventListener('touchmove', handBack, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (/^(PageUp|PageDown|Home|End| |Spacebar|ArrowUp|ArrowDown)$/.test(e.key)) handBack(e);
  });

  /* ---- keep it in step with the page ---- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) queue();
    }, { rootMargin: '300px 0px' }).observe(root);
  }
  window.addEventListener('scroll', function () {
    /* dragging the scroll bar counts as scrolling by hand too */
    if (manual && live && Math.abs((window.pageYOffset || 0) - manualY) > 24) leaveManual();
    if (inView && !manual) queue();
  }, { passive: true });
  /* Phone only: the pinned card is short, so a tall empty gap shows below it while you
     scroll through the cut. Lift the step list so it sits just under the card for as long
     as the card is pinned. The list stays in normal page flow, so nothing below it jumps,
     and it is back in its normal place once the card unpins. */
  var legend = root.querySelector('.sc-legend');
  var phoneQuery = window.matchMedia ? window.matchMedia('(max-width: 600px)') : null;
  var legendShift = 0;
  function placeLegend() {
    if (!legend) return;
    var shift = 0;
    if (live && phoneQuery && phoneQuery.matches && spacer) {
      var top = parseFloat(getComputedStyle(stage).top) || 0;
      var span = spacer.offsetHeight;
      var runwayTop = runway.getBoundingClientRect().top;
      var pinned = span > 0 && runwayTop <= top + 0.5 && runwayTop >= top - span - 0.5;
      if (pinned) {
        var naturalTop = legend.getBoundingClientRect().top - legendShift;
        var underCard = stage.getBoundingClientRect().bottom + 12;
        shift = Math.min(0, underCard - naturalTop);
      }
    }
    if (Math.abs(shift - legendShift) > 0.1) {
      legendShift = shift;
      legend.style.transform = shift ? 'translateY(' + shift.toFixed(1) + 'px)' : '';
    }
  }
  window.addEventListener('scroll', placeLegend, { passive: true });

  window.addEventListener('resize', function () { queue(); placeLegend(); });
  window.addEventListener('load', function () { queue(); placeLegend(); });

  /* ---- go ---- */
  if (live) {
    root.classList.add('sc-live');
    if (cssDriven) root.classList.add('sc-css');
  } else {
    play.hidden = true;
  }
  if (controls) controls.hidden = false;
  scrub.value = Math.round((manual ? manualP : 0) * 1000);
  render();
  placeLegend();
  announced = userMoved || false;
  setTimeout(function () { announced = true; }, 1500);
})();
