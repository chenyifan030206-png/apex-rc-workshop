// Dimensions in mm. Chamfer marks the smallest hole.
d = 5;
$fn = 128;
difference() {
  linear_extrude(5) polygon([[0,4],[4,0],[80,0],[80,22],[0,22]]);
  for (i=[0:4]) translate([10+15*i,11,-1]) cylinder(h=7,d=d+0.10*i);
}
