# sail_v3

Split ergonomic keyboard project built with Ergogen + KiCad.

## Photos

### Assembled prototype

![Assembled prototype, top view](images/sailv3-assembled-top.jpeg)

![Assembled prototype, wide shot](images/sailv3-assembled-wide.jpeg)

![Right half close-up](images/sailv3-right-half-closeup.jpeg)

### Bare PCB

![Bare and partially assembled PCB](images/sailv3-pcb-bare-and-caps.jpeg)

## PCB Variants

- `sailv3`: main PCB
- `sailv3_34`: no outer column + no `mod_cluster`

### 34-key layout

![sailv3_34 layout screenshot](images/sailv3-34-layout-screenshot.png)

## Key Parts

- Reset button: `E73:SW_TACT_ALPS_SKQGABE010` footprint (`footprints/kailh_mute_button.js`) — likely ALPS `SKQGABE010` (the footprint also references E-Switch TL3342-series in its description).
- Trackball: Pimoroni Trackball Breakout, part `PIM447` (`footprints/pimoroni_trackball.js`).
- Encoder footprint/project: `THQWGD001` (`footprints/THQWGD001.js`) and 3D print project links:
  - GitHub: https://github.com/Taro-Hayashi/THQWGD001
  - Printables: https://www.printables.com/model/949835-1u-wheel-encoder-thqwgd001

## Quick Commands

- `just sailv3_pcb`: generate PCB + apply routes for `sailv3`
- `just sailv3`: run full fabrication flow for `sailv3` (DRC, gerbers, drill)
- `just sailv3_34_pcb`: generate PCB + apply routes for `sailv3_34`
- `just sailv3_34`: run full fabrication flow for `sailv3_34` (DRC, gerbers, drill)

## Notes

- Fill in build details, BOM, firmware, and assembly steps here.
- Add links to CI artifacts once your workflow is finalized.
