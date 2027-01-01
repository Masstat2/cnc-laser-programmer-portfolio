---
layout: default
title: "Code Reference (General) — Common CNC G & M Codes"
description: "General reference of common CNC G and M codes compiled from public NIST and LinuxCNC documentation. Not a machine manual or tied to a single control brand."
body_class: gcode-sheet-page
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

# 📋 Code Reference (general)

A general quick-reference summary of standard CNC G-codes and M-codes compiled from public NIST RS274/NGC and LinuxCNC documentation. This page is provided strictly as a general reference — not as a machine manual, a control-specific guide, or a claim of manual G-code authoring. Because code behavior varies across CNC controls and machine builders, always consult the official machine documentation before applying any command.

The sources below write these codes without a leading zero (for example, G0 or M3). This sheet also shows the two-digit form (G00, M03), which many controls treat as the same codes.

<a id="g-codes"></a>
## 🧭 G codes

| Code | Meaning |
| --- | --- |
| G00 (G0) | Rapid positioning move, usually at the machine's rapid rate rather than the cutting feed. |
| G01 (G1) | Straight-line move at the programmed feed rate. |
| G02 (G2) | Clockwise arc or helix at the feed rate. |
| G03 (G3) | Counterclockwise arc or helix at the feed rate. |
| G04 (G4) | Dwell: hold the axes still for a set time. In the sources below, that time is in seconds; some other controls use a different unit. |
| G17 | Select the XY plane (the usual plane for arcs). |
| G18 | Select the XZ plane (also called ZX). |
| G19 | Select the YZ plane. |
| G20 | Use inches for length units. |
| G21 | Use millimeters for length units. |
| G28 | Return to a predefined home position, sometimes by way of an intermediate point if one is given. |
| G40 | Turn off cutter radius compensation. |
| G41 | Turn on cutter radius compensation, with the tool on the left of the programmed path. |
| G42 | Turn on cutter radius compensation, with the tool on the right of the programmed path. |
| G90 | Absolute distance mode: axis values are positions in the current coordinate system. |
| G91 | Incremental distance mode: axis values are distances from the current position. |
| G92 | Set a coordinate offset so the current position reads as the values given. The machine does not move. |

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<a id="m-codes"></a>
## 🔢 M codes

| Code | Meaning |
| --- | --- |
| M00 (M0) | Program stop: pause until the cycle is started again. |
| M01 (M1) | Optional program stop: pause only if the optional-stop switch is on. |
| M02 (M2) | End the program. |
| M30 | End the program. On some controls this also does a pallet shuttle or reset. |
| M03 (M3) | Start the spindle clockwise. |
| M04 (M4) | Start the spindle counterclockwise. |
| M05 (M5) | Stop the spindle. |
| M06 (M6) | Change tools. |
| M07 (M7) | Turn mist coolant on. |
| M08 (M8) | Turn flood coolant on. |
| M09 (M9) | Turn coolant off (mist and flood). |
| M98 | Call a numbered subprogram (Fanuc-style). |
| M99 | Return from a numbered subprogram (Fanuc-style). |

M98 and M99 are covered in the LinuxCNC M-code and O-code documentation as Fanuc-style subprogram call and return. They are not in the NIST RS274/NGC M-code table (Table 7). Other controls may use different subroutine methods.

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<a id="sources"></a>
## 📚 Sources

- Kramer, Thomas R., Frederick M. Proctor, and Elena Messina. *The NIST RS274NGC Interpreter - Version 3*. NISTIR 6556. National Institute of Standards and Technology, August 2000. [Publication page](https://www.nist.gov/publications/nist-rs274ngc-interpreter-version-3).
- LinuxCNC. *G-Codes*. [https://linuxcnc.org/docs/html/gcode/g-code.html](https://linuxcnc.org/docs/html/gcode/g-code.html).
- LinuxCNC. *M-Codes*. [https://linuxcnc.org/docs/html/gcode/m-code.html](https://linuxcnc.org/docs/html/gcode/m-code.html).
- LinuxCNC. *O-Codes*, section "Fanuc-Style Numbered Programs" (for M98 and M99). [https://linuxcnc.org/docs/html/gcode/o-code.html#ocode:fanuc-style-programs](https://linuxcnc.org/docs/html/gcode/o-code.html#ocode:fanuc-style-programs).

<p align="center">
  <img src="../assets/divider-kerf.svg" alt="" width="100%">
</p>

<p align="center">⬅️ <a href="../">Back to my portfolio</a></p>

<p align="right"><a href="#top">↑ Back to top</a></p>

<p align="center">
  <img src="../assets/footer-wave.svg" alt="Fairview, Georgia" width="100%">
</p>
