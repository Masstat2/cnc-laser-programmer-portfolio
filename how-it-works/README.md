---
title: "How a CNC Laser Job Runs — Drawing to Ship-Ready Part"
description: "Step-by-step walk-through of how a precision CNC laser job runs on automated Amada systems — from drawing and PEP nest to laser cut, dimensional inspection, and ship-ready parts."
permalink: /how-it-works/
image:
  path: /assets/share/how-it-works.jpg
  width: 1200
  height: 630
  alt: "Output side of the Amada FO 4020NT, with a fresh sheet of metal on the shuttle table"
---

<a id="top"></a>
<p align="center">
  <img src="../assets/wordmark.svg" alt="Jason Vines. Original decorative steel nameplate artwork — not a photo of parts or equipment." width="100%">
</p>

<h1 align="center">⚙️ How a Laser Job Runs</h1>

<p align="center"><strong>A clear, step-by-step overview of the CNC laser fabrication workflow — written for shop floor peers, fellow machinists, and anyone who wants to see how raw sheet metal becomes an inspected, ship-ready part.</strong></p>

<p align="center">
  <a href="#how-a-laser-cutter-works"><span class="chip" style="--chip-accent:#d2b48c" title="How a laser cutter works"><span class="chip-v">How a laser cutter works</span></span></a>
  <a href="#the-drawing"><span class="chip" style="--chip-accent:#ff8a00" title="1 The drawing"><span class="chip-k">1</span> <span class="chip-v">The drawing</span></span></a>
  <a href="#the-nest"><span class="chip" style="--chip-accent:#ff8a00" title="2 The nest"><span class="chip-k">2</span> <span class="chip-v">The nest</span></span></a>
  <a href="#the-cut"><span class="chip" style="--chip-accent:#ff8a00" title="3 The cut"><span class="chip-k">3</span> <span class="chip-v">The cut</span></span></a>
  <a href="#cut-it-yourself"><span class="chip" style="--chip-accent:#ffb000" title="Try it: Cut it yourself"><span class="chip-k">Try it</span> <span class="chip-v">Cut it yourself</span></span></a>
  <a href="#the-skeleton"><span class="chip" style="--chip-accent:#e8edf2" title="4 The skeleton"><span class="chip-k">4</span> <span class="chip-v">The skeleton</span></span></a>
  <a href="#the-tower"><span class="chip" style="--chip-accent:#e3983a" title="5 The tower"><span class="chip-k">5</span> <span class="chip-v">The tower</span></span></a>
  <a href="#the-check"><span class="chip" style="--chip-accent:#e8edf2" title="6 The check"><span class="chip-k">6</span> <span class="chip-v">The check</span></span></a>
  <a href="#ready-to-ship"><span class="chip" style="--chip-accent:#ff8a00" title="7 Ready to ship"><span class="chip-k">7</span> <span class="chip-v">Ready to ship</span></span></a>
</p>

<p align="center">
  <img src="../assets/divider-kerf-animated.svg" alt="" width="100%">
</p>

<div class="steps-intro">
  <p>At <a href="https://www.metalworkingsolutions.com/">Metalworking Solutions</a>, I perform CNC laser programming and operate automated Amada laser cutting systems. Computer Numerical Control (CNC) guides the cutting head along exact programmed coordinates across 304 stainless steel, 5052 aluminum, HRPO (hot-rolled, pickled and oiled) steel, galvanized steel, and cold-rolled steel — usually 22 gauge sheet up to 10 gauge, and plate from 1/8 inch to 1 1/4 inch.</p>
  <p>Each production run follows seven disciplined stages: print review, nesting, laser cutting, skeleton unloading, automated tower cycling, dimensional inspection, and palletized shipping.</p>
</div>

<a id="how-a-laser-cutter-works"></a>
<div class="step-card">
  <div class="step-head">
    <h2>🔦 How a Laser Cutter Works</h2>
  </div>
  <ol>
    <li><strong>Focused Beam:</strong> The resonator generates a concentrated beam of light focused through precision optics to a pinpoint spot narrower than a pencil line.</li>
    <li><strong>Localized Melting:</strong> That concentrated energy heats and melts metal almost instantaneously along the programmed cut path.</li>
    <li><strong>Assist Gas:</strong> High-pressure assist gas flows coaxially through the nozzle to expel molten metal from the kerf. Nitrogen produces a clean, bright, oxide-free edge; oxygen supports exothermic cutting on thicker steel plate.</li>
    <li><strong>CNC Motion Path:</strong> The control system directs the cutting head along the exact programmed contours of every feature and profile.</li>
    <li><strong>Material Nesting:</strong> Parts are arranged efficiently across the sheet to minimize scrap, after which finished parts and the leftover skeleton are cleared from the bed.</li>
  </ol>
  <p>Consistent edge quality and dimensional accuracy depend on balancing five core parameters for each alloy and thickness: power, feed rate, assist gas, nozzle geometry, and focal position.</p>
</div>

<div class="steps">

<a id="the-drawing"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">1</span>
    <h2>✏️ The drawing</h2>
  </div>
  <p>Every job begins with a thorough review of the customer print — confirming tolerances, critical features, and material grade relative to downstream forming.</p>
  <div class="step-photos step-photos-single">
    <figure class="photo-tile is-new">
      <a href="../projects/images/drawing-hinge-guard-dec9.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/drawing-hinge-guard-dec9-930.webp 930w, ../projects/images/drawing-hinge-guard-dec9-480.webp 480w, ../projects/images/drawing-hinge-guard-dec9-800.webp 800w" sizes="(max-width: 519px) calc(100vw - 102px), 418px">
          <img src="../projects/images/drawing-hinge-guard-dec9.jpg" alt="A customer print I work from: a curved sheet metal guard with metric dimensions." width="1482" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>A customer print I work from: a curved sheet metal guard with metric dimensions.</em></figcaption>
    </figure>
  </div>
</div>

<a id="the-nest"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">2</span>
    <h2>🧩 The nest</h2>
  </div>
  <p>Nesting arranges individual parts onto a flat metal sheet to maximize yield while preserving cutting stability. Before releasing a nest to the machine, I verify part quantities, alloy, thickness, lead-ins, micro-joints, and sheet boundaries.</p>
  <div class="step-tip">
    <span class="step-tip-label">📐 From my Quick Reference</span>
    <p><strong>Review the nest before it runs.</strong> Check quantity, material, thickness, grain, lead-ins, tabs, and that no part hangs off the sheet. <a href="../tips/">See all the tips</a></p>
  </div>
  <p>If you want a longer explanation of how a nest is laid out, <a href="https://www.thefabricator.com/thefabricator/article/lasercutting/nesting-fundamentals-for-laser-cutting-stability">The Fabricator has an article on nesting fundamentals</a>, by Tim Heston. It is already on my <a href="https://masstat2.github.io/cnc-laser-programmer-portfolio/resources/HELPFUL_LINKS.html">Helpful Links</a> page.</p>
  <div class="step-photos">
    <figure class="photo-tile">
      <div class="panzoom-wrap">
        <div class="panzoom-toolbar">
          <button type="button" class="panzoom-btn panzoom-in" aria-label="Zoom in">+</button>
          <button type="button" class="panzoom-btn panzoom-out" aria-label="Zoom out">−</button>
          <button type="button" class="panzoom-btn panzoom-reset" aria-label="Reset zoom">Reset</button>
        </div>
        <div class="panzoom-viewport">
          <picture>
            <source type="image/webp" srcset="../projects/images/nest-printout.webp">
            <img src="../projects/images/nest-printout.jpg" alt="Printed nest layout showing parts laid out on a 42.5 x 120 inch sheet, with job and customer details blurred" width="1600" loading="lazy" decoding="async">
          </picture>
        </div>
        <p class="photo-caption"><em>A nest printout: parts laid out on a 42.5 x 120 inch sheet to save metal.</em>
          <a class="zoom-full" href="../projects/images/nest-printout.jpg" title="Open the full-size photo">Open the full-size photo</a>
        </p>
      </div>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/nest-control-screen.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/nest-control-screen-930.webp 930w, ../projects/images/nest-control-screen-800.webp 800w" sizes="(max-width: 600px) calc(100vw - 102px), (max-width: 700px) calc(100vw - 130px), (max-width: 1000px) calc(50vw - 71px), 429px">
          <img src="../projects/images/nest-control-screen.jpg" alt="The laser&#x27;s control screen showing the cutting program next to the nest layout, with the program name blurred" width="1600" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>The cutting program and nest layout on the laser&#x27;s control screen.</em></figcaption>
    </figure>
  </div>
</div>

<a id="the-cut"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">3</span>
    <h2>⚡ The cut</h2>
  </div>
  <p>Once verified, the cutting head executes the programmed toolpath while the shuttle table cycles sheets into and out of the cutting enclosure.</p>
  <div class="step-photos">
    <figure class="photo-tile">
      <a href="../projects/images/amada-4020-laser-head.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/amada-4020-laser-head-930.webp 930w, ../projects/images/amada-4020-laser-head-800.webp 800w" sizes="(max-width: 600px) calc(50vw - 57px), (max-width: 717px) calc(50vw - 70px), (max-width: 917px) calc(33.4vw - 51px), (max-width: 1000px) calc(25vw - 41px), 209px">
          <img src="../projects/images/amada-4020-laser-head.jpg" alt="Red Amada LASMAC cutting head on the FO 4020NT, cutting a sheet of metal with sparks under the nozzle" width="1231" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Amada LASMAC cutting head on the FO 4020NT, at work.</em></figcaption>
    </figure>
    <figure class="photo-tile video-tile">
      <a href="../projects/images/amada-3015-6k-cutting.mp4" title="Play the video (MP4)">
        <video muted playsinline preload="none" width="100%" poster="../projects/images/amada-3015-6k-cutting-poster.jpg" aria-label="Amada LCG 3015 AJ 6kW">
          <source src="../projects/images/amada-3015-6k-cutting.mp4" type="video/mp4">
        </video>
    <span class="gh-video-fallback"><img src="../projects/images/amada-3015-6k-cutting-poster.jpg" alt="Amada LCG 3015 AJ 6kW laser cutting video preview" width="480"><br>▶️ Watch the video (MP4)</span>
      </a>
      <figcaption class="photo-caption"><em>Amada 3015 6kW laser cutting.</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/amada-4020-output-side.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/amada-4020-output-side-930.webp 930w, ../projects/images/amada-4020-output-side-800.webp 800w" sizes="(max-width: 600px) calc(50vw - 57px), (max-width: 717px) calc(50vw - 70px), (max-width: 917px) calc(33.4vw - 51px), (max-width: 1000px) calc(25vw - 41px), 209px">
          <img src="../projects/images/amada-4020-output-side.jpg" alt="Output side of the Amada FO 4020NT, with a fresh sheet of metal on the shuttle table" width="1253" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Output side of the Amada FO 4020NT, with a fresh sheet on the shuttle table.</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/amada-4020-operator-console.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/amada-4020-operator-console-930.webp 930w, ../projects/images/amada-4020-operator-console-800.webp 800w" sizes="(max-width: 600px) calc(50vw - 57px), (max-width: 717px) calc(50vw - 70px), (max-width: 917px) calc(33.4vw - 51px), (max-width: 1000px) calc(25vw - 41px), 209px">
          <img src="../projects/images/amada-4020-operator-console.jpg" alt="Amada operator console on the FO 4020NT, with its touch screen, control buttons, and keyboard" width="1160" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Operator console on the Amada FO 4020NT.</em></figcaption>
    </figure>
  </div>
</div>

<section id="cut-it-yourself" class="scroll-cut" aria-labelledby="sc-title">
  <link rel="stylesheet" href="../assets/css/scroll-cut.css">
  <div class="sc-head">
    <h2 id="sc-title">🔥 Cut It Yourself</h2>
    <p class="sc-label"><span class="sc-label-dot" aria-hidden="true"></span>Demo illustration — not a real cutting program</p>
  </div>
  <p class="sc-intro">Scroll down — or use the slider and Play control — to watch a simulated laser cut a sample bracket. In production, internal features such as bolt holes and slots are sequenced before the outer profile so the part stays anchored in the sheet until the final cut.</p>
  <p class="sc-skip"><a href="#the-skeleton">Skip this demo ↓</a></p>
  <div class="sc-runway">
    <div class="sc-stage">
      <div class="sc-bar">
        <span class="sc-pill"><span class="sc-pill-dot" aria-hidden="true"></span><span class="sc-pill-text">Part free!</span></span>
        <span class="sc-pct"><b class="sc-pct-num">100</b>% cut</span>
      </div>
      <div class="sc-screen">
      <svg class="sc-svg" viewBox="0 0 640 400" role="img" aria-label="Demo illustration: a made-up sample bracket being cut. An original drawing of a flat sample bracket with two round bolt holes, a long center slot and a chamfered outer edge. A glowing laser dot cuts the holes first, then the slot, then the outer edge. This is a demo illustration, not a real cutting program." focusable="false">
        <defs>
          <linearGradient id="sc-sheet-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a424c"/><stop offset=".55" stop-color="#2b3138"/><stop offset="1" stop-color="#343b44"/></linearGradient>
          <linearGradient id="sc-part-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b6672"/><stop offset=".5" stop-color="#46505b"/><stop offset="1" stop-color="#58626e"/></linearGradient>
          <pattern id="sc-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#8a9ba8" stroke-width=".6" opacity=".16"/></pattern>
          <radialGradient id="sc-halo"><stop offset="0" stop-color="#fff3d1" stop-opacity=".95"/><stop offset=".22" stop-color="#ffb000" stop-opacity=".75"/><stop offset=".6" stop-color="#ff8a00" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>
        </defs>
        <rect class="sc-table" x="0" y="0" width="640" height="400" rx="0"/>
        <rect class="sc-sheet" x="10" y="10" width="620" height="380" rx="8"/>
        <rect x="10" y="10" width="620" height="380" rx="8" fill="url(#sc-grid)"/>
        <path class="sc-ticks" d="M50 10 v6 M90 10 v6 M130 10 v6 M170 10 v6 M210 10 v6 M250 10 v6 M290 10 v6 M330 10 v6 M370 10 v6 M410 10 v6 M450 10 v6 M490 10 v6 M530 10 v6 M570 10 v6 M610 10 v6 M10 50 h6 M10 90 h6 M10 130 h6 M10 170 h6 M10 210 h6 M10 250 h6 M10 290 h6 M10 330 h6 M10 370 h6 "/>
        <path class="sc-part" d="M300 70 H490 L560 140 V260 L490 330 H150 A40 40 0 0 1 110 290 V110 A40 40 0 0 1 150 70 H300 Z"/>
        <path class="sc-slug sc-slug-h1" style="--e:0.12" d="M200 116 A24 24 0 1 1 200 164 A24 24 0 1 1 200 116 Z"/>
        <path class="sc-slug sc-slug-h2" style="--e:0.24" d="M200 236 A24 24 0 1 1 200 284 A24 24 0 1 1 200 236 Z"/>
        <path class="sc-slug sc-slug-slot" style="--e:0.48" d="M308 182 H482 A18 18 0 0 1 482 218 H308 A18 18 0 0 1 308 182 Z"/>
      <g class="sc-f sc-f-h1" style="--s:0.03;--e:0.12">
        <path class="sc-guide" d="M200 116 A24 24 0 1 1 200 164 A24 24 0 1 1 200 116"/>
        <path class="sc-gap" d="M200 116 A24 24 0 1 1 200 164 A24 24 0 1 1 200 116" pathLength="100"/>
        <path class="sc-hot" d="M200 116 A24 24 0 1 1 200 164 A24 24 0 1 1 200 116" pathLength="100"/>
      </g>
      <g class="sc-f sc-f-h2" style="--s:0.15;--e:0.24">
        <path class="sc-guide" d="M200 236 A24 24 0 1 1 200 284 A24 24 0 1 1 200 236"/>
        <path class="sc-gap" d="M200 236 A24 24 0 1 1 200 284 A24 24 0 1 1 200 236" pathLength="100"/>
        <path class="sc-hot" d="M200 236 A24 24 0 1 1 200 284 A24 24 0 1 1 200 236" pathLength="100"/>
      </g>
      <g class="sc-f sc-f-slot" style="--s:0.28;--e:0.48">
        <path class="sc-guide" d="M308 182 H482 A18 18 0 0 1 482 218 H308 A18 18 0 0 1 308 182"/>
        <path class="sc-gap" d="M308 182 H482 A18 18 0 0 1 482 218 H308 A18 18 0 0 1 308 182" pathLength="100"/>
        <path class="sc-hot" d="M308 182 H482 A18 18 0 0 1 482 218 H308 A18 18 0 0 1 308 182" pathLength="100"/>
      </g>
      <g class="sc-f sc-f-outer" style="--s:0.52;--e:0.97">
        <path class="sc-guide" d="M300 70 H490 L560 140 V260 L490 330 H150 A40 40 0 0 1 110 290 V110 A40 40 0 0 1 150 70 H300"/>
        <path class="sc-gap" d="M300 70 H490 L560 140 V260 L490 330 H150 A40 40 0 0 1 110 290 V110 A40 40 0 0 1 150 70 H300" pathLength="100"/>
        <path class="sc-hot" d="M300 70 H490 L560 140 V260 L490 330 H150 A40 40 0 0 1 110 290 V110 A40 40 0 0 1 150 70 H300" pathLength="100"/>
      </g>
        <text class="sc-demo-text" x="26" y="378">DEMO ILLUSTRATION · NOT A REAL CUTTING PROGRAM</text>
        <g class="sc-dot" transform="translate(596 364)">
          <circle class="sc-halo" r="30" fill="url(#sc-halo)"/>
          <g class="sc-sparks"><line x1="9.0" y1="0.0" x2="18.0" y2="0.0"/><line x1="6.9" y1="5.8" x2="16.9" y2="14.1"/><line x1="0.8" y1="9.0" x2="1.4" y2="15.9"/><line x1="-5.8" y1="6.9" x2="-13.5" y2="16.1"/><line x1="-9.0" y1="0.0" x2="-18.0" y2="0.0"/><line x1="-6.4" y1="-6.4" x2="-15.6" y2="-15.6"/><line x1="-0.0" y1="-9.0" x2="-0.0" y2="-17.0"/><line x1="6.4" y1="-6.4" x2="14.8" y2="-14.8"/></g>
          <circle class="sc-ring" r="9"/>
          <circle r="4.6" fill="#ffb000"/>
          <circle r="2.2" fill="#fff"/>
        </g>
      </svg>      </div>
      <p class="sc-caption">Finished sample part. The laser cut the two holes first, then the slot, then the outside edge last.</p>
      <div class="sc-controls" hidden>
        <button type="button" class="sc-play" aria-label="Play the cut">▶ Play</button>
        <input type="range" class="sc-scrub" min="0" max="1000" step="1" value="1000" aria-label="Scrub the cut from start to finish" aria-valuetext="100% cut. Part free!">
      </div>
    </div>
    <div class="sc-spacer" aria-hidden="true"></div>
    <div class="sc-track" aria-hidden="true"></div>
  </div>
  <ol class="sc-legend">
    <li data-stage="1"><strong>Pierce &amp; inner holes.</strong> The laser first burns through the sheet at a start point. That is called a pierce. Then it cuts the small shapes inside the part. Here that is two bolt holes.</li>
    <li data-stage="2"><strong>Center slot.</strong> Next comes the long slot in the middle.</li>
    <li data-stage="3"><strong>Outer cut.</strong> The outside edge goes last, so the part stays held in the sheet until the very end.</li>
    <li data-stage="4"><strong>Part free!</strong> The part is loose. On a real job, the parts and the leftover sheet, called the skeleton, come off the table (see <a href="#the-skeleton">step 4</a>).</li>
  </ol>
  <p class="sc-note">This is an original drawing made for this page. It is not a customer part, and it is not a program from the machine.</p>
  <p class="sc-sr" role="status" aria-live="polite"></p>
</section>

<a id="the-skeleton"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">4</span>
    <h2>🦴 The skeleton</h2>
  </div>
  <p>After cutting concludes, the remaining web of scrap metal — the skeleton — is separated from the finished parts and cleared from the bed slats. Below are a completed skeleton and representative finished components from production runs I have programmed and cut.</p>
  <div class="step-photos">
    <figure class="photo-tile">
      <a href="../projects/images/skeleton-12ga-hrpo.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/skeleton-12ga-hrpo-930.webp 930w, ../projects/images/skeleton-12ga-hrpo-800.webp 800w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 70px), (max-width: 1000px) calc(33.4vw - 51px), 282px">
          <img src="../projects/images/skeleton-12ga-hrpo.jpg" alt="Leftover 12 gauge HRPO sheet skeleton on the laser bed slats after a nested cutting run, with rows of cut-out strips and holes" width="1600" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>12 gauge HRPO (hot-rolled, pickled and oiled) skeleton after a nested run on the laser.</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/slider-door-latch-12ga.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/slider-door-latch-12ga-930.webp 930w, ../projects/images/slider-door-latch-12ga-800.webp 800w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 70px), (max-width: 1000px) calc(33.4vw - 51px), 282px">
          <img src="../projects/images/slider-door-latch-12ga.jpg" alt="Laser-cut slider door latch part made from 12 gauge steel, cut on the Amada FO 4020NT" width="1448" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Slider door latch cut from 12 gauge steel on the Amada FO 4020NT.</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/galvanized-strips-16ga.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/galvanized-strips-16ga-930.webp 930w, ../projects/images/galvanized-strips-16ga-800.webp 800w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 70px), (max-width: 1000px) calc(33.4vw - 51px), 282px">
          <img src="../projects/images/galvanized-strips-16ga.jpg" alt="Strips of 16 gauge galvanized sheet metal cut on the laser" width="968" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>16 gauge galvanized strips cut on the laser.</em></figcaption>
    </figure>
  </div>
</div>

<a id="the-tower"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">5</span>
    <h2>🏗️ How the tower keeps the job moving</h2>
  </div>
  <p>On automated cells, the Amada AS LUL 3015 tower manages material flow with 7 raw-material shelves, 3 active cutting shelves, and 1 finished-goods shelf — enabling continuous loading and unloading during extended production runs.</p>

<div class="tower-diagram" id="tower-diagram">
<p class="tower-intro">Amada AS LUL 3015 load and unload tower — a tall rack that holds metal sheets and moves them on and off the laser.</p>
<ul class="tower-groups">
<li><strong>7 material shelves:</strong> Hold raw metal sheets waiting to be loaded onto the laser.</li>
<li><strong>3 cutting shelves:</strong> Allow continuous loading and unloading when running large jobs. A new sheet can go in while a finished sheet comes off, so a large job keeps running.</li>
<li><strong>1 finished-goods shelf:</strong> Holds finished cut sheets after they come off the laser.</li>
</ul>
</div>
  <div class="step-photos">
    <figure class="photo-tile">
      <a href="../assets/tower-as-lul.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../assets/tower-as-lul-930.webp 930w, ../assets/tower-as-lul-800.webp 800w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 70px), (max-width: 1000px) calc(33.4vw - 51px), 282px">
          <img src="../assets/tower-as-lul.jpg" alt="Amada AS LUL 3015 automated load/unload tower" width="1600" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Amada AS LUL 3015 automated load/unload tower</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../projects/images/amada-as-lul-3015-table-clearing.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/amada-as-lul-3015-table-clearing-930.webp 930w, ../projects/images/amada-as-lul-3015-table-clearing-800.webp 800w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 70px), (max-width: 1000px) calc(33.4vw - 51px), 282px">
          <img src="../projects/images/amada-as-lul-3015-table-clearing.jpg" alt="Amada AS LUL 3015 load/unload tower in the shop, waiting for the table to be cleared" width="1200" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Amada AS LUL 3015 load/unload tower waiting for table clearing.</em></figcaption>
    </figure>
    <figure class="photo-tile">
      <a href="../assets/machine-3015-4k.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../assets/machine-3015-4k-930.webp 930w, ../assets/machine-3015-4k-800.webp 800w, ../assets/machine-3015-4k.webp 1600w" sizes="(max-width: 600px) calc(62vw - 64px), (max-width: 700px) calc(62vw - 81px), (max-width: 717px) calc(50vw - 71px), (max-width: 1000px) calc(33.3vw - 51px), 283px">
          <img src="../assets/machine-3015-4k.jpg" alt="Amada FOL 3015 AJ 4kW laser cutting system with automated tower" width="1600" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Amada FOL 3015 AJ 4kW laser cutting system with automated tower</em></figcaption>
    </figure>
  </div>
</div>

<a id="the-check"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">6</span>
    <h2>🔍 The check</h2>
  </div>
  <p>Quality verification is built into every run, using calibrated tools such as an SPI digital caliper and tape measure to confirm parts meet print specifications within our .003-inch shop tolerance.</p>
  <div class="step-photos step-photos-single">
    <figure class="photo-tile is-new">
      <a href="../projects/images/caliper-and-tape-check-dec9.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/caliper-and-tape-check-dec9-930.webp 930w, ../projects/images/caliper-and-tape-check-dec9-480.webp 480w, ../projects/images/caliper-and-tape-check-dec9-800.webp 800w" sizes="(max-width: 519px) calc(100vw - 102px), 418px">
          <img src="../projects/images/caliper-and-tape-check-dec9.jpg" alt="Checking parts with an SPI digital caliper and a tape measure." width="1080" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Checking parts with an SPI digital caliper and a tape measure.</em></figcaption>
    </figure>
  </div>
</div>

<a id="ready-to-ship"></a>
<div class="step-card">
  <div class="step-head">
    <span class="step-num" aria-hidden="true">7</span>
    <h2>📦 Ready to ship</h2>
  </div>
  <p>Approved components are protected, stacked, wrapped, and palletized for safe delivery to the customer or next fabrication stage.</p>
  <div class="step-photos step-photos-single">
    <figure class="photo-tile is-new">
      <a href="../projects/images/parts-wrapped-on-pallet-ready-to-ship-dec3.jpg" title="Open the full-size photo">
        <picture>
          <source type="image/webp" srcset="../projects/images/parts-wrapped-on-pallet-ready-to-ship-dec3-930.webp 930w, ../projects/images/parts-wrapped-on-pallet-ready-to-ship-dec3-480.webp 480w, ../projects/images/parts-wrapped-on-pallet-ready-to-ship-dec3-800.webp 800w" sizes="(max-width: 519px) calc(100vw - 102px), 418px">
          <img src="../projects/images/parts-wrapped-on-pallet-ready-to-ship-dec3.jpg" alt="Finished sheet metal parts, wrapped and stacked on a pallet, ready to ship." width="1494" loading="lazy" decoding="async">
        </picture>
      </a>
      <figcaption class="photo-caption"><em>Finished sheet metal parts, wrapped and stacked on a pallet, ready to ship.</em></figcaption>
    </figure>
  </div>
</div>

</div>

<div class="steps-outro">
  <p>That is the usual path of a laser job, from the drawing and the nest, through the cut, to the skeleton, and back through the tower for the next sheet, then the check, and ready to ship.</p>
  <p>You can see more photos, the machines I run, and my resume on my website: the <a href="../gallery/">Photo Gallery</a>, <a href="../machines/">Machines I Run</a> and <a href="../resume/">Resume</a> pages. The <a href="../machines/#official-amada-pages">official Amada pages</a> for the equipment are linked on Machines I Run.</p>
</div>

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
