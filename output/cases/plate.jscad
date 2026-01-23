function plate_extrude_2_2_outline_fn(){
    return new CSG.Path2D([[88.5,-110.5],[88.5,-51.5]]).appendArc([89.5,-50.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([125.5,-50.5]).appendArc([126.5,-49.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([126.5,-47.5]).appendArc([127.5,-46.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([144.5,-46.5]).appendArc([145.5,-45.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([145.5,-43.5]).appendArc([146.5,-42.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([167.5,-42.5]).appendArc([168.5,-43.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([168.5,-44]).appendArc([169.5,-45],{"radius":1,"clockwise":false,"large":false}).appendPoint([186.5,-45]).appendArc([187.5,-46],{"radius":1,"clockwise":true,"large":false}).appendPoint([187.5,-46.5]).appendArc([188.5,-47.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([224.7513443,-47.5]).appendArc([225.7513434,-48.4986548],{"radius":1,"clockwise":true,"large":false}).appendPoint([225.8451261,-118.2143213]).appendArc([225.7111524,-118.7156665],{"radius":1,"clockwise":true,"large":false}).appendPoint([222.15,-124.8837633]).appendPoint([222.15,-94.85]).appendPoint([207.85,-94.85]).appendPoint([207.85,-119.0918143]).appendPoint([205.0831682,-117.4943832]).appendPoint([198.1081682,-129.5754376]).appendPoint([210.1892226,-136.5504376]).appendPoint([213.3071667,-131.15]).appendPoint([218.5321866,-131.15]).appendPoint([212.3070413,-141.9322678]).appendArc([211.0117547,-142.3354482],{"radius":1,"clockwise":true,"large":false}).appendPoint([194.5025173,-134.4889821]).appendArc([194.3391602,-134.428163],{"radius":1,"clockwise":false,"large":false}).appendPoint([175.8739709,-129.3348311]).appendArc([175.781715,-129.3140228],{"radius":1,"clockwise":false,"large":false}).appendPoint([153.8064359,-125.4391882]).appendArc([153.0136789,-124.7114036],{"radius":1,"clockwise":true,"large":false}).appendPoint([149.6976006,-112.2429768]).appendArc([148.7311954,-111.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([89.5,-111.5]).appendArc([88.5,-110.5],{"radius":1,"clockwise":true,"large":false}).close().innerToCAG()
.subtract(
    CAG.circle({"center":[166.5,-82.5],"radius":2.2})
.union(
    CAG.circle({"center":[200.7,-111.25],"radius":2.2})
).union(
    CAG.circle({"center":[200.7,-68.5],"radius":2.2})
).union(
    CAG.circle({"center":[109.5,-90.5],"radius":2.2})
).union(
    CAG.circle({"center":[109.5,-71.5],"radius":2.2})
).union(
    new CSG.Path2D([[178.6103192,-123.8804953],[191.7190312,-128.6516763]]).appendPoint([196.4902122,-115.5429643]).appendPoint([183.3815002,-110.7717833]).appendPoint([178.6103192,-123.8804953]).close().innerToCAG()
).union(
    new CSG.Path2D([[158.4197699,-121.657838],[172.157838,-124.0802301]]).appendPoint([174.5802301,-110.342162]).appendPoint([160.842162,-107.9197699]).appendPoint([158.4197699,-121.657838]).close().innerToCAG()
).union(
    new CSG.Path2D([[169.025,-63.475],[182.975,-63.475]]).appendPoint([182.975,-49.525]).appendPoint([169.025,-49.525]).appendPoint([169.025,-63.475]).close().innerToCAG()
).union(
    new CSG.Path2D([[150.025,-60.975],[163.975,-60.975]]).appendPoint([163.975,-47.025]).appendPoint([150.025,-47.025]).appendPoint([150.025,-60.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[188.025,-65.975],[201.975,-65.975]]).appendPoint([201.975,-52.025]).appendPoint([188.025,-52.025]).appendPoint([188.025,-65.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[188.025,-84.975],[201.975,-84.975]]).appendPoint([201.975,-71.025]).appendPoint([188.025,-71.025]).appendPoint([188.025,-84.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[188.025,-103.975],[201.975,-103.975]]).appendPoint([201.975,-90.025]).appendPoint([188.025,-90.025]).appendPoint([188.025,-103.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[169.025,-82.475],[182.975,-82.475]]).appendPoint([182.975,-68.525]).appendPoint([169.025,-68.525]).appendPoint([169.025,-82.475]).close().innerToCAG()
).union(
    new CSG.Path2D([[169.025,-101.475],[182.975,-101.475]]).appendPoint([182.975,-87.525]).appendPoint([169.025,-87.525]).appendPoint([169.025,-101.475]).close().innerToCAG()
).union(
    new CSG.Path2D([[150.025,-79.975],[163.975,-79.975]]).appendPoint([163.975,-66.025]).appendPoint([150.025,-66.025]).appendPoint([150.025,-79.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[150.025,-98.975],[163.975,-98.975]]).appendPoint([163.975,-85.025]).appendPoint([150.025,-85.025]).appendPoint([150.025,-98.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[131.025,-64.975],[144.975,-64.975]]).appendPoint([144.975,-51.025]).appendPoint([131.025,-51.025]).appendPoint([131.025,-64.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[131.025,-83.975],[144.975,-83.975]]).appendPoint([144.975,-70.025]).appendPoint([131.025,-70.025]).appendPoint([131.025,-83.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[131.025,-102.975],[144.975,-102.975]]).appendPoint([144.975,-89.025]).appendPoint([131.025,-89.025]).appendPoint([131.025,-102.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[112.025,-68.975],[125.975,-68.975]]).appendPoint([125.975,-55.025]).appendPoint([112.025,-55.025]).appendPoint([112.025,-68.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[112.025,-87.975],[125.975,-87.975]]).appendPoint([125.975,-74.025]).appendPoint([112.025,-74.025]).appendPoint([112.025,-87.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[112.025,-106.975],[125.975,-106.975]]).appendPoint([125.975,-93.025]).appendPoint([112.025,-93.025]).appendPoint([112.025,-106.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[93.025,-68.975],[106.975,-68.975]]).appendPoint([106.975,-55.025]).appendPoint([93.025,-55.025]).appendPoint([93.025,-68.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[93.025,-87.975],[106.975,-87.975]]).appendPoint([106.975,-74.025]).appendPoint([93.025,-74.025]).appendPoint([93.025,-87.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[93.025,-106.975],[106.975,-106.975]]).appendPoint([106.975,-93.025]).appendPoint([93.025,-93.025]).appendPoint([93.025,-106.975]).close().innerToCAG()
).union(
    new CSG.Path2D([[207.85,-87.65],[222.15,-87.65]]).appendPoint([222.15,-51.35]).appendPoint([207.85,-51.35]).appendPoint([207.85,-87.65]).close().innerToCAG()
)).extrude({ offset: [0, 0, 2.2] });
}




                function plate_case_fn() {
                    

                // creating part 0 of case plate
                let plate__part_0 = plate_extrude_2_2_outline_fn();

                // make sure that rotations are relative
                let plate__part_0_bounds = plate__part_0.getBounds();
                let plate__part_0_x = plate__part_0_bounds[0].x + (plate__part_0_bounds[1].x - plate__part_0_bounds[0].x) / 2
                let plate__part_0_y = plate__part_0_bounds[0].y + (plate__part_0_bounds[1].y - plate__part_0_bounds[0].y) / 2
                plate__part_0 = translate([-plate__part_0_x, -plate__part_0_y, 0], plate__part_0);
                plate__part_0 = rotate([0,0,0], plate__part_0);
                plate__part_0 = translate([plate__part_0_x, plate__part_0_y, 0], plate__part_0);

                plate__part_0 = translate([0,0,0], plate__part_0);
                let result = plate__part_0;
                
            
                    return result;
                }
            
            
        
            function main() {
                return plate_case_fn();
            }

        