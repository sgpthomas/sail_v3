function xlBoard_extrude_4_outline_fn(){
    return new CSG.Path2D([[86.5,-111.5],[86.5,-31.3631797]]).appendArc([88.3585114,-29.3681907],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8616295,-24.5098135]).appendArc([157.1384007,-24.5093831],{"radius":2,"clockwise":true,"large":false}).appendPoint([228.8275734,-29.369666]).appendArc([230.6913645,-31.4259472],{"radius":2,"clockwise":true,"large":false}).appendPoint([227.8273245,-125.4985312]).appendArc([227.4816976,-126.5628866],{"radius":2,"clockwise":true,"large":false}).appendPoint([213.4019966,-147.2522561]).appendArc([211.1739084,-148.0427078],{"radius":2,"clockwise":true,"large":false}).appendPoint([151.2883731,-130.0788995]).appendArc([150.5284099,-129.6528046],{"radius":2,"clockwise":true,"large":false}).appendPoint([133.0696949,-114.010426]).appendArc([131.7350903,-113.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([88.5,-113.5]).appendArc([86.5,-111.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 4] });
}


function board_extrude_4_outline_fn(){
    return new CSG.Path2D([[88.5,-109.5],[88.5,-33.3593355]]).appendArc([90.354402,-31.3646422],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8546672,-26.5106082]).appendArc([157.1453366,-26.5105699],{"radius":2,"clockwise":true,"large":false}).appendPoint([223.8819068,-31.3641387]).appendArc([225.7367856,-33.3729805],{"radius":2,"clockwise":true,"large":false}).appendPoint([225.0819286,-126.1908634]).appendArc([224.7208881,-127.3230407],{"radius":2,"clockwise":true,"large":false}).appendPoint([212.6714997,-144.5507078]).appendArc([210.4638024,-145.3218354],{"radius":2,"clockwise":true,"large":false}).appendPoint([153.5168003,-128.4289099]).appendArc([152.8937615,-128.1175926],{"radius":2,"clockwise":true,"large":false}).appendPoint([131.0308203,-111.8939023]).appendArc([129.8389938,-111.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([90.5,-111.5]).appendArc([88.5,-109.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 4] });
}




                function _outerWall_case_fn() {
                    

                // creating part 0 of case _outerWall
                let _outerWall__part_0 = xlBoard_extrude_4_outline_fn();

                // make sure that rotations are relative
                let _outerWall__part_0_bounds = _outerWall__part_0.getBounds();
                let _outerWall__part_0_x = _outerWall__part_0_bounds[0].x + (_outerWall__part_0_bounds[1].x - _outerWall__part_0_bounds[0].x) / 2
                let _outerWall__part_0_y = _outerWall__part_0_bounds[0].y + (_outerWall__part_0_bounds[1].y - _outerWall__part_0_bounds[0].y) / 2
                _outerWall__part_0 = translate([-_outerWall__part_0_x, -_outerWall__part_0_y, 0], _outerWall__part_0);
                _outerWall__part_0 = rotate([0,0,0], _outerWall__part_0);
                _outerWall__part_0 = translate([_outerWall__part_0_x, _outerWall__part_0_y, 0], _outerWall__part_0);

                _outerWall__part_0 = translate([0,0,0], _outerWall__part_0);
                let result = _outerWall__part_0;
                
            
                    return result;
                }
            
            

                function _innerWall_case_fn() {
                    

                // creating part 0 of case _innerWall
                let _innerWall__part_0 = board_extrude_4_outline_fn();

                // make sure that rotations are relative
                let _innerWall__part_0_bounds = _innerWall__part_0.getBounds();
                let _innerWall__part_0_x = _innerWall__part_0_bounds[0].x + (_innerWall__part_0_bounds[1].x - _innerWall__part_0_bounds[0].x) / 2
                let _innerWall__part_0_y = _innerWall__part_0_bounds[0].y + (_innerWall__part_0_bounds[1].y - _innerWall__part_0_bounds[0].y) / 2
                _innerWall__part_0 = translate([-_innerWall__part_0_x, -_innerWall__part_0_y, 0], _innerWall__part_0);
                _innerWall__part_0 = rotate([0,0,0], _innerWall__part_0);
                _innerWall__part_0 = translate([_innerWall__part_0_x, _innerWall__part_0_y, 0], _innerWall__part_0);

                _innerWall__part_0 = translate([0,0,0], _innerWall__part_0);
                let result = _innerWall__part_0;
                
            
                    return result;
                }
            
            

                function wall_case_fn() {
                    

                // creating part 0 of case wall
                let wall__part_0 = _outerWall_case_fn();

                // make sure that rotations are relative
                let wall__part_0_bounds = wall__part_0.getBounds();
                let wall__part_0_x = wall__part_0_bounds[0].x + (wall__part_0_bounds[1].x - wall__part_0_bounds[0].x) / 2
                let wall__part_0_y = wall__part_0_bounds[0].y + (wall__part_0_bounds[1].y - wall__part_0_bounds[0].y) / 2
                wall__part_0 = translate([-wall__part_0_x, -wall__part_0_y, 0], wall__part_0);
                wall__part_0 = rotate([0,0,0], wall__part_0);
                wall__part_0 = translate([wall__part_0_x, wall__part_0_y, 0], wall__part_0);

                wall__part_0 = translate([0,0,0], wall__part_0);
                let result = wall__part_0;
                
            

                // creating part 1 of case wall
                let wall__part_1 = _innerWall_case_fn();

                // make sure that rotations are relative
                let wall__part_1_bounds = wall__part_1.getBounds();
                let wall__part_1_x = wall__part_1_bounds[0].x + (wall__part_1_bounds[1].x - wall__part_1_bounds[0].x) / 2
                let wall__part_1_y = wall__part_1_bounds[0].y + (wall__part_1_bounds[1].y - wall__part_1_bounds[0].y) / 2
                wall__part_1 = translate([-wall__part_1_x, -wall__part_1_y, 0], wall__part_1);
                wall__part_1 = rotate([0,0,0], wall__part_1);
                wall__part_1 = translate([wall__part_1_x, wall__part_1_y, 0], wall__part_1);

                wall__part_1 = translate([0,0,0], wall__part_1);
                result = result.subtract(wall__part_1);
                
            
                    return result;
                }
            
            
        
            function main() {
                return wall_case_fn();
            }

        