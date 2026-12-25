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

/* Projects "Part stories" (Dec 24, updated Dec 25): put each featured part's photo beside its story.
   If that photo is already shown lower on the page, the existing photo figure is MOVED up beside the story,
   so no photo shows twice on Projects. The 12 gauge door latch is already in the hero spotlight, so its story
   gets no photo. The 14 gauge galvanized plate photo is not shown elsewhere on Projects, so it is added once. */
(function () {
  'use strict';
  var photos = {
    '12 gauge HRPO slider door latch': ['images/slider-door-latch-12ga.jpg', 'images/slider-door-latch-12ga-800.webp', 'Slider door latch cut from 12 gauge HRPO steel', 1448, 1600],
    '14 gauge galvanized plate': ['images/galvanized-plate-14ga.jpg', 'images/galvanized-plate-14ga-800.webp', '14 gauge galvanized plate cut on the laser, with the Amada AMS 3015 ROS table in the background', 1237, 1600],
    'Slotted panel in 11 gauge HRPO': ['images/slotted-panel.jpg', 'images/slotted-panel-800.webp', 'Finished laser-cut 11 gauge HRPO slotted panel', 997, 1600],
    'Christmas ornament in 3/16" stainless': ['images/into-the-storm-ornament.jpg', 'images/into-the-storm-ornament-800.webp', 'Laser-cut stainless Christmas ornament with a bison and the words INTO THE STORM', 1075, 1440]
  };
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var start = document.getElementById('part-stories');
    if (!start) return;
    var block = (start.parentNode && start.parentNode.tagName === 'P') ? start.parentNode : start;
    var h2 = block.nextElementSibling;
    while (h2 && h2.tagName !== 'H2') h2 = h2.nextElementSibling;
    if (!h2 || h2.tagName !== 'H2') return;
    var node = h2.nextElementSibling;
    while (node && node.tagName !== 'H2') {
      var next = node.nextElementSibling;
      if (node.tagName === 'H3') {
        var key = node.textContent.replace(/\s+/g, ' ').replace(/[“”]/g, '"').trim();
        var ph = photos[key];
        if (ph) {
          var wrap = document.createElement('div');
          wrap.className = 'part-story';
          var media = document.createElement('div');
          media.className = 'part-story-media';
          var stem = ph[0].replace(/^.*\//, '').replace(/\.[a-z]+$/i, '');
          var existing = null;
          Array.prototype.forEach.call(document.querySelectorAll('main img'), function (im) {
            if (existing || im.closest('.part-story-media') || im.closest('.part-spotlight')) return;
            var src = (im.getAttribute('src') || '').replace(/^.*\//, '');
            if (src.indexOf(stem) === 0) existing = im;
          });
          var inSpotlight = !!document.querySelector('.part-spotlight img[src*="' + stem + '"]');
          if (existing) {
            var fig = existing.closest('figure') || existing.closest('a') || existing;
            media.appendChild(fig);
            media.classList.add('part-story-media-moved');
          } else if (!inSpotlight) {
            var a = document.createElement('a');
            a.href = ph[0];
            a.title = 'Open the full-size photo';
            var img = document.createElement('img');
            img.src = ph[1];
            img.alt = ph[2];
            img.width = ph[3];
            img.height = ph[4];
            img.loading = 'lazy';
            img.decoding = 'async';
            a.appendChild(img);
            media.appendChild(a);
          }
          var text = document.createElement('div');
          text.className = 'part-story-text';
          node.parentNode.insertBefore(wrap, node);
          if (media.childNodes.length) wrap.appendChild(media);
          else wrap.classList.add('part-story-nophoto');
          wrap.appendChild(text);
          text.appendChild(node);
          var sib = next;
          while (sib && sib.tagName !== 'H3' && sib.tagName !== 'H2') {
            var after = sib.nextElementSibling;
            text.appendChild(sib);
            sib = after;
          }
          next = sib;
        }
      }
      node = next;
    }
  });
})();

/* Wide-screen editorial layout (Dec 24): group each section heading with the content under it,
   so CSS can put the heading in a left rail and the content on the right at 1024px and wider.
   Only direct children of the page body are grouped. Widgets that already hold their own heading
   (3D viewer, gauge side view, tolerance ruler, spotlight) stay as they are. The Capability Sheet is skipped. */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function isAnchorOnly(el) {
    return el && el.tagName === 'P' && el.children.length === 1 && el.children[0].tagName === 'A' && el.children[0].id && !el.children[0].getAttribute('href') && !el.textContent.trim();
  }
  function isDivider(el) {
    return el && el.tagName === 'P' && el.children.length === 1 && el.children[0].tagName === 'IMG' && /divider-kerf/.test(el.children[0].getAttribute('src') || '');
  }
  ready(function () {
    var main = document.querySelector('main.markdown-body');
    if (!main || document.querySelector('.btn-print')) return;
    var kids = Array.prototype.slice.call(main.children);
    var i = 0;
    while (i < kids.length) {
      var el = kids[i];
      var head = null, lead = null;
      if (el.tagName === 'H2') head = el;
      else if (isAnchorOnly(el) && kids[i + 1] && kids[i + 1].tagName === 'H2') { lead = el; head = kids[i + 1]; }
      if (!head) { i++; continue; }
      var group = [el];
      if (lead) group.push(head);
      var j = i + group.length;
      while (j < kids.length) {
        var k = kids[j];
        if (k.tagName === 'H2' || k.tagName === 'H1') break;
        if (isAnchorOnly(k) && kids[j + 1] && kids[j + 1].tagName === 'H2') break;
        if (isDivider(k)) break;
        if (k.tagName === 'P' && k.getAttribute('align') === 'right') break;
        group.push(k);
        j++;
      }
      var sec = document.createElement('div');
      sec.className = 'ed-section';
      var hd = document.createElement('div');
      hd.className = 'ed-head';
      var bd = document.createElement('div');
      bd.className = 'ed-body';
      main.insertBefore(sec, group[0]);
      group.forEach(function (g) { (g === head || g === lead ? hd : bd).appendChild(g); });
      sec.appendChild(hd);
      sec.appendChild(bd);
      if (bd.querySelector('.photo-grid, .machine-grid, .machine-lineup, .job-strip, .equip-row, .featured-parts')) sec.classList.add('ed-wide');
      i = j;
      kids = Array.prototype.slice.call(main.children);
      i = kids.indexOf(sec) + 1;
    }
    document.documentElement.classList.add('ed-ready');
  });
})();

/* Edge & Etch Loupe (Dec 24): a magnifying glass for close-up photos of cut edges and laser etching.
   Works on the photos already on the page; no photo is added twice. A small "Loupe" button on each
   close-up turns it on. Then move the mouse, or drag a finger, to move the round magnifier.
   Click-to-zoom (the photo zoom) still works while the loupe is off. */
(function () {
  'use strict';
  var TARGETS = ['galvanized-etch-closeup-14ga-dec2', 'hrpo-bar-three-quarter-inch-edge-dec2', 'stainless-304-washer-eighth-inch-dec2'];
  var ZOOM = 2.5;
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function isTarget(img) {
    var s = (img.getAttribute('src') || '') + ' ' + (img.parentNode && img.parentNode.tagName === 'PICTURE' ? Array.prototype.map.call(img.parentNode.querySelectorAll('source'), function (x) { return x.getAttribute('srcset') || ''; }).join(' ') : '');
    var a = img.closest('a');
    if (a) s += ' ' + (a.getAttribute('href') || '');
    return TARGETS.some(function (t) { return s.indexOf(t) !== -1; });
  }
  function fullSrc(img) {
    var a = img.closest('a');
    var href = a && a.getAttribute('href');
    if (href && /\.(jpe?g|png|webp)$/i.test(href)) return a.href;
    return img.currentSrc || img.src;
  }
  function setup(img) {
    var a = img.closest('a');
    var host = a || img;
    var holder = host.parentNode;
    if (!holder || holder.classList.contains('loupe-host')) return;
    var wrap = document.createElement('span');
    wrap.className = 'loupe-host';
    holder.insertBefore(wrap, host);
    wrap.appendChild(host);
    var lens = document.createElement('span');
    lens.className = 'loupe-lens';
    lens.setAttribute('aria-hidden', 'true');
    lens.hidden = true;
    wrap.appendChild(lens);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'loupe-toggle';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span aria-hidden="true">\uD83D\uDD0D</span> Loupe';
    btn.setAttribute('aria-label', 'Loupe: magnify this close-up');
    wrap.appendChild(btn);
    var on = false;
    function setOn(v) {
      on = v;
      btn.setAttribute('aria-pressed', v ? 'true' : 'false');
      wrap.classList.toggle('is-loupe-on', v);
      lens.hidden = !v;
      if (v) {
        var src = fullSrc(img);
        lens.style.backgroundImage = 'url("' + src + '")';
        var r = img.getBoundingClientRect();
        move(r.left + r.width / 2, r.top + r.height / 2);
      }
    }
    function move(cx, cy) {
      var r = img.getBoundingClientRect();
      var wr = wrap.getBoundingClientRect();
      var x = Math.max(r.left, Math.min(r.right, cx));
      var y = Math.max(r.top, Math.min(r.bottom, cy));
      var size = lens.offsetWidth || 140;
      lens.style.left = (x - wr.left - size / 2) + 'px';
      lens.style.top = (y - wr.top - size / 2) + 'px';
      lens.style.backgroundSize = (r.width * ZOOM) + 'px ' + (r.height * ZOOM) + 'px';
      var bx = (x - r.left) * ZOOM - size / 2;
      var by = (y - r.top) * ZOOM - size / 2;
      lens.style.backgroundPosition = (-bx) + 'px ' + (-by) + 'px';
    }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setOn(!on);
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!on) return;
      move(e.clientX, e.clientY);
    });
    wrap.addEventListener('pointerdown', function (e) {
      if (!on || e.target === btn) return;
      move(e.clientX, e.clientY);
      if (wrap.setPointerCapture) { try { wrap.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    /* While the loupe is on, a tap or click moves the loupe instead of opening the photo zoom. */
    if (a) a.addEventListener('click', function (e) {
      if (!on) return;
      e.preventDefault();
      e.stopPropagation();
      move(e.clientX, e.clientY);
    }, true);
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && on) { setOn(false); btn.focus(); }
    });
  }
  ready(function () {
    Array.prototype.forEach.call(document.querySelectorAll('.markdown-body img'), function (img) {
      if (img.closest('.metal-swatch')) return;
      if (isTarget(img)) setup(img);
    });
  });
})();
