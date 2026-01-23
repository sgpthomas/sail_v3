// pimoroni Trackball Breakout
// https://shop.pimoroni.com/products/trackball-breakout?variant=27672765038675
// Params
//   pins / pads: do we want through holes or solder pads
//   both sides?

module.exports = {
  params: {
    designator: "MCU",
    orientation: "down",
    VCC: { type: "net", value: "VCC" },
    SDA: { type: "net", value: "SDA" },
    SCL: { type: "net", value: "SCL" },
    INT: { type: "net", value: "INT" },
    GND: { type: "net", value: "GND" },
    pad_pos: 6.5,
  },
  body: (p) => {
    const standard = `
      (module pimoroni_trackball (layer F.Cu) (tedit 5B307E4C)
      ${p.at /* parametric position */}

      ${"" /* footprint reference */}
      (fp_text reference "${p.ref}" (at 0 0) (layer F.SilkS) ${p.ref_hide} (effects (font (size 1.27 1.27) (thickness 0.15))))
      (fp_text value "" (at 0 0) (layer F.SilkS) hide (effects (font (size 1.27 1.27) (thickness 0.15))))
    
      ${"" /* component outline front */}
      (fp_line (start -12.5 8.15) (end -7.1 8.15) (layer F.SilkS) (width 0.15))
      (fp_line (start -7.1  8.15) (end -7.1 14) (layer F.SilkS) (width 0.15))
      (fp_line (start -7.1 14) (end 7.1 14) (layer F.SilkS) (width 0.15))
      (fp_line (start 7.1 14) (end 7.1 8.15) (layer F.SilkS) (width 0.15))
      (fp_line (start 7.1 8.15) (end 12.5 8.15) (layer F.SilkS) (width 0.15))

      (fp_line (start 12.5 8.15) (end 12.5 -8) (layer F.SilkS) (width 0.15))
      (fp_line (start 12.5 -8) (end -12.5 -8) (layer F.SilkS) (width 0.15))
      (fp_line (start -12.5 -8) (end -12.5 8.15) (layer F.SilkS) (width 0.15))

      ${"" /* component outline back */}
      (fp_line (start -12.5 8.15) (end -7.1 8.15) (layer B.SilkS) (width 0.15))
      (fp_line (start -7.1  8.15) (end -7.1 14) (layer B.SilkS) (width 0.15))
      (fp_line (start -7.1 14) (end 7.1 14) (layer B.SilkS) (width 0.15))
      (fp_line (start 7.1 14) (end 7.1 8.15) (layer B.SilkS) (width 0.15))
      (fp_line (start 7.1 8.15) (end 12.5 8.15) (layer B.SilkS) (width 0.15))

      (fp_line (start 12.5 8.15) (end 12.5 -8) (layer B.SilkS) (width 0.15))
      (fp_line (start 12.5 -8) (end -12.5 -8) (layer B.SilkS) (width 0.15))
      (fp_line (start -12.5 -8) (end -12.5 8.15) (layer B.SilkS) (width 0.15))

      ${"" /* mounting holes */}
      (pad "" np_thru_hole circle (at -9.8  5.45) (size 2.4 2.4) (drill 2.4) (layers *.Cu *.Mask))
      (pad "" np_thru_hole circle (at  9.8  5.45) (size 2.4 2.4) (drill 2.4) (layers *.Cu *.Mask))
      (pad "" np_thru_hole circle (at -9.8 -5.45) (size 2.4 2.4) (drill 2.4) (layers *.Cu *.Mask))
      (pad "" np_thru_hole circle (at  9.8 -5.45) (size 2.4 2.4) (drill 2.4) (layers *.Cu *.Mask))
      `;
    function pins(def_neg, def_pos) {
      const text_off = 2.5;
      return `
      
        ${"" /* pin names */}
        (fp_text user VCC (at  5.08  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer F.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15))))
        (fp_text user SDA (at  2.54  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer F.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15))))
        (fp_text user SCL (at  0     ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer F.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15))))
        (fp_text user INT (at -2.54  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer F.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15))))
        (fp_text user GND (at -5.08  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer F.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15))))

        ${"" /* pin names (back) */}
        (fp_text user VCC (at -5.08  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer B.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15)) (justify mirror)))
        (fp_text user SDA (at -2.54  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer B.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15)) (justify mirror)))
        (fp_text user SCL (at  0     ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer B.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15)) (justify mirror)))
        (fp_text user INT (at  2.54  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer B.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15)) (justify mirror)))
        (fp_text user GND (at  5.08  ${def_pos}${p.pad_pos - text_off} ${p.r + 90}) (layer B.SilkS) (effects (font (size 0.8 0.8) (thickness 0.15)) (justify mirror)))

        ${"" /* and now the actual pads (front) */}
        (pad 1 smd rect (at  5.08 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "F.Cu" "F.Paste" "F.Mask") ${p.VCC})
        (pad 2 smd rect (at  2.54 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "F.Cu" "F.Paste" "F.Mask") ${p.SDA})
        (pad 3 smd rect (at     0 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "F.Cu" "F.Paste" "F.Mask") ${p.SCL})
        (pad 4 smd rect (at -2.54 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "F.Cu" "F.Paste" "F.Mask") ${p.INT})
        (pad 5 smd rect (at -5.08 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "F.Cu" "F.Paste" "F.Mask") ${p.GND})

        ${"" /* and now the actual pads (back) */}
        (pad 1 smd rect (at -5.08 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "B.Cu" "B.Paste" "B.Mask") ${p.VCC})
        (pad 2 smd rect (at -2.54 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "B.Cu" "B.Paste" "B.Mask") ${p.SDA})
        (pad 3 smd rect (at     0 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "B.Cu" "B.Paste" "B.Mask") ${p.SCL})
        (pad 4 smd rect (at  2.54 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "B.Cu" "B.Paste" "B.Mask") ${p.INT})
        (pad 5 smd rect (at  5.08 ${def_pos}${p.pad_pos} 0) (size 1.5 2.0) (layers "B.Cu" "B.Paste" "B.Mask") ${p.GND})
      `;
    }
    if (p.orientation == "down") {
      return `
        ${standard}
        ${pins("-", "")})
        `;
    } else {
      return `
        ${standard}
        ${pins("", "-")})
        `;
    }
  },
};
