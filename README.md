# sail_v3

Split ergonomic keyboard project built with Ergogen + KiCad. This keyboard strongly resembles the Corne, but I wanted to design something myself for the sake of learning.

This board also has support for a rotary encoder and a Pimoroni trackball that you can put on either half.

I also added a 34 key variant, though I have not actually had this manufactured myself yet, so use at your own risk.

## Manufacturing

You can download the files necessary for manufacturing from the CI. If you go to the actions tab, and then click on the latest successful run, you should be able to download the fabrication files from the artifacts section.

I have tested this with JLCPCB. You can just upload the zip file in it's entirety. You can choose whatever settings that you want, but I have used 1.6mm thickness with a Black PCB and then using LeadFree HASL for the surface finish. I leave everything else at the default setting.

## Photos

### Assembled prototype

This was my first attempt at using CAD at all to design the case. And so I made some errors with sizing, hence the taped on batteries and the Pimoroni batteries.

![Assembled prototype, top view](images/sailv3-assembled-top.jpeg)

![Assembled prototype, wide shot](images/sailv3-assembled-wide.jpeg)

![Right half close-up](images/sailv3-right-half-closeup.jpeg)

### Bare PCB

![Bare and partially assembled PCB](images/sailv3-pcb-bare-and-caps.jpeg)

## PCB Variants

- `sailv3`: main PCB
- `sailv3_34`: no outer column + no `mod_cluster`

### 34-key layout

This is a version where I just chopped off the outer column and removed the inner thumb key. I feel like the thumb keys look like they extend far down, but I like this positioning on my 42 key variant, so it's probably fine.

![sailv3_34 layout screenshot](images/sailv3-34-layout-screenshot.png)

## Quick Commands

- `just sailv3_pcb`: generate PCB + apply routes for `sailv3`
- `just sailv3`: run full fabrication flow for `sailv3` (DRC, gerbers, drill)
- `just sailv3_34_pcb`: generate PCB + apply routes for `sailv3_34`
- `just sailv3_34`: run full fabrication flow for `sailv3_34` (DRC, gerbers, drill)

## TODO

- Source links for all of the various parts that I used
- Document this Kicad wiring tool that I built
- Include case files, or link to the Onshape project
- Fix silkscreen for the JST battery connector
- Move JST battery connector
- Trackpoint support?? Would be fun to experiment with this
- Move battery switch down a little bit
