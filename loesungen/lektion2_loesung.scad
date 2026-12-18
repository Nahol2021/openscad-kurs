// LÖSUNG zu Lektion 2 · erst anschauen, wenn du es selbst versucht hast!

zeige = 1;
$fn = 64;

// AUFGABE 1
// Mitte der Platte: 40/2 = 20, 30/2 = 15
if (zeige == 1) {
    difference() {
        cube([40, 30, 4]);
        translate([20, 15, -1])
            cylinder(h = 4 + 2, d = 6);
    }
}

// AUFGABE 2
// Löcher 5 mm vom Rand: x = 5 und 40 − 5 = 35, y = 5 und 30 − 5 = 25
if (zeige == 2) {
    difference() {
        cube([40, 30, 4]);
        translate([ 5,  5, -1]) cylinder(h = 6, d = 3);
        translate([35,  5, -1]) cylinder(h = 6, d = 3);
        translate([ 5, 25, -1]) cylinder(h = 6, d = 3);
        translate([35, 25, -1]) cylinder(h = 6, d = 3);
    }
}

// AUFGABE 3
if (zeige == 3) {
    difference() {
        cylinder(h = 30, d = 20);
        translate([0, 0, -1])
            cylinder(h = 32, d = 16);
    }
}

// AUFGABE 4
if (zeige == 4) {
    hull() {
        cylinder(h = 4, d = 10);
        translate([30, 0, 0]) cylinder(h = 4, d = 10);
    }
}

// BONUS
// Langloch 30 lang, 6 breit: an jedem Ende eine Rundung mit Radius 3.
// Abstand der Bohrer-Mitten = 30 − 6 = 24, also je 12 von der Plattenmitte.
// Plattenmitte: x = 25, y = 10
if (zeige == 5) {
    difference() {
        cube([50, 20, 3]);
        hull() {
            translate([25 - 12, 10, -1]) cylinder(h = 5, d = 6);
            translate([25 + 12, 10, -1]) cylinder(h = 5, d = 6);
        }
    }
}
