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

## Quick Commands

- `just sailv3_pcb`: generate PCB + apply routes for `sailv3`
- `just sailv3`: run full fabrication flow for `sailv3` (DRC, gerbers, drill)
- `just sailv3_34_pcb`: generate PCB + apply routes for `sailv3_34`
- `just sailv3_34`: run full fabrication flow for `sailv3_34` (DRC, gerbers, drill)

## Notes

- Fill in build details, BOM, firmware, and assembly steps here.
- Add links to CI artifacts once your workflow is finalized.
