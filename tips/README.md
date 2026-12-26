---
title: "Laser Cutting Quick Reference"
description: "A short reference for sheet-metal gauges and everyday CNC laser programming and nesting habits, from a CNC Laser Programmer & Operator."
permalink: /tips/
---

<a id="top"></a>
<p align="center">
  <img src="../assets/wordmark.svg" alt="Jason Vines. Original decorative steel nameplate artwork — not a photo of parts or equipment." width="100%">
</p>

<h1 align="center">📐 Laser Cutting Quick Reference</h1>

<p align="center"><strong>A short reference for sheet-metal gauges and everyday laser programming and nesting habits.</strong></p>

<p align="center">
  <span class="chip" style="--chip-accent:#c5d0d8" title="Gauge Chart"><span class="chip-k">Gauge Chart</span> <span class="chip-v">10 to 16</span></span>
  <span class="chip" style="--chip-accent:#d2b48c" title="Materials"><span class="chip-k">Materials</span> <span class="chip-v">Steel | Stainless | Aluminum</span></span>
  <span class="chip" style="--chip-accent:#ff8a00" title="Programming and Nesting Tips"><span class="chip-k">Programming</span> <span class="chip-v">Nesting Tips</span></span>
</p>

<p align="center"><em>These are general good practices, not a description of any one shop's process.</em></p>

<p align="center">
  <img src="../assets/divider-kerf-animated.svg" alt="" width="100%">
</p>

## 📏 Sheet-metal gauge to thickness

The same gauge number is not the same thickness in every metal. Steel (including HRPO) uses the Manufacturer's Standard Gauge. Stainless steel uses a slightly different scale. Aluminum uses the Brown & Sharpe (American Wire Gauge) scale.

Nominal thicknesses below are from [The Engineering Toolbox, "Weight vs. Gauges Chart"](https://www.engineeringtoolbox.com/gauge-sheet-d_915.html). Inches are copied from that chart. Millimeters are inches × 25.4, rounded to three decimal places. Actual sheet can vary within mill tolerances, so confirm thickness with a caliper or the material cert when it matters.

| Gauge | Steel (HRPO / standard steel gauge) | Stainless steel | Aluminum |
| :---: | ---: | ---: | ---: |
| 10 | 0.1345 in (3.416 mm) | 0.1406 in (3.571 mm) | 0.1019 in (2.588 mm) |
| 11 | 0.1196 in (3.038 mm) | 0.1250 in (3.175 mm) | 0.0907 in (2.304 mm) |
| 12 | 0.1046 in (2.657 mm) | 0.1094 in (2.779 mm) | 0.0808 in (2.052 mm) |
| 13 | 0.0897 in (2.278 mm) | 0.0937 in (2.380 mm) | 0.0720 in (1.829 mm) |
| 14 | 0.0747 in (1.897 mm) | 0.0781 in (1.984 mm) | 0.0641 in (1.628 mm) |
| 15 | 0.0673 in (1.709 mm) | 0.0703 in (1.786 mm) | 0.0571 in (1.450 mm) |
| 16 | 0.0598 in (1.519 mm) | 0.0625 in (1.588 mm) | 0.0508 in (1.290 mm) |

Overlapping values were cross-checked against [Metal Supermarkets' Sheet Metal Gauge Chart](https://www.metalsupermarkets.com/sheet-metal-gauge-chart/) (that chart does not list gauges 13 or 15). For 13-gauge stainless, Engineering Toolbox lists 0.0937 in; some other charts round 0.09375 in to 0.0938 in.

When ordering or programming, it is safest to call out both the material and the decimal thickness, not just the gauge number.

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

## 🧩 Programming and nesting tips

Want to see how many rectangular parts fit on a sheet? Try the [Sheet Calculator](../sheet-calculator/). It is a simple estimate that uses only the numbers you type.

These are common, general practices for laser programming and nesting:

- **Lead-ins and lead-outs.** Start the cut on a lead-in away from a finished edge or sharp corner, so the pierce mark is less likely to show on the part.
- **Common-line cutting.** Where two parts share a straight edge, a single shared cut can save time and gas. Only use it when both parts can tolerate that shared edge, and watch heat buildup on thin material.
- **Micro-joints or tabs.** Leave small tabs so parts stay in the skeleton during cutting and unloading. Too few tabs and parts can tip, move, or fall into the slats; too many and they are hard to break out cleanly.
- **Keep small parts from tipping.** Nest small parts over slats, add tabs, or leave them attached to the skeleton so they do not tip or get blown by the assist gas.
- **Check grain or grain direction.** On some parts, especially those that will be bent later, grain direction matters. Line the nest up with the print or the forming plan.
- **Pierce placement.** Put pierces in scrap or in a lead-in whenever you can, not in the middle of a tight feature.
- **Spacing and heat.** Leave enough gap between parts for the kerf and for heat. Crowding thin stainless or aluminum can cause warping or edge burn.
- **Review the nest before it runs.** Check quantity, material, thickness, grain, lead-ins, tabs, and that no part hangs off the sheet.

<div class="nest-checklist" id="nest-checklist">
<p class="nest-title"><strong>✅ Before I Press Cycle Start</strong></p>
<ol class="nest-items">
<li><strong>Quantity</strong> — Check that part counts match the job.</li>
<li><strong>Material</strong> — Check that the sheet matches the metal called out (stainless, aluminum, HRPO, galvanized, or cold rolled).</li>
<li><strong>Thickness</strong> — Check decimal thickness, not just the gauge number.</li>
<li><strong>Grain direction</strong> — Line the nest up with the print or forming plan when grain matters.</li>
<li><strong>Lead-ins &amp; pierces</strong> — Put pierces and lead-ins in scrap or away from finished edges and sharp corners.</li>
<li><strong>Micro-joints / tabs</strong> — Leave small tabs where needed so parts and knockouts stay in place and don't tip up.</li>
<li><strong>Sheet fit</strong> — Check that no part hangs off the sheet.</li>
</ol>
<ul class="nest-cards">
<li><strong>Small knockouts in slots?</strong> Put a .001" micro tab in each slot so knockouts can't tip up and hit the cutting head, then knock them out with an air hammer (11 ga HRPO slotted panel).</li>
<li><strong>Tiny letters in thick stainless?</strong> Run a few engraving passes first to keep the heat down, then make the final cut through (3/16" stainless ornament).</li>
<li><strong>Customer wants knockouts left in?</strong> Leave them attached with small tabs (micro-joints) at the customer's request (14 ga galvanized plate).</li>
</ul>
</div>

<p class="sheet-ref">Also see: <a href="https://masstat2.github.io/cnc-laser-programmer-portfolio/resources/GCODE_CHEAT_SHEET.html">Code Reference (general)</a>, a general list of common G and M codes, put together from NIST and LinuxCNC sources (codes vary by machine, so check the manual).</p>

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

## 📚 Sources

- [The Engineering Toolbox — Weight vs. Gauges Chart](https://www.engineeringtoolbox.com/gauge-sheet-d_915.html)
- [Metal Supermarkets — Sheet Metal Gauge Chart](https://www.metalsupermarkets.com/sheet-metal-gauge-chart/) (cross-check)

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
