/* Scroll progress line (Dec 10): original code, no libraries.
   Adds a thin line at the very top of the window. The orange part shows how far
   down the page you are: empty at the top, full at the bottom.
   - Uses a passive scroll listener and requestAnimationFrame, so scrolling stays smooth.
   - Sets a CSS variable (--scroll-line-progress, 0 to 1). No transitions are used,
     so the line never slides on its own, including when the visitor asked for less motion.
   - Decorative only: aria-hidden, and it cannot be clicked or tapped. */
(function () {
  'use strict';
  if (window.__scrollLineLoaded) return;
  window.__scrollLineLoaded = true;

  function init() {
    if (document.querySelector('.scroll-line')) return;

    var line = document.createElement('div');
    line.className = 'scroll-line';
    line.setAttribute('aria-hidden', 'true');
    var fill = document.createElement('div');
    fill.className = 'scroll-line-fill';
    line.appendChild(fill);
    document.body.appendChild(line);

    var ticking = false;
    var last = -1;

    function progress() {
      var doc = document.documentElement;
      var top = window.pageYOffset || doc.scrollTop || 0;
      var max = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
      if (max <= 0) return 0;
      var p = top / max;
      return p < 0 ? 0 : p > 1 ? 1 : p;
    }

    function update() {
      ticking = false;
      var p = progress();
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      line.style.setProperty('--scroll-line-progress', p.toFixed(4));
    }

    function request() {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(update);
      else update();
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    window.addEventListener('load', request);
    window.addEventListener('pageshow', request);
    /* Page height can change without scrolling, for example when photos load,
       a phone menu opens, or gallery filters hide photos. */
    if (window.ResizeObserver) {
      try { new ResizeObserver(request).observe(document.documentElement); } catch (e) {}
    }

    update();
    line.classList.add('scroll-line-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
