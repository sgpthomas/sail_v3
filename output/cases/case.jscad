function standoffs_extrude_4_outline_fn(){
    return CAG.circle({"center":[166.5,-82.5],"radius":2.5})
.union(
    CAG.circle({"center":[200.7,-111.25],"radius":2.5})
).union(
    CAG.circle({"center":[200.7,-68.5],"radius":2.5})
).union(
    CAG.circle({"center":[109.5,-90.5],"radius":2.5})
).union(
    CAG.circle({"center":[109.5,-71.5],"radius":2.5})
).extrude({ offset: [0, 0, 4] });
}


function mounting_extrude_4_outline_fn(){
    return CAG.circle({"center":[166.5,-82.5],"radius":1.5})
.union(
    CAG.circle({"center":[200.7,-111.25],"radius":1.5})
).union(
    CAG.circle({"center":[200.7,-68.5],"radius":1.5})
).union(
    CAG.circle({"center":[109.5,-90.5],"radius":1.5})
).union(
    CAG.circle({"center":[109.5,-71.5],"radius":1.5})
).extrude({ offset: [0, 0, 4] });
}


function xlBoard_extrude_1_outline_fn(){
    return new CSG.Path2D([[86.5,-111.5],[86.5,-50.285885]]).appendArc([88.2744968,-48.2986386],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8199771,-40.5204281]).appendArc([157.1807629,-40.5122551],{"radius":2,"clockwise":true,"large":false}).appendPoint([228.8131948,-45.3686912]).appendArc([230.6764773,-47.4398584],{"radius":2,"clockwise":true,"large":false}).appendPoint([227.8313567,-122.5067447]).appendArc([227.4862385,-123.5562141],{"radius":2,"clockwise":true,"large":false}).appendPoint([213.4019966,-144.2522561]).appendArc([211.1739084,-145.0427078],{"radius":2,"clockwise":true,"large":false}).appendPoint([151.1904967,-127.0495396]).appendArc([150.5832089,-126.7472657],{"radius":2,"clockwise":true,"large":false}).appendPoint([133.027736,-113.886605]).appendArc([131.8458068,-113.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([88.5,-113.5]).appendArc([86.5,-111.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1] });
}


function xlBoard_extrude_5_outline_fn(){
    return new CSG.Path2D([[86.5,-111.5],[86.5,-50.285885]]).appendArc([88.2744968,-48.2986386],{"radius":2,"clockwise":true,"large":false}).appendPoint([156.8199771,-40.5204281]).appendArc([157.1807629,-40.5122551],{"radius":2,"clockwise":true,"large":false}).appendPoint([228.8131948,-45.3686912]).appendArc([230.6764773,-47.4398584],{"radius":2,"clockwise":true,"large":false}).appendPoint([227.8313567,-122.5067447]).appendArc([227.4862385,-123.5562141],{"radius":2,"clockwise":true,"large":false}).appendPoint([213.4019966,-144.2522561]).appendArc([211.1739084,-145.0427078],{"radius":2,"clockwise":true,"large":false}).appendPoint([151.1904967,-127.0495396]).appendArc([150.5832089,-126.7472657],{"radius":2,"clockwise":true,"large":false}).appendPoint([133.027736,-113.886605]).appendArc([131.8458068,-113.5],{"radius":2,"clockwise":false,"large":false}).appendPoint([88.5,-113.5]).appendArc([86.5,-111.5],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 5] });
}


function board_extrude_5_outline_fn(){
    return new CSG.Path2D([[88.5,-110.5],[88.5,-51.5]]).appendArc([89.5,-50.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([125.5,-50.5]).appendArc([126.5,-49.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([126.5,-47.5]).appendArc([127.5,-46.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([144.5,-46.5]).appendArc([145.5,-45.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([145.5,-43.5]).appendArc([146.5,-42.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([167.5,-42.5]).appendArc([168.5,-43.5],{"radius":1,"clockwise":true,"large":false}).appendPoint([168.5,-44]).appendArc([169.5,-45],{"radius":1,"clockwise":false,"large":false}).appendPoint([186.5,-45]).appendArc([187.5,-46],{"radius":1,"clockwise":true,"large":false}).appendPoint([187.5,-46.5]).appendArc([188.5,-47.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([224.7513443,-47.5]).appendArc([225.7513434,-48.4986548],{"radius":1,"clockwise":true,"large":false}).appendPoint([225.8451261,-118.2143213]).appendArc([225.7111524,-118.7156665],{"radius":1,"clockwise":true,"large":false}).appendPoint([212.3070413,-141.9322678]).appendArc([211.0117547,-142.3354482],{"radius":1,"clockwise":true,"large":false}).appendPoint([194.5025173,-134.4889821]).appendArc([194.3391602,-134.428163],{"radius":1,"clockwise":false,"large":false}).appendPoint([175.8739709,-129.3348311]).appendArc([175.781715,-129.3140228],{"radius":1,"clockwise":false,"large":false}).appendPoint([153.8064359,-125.4391882]).appendArc([153.0136789,-124.7114036],{"radius":1,"clockwise":true,"large":false}).appendPoint([149.6976006,-112.2429768]).appendArc([148.7311954,-111.5],{"radius":1,"clockwise":false,"large":false}).appendPoint([89.5,-111.5]).appendArc([88.5,-110.5],{"radius":1,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 5] });
}




                function _standoffs_case_fn() {
                    

                // creating part 0 of case _standoffs
                let _standoffs__part_0 = standoffs_extrude_4_outline_fn();

                // make sure that rotations are relative
                let _standoffs__part_0_bounds = _standoffs__part_0.getBounds();
                let _standoffs__part_0_x = _standoffs__part_0_bounds[0].x + (_standoffs__part_0_bounds[1].x - _standoffs__part_0_bounds[0].x) / 2
                let _standoffs__part_0_y = _standoffs__part_0_bounds[0].y + (_standoffs__part_0_bounds[1].y - _standoffs__part_0_bounds[0].y) / 2
                _standoffs__part_0 = translate([-_standoffs__part_0_x, -_standoffs__part_0_y, 0], _standoffs__part_0);
                _standoffs__part_0 = rotate([0,0,0], _standoffs__part_0);
                _standoffs__part_0 = translate([_standoffs__part_0_x, _standoffs__part_0_y, 0], _standoffs__part_0);

                _standoffs__part_0 = translate([0,0,0], _standoffs__part_0);
                let result = _standoffs__part_0;
                
            
                    return result;
                }
            
            

                function _holes_case_fn() {
                    

                // creating part 0 of case _holes
                let _holes__part_0 = mounting_extrude_4_outline_fn();

                // make sure that rotations are relative
                let _holes__part_0_bounds = _holes__part_0.getBounds();
                let _holes__part_0_x = _holes__part_0_bounds[0].x + (_holes__part_0_bounds[1].x - _holes__part_0_bounds[0].x) / 2
                let _holes__part_0_y = _holes__part_0_bounds[0].y + (_holes__part_0_bounds[1].y - _holes__part_0_bounds[0].y) / 2
                _holes__part_0 = translate([-_holes__part_0_x, -_holes__part_0_y, 0], _holes__part_0);
                _holes__part_0 = rotate([0,0,0], _holes__part_0);
                _holes__part_0 = translate([_holes__part_0_x, _holes__part_0_y, 0], _holes__part_0);

                _holes__part_0 = translate([0,0,0], _holes__part_0);
                let result = _holes__part_0;
                
            
                    return result;
                }
            
            

                function _xlBottom_case_fn() {
                    

                // creating part 0 of case _xlBottom
                let _xlBottom__part_0 = xlBoard_extrude_1_outline_fn();

                // make sure that rotations are relative
                let _xlBottom__part_0_bounds = _xlBottom__part_0.getBounds();
                let _xlBottom__part_0_x = _xlBottom__part_0_bounds[0].x + (_xlBottom__part_0_bounds[1].x - _xlBottom__part_0_bounds[0].x) / 2
                let _xlBottom__part_0_y = _xlBottom__part_0_bounds[0].y + (_xlBottom__part_0_bounds[1].y - _xlBottom__part_0_bounds[0].y) / 2
                _xlBottom__part_0 = translate([-_xlBottom__part_0_x, -_xlBottom__part_0_y, 0], _xlBottom__part_0);
                _xlBottom__part_0 = rotate([0,0,0], _xlBottom__part_0);
                _xlBottom__part_0 = translate([_xlBottom__part_0_x, _xlBottom__part_0_y, 0], _xlBottom__part_0);

                _xlBottom__part_0 = translate([0,0,0], _xlBottom__part_0);
                let result = _xlBottom__part_0;
                
            
                    return result;
                }
            
            

                function _wall_case_fn() {
                    

                // creating part 0 of case _wall
                let _wall__part_0 = _outerWall_case_fn();

                // make sure that rotations are relative
                let _wall__part_0_bounds = _wall__part_0.getBounds();
                let _wall__part_0_x = _wall__part_0_bounds[0].x + (_wall__part_0_bounds[1].x - _wall__part_0_bounds[0].x) / 2
                let _wall__part_0_y = _wall__part_0_bounds[0].y + (_wall__part_0_bounds[1].y - _wall__part_0_bounds[0].y) / 2
                _wall__part_0 = translate([-_wall__part_0_x, -_wall__part_0_y, 0], _wall__part_0);
                _wall__part_0 = rotate([0,0,0], _wall__part_0);
                _wall__part_0 = translate([_wall__part_0_x, _wall__part_0_y, 0], _wall__part_0);

                _wall__part_0 = translate([0,0,0], _wall__part_0);
                let result = _wall__part_0;
                
            

                // creating part 1 of case _wall
                let _wall__part_1 = _innerWall_case_fn();

                // make sure that rotations are relative
                let _wall__part_1_bounds = _wall__part_1.getBounds();
                let _wall__part_1_x = _wall__part_1_bounds[0].x + (_wall__part_1_bounds[1].x - _wall__part_1_bounds[0].x) / 2
                let _wall__part_1_y = _wall__part_1_bounds[0].y + (_wall__part_1_bounds[1].y - _wall__part_1_bounds[0].y) / 2
                _wall__part_1 = translate([-_wall__part_1_x, -_wall__part_1_y, 0], _wall__part_1);
                _wall__part_1 = rotate([0,0,0], _wall__part_1);
                _wall__part_1 = translate([_wall__part_1_x, _wall__part_1_y, 0], _wall__part_1);

                _wall__part_1 = translate([0,0,0], _wall__part_1);
                result = result.subtract(_wall__part_1);
                
            
                    return result;
                }
            
            

                function _outerWall_case_fn() {
                    

                // creating part 0 of case _outerWall
                let _outerWall__part_0 = xlBoard_extrude_5_outline_fn();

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
                let _innerWall__part_0 = board_extrude_5_outline_fn();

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
            
            

                function case_case_fn() {
                    

                // creating part 0 of case case
                let case__part_0 = _standoffs_case_fn();

                // make sure that rotations are relative
                let case__part_0_bounds = case__part_0.getBounds();
                let case__part_0_x = case__part_0_bounds[0].x + (case__part_0_bounds[1].x - case__part_0_bounds[0].x) / 2
                let case__part_0_y = case__part_0_bounds[0].y + (case__part_0_bounds[1].y - case__part_0_bounds[0].y) / 2
                case__part_0 = translate([-case__part_0_x, -case__part_0_y, 0], case__part_0);
                case__part_0 = rotate([0,0,0], case__part_0);
                case__part_0 = translate([case__part_0_x, case__part_0_y, 0], case__part_0);

                case__part_0 = translate([0,0,0], case__part_0);
                let result = case__part_0;
                
            

                // creating part 1 of case case
                let case__part_1 = _holes_case_fn();

                // make sure that rotations are relative
                let case__part_1_bounds = case__part_1.getBounds();
                let case__part_1_x = case__part_1_bounds[0].x + (case__part_1_bounds[1].x - case__part_1_bounds[0].x) / 2
                let case__part_1_y = case__part_1_bounds[0].y + (case__part_1_bounds[1].y - case__part_1_bounds[0].y) / 2
                case__part_1 = translate([-case__part_1_x, -case__part_1_y, 0], case__part_1);
                case__part_1 = rotate([0,0,0], case__part_1);
                case__part_1 = translate([case__part_1_x, case__part_1_y, 0], case__part_1);

                case__part_1 = translate([0,0,0], case__part_1);
                result = result.subtract(case__part_1);
                
            

                // creating part 2 of case case
                let case__part_2 = _xlBottom_case_fn();

                // make sure that rotations are relative
                let case__part_2_bounds = case__part_2.getBounds();
                let case__part_2_x = case__part_2_bounds[0].x + (case__part_2_bounds[1].x - case__part_2_bounds[0].x) / 2
                let case__part_2_y = case__part_2_bounds[0].y + (case__part_2_bounds[1].y - case__part_2_bounds[0].y) / 2
                case__part_2 = translate([-case__part_2_x, -case__part_2_y, 0], case__part_2);
                case__part_2 = rotate([0,0,0], case__part_2);
                case__part_2 = translate([case__part_2_x, case__part_2_y, 0], case__part_2);

                case__part_2 = translate([0,0,0], case__part_2);
                result = result.union(case__part_2);
                
            

                // creating part 3 of case case
                let case__part_3 = _wall_case_fn();

                // make sure that rotations are relative
                let case__part_3_bounds = case__part_3.getBounds();
                let case__part_3_x = case__part_3_bounds[0].x + (case__part_3_bounds[1].x - case__part_3_bounds[0].x) / 2
                let case__part_3_y = case__part_3_bounds[0].y + (case__part_3_bounds[1].y - case__part_3_bounds[0].y) / 2
                case__part_3 = translate([-case__part_3_x, -case__part_3_y, 0], case__part_3);
                case__part_3 = rotate([0,0,0], case__part_3);
                case__part_3 = translate([case__part_3_x, case__part_3_y, 0], case__part_3);

                case__part_3 = translate([0,0,0], case__part_3);
                result = result.union(case__part_3);
                
            
                    return result;
                }
            
            
        
            function main() {
                return case_case_fn();
            }

        