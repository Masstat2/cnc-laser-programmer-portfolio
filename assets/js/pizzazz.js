/* Batch 37 site helpers (self-hosted, no tracking, no CDN).
   1. Before/after compare slider
   3. Laser-line drawing respects prefers-reduced-motion
   4. Panzoom on the How It Works nest printout (Panzoom 4.6.2, MIT)
   5. Tappable labels on machine photos
*/
(function () {
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function reduceOn() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* 1. Compare slider: a range input clips the on-sheet photo over the finished photo. */
  function initCompareSliders() {
    document.querySelectorAll('.ba-slider').forEach(function (root) {
      var range = root.querySelector('input[type="range"]');
      var before = root.querySelector('.ba-slider-before');
      if (!range || !before) return;
      function set(val) {
        var v = Math.max(0, Math.min(100, Number(val)));
        before.style.width = v + '%';
        range.value = String(v);
        range.setAttribute('aria-valuenow', String(Math.round(v)));
      }
      range.addEventListener('input', function () { set(range.value); });
      range.addEventListener('change', function () { set(range.value); });
      set(range.value || 50);
    });
  }

  /* 3. If the visitor asked to reduce motion, show the decoration fully drawn. */
  function initLaserLine() {
    if (!reduceOn()) return;
    document.querySelectorAll('.laser-line-drawing .ll-draw, .laser-line-drawing [pathLength]').forEach(function (el) {
      el.style.animation = 'none';
      el.style.strokeDashoffset = '0';
    });
  }

  /* 4. Panzoom on .panzoom-wrap (nest printout). Pinch, wheel, and 44px buttons. */
  function initPanzoom() {
    if (typeof Panzoom !== 'function') return;
    document.querySelectorAll('.panzoom-wrap').forEach(function (wrap) {
      var img = wrap.querySelector('.panzoom-viewport img');
      if (!img) return;
      var viewport = wrap.querySelector('.panzoom-viewport');
      var pz = Panzoom(img, {
        maxScale: 6,
        minScale: 1,
        contain: 'outside',
        canvas: false,
        step: 0.4
      });
      viewport.addEventListener('wheel', function (e) {
        e.preventDefault();
        pz.zoomWithWheel(e);
      }, { passive: false });
      function bind(sel, fn) {
        var btn = wrap.querySelector(sel);
        if (btn) btn.addEventListener('click', fn);
      }
      bind('.panzoom-in', function () { pz.zoomIn(); });
      bind('.panzoom-out', function () { pz.zoomOut(); });
      bind('.panzoom-reset', function () { pz.reset(); });
    });
  }

  /* 5. Tappable labels: toggle the existing caption on the photo. */
  function initMachineLabels() {
    document.querySelectorAll('.machine-photo .machine-label').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var photo = btn.closest('.machine-photo');
        var on = photo.classList.toggle('is-label-on');
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    });
  }

  /* Gallery filters: All / Parts / Machines / Shop equipment.
     Hidden in the markup until this runs, so every photo shows if JS is off. */
  function initGalleryFilters() {
    var bar = document.querySelector('.gallery-filters');
    if (!bar) return;
    var buttons = bar.querySelectorAll('button[data-filter]');
    var tiles = document.querySelectorAll('.photo-tile[data-gallery-group]');
    if (!buttons.length || !tiles.length) return;
    bar.removeAttribute('hidden');

    function syncSections() {
      var grids = document.querySelectorAll('.photo-grid');
      grids.forEach(function (grid) {
        var any = false;
        grid.querySelectorAll('.photo-tile').forEach(function (tile) {
          if (!tile.hidden) any = true;
        });
        grid.hidden = !any;
      });
      var seenSections = [];
      grids.forEach(function (grid) {
        var sec = grid.closest ? grid.closest('.ed-section') : null;
        if (sec) {
          if (seenSections.indexOf(sec) !== -1) return;
          seenSections.push(sec);
          var secAny = false;
          sec.querySelectorAll('.photo-grid').forEach(function (g) {
            if (!g.hidden) secAny = true;
          });
          sec.hidden = !secAny;
          var prev = sec.previousElementSibling;
          if (prev && prev.tagName === 'P' && prev.querySelector('a[id]') && !prev.textContent.trim()) {
            prev.hidden = !secAny;
          }
          return;
        }
        var el = grid.previousElementSibling;
        if (el && el.classList && el.classList.contains('photo-grid')) return;
        var grpAny = !grid.hidden;
        var next = grid.nextElementSibling;
        while (next && next.classList && next.classList.contains('photo-grid')) {
          if (!next.hidden) grpAny = true;
          next = next.nextElementSibling;
        }
        while (el) {
          if (el.classList && el.classList.contains('photo-grid')) break;
          if (el.tagName === 'H2' || el.tagName === 'HR' || (el.id === 'parts') || (el.id === 'machines') || (el.tagName === 'A' && el.id)) {
            el.hidden = !grpAny;
          }
          if (el.tagName === 'H2') break;
          el = el.previousElementSibling;
        }
      });
    }

    function refreshLightbox() {
      if (typeof GLightbox !== 'function') return;
      if (window.siteLightbox && typeof window.siteLightbox.destroy === 'function') {
        window.siteLightbox.destroy();
      }
      window.siteLightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: false,
        openEffect: 'fade',
        closeEffect: 'fade'
      });
    }

    function apply(filter) {
      buttons.forEach(function (btn) {
        var on = btn.getAttribute('data-filter') === filter;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      tiles.forEach(function (tile) {
        var metals = (tile.getAttribute('data-metal') || '').split(' ');
        var show = filter === 'all' || tile.getAttribute('data-gallery-group') === filter || metals.indexOf(filter) !== -1;
        tile.hidden = !show;
        tile.querySelectorAll('a.glightbox, a[data-gallery]').forEach(function (anchor) {
          if (show) anchor.classList.add('glightbox');
          else anchor.classList.remove('glightbox');
        });
      });
      syncSections();
      refreshLightbox();
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-filter'));
      });
    });
  }

  ready(function () {
    initCompareSliders();
    initLaserLine();
    initPanzoom();
    initMachineLabels();
    initGalleryFilters();
  });
})();
