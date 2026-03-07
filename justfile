set shell := ["bash", "-euo", "pipefail", "-c"]

pcb := "output/pcbs/sailv3.kicad_pcb"
fabrication_dir := "output/fabrication/sailv3"
pcb_34 := "output/pcbs/sailv3_34.kicad_pcb"
fabrication_dir_34 := "output/fabrication/sailv3_34"

sailv3_pcb:
  ergogen .
  uv run main.py --tracks tracks.toml

sailv3: sailv3_pcb
  mkdir -p {{fabrication_dir}}/gerbers {{fabrication_dir}}/drill
  kicad-cli pcb drc --format json --output {{fabrication_dir}}/drc.json --exit-code-violations {{pcb}}
  kicad-cli pcb export gerbers --output {{fabrication_dir}}/gerbers {{pcb}}
  kicad-cli pcb export drill --output {{fabrication_dir}}/drill --generate-map --map-format pdf {{pcb}}

sailv3_34_pcb:
  ergogen .
  uv run main.py --tracks tracks_34.toml

sailv3_34: sailv3_34_pcb
  mkdir -p {{fabrication_dir_34}}/gerbers {{fabrication_dir_34}}/drill
  kicad-cli pcb drc --format json --output {{fabrication_dir_34}}/drc.json --exit-code-violations {{pcb_34}}
  kicad-cli pcb export gerbers --output {{fabrication_dir_34}}/gerbers {{pcb_34}}
  kicad-cli pcb export drill --output {{fabrication_dir_34}}/drill --generate-map --map-format pdf {{pcb_34}}
