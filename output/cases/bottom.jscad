function board_extrude_1_outline_fn(){
    return new CSG.Path2D([[88.5,-109.5],[88.5,-33.3593355]]).appendArc([90.354402,-31.3646422],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8546672,-26.5106082]).appendArc([157.1453366,-26.5105699],{"radius":2,"clockwise":true,"large":false}).appendPoint([223.8819068,-31.3641387]).appendArc([225.7367856,-33.3729805],{"radius":2,"clockwise":true,"large":false}).appendPoint([225.0819286,-126.1908634]).appendArc([224.7208881,-127.3230407],{"radius":2,"clockwise":true,"large":false}).appendPoint([212.6714997,-144.5507078]).appendArc([210.4638024,-145.3218354],{"radius":2,"clockwise":true,"large":false}).appendPoint([153.5168003,-128.4289099]).appendArc([152.8937615,-128.1175926],{"radius":2,"clockwise":true,"large":false}).appendPoint([131.0308203,-111.8939023]).appendArc([129.8389938,-111.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([90.5,-111.5]).appendArc([88.5,-109.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1] });
}




                function bottom_case_fn() {
                    

                // creating part 0 of case bottom
                let bottom__part_0 = board_extrude_1_outline_fn();

                // make sure that rotations are relative
                let bottom__part_0_bounds = bottom__part_0.getBounds();
                let bottom__part_0_x = bottom__part_0_bounds[0].x + (bottom__part_0_bounds[1].x - bottom__part_0_bounds[0].x) / 2
                let bottom__part_0_y = bottom__part_0_bounds[0].y + (bottom__part_0_bounds[1].y - bottom__part_0_bounds[0].y) / 2
                bottom__part_0 = translate([-bottom__part_0_x, -bottom__part_0_y, 0], bottom__part_0);
                bottom__part_0 = rotate([0,0,0], bottom__part_0);
                bottom__part_0 = translate([bottom__part_0_x, bottom__part_0_y, 0], bottom__part_0);

                bottom__part_0 = translate([0,0,0], bottom__part_0);
                let result = bottom__part_0;
                
            
                    return result;
                }
            
            
        
            function main() {
                return bottom_case_fn();
            }

        