// LÖSUNG zu Lektion 3 · erst anschauen, wenn du es selbst versucht hast!
// schritt = 1, 2, 3 zeigt den Stand nach dem jeweiligen Schritt,
// schritt = 4 die Bonus-Version mit Fase.

schritt = 3;
$fn = 96;

chip_d   = 23.1;
dicke    = 2.3;
lasche_b = 9;
lasche_l = 11;
loch_d   = 4.5;
fase     = 0.4;

// Mitte des äußeren Laschen-Zylinders (und des Lochs):
// Chiprand + Überstand − halbe Laschenbreite
lasche_x = chip_d / 2 + lasche_l - lasche_b / 2;

if (schritt == 1) {
    cylinder(h = dicke, d = chip_d);
}

if (schritt == 2) {
    cylinder(h = dicke, d = chip_d);
    hull() {
        cylinder(h = dicke, d = lasche_b);
        translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
    }
}

if (schritt == 3) {
    difference() {
        union() {
            cylinder(h = dicke, d = chip_d);
            hull() {
                cylinder(h = dicke, d = lasche_b);
                translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
            }
        }
        translate([lasche_x, 0, -1])
            cylinder(h = dicke + 2, d = loch_d);
    }
}

// BONUS: Scheibe mit Fase statt glattem Zylinder
if (schritt == 4) {
    difference() {
        union() {
            hull() {
                cylinder(h = dicke, d = chip_d - 2 * fase);
                translate([0, 0, fase])
                    cylinder(h = dicke - 2 * fase, d = chip_d);
            }
            hull() {
                cylinder(h = dicke, d = lasche_b);
                translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
            }
        }
        translate([lasche_x, 0, -1])
            cylinder(h = dicke + 2, d = loch_d);
    }
}
