module.exports = {
  params: {
    designator: "B", // for Button
    // side: "F",
    from: undefined,
    to: undefined,
  },
  body: (p) => `
    (module E73:SW_TACT_ALPS_SKQGABE010 (layer F.Cu) (tstamp 5BF2CC94)
        (descr "Low-profile SMD Tactile Switch, https://www.e-switch.com/product-catalog/tact/product-lines/tl3342-series-low-profile-smt-tact-switch")
        (tags "SPST Tactile Switch")

        ${p.at /* parametric position */}
        ${"" /* footprint reference */}
        (fp_text reference "${p.ref}" (at 0 0) (layer F.SilkS) ${p.ref_hide} (effects (font (size 1.27 1.27) (thickness 0.15))))
        (fp_text value "" (at 0 0) (layer F.SilkS) hide (effects (font (size 1.27 1.27) (thickness 0.15))))
        
        ${"" /* outline */}
        (fp_line (start 3.1 3.1) (end 3.1 -3.1) (layer F.SilkS) (width 0.15))
        (fp_line (start 3.1 -3.1) (end -3.1 -3.1) (layer F.SilkS) (width 0.15))
        (fp_line (start -3.1 -3.1) (end -3.1 3.1) (layer F.SilkS) (width 0.15))
        (fp_line (start -3.1 3.1) (end 3.1 3.1) (layer F.SilkS) (width 0.15))
        
        ${"" /* pins */}
        (pad 1 thru_hole circle (at -2.5 0 ${p.r}) (size 2.5 2.5) (drill 1.8) ${p.from})
        (pad 1 thru_hole circle (at  2.5 0 ${p.r}) (size 2.5 2.5) (drill 1.8) ${p.to})
    )
    
    `,
};
