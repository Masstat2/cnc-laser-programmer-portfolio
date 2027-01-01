---
title: "Materials I Cut — 22 Gauge Sheet to 1 1/4 Inch Plate"
description: "Metals cut on automated Amada CNC lasers: 304 stainless steel, 5052 aluminum, HRPO, galvanized, and cold-rolled steel — usually 22 gauge sheet up to 10 gauge, plus plate from 1/8 inch to 1 1/4 inch."
permalink: /materials/
image:
  path: /assets/share/projects.jpg
  width: 1269
  height: 666
  alt: "Formed channels with laser-cut holes, slots, and notches, 14 ga HRPO"
---

<a id="top"></a>
<p align="center">
  <img src="../assets/wordmark.svg" alt="Jason Vines. Original decorative steel nameplate artwork — not a photo of parts or equipment." width="100%">
</p>

<a id="materials-i-cut"></a>
# 🧱 Materials I Cut

A technical summary of the sheet and plate materials I program and cut on Amada CNC lasers — covering 304 stainless steel, 5052 aluminum, HRPO (hot-rolled, pickled and oiled) steel, galvanized steel, and cold-rolled steel. Typical production runs are usually 22 gauge sheet up to 10 gauge, alongside heavier plate from 1/8 inch to 1 1/4 inch. Use the interactive metal selector and edge-on thickness visualizer below to compare nominal gauges against our .003-inch shop tolerance.

<nav class="jump-bar" aria-label="Jump to a materials section">
  <span class="jump-bar-label">Jump to</span>
  <a href="#pick-a-metal">Pick a Metal</a>
  <a href="#gauge-side-view">Gauge Side View</a>
  <a href="#metal-hrpo">HRPO</a>
  <a href="#metal-stainless">304 Stainless</a>
  <a href="#metal-galvanized">Galvanized</a>
  <a href="#metal-cold-rolled">Cold-Rolled</a>
  <a href="#metal-aluminum">5052 Aluminum</a>
</nav>

<h2 id="pick-a-metal">🧲 Pick a Metal</h2>

<div class="metal-swatches">
<ul class="metal-swatch-row">
<li class="metal-swatch metal-swatch-stainless"><a href="#metal-stainless" data-metal="stainless"><span class="metal-swatch-plate" aria-hidden="true"></span><span class="metal-swatch-name">304 Stainless</span></a></li>
<li class="metal-swatch metal-swatch-hrpo"><a href="#metal-hrpo" data-metal="hrpo"><span class="metal-swatch-plate" aria-hidden="true"></span><span class="metal-swatch-name">HRPO Steel</span></a></li>
<li class="metal-swatch metal-swatch-galvanized"><a href="#metal-galvanized" data-metal="galvanized"><span class="metal-swatch-plate" aria-hidden="true"></span><span class="metal-swatch-name">Galvanized</span></a></li>
<li class="metal-swatch metal-swatch-cold-rolled"><a href="#metal-cold-rolled" data-metal="cold-rolled"><span class="metal-swatch-plate" aria-hidden="true"></span><span class="metal-swatch-name">Cold-Rolled Steel</span></a></li>
<li class="metal-swatch metal-swatch-aluminum"><a href="#metal-aluminum" data-metal="aluminum"><span class="metal-swatch-plate" aria-hidden="true"></span><span class="metal-swatch-name">5052 Aluminum</span></a></li>
</ul>
</div>

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<link rel="stylesheet" href="../assets/css/gauge-sideview.css">

<section id="gauge-side-view" class="gsv" aria-labelledby="gsv-heading">
<h2 id="gsv-heading">📐 Gauge Thickness Side View</h2>
<p class="gsv-lead">Compare two sheet thicknesses side by side at true relative scale. Because gauge numbers are inverse (higher numbers represent thinner sheet) and vary by alloy standard, this visualizer plots both sheets edge-on alongside an orange .003-inch reference mark representing my shop tolerance. Values reflect nominal reference figures from The Engineering Toolbox; always verify critical stock with a calibrated caliper or mill certification.</p>
<noscript><p><strong>This tool needs JavaScript turned on to work.</strong> The full gauge chart is on the <a href="../tips/">Laser Cutting Quick Reference</a> page.</p></noscript>
<p class="gsv-label" id="gsv-presets-label">Quick picks from my shop work</p>
<ul class="gsv-presets" id="gsv-presets" aria-labelledby="gsv-presets-label"></ul>
<div class="gsv-pickers">
<fieldset class="gsv-card is-a">
<legend>Sheet A</legend>
<div class="gsv-field"><label for="gsv-metal-a">Metal</label><select id="gsv-metal-a"></select></div>
<div class="gsv-field"><label for="gsv-thick-a">Thickness</label><select id="gsv-thick-a"></select></div>
</fieldset>
<button type="button" class="gsv-swap" id="gsv-swap" aria-label="Swap Sheet A and Sheet B" title="Swap A and B">⇄</button>
<fieldset class="gsv-card is-b">
<legend>Sheet B</legend>
<div class="gsv-field"><label for="gsv-metal-b">Metal</label><select id="gsv-metal-b"></select></div>
<div class="gsv-field"><label for="gsv-thick-b">Thickness</label><select id="gsv-thick-b"></select></div>
</fieldset>
</div>
<div class="gsv-stage" id="gsv-stage"></div>
<p class="gsv-ratio" id="gsv-ratio" aria-live="polite"></p>
<div class="gsv-read" aria-live="polite">
<div class="gsv-rcard is-a" id="gsv-read-a"></div>
<div class="gsv-rcard is-b" id="gsv-read-b"></div>
</div>
<p class="gsv-note">Both sheets are drawn edge-on at the same scale, so the ruler on the left tells you the real thickness. The small orange mark on the right is .003 in, the shop tolerance I work within, drawn at that same scale. It is tiny on purpose. This is a simple drawing from nominal gauge numbers, not a measurement of my parts. Real sheet can vary a little, so use a caliper or the material cert when it matters. Thicknesses come from <a href="https://www.engineeringtoolbox.com/gauge-sheet-d_915.html">The Engineering Toolbox, "Weight vs. Gauges Chart"</a>, the same chart as the <a href="../tips/">Laser Cutting Quick Reference</a>. That chart lists galvanized gauges a little thicker than plain steel (14 gauge galvanized is 0.079 in), so check galvanized with a caliper. The 1/8", 3/16", 1/4" and 3/4" sizes are the thicknesses of parts shown in the photos on this page.</p>
</section>

The table below lists only the specific gauges and thicknesses that appear in photo captions, file names, or project write-ups. A gauge-to-thickness chart is on the [Laser Cutting Quick Reference](../tips/) page.

| Material | Gauges/thickness shown on this site | Example photos/pages |
| --- | --- | --- |
| HRPO (hot rolled, pickled and oiled steel) | 11 gauge, 12 gauge, and 14 gauge. Photos added Dec 2, 2026 also show 3/4 inch HRPO. | [Slotted Panel in 11 Gauge HRPO](../projects/slotted-panel/); [12 gauge skeleton](../projects/images/skeleton-12ga-hrpo-800.webp); [12 gauge slider door latch](../projects/images/slider-door-latch-12ga-800.webp); [14 ga formed channels, curved panels](../projects/); [3/4 inch HRPO part](../projects/images/hrpo-bar-three-quarter-inch-top-dec2-800.webp) |
| Stainless steel (grades I cut include 304) | 11 gauge, and 3/16 inch plate. Photos added Dec 2, 2026 also show 1/8 inch 304 stainless steel. | [11 ga bottle opener](../projects/#laser-cut-bottle-opener); [Christmas Ornament with Company Logo](../projects/christmas-ornament/) (3/16 inch); [1/8 inch 304 stainless steel washers](../projects/images/stainless-304-washer-eighth-inch-dec2-800.webp) |
| Galvanized steel | 14 gauge and 16 gauge | [16 gauge strips](../projects/images/galvanized-strips-16ga-800.webp); [14 gauge parts](../gallery/) |
| Cold rolled steel | 1/4 inch (photos added Dec 2, 2026) | [1/4 inch cold rolled steel plates with slots and chamfered corners](../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-a-800.webp) |
| Aluminum (grades I cut include 5052) | The site says I cut aluminum in the usual range above. No aluminum part photos, and no specific aluminum gauges or thicknesses, are shown on the site yet. | Stated on the [home page](../), [How a Laser Job Runs](../how-it-works/), [Machines I Run](../machines/), and [Resume](../resume/) |

My sheet range — usually 22 gauge sheet up to 10 gauge — and plate from 1/8 inch to 1 1/4 inch are stated on the pages above. The photos on this site show 11, 12, 14, and 16 gauge, plus 3/16 inch stainless plate. There are not yet photos labeled 10 gauge, 22 gauge, 1/8 inch plate, or 1 1/4 inch plate. Photos added Dec 2, 2026 also show 1/8 inch 304 stainless steel (washers), 1/4 inch cold rolled steel, and a 3/4 inch HRPO steel part.

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

## 📸 Photos

Thumbnails below use the smaller photos already on the site. Click a photo to open the full-size picture.

<a id="metal-hrpo"></a>
### HRPO

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/skeleton-12ga-hrpo.jpg"><picture><source type="image/webp" srcset="../projects/images/skeleton-12ga-hrpo-930.webp 930w, ../projects/images/skeleton-12ga-hrpo-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/skeleton-12ga-hrpo-800.webp" alt="Leftover 12 gauge HRPO sheet skeleton on the laser bed slats after a nested cutting run, with rows of cut-out strips and holes" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

12 gauge HRPO skeleton after a nested run on the laser. Also on the [home page](../#project-showcase), the [Gallery](../gallery/), and [How a Laser Job Runs](../how-it-works/#the-skeleton).

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/slotted-panel.jpg"><picture><source type="image/webp" srcset="../projects/images/slotted-panel.webp 997w, ../projects/images/slotted-panel-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/slotted-panel-800.webp" alt="Finished laser-cut 11 gauge HRPO slotted panel" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/slotted-panel-on-sheet.jpg"><picture><source type="image/webp" srcset="../projects/images/slotted-panel-on-sheet-930.webp 930w, ../projects/images/slotted-panel-on-sheet-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/slotted-panel-on-sheet-800.webp" alt="The HRPO part still in the sheet on the laser, before the slot knockouts are removed" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

[Slotted Panel in 11 Gauge HRPO](../projects/slotted-panel/). Laser cut from 11 gauge HRPO steel (hot rolled, pickled and oiled).

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/part-01.jpg"><picture><source type="image/webp" srcset="../projects/images/part-01-930.webp 930w, ../projects/images/part-01-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/part-01-800.webp" alt="Formed channels with laser-cut holes, slots, and notches — 14 ga HRPO" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/part-02.jpg"><picture><source type="image/webp" srcset="../projects/images/part-02-930.webp 930w, ../projects/images/part-02-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/part-02-800.webp" alt="Formed channels with laser-cut slots and cutouts — 14 ga HRPO" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/part-03.jpg"><picture><source type="image/webp" srcset="../projects/images/part-03-930.webp 930w, ../projects/images/part-03-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/part-03-800.webp" alt="Large curved panels — 14 ga HRPO" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

14 ga HRPO: [formed channels](../projects/#formed-channels), [formed channels with slots and cutouts](../projects/#formed-channels-with-slots-and-cutouts), and [large curved panels](../projects/#large-curved-panels). Write-ups are on the [projects](../projects/) page.

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/slider-door-latch-12ga.jpg"><picture><source type="image/webp" srcset="../projects/images/slider-door-latch-12ga-930.webp 930w, ../projects/images/slider-door-latch-12ga-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/slider-door-latch-12ga-800.webp" alt="Laser-cut slider door latch part made from 12 gauge HRPO steel, cut on the Amada FO 4020NT" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

Slider door latch cut from 12 gauge HRPO steel on the Amada FO 4020NT. Also on the [Gallery](../gallery/) and the [home Project Showcase](../#project-showcase).

<div class="photo-grid">

<figure class="photo-tile is-wide">
  <a href="../projects/images/hrpo-bar-three-quarter-inch-top-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/hrpo-bar-three-quarter-inch-top-dec2-930.webp 930w, ../projects/images/hrpo-bar-three-quarter-inch-top-dec2-480.webp 480w, ../projects/images/hrpo-bar-three-quarter-inch-top-dec2-800.webp 800w, ../projects/images/hrpo-bar-three-quarter-inch-top-dec2.jpg 1600w" sizes="(max-width: 1000px) 100vw, 952px"><img src="../projects/images/hrpo-bar-three-quarter-inch-top-dec2-800.webp" srcset="../projects/images/hrpo-bar-three-quarter-inch-top-dec2-480.webp 480w, ../projects/images/hrpo-bar-three-quarter-inch-top-dec2-800.webp 800w, ../projects/images/hrpo-bar-three-quarter-inch-top-dec2.jpg 1600w" sizes="(max-width: 1000px) 100vw, 952px" alt="A 3/4 inch HRPO steel part with chamfered corners and a round hole, cut on the laser." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile is-wide">
  <a href="../projects/images/hrpo-bar-three-quarter-inch-edge-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-930.webp 930w, ../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-480.webp 480w, ../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-800.webp 800w, ../projects/images/hrpo-bar-three-quarter-inch-edge-dec2.jpg 1600w" sizes="(max-width: 1000px) 100vw, 952px"><img src="../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-800.webp" srcset="../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-480.webp 480w, ../projects/images/hrpo-bar-three-quarter-inch-edge-dec2-800.webp 800w, ../projects/images/hrpo-bar-three-quarter-inch-edge-dec2.jpg 1600w" sizes="(max-width: 1000px) 100vw, 952px" alt="Side view of the same 3/4 inch HRPO part, showing the laser-cut edge." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

3/4 inch HRPO steel part with chamfered corners and a round hole, cut on the laser. Photos added Dec 2, 2026. See the [Gallery](../gallery/) and the [home Project Showcase](../#project-showcase).

<a id="metal-stainless"></a>
### Stainless steel

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/part-04.jpg"><picture><source type="image/webp" srcset="../projects/images/part-04-930.webp 930w, ../projects/images/part-04-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/part-04-800.webp" alt="Laser-cut bottle opener — 11 ga stainless steel" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

[Laser-cut bottle opener](../projects/#laser-cut-bottle-opener) in 11 ga stainless steel.

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/into-the-storm-ornament.jpg"><picture><source type="image/webp" srcset="../projects/images/into-the-storm-ornament-930.webp 930w, ../projects/images/into-the-storm-ornament-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/into-the-storm-ornament-800.webp" alt="Laser-cut stainless Christmas ornament with a bison and the words INTO THE STORM" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

[Christmas Ornament with Company Logo](../projects/christmas-ornament/). Cut from 3/16" stainless steel on the laser, then run through the Costa for a textured finish.

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/stainless-304-washer-eighth-inch-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/stainless-304-washer-eighth-inch-dec2-930.webp 930w, ../projects/images/stainless-304-washer-eighth-inch-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/stainless-304-washer-eighth-inch-dec2-800.webp" alt="A 1/8 inch 304 stainless steel washer." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/stainless-304-washer-sheet-eighth-inch-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/stainless-304-washer-sheet-eighth-inch-dec2-930.webp 930w, ../projects/images/stainless-304-washer-sheet-eighth-inch-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/stainless-304-washer-sheet-eighth-inch-dec2-800.webp" alt="A sheet of 1/8 inch 304 stainless steel washers, still in the sheet." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

1/8 inch 304 stainless steel washers, photos added Dec 2, 2026. See the [Parts section of the Gallery](../gallery/README.md#parts).

<a id="metal-galvanized"></a>
### Galvanized steel

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/galvanized-strips-16ga.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-strips-16ga-930.webp 930w, ../projects/images/galvanized-strips-16ga-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-strips-16ga-800.webp" alt="Strips of 16 gauge galvanized sheet metal cut on the laser" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

16 gauge galvanized strips cut on the laser. Also on the [home Project Showcase](../#project-showcase) and the [Gallery](../gallery/).

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/galvanized-plate-14ga.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-plate-14ga-930.webp 930w, ../projects/images/galvanized-plate-14ga-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-plate-14ga-800.webp" alt="14 gauge galvanized plate cut on the laser, with the Amada AMS 3015 ROS table in the background" width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/galvanized-part-14ga-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-part-14ga-dec2-930.webp 930w, ../projects/images/galvanized-part-14ga-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-part-14ga-dec2-800.webp" alt="Laser-cut 14 gauge galvanized part with two large round cutouts, on the laser shuttle table." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/galvanized-part-in-sheet-14ga-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-part-in-sheet-14ga-dec2-930.webp 930w, ../projects/images/galvanized-part-in-sheet-14ga-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-part-in-sheet-14ga-dec2-800.webp" alt="The same 14 gauge galvanized part still in the sheet, on the laser shuttle table." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/galvanized-knockouts-14ga-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-knockouts-14ga-dec2-930.webp 930w, ../projects/images/galvanized-knockouts-14ga-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-knockouts-14ga-dec2-800.webp" alt="Close-up of knockouts in 14 gauge galvanized, left attached with small tabs (micro-joints) at the customer's request." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/galvanized-plate-holes-14ga-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-plate-holes-14ga-dec2-930.webp 930w, ../projects/images/galvanized-plate-holes-14ga-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-plate-holes-14ga-dec2-800.webp" alt="14 gauge galvanized plate with two rows of holes and corner chamfers." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/galvanized-etch-closeup-14ga-dec2.jpg"><picture><source type="image/webp" srcset="../projects/images/galvanized-etch-closeup-14ga-dec2-930.webp 930w, ../projects/images/galvanized-etch-closeup-14ga-dec2-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/galvanized-etch-closeup-14ga-dec2-800.webp" alt="Close-up of the small laser-etched marking on the 14 gauge galvanized plate." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

14 gauge galvanized parts, including photos added on Dec 2, 2026. See the [Gallery](../gallery/) and the [home Project Showcase](../#project-showcase).

<a id="metal-cold-rolled"></a>
### Cold rolled steel

<div class="photo-grid">

<figure class="photo-tile">
  <a href="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-a.jpg"><picture><source type="image/webp" srcset="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-a-930.webp 930w, ../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-a-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-a-800.webp" alt="1/4 inch cold rolled steel plates with slots and chamfered corners." width="930" loading="lazy" decoding="async"></picture></a>
</figure>

<figure class="photo-tile">
  <a href="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-b.jpg"><picture><source type="image/webp" srcset="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-b-1600.webp 932w, ../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-b-800.webp 800w" sizes="(max-width: 600px) calc(78vw - 24px), (max-width: 700px) calc(78vw - 39px), (max-width: 1000px) calc(33.3vw - 27px), 306px"><img src="../projects/images/cold-rolled-slotted-plates-quarter-inch-dec2-b-800.webp" alt="Another view of the 1/4 inch cold rolled steel plates with slots and chamfered corners." width="932" loading="lazy" decoding="async"></picture></a>
</figure>

</div>

1/4 inch cold-rolled steel plates with slots and chamfered corners. See the [Parts section of the Gallery](../gallery/README.md#parts).

<a id="metal-aluminum"></a>
### 5052 Aluminum

<p class="material-note"><strong>5052 Aluminum:</strong> I program and cut 5052 aluminum on Amada CNC lasers, usually 22 gauge sheet up to 10 gauge, within a .003-inch shop tolerance.</p>

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
