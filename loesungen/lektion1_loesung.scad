// LÖSUNG zu Lektion 1 · erst anschauen, wenn du es selbst versucht hast!
// Oft gibt es mehrere richtige Wege. Wenn deins gleich aussieht, ist es richtig.

zeige = 1;
$fn = 64;

// AUFGABE 1
if (zeige == 1) {
    cube([30, 20, 10]);
}

// AUFGABE 2
if (zeige == 2) {
    translate([40, 0, 0])
        cylinder(h = 15, d = 10);
}

// AUFGABE 3
// Kugelmitte = Zylinderhöhe + halber Kugeldurchmesser = 15 + 5 = 20
if (zeige == 3) {
    translate([40, 0, 0])
        cylinder(h = 15, d = 10);
    translate([40, 0, 20])
        sphere(d = 10);
}

// AUFGABE 4
// Nach dem Kippen liegt die Achse auf Z = 0, die Rolle ragt also
// 4 mm (halber Durchmesser) unter den Boden → 4 mm hochheben.
if (zeige == 4) {
    translate([0, 0, 4])
        rotate([0, 90, 0])
            cylinder(h = 30, d = 8);
}

// BONUS
// unten: Mitte bei 10 (Radius 10)
// Mitte: 20 + 7 = 27
// Kopf:  27 + 7 + 5 = 39
// Nase: Kegel nach vorne (−Y) gekippt
if (zeige == 5) {
    translate([0, 0, 10]) sphere(d = 20);
    translate([0, 0, 27]) sphere(d = 14);
    translate([0, 0, 39]) sphere(d = 10);
    translate([0, -4, 39])
        rotate([90, 0, 0])
            cylinder(h = 6, d1 = 2.5, d2 = 0);
}
