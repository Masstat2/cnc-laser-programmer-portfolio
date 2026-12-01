/*
 * Sheet calculator: a simple rectangular-grid estimate.
 * It uses ONLY the numbers the visitor types. There are no built-in sizes,
 * speeds, cut widths, materials, costs or machine values.
 *
 * The math lives in SheetCalc (also loaded by the node test in _tests/).
 * The page wiring runs only in a browser, on a page with #sheet-calc-form.
 */
(function (root) {
  'use strict';

  var EPS = 1e-9;
  var MM_PER_INCH = 25.4;
  var MAX_DRAWN_PARTS = 1500;

  function isNum(v) {
    return typeof v === 'number' && isFinite(v);
  }

  /* How many parts of size p fit along a length L with a gap between neighbours. */
  function fitCount(L, p, gap) {
    if (L < p - EPS) return 0;
    return Math.floor((L + gap) / (p + gap) + EPS);
  }

  function runGrid(usableW, usableL, pw, pl, gap) {
    var cols = fitCount(usableW, pw, gap);
    var rows = fitCount(usableL, pl, gap);
    if (cols === 0 || rows === 0) return { cols: 0, rows: 0, count: 0, pw: pw, pl: pl };
    return { cols: cols, rows: rows, count: cols * rows, pw: pw, pl: pl };
  }

  /*
   * input: { sheetW, sheetL, partW, partL, gap, margin, allowRotate }
   * Sheet width runs across (columns); sheet length runs down (rows).
   * gap and margin are optional (blank or missing means 0).
   */
  function compute(input) {
    var sw = input.sheetW, sl = input.sheetL, pw = input.partW, pl = input.partL;
    var gap = input.gap == null ? 0 : input.gap;
    var margin = input.margin == null ? 0 : input.margin;

    if (!isNum(sw) || sw <= 0) return { ok: false, field: 'sheetW', error: 'Type a sheet width greater than 0.' };
    if (!isNum(sl) || sl <= 0) return { ok: false, field: 'sheetL', error: 'Type a sheet length greater than 0.' };
    if (!isNum(pw) || pw <= 0) return { ok: false, field: 'partW', error: 'Type a part width greater than 0.' };
    if (!isNum(pl) || pl <= 0) return { ok: false, field: 'partL', error: 'Type a part length greater than 0.' };
    if (!isNum(gap) || gap < 0) return { ok: false, field: 'gap', error: 'The space between parts cannot be negative. Leave it blank for 0.' };
    if (!isNum(margin) || margin < 0) return { ok: false, field: 'margin', error: 'The edge margin cannot be negative. Leave it blank for 0.' };

    var usableW = sw - 2 * margin;
    var usableL = sl - 2 * margin;
    if (usableW <= EPS || usableL <= EPS) {
      return { ok: false, field: 'margin', error: 'The edge margin leaves no room on the sheet. Use a smaller margin.' };
    }

    var normal = runGrid(usableW, usableL, pw, pl, gap);
    var turned = runGrid(usableW, usableL, pl, pw, gap);
    var allowRotate = !!input.allowRotate;

    var best = normal, rotated = false;
    if (allowRotate && turned.count > normal.count) {
      best = turned;
      rotated = true;
    }

    var sheetArea = sw * sl;
    var partArea = pw * pl;
    var usagePct = best.count > 0 ? (best.count * partArea / sheetArea) * 100 : 0;
    var usedW = best.count > 0 ? best.cols * best.pw + (best.cols - 1) * gap : 0;
    var usedL = best.count > 0 ? best.rows * best.pl + (best.rows - 1) * gap : 0;

    return {
      ok: true,
      count: best.count,
      cols: best.cols,
      rows: best.rows,
      rotated: rotated,
      cellW: best.pw,
      cellL: best.pl,
      usagePct: usagePct,
      leftoverPct: best.count > 0 ? 100 - usagePct : 100,
      usedW: usedW,
      usedL: usedL,
      gap: gap,
      margin: margin,
      sheetW: sw,
      sheetL: sl,
      allowRotate: allowRotate,
      normal: normal,
      turned: turned,
      fitsNormal: normal.count > 0,
      fitsTurned: turned.count > 0
    };
  }

  /* Rectangles {x, y, w, h} for each part of a computed result (sheet corner = 0,0). */
  function layout(result) {
    var rects = [];
    if (!result || !result.ok || result.count === 0) return rects;
    for (var r = 0; r < result.rows; r++) {
      for (var c = 0; c < result.cols; c++) {
        rects.push({
          x: result.margin + c * (result.cellW + result.gap),
          y: result.margin + r * (result.cellL + result.gap),
          w: result.cellW,
          h: result.cellL
        });
      }
    }
    return rects;
  }

  function convert(value, from, to) {
    if (from === to) return value;
    return from === 'in' ? value * MM_PER_INCH : value / MM_PER_INCH;
  }

  var api = {
    compute: compute,
    layout: layout,
    convert: convert,
    fitCount: fitCount,
    MM_PER_INCH: MM_PER_INCH,
    MAX_DRAWN_PARTS: MAX_DRAWN_PARTS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.SheetCalc = api;

  /* ---------- Page wiring (browser only) ---------- */
  if (typeof document === 'undefined') return;

  function init() {
    var form = document.getElementById('sheet-calc-form');
    if (!form) return;

    var fields = {
      sheetW: document.getElementById('sc-sheet-w'),
      sheetL: document.getElementById('sc-sheet-l'),
      partW: document.getElementById('sc-part-w'),
      partL: document.getElementById('sc-part-l'),
      gap: document.getElementById('sc-gap'),
      margin: document.getElementById('sc-margin')
    };
    var rotateBox = document.getElementById('sc-rotate');
    var unitRadios = form.querySelectorAll('input[name="sc-unit"]');
    var unitLabels = form.querySelectorAll('[data-sc-unit-label]');
    var out = document.getElementById('sc-results');
    var drawing = document.getElementById('sc-drawing');
    var caption = document.getElementById('sc-caption');
    var SVG_NS = 'http://www.w3.org/2000/svg';
    var unit = 'in';

    function currentUnit() {
      for (var i = 0; i < unitRadios.length; i++) if (unitRadios[i].checked) return unitRadios[i].value;
      return 'in';
    }

    function read(el) {
      var s = el.value.trim();
      if (s === '') return null;
      var n = Number(s);
      return isFinite(n) ? n : NaN;
    }

    function fmt(n, maxDecimals) {
      var d = maxDecimals == null ? 3 : maxDecimals;
      var s = n.toFixed(d);
      if (s.indexOf('.') !== -1) s = s.replace(/0+$/, '').replace(/\.$/, '');
      return s;
    }

    function fmtCount(n) {
      return n.toLocaleString('en-US');
    }

    function clearOut() {
      while (out.firstChild) out.removeChild(out.firstChild);
    }

    function clearDrawing() {
      while (drawing.firstChild) drawing.removeChild(drawing.firstChild);
    }

    function addText(parent, tag, text, className) {
      var el = document.createElement(tag);
      if (className) el.className = className;
      el.textContent = text;
      parent.appendChild(el);
      return el;
    }

    function setInvalid(fieldName) {
      Object.keys(fields).forEach(function (k) {
        if (k === fieldName) fields[k].setAttribute('aria-invalid', 'true');
        else fields[k].removeAttribute('aria-invalid');
      });
    }

    function showMessage(text, isError) {
      clearOut();
      var p = addText(out, 'p', text, isError ? 'sc-message sc-error' : 'sc-message');
      p.setAttribute('role', 'status');
      clearDrawing();
      drawing.setAttribute('hidden', '');
      caption.textContent = '';
      caption.setAttribute('hidden', '');
    }

    function stat(list, label, value) {
      var wrap = document.createElement('div');
      wrap.className = 'sc-stat';
      var dt = document.createElement('dt');
      dt.textContent = label;
      var dd = document.createElement('dd');
      dd.textContent = value;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      list.appendChild(wrap);
    }

    function draw(result) {
      clearDrawing();
      drawing.removeAttribute('hidden');
      var sw = result.sheetW, sl = result.sheetL;
      drawing.setAttribute('viewBox', '0 0 ' + sw + ' ' + sl);

      var title = document.createElementNS(SVG_NS, 'title');
      title.textContent = result.count + ' parts on the sheet: ' + result.cols + ' columns by ' + result.rows + ' rows';
      drawing.appendChild(title);

      var sheet = document.createElementNS(SVG_NS, 'rect');
      sheet.setAttribute('class', 'sc-sheet');
      sheet.setAttribute('x', 0); sheet.setAttribute('y', 0);
      sheet.setAttribute('width', sw); sheet.setAttribute('height', sl);
      drawing.appendChild(sheet);

      if (result.margin > 0) {
        var m = document.createElementNS(SVG_NS, 'rect');
        m.setAttribute('class', 'sc-margin');
        m.setAttribute('x', result.margin); m.setAttribute('y', result.margin);
        m.setAttribute('width', sw - 2 * result.margin); m.setAttribute('height', sl - 2 * result.margin);
        drawing.appendChild(m);
      }

      if (result.count === 0) return false;

      if (result.count <= MAX_DRAWN_PARTS) {
        var rects = layout(result);
        var frag = document.createDocumentFragment();
        for (var i = 0; i < rects.length; i++) {
          var r = document.createElementNS(SVG_NS, 'rect');
          r.setAttribute('class', 'sc-part');
          r.setAttribute('x', rects[i].x); r.setAttribute('y', rects[i].y);
          r.setAttribute('width', rects[i].w); r.setAttribute('height', rects[i].h);
          frag.appendChild(r);
        }
        drawing.appendChild(frag);
        return false;
      }

      /* Too many parts to draw one by one: show the block they fill. */
      var block = document.createElementNS(SVG_NS, 'rect');
      block.setAttribute('class', 'sc-part');
      block.setAttribute('x', result.margin); block.setAttribute('y', result.margin);
      block.setAttribute('width', result.usedW); block.setAttribute('height', result.usedL);
      drawing.appendChild(block);
      return true;
    }

    function update() {
      var u = currentUnit();
      var input = {
        sheetW: read(fields.sheetW),
        sheetL: read(fields.sheetL),
        partW: read(fields.partW),
        partL: read(fields.partL),
        gap: read(fields.gap),
        margin: read(fields.margin),
        allowRotate: rotateBox.checked
      };

      var anyRequiredBlank = input.sheetW === null || input.sheetL === null || input.partW === null || input.partL === null;
      var anyBad = Object.keys(input).some(function (k) {
        return k !== 'allowRotate' && typeof input[k] === 'number' && isNaN(input[k]);
      });
      setInvalid(null);

      if (anyBad) {
        showMessage('One of the boxes is not a number. Use digits and a decimal point, like 12.5.', true);
        return;
      }
      if (anyRequiredBlank) {
        var typed = Object.keys(input).some(function (k) { return k !== 'allowRotate' && input[k] !== null; });
        showMessage(typed
          ? 'Type all four sizes (sheet width, sheet length, part width, part length) to see the result.'
          : 'Type a sheet size and a part size to see how many parts fit.', false);
        return;
      }

      var result = compute(input);
      if (!result.ok) {
        setInvalid(result.field);
        showMessage(result.error, true);
        return;
      }

      clearOut();
      var unitName = u === 'in' ? 'in' : 'mm';

      if (result.count === 0) {
        var msg = 'No parts fit. The part is bigger than the room left on the sheet';
        msg += result.allowRotate ? ', even when turned 90°.' : '. Try allowing 90° turns, a smaller gap or margin, or a smaller part.';
        var p0 = addText(out, 'p', msg, 'sc-message sc-error');
        p0.setAttribute('role', 'status');
        draw(result);
        caption.removeAttribute('hidden');
        caption.textContent = 'Sheet ' + fmt(result.sheetW) + ' × ' + fmt(result.sheetL) + ' ' + unitName + '. Width runs across, length runs down.';
        return;
      }

      var big = document.createElement('p');
      big.className = 'sc-big';
      big.setAttribute('role', 'status');
      big.appendChild(document.createTextNode(fmtCount(result.count)));
      var span = document.createElement('span');
      span.textContent = result.count === 1 ? ' part fits' : ' parts fit';
      big.appendChild(span);
      out.appendChild(big);

      var list = document.createElement('dl');
      list.className = 'sc-stats';
      stat(list, 'Layout', result.cols + ' across × ' + result.rows + ' down');
      stat(list, 'Sheet used', fmt(result.usagePct, 1) + '%');
      stat(list, 'Left over', fmt(result.leftoverPct, 1) + '%');
      stat(list, 'Best direction',
        result.rotated ? 'Turned 90° (part length runs across the sheet)' : 'As typed (part width runs across the sheet)');
      stat(list, 'Block of parts', fmt(result.usedW) + ' × ' + fmt(result.usedL) + ' ' + unitName);
      out.appendChild(list);

      if (result.allowRotate) {
        var fitsLine = 'As typed: ' + fmtCount(result.normal.count) + ' parts. Turned 90°: ' + fmtCount(result.turned.count) + ' parts.';
        addText(out, 'p', fitsLine, 'sc-compare');
      } else if (result.turned.count > result.normal.count) {
        addText(out, 'p', 'Turning the part 90° would fit ' + fmtCount(result.turned.count) + ' parts. Check "Allow turning" to use that.', 'sc-compare');
      }

      var simplified = draw(result);
      caption.removeAttribute('hidden');
      caption.textContent = 'Sheet ' + fmt(result.sheetW) + ' × ' + fmt(result.sheetL) + ' ' + unitName +
        '. Width runs across, length runs down.' +
        (simplified ? ' There are too many parts to draw one by one, so the block they fill is shown.' : '');
    }

    function onUnitChange() {
      var next = currentUnit();
      if (next === unit) return;
      Object.keys(fields).forEach(function (k) {
        var v = read(fields[k]);
        if (v !== null && !isNaN(v)) {
          fields[k].value = fmt(convert(v, unit, next), next === 'mm' ? 2 : 4);
        }
      });
      unit = next;
      for (var i = 0; i < unitLabels.length; i++) unitLabels[i].textContent = unit;
      update();
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); update(); });
    form.addEventListener('input', update);
    form.addEventListener('reset', function () {
      /* Let the browser clear the boxes first, then redraw. */
      setTimeout(function () { unit = currentUnit(); for (var i = 0; i < unitLabels.length; i++) unitLabels[i].textContent = unit; update(); }, 0);
    });
    for (var i = 0; i < unitRadios.length; i++) unitRadios[i].addEventListener('change', onUnitChange);
    rotateBox.addEventListener('change', update);

    unit = currentUnit();
    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : this);
