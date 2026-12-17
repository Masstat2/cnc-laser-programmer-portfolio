---
title: "Sheet Calculator"
description: "Type a sheet size, a part size and the spacing to see how many rectangular parts fit on the sheet. A simple estimate that uses only the numbers you type."
permalink: /sheet-calculator/
---

<link rel="stylesheet" href="../assets/css/sheet-calculator.css">

<a id="top"></a>
<p align="center">
  <img src="../assets/wordmark.svg" alt="Jason Vines. Original decorative steel nameplate artwork — not a photo of parts or equipment." width="100%">
</p>

<h1 align="center">🧮 Sheet Calculator</h1>

<p align="center"><strong>Type a sheet size, a part size and the spacing to see how many parts fit.</strong></p>

<p align="center"><em>This is a simple rectangular estimate, not nesting software. It uses only the numbers you type.</em></p>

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
## 📝 How the estimate works

- Parts go in a plain grid of rows and columns, all facing the same way.
- The space between parts is the number you type. The margin is the number you type. The calculator adds nothing of its own.
- Sheet used is the area of all the parts divided by the area of the whole sheet.
- A real nest can mix part sizes and shapes, so it can fit more or fewer than this grid.

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
