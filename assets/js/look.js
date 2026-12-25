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

/* Phone menu (Dec 9): on phones the shared site menu sits behind a "Menu" button.
   look.css hides the button and shows the full list when this script does not run,
   and hides the button on wider screens. */
(function () {
  'use strict';
  function initPhoneMenu() {
    var btn = document.querySelector('nav[aria-label="Site menu"] > .menu-toggle');
    if (!btn) return;
    var nav = btn.parentNode;
    var phone = window.matchMedia('(max-width: 700px)');
    document.documentElement.classList.add('menu-js');
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open') && phone.matches) {
        setOpen(false);
        btn.focus();
      }
    });
    /* Close the list again when the screen grows past phone size. */
    var onChange = function () { if (!phone.matches) setOpen(false); };
    if (phone.addEventListener) phone.addEventListener('change', onChange);
    else if (phone.addListener) phone.addListener(onChange);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPhoneMenu);
  else initPhoneMenu();
})();

/* Home page section links on phones (Dec 9): same "Menu" button behavior as the shared site menu. */
(function () {
  'use strict';
  function initHomeMenu() {
    var btn = document.querySelector('.home-nav > .home-menu-toggle');
    if (!btn) return;
    var list = btn.parentNode;
    var phone = window.matchMedia('(max-width: 700px)');
    document.documentElement.classList.add('menu-js');
    function setOpen(open) {
      list.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && list.classList.contains('is-open') && phone.matches) {
        setOpen(false);
        btn.focus();
      }
    });
    var onChange = function () { if (!phone.matches) setOpen(false); };
    if (phone.addEventListener) phone.addEventListener('change', onChange);
    else if (phone.addListener) phone.addListener(onChange);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHomeMenu);
  else initHomeMenu();
})();

/* 404 page: the "Search this site" link opens the site search (it is a plain link to Home if scripts do not run). */
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('.nf-search-btn') : null;
  if (!a) return;
  var b = document.querySelector('.search-open');
  if (b) { e.preventDefault(); b.click(); }
});

/* Capability Sheet: the "Print / Save as PDF" button opens the browser's print dialog (Dec 24). */
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-print-page]') : null;
  if (!b) return;
  window.print();
});

/* Materials "Pick a Metal" swatch board (Dec 24): mark the tapped swatch and highlight the metal it jumps to.
   The links are plain #anchors, so they still jump to the right spot if this script does not run. */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var board = document.querySelector('.metal-swatches');
    if (!board) return;
    var links = Array.prototype.slice.call(board.querySelectorAll('a[data-metal]'));
    function clearMarks() {
      links.forEach(function (a) { a.parentNode.classList.remove('is-picked'); });
      document.querySelectorAll('.is-metal-target').forEach(function (el) { el.classList.remove('is-metal-target'); });
    }
    function mark(metal, scroll) {
      var link = links.filter(function (a) { return a.getAttribute('data-metal') === metal; })[0];
      if (!link) return;
      clearMarks();
      link.parentNode.classList.add('is-picked');
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      var block = (target.parentNode && target.parentNode.tagName === 'P') ? target.parentNode : target;
      var spot = block.nextElementSibling;
      if (metal === 'aluminum') {
        var table = block.nextElementSibling;
        while (table && table.tagName !== 'TABLE') table = table.nextElementSibling;
        if (table) {
          Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
            var first = tr.children[0];
            if (first && /aluminum/i.test(first.textContent)) tr.classList.add('is-metal-target');
          });
        }
      } else if (spot && /^H[1-6]$/.test(spot.tagName)) {
        spot.classList.add('is-metal-target');
      }
      if (scroll && metal === 'aluminum') {
        var row = document.querySelector('table tr.is-metal-target');
        if (row) target = row;
      }
      if (scroll) {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        var metal = a.getAttribute('data-metal');
        mark(metal, true);
        if (window.history && history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
      });
    });
    var hash = (location.hash || '').slice(1);
    var fromHash = links.filter(function (a) { return a.getAttribute('href') === '#' + hash; })[0];
    if (fromHash) mark(fromHash.getAttribute('data-metal'), false);
  });
})();
