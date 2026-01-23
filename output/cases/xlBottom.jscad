function xlBoard_extrude_1_outline_fn(){
    return new CSG.Path2D([[86.5,-111.5],[86.5,-31.3631797]]).appendArc([88.3585114,-29.3681907],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8616295,-24.5098135]).appendArc([157.1384007,-24.5093831],{"radius":2,"clockwise":true,"large":false}).appendPoint([228.8275734,-29.369666]).appendArc([230.6913645,-31.4259472],{"radius":2,"clockwise":true,"large":false}).appendPoint([227.8273245,-125.4985312]).appendArc([227.4816976,-126.5628866],{"radius":2,"clockwise":true,"large":false}).appendPoint([213.4019966,-147.2522561]).appendArc([211.1739084,-148.0427078],{"radius":2,"clockwise":true,"large":false}).appendPoint([151.2883731,-130.0788995]).appendArc([150.5284099,-129.6528046],{"radius":2,"clockwise":true,"large":false}).appendPoint([133.0696949,-114.010426]).appendArc([131.7350903,-113.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([88.5,-113.5]).appendArc([86.5,-111.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1] });
}




                function xlBottom_case_fn() {
                    

                // creating part 0 of case xlBottom
                let xlBottom__part_0 = xlBoard_extrude_1_outline_fn();

                // make sure that rotations are relative
                let xlBottom__part_0_bounds = xlBottom__part_0.getBounds();
                let xlBottom__part_0_x = xlBottom__part_0_bounds[0].x + (xlBottom__part_0_bounds[1].x - xlBottom__part_0_bounds[0].x) / 2
                let xlBottom__part_0_y = xlBottom__part_0_bounds[0].y + (xlBottom__part_0_bounds[1].y - xlBottom__part_0_bounds[0].y) / 2
                xlBottom__part_0 = translate([-xlBottom__part_0_x, -xlBottom__part_0_y, 0], xlBottom__part_0);
                xlBottom__part_0 = rotate([0,0,0], xlBottom__part_0);
                xlBottom__part_0 = translate([xlBottom__part_0_x, xlBottom__part_0_y, 0], xlBottom__part_0);

                xlBottom__part_0 = translate([0,0,0], xlBottom__part_0);
                let result = xlBottom__part_0;
                
            
                    return result;
                }
            
            
        
            function main() {
                return xlBottom_case_fn();
            }

        