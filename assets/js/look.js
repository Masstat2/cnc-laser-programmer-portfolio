/* "New look" upgrades (Dec 2). Original code, no libraries.
   - Back-to-top arrow (keyboard focusable, instant jump if the visitor asked for less motion)
   - A Search button next to the theme toggle (the dialog itself is in search.js) */
(function () {
  'use strict';

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function initBackToTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('title', 'Back to top');
    btn.hidden = true;
    btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7"></path></svg>';
    document.body.appendChild(btn);

    var visible = false;
    function update() {
      var show = (window.pageYOffset || document.documentElement.scrollTop) > 600;
      if (show !== visible) {
        visible = show;
        btn.hidden = !show;
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
      /* Put keyboard focus back at the top of the page so Tab starts there again. */
      var first = document.querySelector('.site-header-bar a, .site-header-bar button');
      if (first) first.focus({ preventScroll: true });
    });
  }

  function initSearchButton() {
    var bar = document.querySelector('.site-header-bar');
    if (!bar) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-open';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
    btn.setAttribute('aria-label', 'Search this site');
    btn.setAttribute('title', 'Search this site (Ctrl+K)');
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.3-4.3"></path></svg><span class="search-open-text">Search</span><kbd aria-hidden="true">Ctrl K</kbd>';
    var toggle = document.getElementById('theme-toggle');
    bar.insertBefore(btn, toggle && toggle.parentNode === bar ? toggle : null);
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
      btn.querySelector('kbd').textContent = '\u2318 K';
      btn.setAttribute('title', 'Search this site (\u2318K)');
    }
    btn.addEventListener('click', function () {
      document.dispatchEvent(new CustomEvent('site-search:open', { detail: { opener: btn } }));
    });
  }

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    initBackToTop();
    initSearchButton();
  });
})();
