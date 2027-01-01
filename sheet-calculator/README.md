---
title: "Sheet Calculator — Quick Rectangular Sheet-Metal Estimator"
description: "Interactive sheet-metal layout estimator: enter sheet dimensions, part size, and kerf/web spacing to estimate parts per sheet and material utilization."
permalink: /sheet-calculator/
image:
  path: /assets/share/how-it-works.jpg
  width: 1200
  height: 630
  alt: "Output side of the Amada FO 4020NT, with a fresh sheet of metal on the shuttle table"
---

<link rel="stylesheet" href="../assets/css/sheet-calculator.css">

<a id="top"></a>
<p align="center">
  <img src="../assets/wordmark.svg" alt="Jason Vines. Original decorative steel nameplate artwork — not a photo of parts or equipment." width="100%">
</p>

<h1 align="center">🧮 Sheet Calculator</h1>

<p align="center"><strong>Enter sheet dimensions, part dimensions, and optional kerf/edge clearances to estimate rectangular part yield and material utilization.</strong></p>

<p align="center"><em>This calculator provides a quick grid-based layout estimate rather than full CAM nesting software, computing results strictly from the dimensions you provide.</em></p>

<p align="center">
  <img src="../assets/divider-kerf-animated.svg" alt="" width="100%">
</p>

<noscript><p><strong>This calculator needs JavaScript turned on to work.</strong></p></noscript>

<div class="sheet-calc">
<form id="sheet-calc-form" class="sc-form" novalidate autocomplete="off">
<fieldset class="sc-group">
<legend>Units</legend>
<div class="sc-units">
<label><input type="radio" name="sc-unit" value="in" checked> Inches</label>
<label><input type="radio" name="sc-unit" value="mm"> Millimeters</label>
</div>
</fieldset>
<fieldset class="sc-group">
<legend>Sheet</legend>
<div class="sc-row">
<div class="sc-field"><label for="sc-sheet-w">Sheet width (<span data-sc-unit-label>in</span>)</label><input id="sc-sheet-w" type="number" inputmode="decimal" min="0" step="any"></div>
<div class="sc-field"><label for="sc-sheet-l">Sheet length (<span data-sc-unit-label>in</span>)</label><input id="sc-sheet-l" type="number" inputmode="decimal" min="0" step="any"></div>
</div>
</fieldset>
<fieldset class="sc-group">
<legend>Part</legend>
<div class="sc-row">
<div class="sc-field"><label for="sc-part-w">Part width (<span data-sc-unit-label>in</span>)</label><input id="sc-part-w" type="number" inputmode="decimal" min="0" step="any"></div>
<div class="sc-field"><label for="sc-part-l">Part length (<span data-sc-unit-label>in</span>)</label><input id="sc-part-l" type="number" inputmode="decimal" min="0" step="any"></div>
</div>
<label class="sc-check"><input type="checkbox" id="sc-rotate"> Allow turning parts 90° (tries both ways and uses the better one)</label>
</fieldset>
<fieldset class="sc-group">
<legend>Spacing (optional)</legend>
<div class="sc-row">
<div class="sc-field"><label for="sc-gap">Space between parts (<span data-sc-unit-label>in</span>)</label><input id="sc-gap" type="number" inputmode="decimal" min="0" step="any" aria-describedby="sc-gap-hint"><span class="sc-hint" id="sc-gap-hint">Blank means 0.</span></div>
<div class="sc-field"><label for="sc-margin">Margin at the sheet edge (<span data-sc-unit-label>in</span>)</label><input id="sc-margin" type="number" inputmode="decimal" min="0" step="any" aria-describedby="sc-margin-hint"><span class="sc-hint" id="sc-margin-hint">Blank means 0. Applies to all four edges.</span></div>
</div>
</fieldset>
<div class="sc-actions"><button type="reset" class="sc-clear">Clear</button></div>
</form>
<div class="sc-output">
<h2 id="sc-results-heading">📊 Result</h2>
<div id="sc-results" aria-live="polite" aria-labelledby="sc-results-heading"><p class="sc-message">Type a sheet size and a part size to see how many parts fit.</p></div>
<svg id="sc-drawing" class="sc-drawing" role="img" aria-label="Drawing of the parts on the sheet" preserveAspectRatio="xMidYMid meet" hidden></svg>
<p id="sc-caption" class="sc-caption" hidden></p>
</div>
</div>

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<a id="how-the-estimate-works"></a>
## 📝 Methodology

- Parts are arranged in a uniform row-and-column grid with consistent orientation (or rotated 90° when enabled to select the higher yield).
- Part-to-part spacing and four-edge sheet margins are applied exactly as entered, with no hidden allowances added.
- Material utilization represents total part area divided by gross sheet area. True production nests that combine mixed geometries or common-line cutting may achieve different yields.

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
