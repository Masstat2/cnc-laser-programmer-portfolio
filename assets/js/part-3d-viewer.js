/* Spin-a-Part 3D viewer controls (Project Showcase).
   Works with the <model-viewer> element from Google's model-viewer
   (BSD-3-Clause, loaded from ajax.googleapis.com). If the 3D viewer cannot
   load, the real part photo (the poster) stays on screen.

   Lazy start (Dec 15): the 3D library is big (about 250 KB of script), so it
   is only downloaded when the viewer comes near the screen while the visitor
   is scrolling, or when they tap, click or Tab into the viewer. Until then
   the real part photo (the poster) is shown. A button pressed before the
   library is ready is remembered and run as soon as it is. */
(function () {
  'use strict';

  var section = document.getElementById('spin-a-part-3d');
  if (!section) return;

  var mv = section.querySelector('model-viewer');
  var buttons = section.querySelector('.spin3d-buttons');
  var spinBtn = section.querySelector('[data-spin3d="spin"]');
  var status = section.querySelector('.spin3d-status');
  var hint = section.querySelector('.spin3d-hint');
  var fallback = section.querySelector('.spin3d-fallback');
  if (!mv) return;

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { /* ignore */ }

  // Camera angles for the quick views. The model lies flat in the X-Y plane
  // and faces the camera, so phi 90deg looks straight at the front face.
  var HOME = { orbit: '20deg 68deg auto', target: 'auto auto auto' };
  var VIEWS = {
    front: { orbit: '0deg 90deg auto', target: 'auto auto auto' },
    edge:  { orbit: '90deg 82deg auto', target: 'auto auto auto' },
    iso:   { orbit: '35deg 60deg auto', target: 'auto auto auto' }
  };

  function say(text) { if (status) status.textContent = text || ''; }

  function showFallback(reason) {
    if (fallback) fallback.hidden = false;
    if (buttons) buttons.hidden = true;
    if (hint) hint.hidden = true;
    say('');
    section.classList.add('spin3d-no-3d');
    if (reason && window.console && console.info) console.info('3D viewer fallback: ' + reason);
  }

  // Controls only make sense once the <model-viewer> element is defined.
  if (!window.customElements) { showFallback('custom elements not supported'); return; }

  var LIB = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
  var libRequested = false;
  var pendingButton = null;
  var timer = null;

  function loadLibrary() {
    if (libRequested) return;
    libRequested = true;
    if (!customElements.get('model-viewer')) {
      var s = document.createElement('script');
      s.type = 'module';
      s.src = LIB;
      s.onerror = function () { showFallback('3D viewer library did not load'); };
      document.head.appendChild(s);
    }
    // If the library never loads (offline, blocked CDN), keep the photo.
    timer = window.setTimeout(function () {
      if (!customElements.get('model-viewer')) showFallback('3D viewer library did not load');
    }, 12000);
  }

  var ready = false;
  var failed = false;

  function markView(name) {
    if (!buttons) return;
    var list = buttons.querySelectorAll('[data-spin3d-view]');
    for (var i = 0; i < list.length; i++) {
      list[i].setAttribute('aria-pressed', list[i].getAttribute('data-spin3d-view') === name ? 'true' : 'false');
    }
  }

  function updateSpinButton() {
    if (!spinBtn) return;
    var spinning = mv.hasAttribute('auto-rotate');
    spinBtn.setAttribute('aria-pressed', spinning ? 'false' : 'true');
    var label = spinBtn.querySelector('.spin3d-spin-label');
    var icon = spinBtn.querySelector('.spin3d-spin-icon');
    if (label) label.textContent = spinning ? 'Pause spin' : 'Resume spin';
    if (icon) icon.textContent = spinning ? '⏸' : '▶';
  }

  function goTo(view, name) {
    mv.cameraTarget = view.target;
    mv.cameraOrbit = view.orbit;
    mv.fieldOfView = 'auto';
    if (typeof mv.jumpCameraToGoal === 'function' && reduceMotion) mv.jumpCameraToGoal();
    markView(name);
  }

  function wire() {
    if (ready) return;
    ready = true;

    // Start paused for visitors who ask for less motion.
    if (reduceMotion) mv.removeAttribute('auto-rotate');
    mv.cameraOrbit = HOME.orbit;
    updateSpinButton();

    if (buttons) {
      buttons.addEventListener('click', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('button') : null;
        if (!btn || !buttons.contains(btn)) return;
        var view = btn.getAttribute('data-spin3d-view');
        var action = btn.getAttribute('data-spin3d');
        if (view && VIEWS[view]) {
          goTo(VIEWS[view], view);
          say(btn.textContent.trim() + ' view');
        } else if (action === 'reset') {
          if (typeof mv.resetTurntableRotation === 'function') mv.resetTurntableRotation();
          goTo(HOME, null);
          say('View reset');
        } else if (action === 'spin') {
          if (mv.hasAttribute('auto-rotate')) mv.removeAttribute('auto-rotate');
          else mv.setAttribute('auto-rotate', '');
          updateSpinButton();
          say(mv.hasAttribute('auto-rotate') ? 'Spinning' : 'Spin paused');
        }
      });
    }

    // Fade the "drag to spin" hint after the visitor starts interacting.
    mv.addEventListener('camera-change', function (ev) {
      if (ev.detail && ev.detail.source === 'user-interaction') {
        if (hint) hint.classList.add('is-faded');
        markView(null);
      }
    });

    mv.addEventListener('error', function () {
      if (!failed) { failed = true; showFallback('model failed to load'); }
    });
  }

  customElements.whenDefined('model-viewer').then(function () {
    window.clearTimeout(timer);
    if (failed) return;
    wire();
    if (pendingButton) { var b = pendingButton; pendingButton = null; b.click(); }
  });

  // A tap, click or Tab into the viewer starts it right away.
  function wake(ev) {
    if (ready) return;
    if (ev && ev.type === 'click' && ev.target && ev.target.closest) {
      var btn = ev.target.closest('.spin3d-buttons button');
      if (btn) pendingButton = btn;
    }
    loadLibrary();
  }
  section.addEventListener('pointerdown', wake, { passive: true });
  section.addEventListener('click', wake);
  section.addEventListener('focusin', wake);

  // Otherwise start it when the viewer comes within about one screen of
  // view and the visitor has started using the page (scroll, touch, key).
  // That keeps the first load of the page light and fast.
  var near = false;
  var active = false;
  function maybeLoad() { if (near && active) loadLibrary(); }
  function onActive() {
    active = true;
    window.removeEventListener('scroll', onActive);
    window.removeEventListener('pointerdown', onActive);
    window.removeEventListener('keydown', onActive);
    window.removeEventListener('wheel', onActive);
    window.removeEventListener('touchstart', onActive);
    maybeLoad();
  }
  window.addEventListener('scroll', onActive, { passive: true });
  window.addEventListener('pointerdown', onActive, { passive: true });
  window.addEventListener('keydown', onActive);
  window.addEventListener('wheel', onActive, { passive: true });
  window.addEventListener('touchstart', onActive, { passive: true });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { near = true; io.disconnect(); maybeLoad(); break; }
      }
    }, { rootMargin: '600px 0px 600px 0px' });
    io.observe(section);
  } else {
    loadLibrary();
  }
})();
