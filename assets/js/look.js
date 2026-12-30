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
    '12 gauge hrpo slider door latch': ['images/slider-door-latch-12ga.jpg', 'images/slider-door-latch-12ga-800.webp', 'Slider door latch cut from 12 gauge HRPO steel', 1448, 1600],
    '14 gauge galvanized plate': ['images/galvanized-plate-14ga.jpg', 'images/galvanized-plate-14ga-800.webp', '14 gauge galvanized plate cut on the laser, with the Amada AMS 3015 ROS table in the background', 1237, 1600],
    'slotted panel in 11 gauge hrpo': ['images/slotted-panel.jpg', 'images/slotted-panel-800.webp', 'Finished laser-cut 11 gauge HRPO slotted panel', 997, 1600],
    'christmas ornament in 3/16" stainless': ['images/into-the-storm-ornament.jpg', 'images/into-the-storm-ornament-800.webp', 'Laser-cut stainless Christmas ornament with a bison and the words INTO THE STORM', 1075, 1440],
    'christmas ornament in 3/16" stainless steel': ['images/into-the-storm-ornament.jpg', 'images/into-the-storm-ornament-800.webp', 'Laser-cut stainless Christmas ornament with a bison and the words INTO THE STORM', 1075, 1440]
  };
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var start = document.getElementById('part-stories');
    if (!start) return;
    var block = (start.parentNode && start.parentNode.tagName === 'P') ? start.parentNode : start;
    var node = null;
    var sec = block.closest ? block.closest('.ed-section') : null;
    if (sec) {
      var body = sec.querySelector('.ed-body');
      node = body ? body.firstElementChild : null;
    } else {
      var h2 = block.nextElementSibling;
      while (h2 && h2.tagName !== 'H2') h2 = h2.nextElementSibling;
      if (h2 && h2.tagName === 'H2') node = h2.nextElementSibling;
    }
    while (node && node.tagName !== 'H2') {
      var next = node.nextElementSibling;
      if (node.tagName === 'H3') {
        var key = node.textContent.replace(/\s+/g, ' ').replace(/[“”]/g, '"').trim().toLowerCase();
        var ph = photos[key];
        if (ph) {
          // Collect all sibling nodes belonging to this story up to the next H3/H2
          var storyNodes = [];
          var sib = next;
          while (sib && sib.tagName !== 'H3' && sib.tagName !== 'H2') {
            storyNodes.push(sib);
            sib = sib.nextElementSibling;
          }
          var inlineFig = null;
          storyNodes.forEach(function (sn) {
            if (!inlineFig && sn.tagName === 'FIGURE') inlineFig = sn;
          });
          var wrap = document.createElement('div');
          wrap.className = 'part-story';
          var media = document.createElement('div');
          media.className = 'part-story-media';
          var stem = ph[0].replace(/^.*\//, '').replace(/\.[a-z]+$/i, '');
          var existing = null;
          if (!inlineFig) {
            Array.prototype.forEach.call(document.querySelectorAll('main img'), function (im) {
              if (existing || im.closest('.part-story-media') || im.closest('.part-spotlight')) return;
              var src = (im.getAttribute('src') || '').replace(/^.*\//, '');
              if (src.indexOf(stem) === 0) existing = im;
            });
          }
          var inSpotlight = !!document.querySelector('.part-spotlight img[src*="' + stem + '"]');
          if (inlineFig) {
            media.appendChild(inlineFig);
            media.classList.add('part-story-media-moved');
          } else if (existing) {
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
          storyNodes.forEach(function (sn) {
            if (sn !== inlineFig) text.appendChild(sn);
          });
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

/* Numbered shop notes on part photos (Dec 24). Adds numbered buttons (1), (2), (3) on top of the
   part photos already on the page. Clicking or tapping a number shows that shop note under the photo.
   Without JavaScript the page still shows the same facts in the text beside each photo. */
(function () {
  'use strict';
  var SETS = [
    { match: 'slotted-panel-engraving', notes: [
      ['Marking first', 'I laser engraved the marking first, then cut the part out.', 50, 82],
      ['Machine & tolerance', 'Cut from 11 gauge HRPO steel on the Amada FOL 3015 AJ 4kW, within a .003 inch shop tolerance.', 12, 12]
    ] },
    { match: 'slotted-panel', skip: 'slotted-panel-on-sheet', notes: [
      ['Marking first', 'I laser engraved the marking first, then cut the part out.', 93, 44],
      ['.001" micro tabs', 'I put a .001" micro tab in each slot so the knockouts stay in place while the sheet is cut, so they can\'t tip up and hit the cutting head.', 52, 36],
      ['Clean knockouts', 'After cutting, I knocked them out with an air hammer. Every slot came out clean, even and the same size from row to row.', 30, 62],
      ['Machine & tolerance', 'Cut from 11 gauge HRPO steel on the Amada FOL 3015 AJ 4kW, within a .003 inch shop tolerance.', 30, 92]
    ] },
    { match: 'into-the-storm-ornament', notes: [
      ['Keeping heat down', 'With tiny cutouts in thick 3/16" stainless, heat builds up fast and the letters can come out uneven or melted.', 50, 56],
      ['Engraving passes first', 'I ran a few engraving passes on the "INTO THE STORM" letters first to keep the heat down, then made the final cut through.', 45, 76],
      ['Clean finish', 'Cut on the Amada FOL 3015 AJ 4kW, then run through the Costa for a textured finish. Sharp, even letters and a clean bison outline.', 80, 40]
    ] },
    { match: 'galvanized-knockouts-14ga-dec2', notes: [
      ['Tabbed knockouts', 'Close-up of knockouts in 14 gauge galvanized, left attached with small tabs (micro-joints) at the customer\'s request.', 38, 25],
      ['Machine & tolerance', 'Cut on the Amada FOL 3015 AJ 4kW, within a .003 inch shop tolerance.', 70, 62]
    ] }
  ];
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function srcOf(img) {
    var s = img.getAttribute('src') || '';
    var a = img.closest('a');
    if (a) s += ' ' + (a.getAttribute('href') || '');
    return s;
  }
  function findSet(img) {
    var s = srcOf(img);
    for (var i = 0; i < SETS.length; i++) {
      var set = SETS[i];
      if (s.indexOf(set.match) === -1) continue;
      if (set.skip && s.indexOf(set.skip) !== -1) continue;
      return set;
    }
    return null;
  }
  /* Put a numbered button at its spot on the picture itself. When the photo sits in a square box
     (object-fit: contain), the picture may not fill the box, so measure the picture area. */
  function pictureBox(img, wrap) {
    var ir = img.getBoundingClientRect();
    var wr = wrap.getBoundingClientRect();
    var x = ir.left - wr.left, y = ir.top - wr.top, w = ir.width, h = ir.height;
    var nw = img.naturalWidth, nh = img.naturalHeight;
    if (getComputedStyle(img).objectFit === 'contain' && nw && nh && w && h) {
      var scale = Math.min(w / nw, h / nh);
      var pw = nw * scale, ph = nh * scale;
      x += (w - pw) / 2; y += (h - ph) / 2; w = pw; h = ph;
    }
    return { x: x, y: y, w: w, h: h };
  }
  function place(b, img, wrap) {
    var box = pictureBox(img, wrap);
    if (!box.w || !box.h) {
      b.style.left = b.getAttribute('data-x') + '%';
      b.style.top = b.getAttribute('data-y') + '%';
      return;
    }
    b.style.left = (box.x + box.w * (+b.getAttribute('data-x')) / 100) + 'px';
    b.style.top = (box.y + box.h * (+b.getAttribute('data-y')) / 100) + 'px';
  }
  function replaceAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.photo-notes'), function (wrap) {
      var img = wrap.querySelector('img');
      Array.prototype.forEach.call(wrap.querySelectorAll('.photo-note-btn'), function (b) { place(b, img, wrap); });
    });
  }
  var uid = 0;
  function setup(img, set) {
    if (img.closest('.metal-swatch') || img.closest('table') || img.closest('.photo-notes') || img.closest('.ba-slider')) return;
    var a = img.closest('a');
    var host = a || img;
    var holder = host.parentNode;
    if (!holder) return;
    var wrap = document.createElement('span');
    wrap.className = 'photo-notes';
    holder.insertBefore(wrap, host);
    wrap.appendChild(host);
    var id = 'photo-note-' + (++uid);
    var panel = document.createElement('span');
    panel.className = 'photo-note-panel';
    panel.id = id;
    panel.setAttribute('role', 'status');
    panel.hidden = true;
    var buttons = [];
    set.notes.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'photo-note-btn';
      b.textContent = String(i + 1);
      b.setAttribute('data-x', n[2]);
      b.setAttribute('data-y', n[3]);
      place(b, img, wrap);
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-controls', id);
      b.setAttribute('aria-label', 'Note ' + (i + 1) + ': ' + n[0]);
      b.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = b.getAttribute('aria-expanded') === 'true';
        buttons.forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
        if (open) { panel.hidden = true; return; }
        b.setAttribute('aria-expanded', 'true');
        panel.innerHTML = '';
        var num = document.createElement('span');
        num.className = 'photo-note-num';
        num.textContent = String(i + 1);
        var body = document.createElement('span');
        var strong = document.createElement('strong');
        strong.textContent = n[0] + ': ';
        body.appendChild(strong);
        body.appendChild(document.createTextNode(n[1]));
        panel.appendChild(num);
        panel.appendChild(body);
        panel.hidden = false;
      });
      wrap.appendChild(b);
      buttons.push(b);
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openBtn = buttons.filter(function (x) { return x.getAttribute('aria-expanded') === 'true'; })[0];
      if (!openBtn) return;
      openBtn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      openBtn.focus();
    });
    var story = wrap.closest('.part-story');
    var storyText = story && story.querySelector('.part-story-text');
    if (storyText) {
      storyText.insertBefore(panel, storyText.firstChild);
    } else {
      var fig = wrap.closest('figure');
      var after = fig || wrap;
      after.parentNode.insertBefore(panel, after.nextSibling);
    }
  }
  ready(function () {
    var path = location.pathname;
    if (!/\/projects\/|\/gallery\/|\/materials\//.test(path)) return;
    if (/capability-sheet/.test(path)) return;
    window.addEventListener('resize', replaceAll);
    window.addEventListener('load', replaceAll);
    Array.prototype.forEach.call(document.querySelectorAll('.markdown-body img'), function (img) {
      var set = findSet(img);
      if (set) setup(img, set);
      if (set && !img.complete) img.addEventListener('load', replaceAll);
    });
    replaceAll();
  });
})();

/* Clickable AS LUL 3015 tower diagram (Dec 24), on How It Works in "How the tower keeps the job moving".
   The page already lists the three shelf groups in plain text. With JavaScript, that list becomes
   three buttons beside a simple picture of the 11 shelves. Clicking a group highlights its shelves
   and shows its shop note. Without JavaScript the list stays readable. */
(function () {
  'use strict';
  var GROUPS = [
    { key: 'material', count: 7, label: '7 material shelves', note: 'Hold raw metal sheets waiting to be loaded onto the laser.' },
    { key: 'cutting', count: 3, label: '3 cutting shelves', note: 'Allow continuous loading and unloading when running large jobs. A new sheet can go in while a finished sheet comes off, so a large job keeps running.' },
    { key: 'finished', count: 1, label: '1 finished-goods shelf', note: 'Holds finished cut sheets after they come off the laser.' }
  ];
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var root = document.getElementById('tower-diagram');
    if (!root) return;
    var list = root.querySelector('.tower-groups');
    if (!list) return;
    var rack = document.createElement('div');
    rack.className = 'tower-rack';
    rack.setAttribute('aria-hidden', 'true');
    var controls = document.createElement('div');
    controls.className = 'tower-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Tower shelf groups');
    var panel = document.createElement('p');
    panel.className = 'tower-note';
    panel.setAttribute('role', 'status');
    var buttons = [];
    GROUPS.forEach(function (g) {
      var group = document.createElement('div');
      group.className = 'tower-shelf-group tower-' + g.key;
      group.setAttribute('data-group', g.key);
      for (var i = 0; i < g.count; i++) {
        var shelf = document.createElement('span');
        shelf.className = 'tower-shelf';
        group.appendChild(shelf);
      }
      var tag = document.createElement('span');
      tag.className = 'tower-tag';
      tag.textContent = g.label;
      group.appendChild(tag);
      rack.appendChild(group);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tower-btn tower-btn-' + g.key;
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('data-group', g.key);
      b.textContent = g.label;
      b.addEventListener('click', function () { select(g.key); });
      group.addEventListener('click', function () { select(g.key); });
      controls.appendChild(b);
      buttons.push(b);
    });
    function select(key) {
      var g = GROUPS.filter(function (x) { return x.key === key; })[0];
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-group') === key ? 'true' : 'false'); });
      Array.prototype.forEach.call(rack.querySelectorAll('.tower-shelf-group'), function (el) {
        el.classList.toggle('is-on', el.getAttribute('data-group') === key);
      });
      root.classList.add('has-pick');
      panel.innerHTML = '';
      var strong = document.createElement('strong');
      strong.textContent = g.label + ': ';
      panel.appendChild(strong);
      panel.appendChild(document.createTextNode(g.note));
    }
    root.classList.add('is-enhanced');
    list.hidden = true;
    root.appendChild(rack);
    var side = document.createElement('div');
    side.className = 'tower-side';
    side.appendChild(controls);
    side.appendChild(panel);
    root.appendChild(side);
    select('material');
  });
})();

/* "Before I Press Cycle Start" nest checklist (Dec 24) on Tips.
   The checklist and the 3 real-job decision cards are written in the page as plain lists.
   With JavaScript each checklist line gets a checkbox, a progress bar counts the checked lines,
   and a Reset button clears them. The decision cards become buttons that open their answer.
   Without JavaScript the lists stay readable. */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var root = document.getElementById('nest-checklist');
    if (!root) return;
    var items = root.querySelectorAll('.nest-items > li');
    if (!items.length) return;
    var boxes = [];
    var bar = document.createElement('div');
    bar.className = 'nest-progress';
    var track = document.createElement('div');
    track.className = 'nest-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(items.length));
    track.setAttribute('aria-label', 'Checklist progress');
    var fill = document.createElement('div');
    fill.className = 'nest-fill';
    track.appendChild(fill);
    var label = document.createElement('span');
    label.className = 'nest-count';
    label.setAttribute('aria-live', 'polite');
    var reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'nest-reset';
    reset.textContent = 'Reset';
    bar.appendChild(track);
    bar.appendChild(label);
    bar.appendChild(reset);
    function update() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      fill.style.width = (n / boxes.length * 100) + '%';
      track.setAttribute('aria-valuenow', String(n));
      label.textContent = n + ' of ' + boxes.length + ' checked';
      root.classList.toggle('is-done', n === boxes.length);
    }
    Array.prototype.forEach.call(items, function (li, i) {
      var id = 'nest-check-' + (i + 1);
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = id;
      cb.className = 'nest-box';
      var lab = document.createElement('label');
      lab.setAttribute('for', id);
      while (li.firstChild) lab.appendChild(li.firstChild);
      li.appendChild(cb);
      li.appendChild(lab);
      cb.addEventListener('change', function () {
        li.classList.toggle('is-checked', cb.checked);
        update();
      });
      boxes.push(cb);
    });
    reset.addEventListener('click', function () {
      boxes.forEach(function (b, i) { b.checked = false; items[i].classList.remove('is-checked'); });
      update();
      boxes[0].focus();
    });
    var list = root.querySelector('.nest-items');
    list.parentNode.insertBefore(bar, list);
    update();

    Array.prototype.forEach.call(root.querySelectorAll('.nest-cards > li'), function (li, i) {
      var strong = li.querySelector('strong');
      if (!strong) return;
      var q = strong.textContent;
      var answer = document.createElement('span');
      answer.className = 'nest-answer';
      answer.id = 'nest-answer-' + (i + 1);
      while (strong.nextSibling) answer.appendChild(strong.nextSibling);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nest-card-btn';
      btn.textContent = q;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', answer.id);
      strong.parentNode.replaceChild(btn, strong);
      li.appendChild(answer);
      answer.hidden = true;
      li.classList.add('nest-card');
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        answer.hidden = open;
      });
    });
    root.classList.add('is-enhanced');
  });
})();

/* Tap-a-word shop glossary popups (Dec 24).
   Finds the first use of a key shop word in each section of a content page and turns it into a
   dotted-underline button. Tapping, clicking, or pressing Enter opens a small card with the
   plain-English meaning from Shop Words Explained, plus a link to that page.
   Skips headings, links, buttons, code, tables of contents chips, and Shop Words Explained itself. */
(function () {
  'use strict';
  var TERMS = [
    { re: /\bHRPO\b/, title: 'HRPO', anchor: 'hrpo', def: 'HRPO means hot rolled, pickled and oiled steel. The steel is rolled while it is hot, then the dark scale is removed in an acid bath (pickling), and a light oil is applied to help slow rust.' },
    { re: /\bkerf\b/i, title: 'Kerf', anchor: 'kerf', def: 'Kerf is the narrow width of metal the laser removes as it cuts. Kerf matters for hole size, how parts fit together, and how close parts can be placed on a nest.' },
    { re: /\bmicro-joints?\b|\bmicro tabs?\b/i, title: 'Micro-joint', anchor: 'micro-joint', def: 'A micro-joint, also called a tab or a micro-tab, is a tiny uncut bit of metal that holds a part or a knockout in the sheet during cutting and unloading. The tabs keep parts from tipping, shifting, or falling, and they are broken out later.' },
    { re: /\bnesting\b|\bnest\b/i, title: 'Nest', anchor: 'nest', def: 'A nest is the layout of parts on a metal sheet. The parts are arranged so they fit well and less material is wasted. Checking a nest before it runs usually includes the part count, the material, the thickness, and whether any part hangs off the sheet.' },
    { re: /\bpierces?\b/i, title: 'Pierce', anchor: 'pierce', def: 'A pierce is the first hole the laser burns through the sheet so the cut can start. A pierce can leave a small mark, so it is often placed in scrap or on a lead-in, not on a finished edge.' },
    { re: /\bskeleton\b/i, title: 'Skeleton', anchor: 'skeleton', def: 'A skeleton is the leftover frame of sheet metal after the parts have been cut out, with openings where the parts used to be.' },
    { re: /\bshuttle tables?\b/i, title: 'Shuttle table', anchor: 'shuttle-table', def: 'A shuttle table is a moving table that carries a sheet into the laser to be cut and carries the finished sheet back out. That way, one sheet can be cut while another is loaded or unloaded.' },
    { re: /\bAS[- ]LUL\b/, title: 'AS-LUL tower', anchor: 'tower', def: 'A load and unload tower is a tall rack beside a laser that stores raw metal sheets and can move them on and off the machine. It can also take finished sheets away, so a new sheet can be going in while a finished sheet is coming off. One common system of this kind is Amada\'s AS-LUL (also written AS LUL).' },
    { re: /\bgauge\b/i, title: 'Gauge', anchor: 'gauge', def: 'Gauge is a number used to say how thick a sheet of metal is. A higher gauge number means a thinner sheet, and the same gauge number is not the same thickness in every metal. Steel, stainless steel, and aluminum use different gauge scales, so it is safest to call out both the material and the decimal thickness.' },
    { re: /\btolerance\b/i, title: 'Shop tolerance', anchor: 'shop-tolerance', def: 'Shop tolerance is how much a finished size is allowed to differ from the size called out on the print or program. A tighter tolerance means the part has to come out closer to the exact size.' }
  ];
  var SKIP = 'h1,h2,h3,h4,h5,h6,a,button,code,pre,kbd,script,style,summary,label,select,option,textarea,svg,.chip,.site-header,.glossary-word,.photo-note-btn,.loupe-toggle,.tower-diagram,.nest-progress,.no-glossary,[aria-hidden="true"]';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function glossaryHref(anchor) {
    var path = location.pathname.replace(/\/index\.html$/, '/');
    var marker = '/cnc-laser-programmer-portfolio/';
    var rest = path.indexOf(marker) !== -1 ? path.slice(path.indexOf(marker) + marker.length) : path.replace(/^\//, '');
    var depth = rest.split('/').filter(Boolean).length;
    var up = '';
    for (var i = 0; i < depth; i++) up += '../';
    return up + 'resources/SHOP_WORDS.html#' + anchor;
  }
  var pop = null;
  var opener = null;
  function closePop(refocus) {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (opener) {
      opener.setAttribute('aria-expanded', 'false');
      if (refocus) opener.focus();
    }
    opener = null;
  }
  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.className = 'glossary-pop';
    pop.id = 'glossary-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Shop word meaning');
    pop.hidden = true;
    document.body.appendChild(pop);
    document.addEventListener('click', function (e) {
      if (!pop.hidden && !pop.contains(e.target) && !(opener && opener.contains(e.target))) closePop(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePop(true);
    });
    window.addEventListener('resize', function () { closePop(false); });
    return pop;
  }
  function openPop(btn, term) {
    ensurePop();
    if (opener === btn && !pop.hidden) { closePop(true); return; }
    if (opener) opener.setAttribute('aria-expanded', 'false');
    pop.innerHTML = '';
    var h = document.createElement('strong');
    h.className = 'glossary-pop-title';
    h.textContent = term.title;
    var d = document.createElement('span');
    d.className = 'glossary-pop-def';
    d.textContent = term.def;
    var a = document.createElement('a');
    a.href = glossaryHref(term.anchor);
    a.textContent = 'Shop Words Explained \u2192';
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'glossary-pop-close';
    x.setAttribute('aria-label', 'Close');
    x.textContent = '\u00D7';
    x.addEventListener('click', function () { closePop(true); });
    pop.appendChild(x);
    pop.appendChild(h);
    pop.appendChild(d);
    pop.appendChild(a);
    pop.hidden = false;
    opener = btn;
    btn.setAttribute('aria-expanded', 'true');
    var r = btn.getBoundingClientRect();
    var pw = pop.offsetWidth;
    var left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + window.scrollX));
    var top = r.bottom + window.scrollY + 6;
    if (r.bottom + pop.offsetHeight + 12 > window.innerHeight && r.top - pop.offsetHeight - 6 > 0) {
      top = r.top + window.scrollY - pop.offsetHeight - 6;
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }
  function sectionKey(node, body) {
    var n = 0;
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_ELEMENT);
    var el;
    while ((el = walker.nextNode())) {
      if (el.tagName === 'H2') {
        if (el.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) n++;
      }
    }
    return n;
  }
  ready(function () {
    var path = location.pathname;
    if (/SHOP_WORDS/i.test(path) || /shop-words/i.test(path) || /capability-sheet/.test(path)) return;
    var body = document.querySelector('.markdown-body');
    if (!body) return;
    var heads = Array.prototype.slice.call(body.querySelectorAll('h2'));
    function sectionOf(node) {
      var n = 0;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) n++;
      }
      return n;
    }
    var seen = {};
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) {
        if (!t.nodeValue || !t.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (t.parentNode.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    var t;
    while ((t = walker.nextNode())) nodes.push(t);
    nodes.forEach(function (node) {
      var guard = 0;
      while (node && guard++ < 20) {
        var text = node.nodeValue;
        var sec = sectionOf(node);
        var best = null;
        TERMS.forEach(function (term, ti) {
          if (seen[sec + ':' + ti]) return;
          var m = term.re.exec(text);
          if (m && (!best || m.index < best.index)) best = { index: m.index, len: m[0].length, term: term, ti: ti };
        });
        if (!best) return;
        seen[sec + ':' + best.ti] = true;
        var after = node.splitText(best.index);
        var rest = after.splitText(best.len);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'glossary-word';
        btn.textContent = after.nodeValue;
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-controls', 'glossary-pop');
        btn.setAttribute('aria-label', after.nodeValue + ': show what this shop word means');
        after.parentNode.replaceChild(btn, after);
        (function (term, wordBtn) {
          wordBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(wordBtn, term);
          });
        })(best.term, btn);
        node = rest;
      }
    });
  });
})();

/* Blueprint Dec 25: 6-link menu dropdowns. Click, hover, and keyboard (Enter, Space, Escape). */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    var groups = Array.prototype.slice.call(document.querySelectorAll('.site-menu-six .nav-group'));
    if (!groups.length) return;
    function setOpen(group, open) {
      group.classList.toggle('is-open', open);
      var btn = group.querySelector('.nav-drop-btn');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function closeAll(except) {
      groups.forEach(function (g) { if (g !== except) setOpen(g, false); });
    }
    groups.forEach(function (group) {
      var btn = group.querySelector('.nav-drop-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var open = btn.getAttribute('aria-expanded') === 'true';
        closeAll(group);
        setOpen(group, !open);
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          btn.click();
        }
      });
      group.addEventListener('mouseenter', function () {
        if (window.matchMedia('(min-width: 701px)').matches) {
          closeAll(group);
          setOpen(group, true);
        }
      });
      group.addEventListener('mouseleave', function () {
        if (window.matchMedia('(min-width: 701px)').matches) setOpen(group, false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var open = groups.filter(function (g) { return g.classList.contains('is-open'); })[0];
      if (!open) return;
      setOpen(open, false);
      var btn = open.querySelector('.nav-drop-btn');
      if (btn) btn.focus();
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.nav-group')) return;
      closeAll(null);
    });
  });
})();

/* Blueprint Dec 25: on phones, put each photo note panel under its sideways photo row. */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function gridFor(panel) {
    var mark = panel._noteHome;
    if (!mark || !mark.parentNode) return null;
    var node = mark.parentNode;
    if (node.classList && node.classList.contains('photo-grid')) return node;
    return node.closest ? node.closest('.photo-grid') : null;
  }
  function remember(panel) {
    if (panel._noteHome) return;
    var mark = document.createComment('photo-note-home');
    panel.parentNode.insertBefore(mark, panel);
    panel._noteHome = mark;
  }
  function placePanels() {
    var phone = window.innerWidth <= 700;
    Array.prototype.forEach.call(document.querySelectorAll('.photo-note-panel'), function (panel) {
      if (!panel.parentNode) return;
      remember(panel);
      var grid = gridFor(panel);
      if (phone && grid) {
        grid.insertAdjacentElement('afterend', panel);
        panel.classList.add('photo-note-panel-below');
      } else if (panel._noteHome && panel._noteHome.parentNode) {
        panel._noteHome.parentNode.insertBefore(panel, panel._noteHome.nextSibling);
        panel.classList.remove('photo-note-panel-below');
      }
    });
  }
  ready(function () {
    placePanels();
    window.addEventListener('resize', placePanels);
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.photo-note-btn')) {
        setTimeout(placePanels, 0);
      }
    });
    window.addEventListener('load', placePanels);
  });
})();
