/* "New look" upgrades (Dec 2): quick search over the site's own pages.
   Original code, no libraries, no outside service. It reads /search.json, which
   Jekyll builds from page titles, descriptions and headings. Open with the Search
   button or Ctrl+K / Cmd+K. Esc closes. Up/Down move, Enter opens. */
(function () {
  'use strict';
  var script = document.currentScript;
  var indexUrl = script && script.getAttribute('data-index');
  var dialog = document.getElementById('site-search');
  if (!dialog || !indexUrl) return;

  var input = document.getElementById('site-search-input');
  var list = document.getElementById('site-search-results');
  var status = document.getElementById('site-search-status');
  var closeBtn = dialog.querySelector('.site-search-close');
  var entries = null;      /* flat list of {title, sub, url, hay, rank} */
  var loading = false;
  var opener = null;
  var active = -1;
  var shown = [];

  /* Lower-case, drop apostrophes and quotes (straight or curly) and turn other punctuation into
     spaces, so "whats new", "what's new" and "what\u2019s new" all match, and "g-code" matches "G-Code". */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u0027\u2018\u2019\u201A\u201B\u0060\u00B4\u0022\u201C\u201D\u201E]/g, '')
      .replace(/[\u2010-\u2015&\/_.,:;!?()\[\]{}\-]+/g, ' ')
      .replace(/\s+/g, ' ');
  }
  /* Drop emoji and symbols from headings so "Lasers" matches a heading written "🔆 Lasers". */
  function clean(s) { return String(s || '').replace(/[^\u0000-\u024F\u2010-\u2015]/g, '').replace(/\s+/g, ' ').trim(); }

  function load(cb) {
    if (entries) return cb();
    if (loading) return;
    loading = true;
    fetch(indexUrl, { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
      .then(function (pages) {
        entries = [];
        pages.forEach(function (p) {
          entries.push({ title: p.t, sub: p.d || '', url: p.u, hay: norm(p.t + ' ' + (p.d || '')), rank: 0, page: true });
          (p.h || []).forEach(function (h) {
            var t = clean(h.t);
            if (!t) return;
            entries.push({ title: t, sub: 'on ' + p.t, url: p.u + (h.a ? '#' + h.a : ''), hay: norm(t), rank: 1, page: false, ptitle: norm(p.t) });
          });
        });
        loading = false;
        cb();
      })
      .catch(function () {
        loading = false;
        status.textContent = 'Search is not available right now. Please use the menu instead.';
      });
  }

  function score(e, words) {
    var s = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var inTitle = norm(e.title).indexOf(w);
      var inHay = e.hay.indexOf(w);
      var inPage = e.ptitle ? e.ptitle.indexOf(w) : -1;
      if (inHay === -1 && inPage === -1) return 0;
      s += inTitle === 0 ? 6 : inTitle > -1 ? 4 : inHay > -1 ? 2 : 1;
    }
    return s + (e.page ? 1 : 0);
  }

  function render(items) {
    shown = items;
    list.innerHTML = '';
    items.forEach(function (e, i) {
      var li = document.createElement('li');
      li.id = 'site-search-opt-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      var a = document.createElement('a');
      a.href = e.url;
      a.tabIndex = -1;
      var t = document.createElement('span');
      t.className = 'site-search-r-title';
      t.textContent = e.title;
      a.appendChild(t);
      if (e.sub) {
        var s = document.createElement('span');
        s.className = 'site-search-r-sub';
        s.textContent = e.sub.length > 110 ? e.sub.slice(0, 107) + '...' : e.sub;
        a.appendChild(s);
      }
      li.appendChild(a);
      list.appendChild(li);
    });
    setActive(items.length ? 0 : -1);
  }

  function setActive(i) {
    var opts = list.children;
    if (active > -1 && opts[active]) opts[active].setAttribute('aria-selected', 'false');
    active = i;
    if (i > -1 && opts[i]) {
      opts[i].setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', opts[i].id);
      if (opts[i].scrollIntoView) opts[i].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function search() {
    if (!entries) return;
    var q = norm(input.value).trim();
    var items;
    if (!q) {
      items = entries.filter(function (e) { return e.page; }).slice(0, 8);
      status.textContent = '';
    } else {
      var words = q.split(/\s+/);
      items = entries
        .map(function (e) { return { e: e, s: score(e, words) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 8)
        .map(function (x) { return x.e; });
      status.textContent = items.length
        ? items.length + (items.length === 1 ? ' result' : ' results')
        : 'No pages match "' + input.value.trim() + '". Try a shorter word.';
    }
    render(items);
  }

  function open(from) {
    if (!dialog.hidden) return;
    opener = from || document.activeElement;
    dialog.hidden = false;
    document.documentElement.classList.add('search-lock');
    input.value = '';
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-expanded', 'true');
    status.textContent = 'Loading...';
    load(function () { status.textContent = ''; search(); });
    input.focus();
  }

  function close() {
    if (dialog.hidden) return;
    dialog.hidden = true;
    document.documentElement.classList.remove('search-lock');
    if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  }

  /* Open a result. Another page: just go there. Same page: close the box like Esc does, then
     jump to the heading (the page's scroll-padding keeps it below the sticky menu). */
  function go(url) {
    var dest;
    try { dest = new URL(url, window.location.href); } catch (e) { window.location.href = url; return; }
    var same = dest.origin === window.location.origin &&
      dest.pathname.replace(/index\.html$/, '') === window.location.pathname.replace(/index\.html$/, '');
    if (!same) { window.location.href = dest.href; return; }
    var from = opener;
    close();
    var id = decodeURIComponent(dest.hash.replace(/^#/, ''));
    var target = id ? document.getElementById(id) : null;
    if (target) {
      if (window.history && history.pushState) history.pushState(null, '', dest.hash);
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    } else if (id) {
      window.location.hash = dest.hash;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (from && from.focus) from.focus({ preventScroll: true });
    }
  }

  input.addEventListener('input', search);

  dialog.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); close(); return; }
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      if (!shown.length) return;
      ev.preventDefault();
      var n = active + (ev.key === 'ArrowDown' ? 1 : -1);
      if (n < 0) n = shown.length - 1;
      if (n >= shown.length) n = 0;
      setActive(n);
      return;
    }
    if (ev.key === 'Enter' && ev.target === input) {
      if (active > -1 && shown[active]) { ev.preventDefault(); go(shown[active].url); }
      return;
    }
    if (ev.key === 'Tab') {
      /* Focus trap: only the search box and the close button can take focus. */
      var stops = [input, closeBtn];
      var i = stops.indexOf(document.activeElement);
      ev.preventDefault();
      var next = ev.shiftKey ? i - 1 : i + 1;
      if (next < 0) next = stops.length - 1;
      if (next >= stops.length) next = 0;
      stops[next].focus();
    }
  });

  dialog.addEventListener('mousedown', function (ev) { if (ev.target === dialog) close(); });
  closeBtn.addEventListener('click', close);
  list.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a') : null;
    if (!a) return;
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button === 1) { return; }
    ev.preventDefault();
    go(a.getAttribute('href'));
  });

  document.addEventListener('site-search:open', function (ev) { open(ev.detail && ev.detail.opener); });
  document.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && (ev.key === 'k' || ev.key === 'K')) {
      ev.preventDefault();
      if (dialog.hidden) open(document.activeElement); else close();
    }
  });
})();
