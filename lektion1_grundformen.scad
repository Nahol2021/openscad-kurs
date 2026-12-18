// =====================================================================
// LEKTION 1 · Grundformen und Verschieben
// =====================================================================
// So arbeitest du mit dieser Datei:
//   1. Lies die Erklärung (alles hinter // ist Kommentar, OpenSCAD
//      ignoriert es).
//   2. Stell unten "zeige" auf eine Zahl und drück F5 (Vorschau).
//        zeige = 0  → die Beispiele aus der Erklärung
//        zeige = 1  → deine Aufgabe 1, zeige = 2 → Aufgabe 2 …
//   3. Schreib deinen Code in die Lücke der Aufgabe, F5, anschauen,
//      ändern, wieder F5.
//   4. Wie es aussehen soll: Bild in zielbilder/ (z. B. l1_a1.png).
//      Lösung erst zum Vergleichen: loesungen/lektion1_loesung.scad
//
// Tipp: Menü „Ansicht“ → „Achsen anzeigen“ und „Skalenmarkierungen
// anzeigen“ einschalten. Dann siehst du, wo X, Y und Z sind.

zeige = 0;


// ---------------------------------------------------------------------
// ERKLÄRUNG
// ---------------------------------------------------------------------
// DAS KOORDINATENSYSTEM
//   X = nach rechts, Y = nach hinten, Z = nach oben.
//   Zahlen sind Millimeter (der Slicer liest sie so).
//   Der Punkt [0, 0, 0] heißt Ursprung. Dort liegt am Anfang alles.
//
// DIE DREI GRUNDFORMEN
//   cube([x, y, z]);         Quader: Breite, Tiefe, Höhe.
//                            Eine Ecke liegt im Ursprung.
//   cube([x, y, z], center = true);
//                            Gleicher Quader, aber die MITTE liegt im
//                            Ursprung.
//   cylinder(h = 10, d = 6); Zylinder: Höhe h, Durchmesser d.
//                            Steht mit der Mitte seiner Bodenfläche im
//                            Ursprung. (Statt d geht auch r = Radius,
//                            also halber Durchmesser. Bleib bei d,
//                            das misst du auch mit dem Messschieber.)
//   cylinder(h = 10, d1 = 8, d2 = 2);
//                            Kegel: unten d1, oben d2.
//   sphere(d = 10);          Kugel. Die MITTE liegt im Ursprung,
//                            also ragt sie halb unter den Boden.
//
//   Jeder Befehl endet mit einem Semikolon ;
//
// VERSCHIEBEN UND DREHEN
//   translate([x, y, z]) form;
//       Schiebt die Form, die direkt dahinter steht.
//       WICHTIG: Zwischen translate(...) und der Form kommt KEIN
//       Semikolon. translate ist wie ein Vorsatz: „verschoben: Würfel“.
//
//   rotate([x, y, z]) form;
//       Dreht um die X-, Y- und Z-Achse, in Grad.
//       rotate([0, 90, 0]) kippt einen stehenden Zylinder um,
//       dann liegt er entlang der X-Achse.
//
//   Beides kann man stapeln. Gelesen wird von RECHTS nach LINKS:
//       translate([0, 0, 5]) rotate([0, 90, 0]) cylinder(h = 20, d = 4);
//       = erst kippen, dann 5 mm hochheben.
//
// RUNDUNGEN
//   $fn = 64;  Aus so vielen Ecken besteht ein Kreis.
//   Ohne Angabe sehen kleine Zylinder eckig aus. 64 ist gut zum
//   Drucken, wenn alles sehr langsam wird, nimm 32.

$fn = 64;

if (zeige == 0) {
    // Quader mit Ecke im Ursprung
    cube([20, 10, 5]);

    // Gleicher Quader, mittig, 40 mm nach rechts geschoben
    translate([40, 0, 0])
        cube([20, 10, 5], center = true);

    // Zylinder, 70 mm nach rechts
    translate([70, 0, 0])
        cylinder(h = 15, d = 12);

    // Kegel
    translate([95, 0, 0])
        cylinder(h = 15, d1 = 14, d2 = 4);

    // Kugel, 5 mm hochgehoben, damit sie auf dem Boden liegt
    translate([120, 0, 5])
        sphere(d = 10);

    // Liegender Zylinder: erst kippen, dann verschieben
    translate([0, 30, 3])
        rotate([0, 90, 0])
            cylinder(h = 40, d = 6);
}


// ---------------------------------------------------------------------
// AUFGABEN
// ---------------------------------------------------------------------

// AUFGABE 1
// Ein Quader: 30 mm breit, 20 mm tief, 10 mm hoch.
// Eine Ecke soll im Ursprung liegen.
if (zeige == 1) {
    // dein Code hier

}

// AUFGABE 2
// Ein Zylinder mit Durchmesser 10 und Höhe 15.
// Er soll 40 mm rechts vom Ursprung stehen.
if (zeige == 2) {
    // dein Code hier

}

// AUFGABE 3
// Nimm den Zylinder aus Aufgabe 2 (schreib ihn hier nochmal hin)
// und leg eine Kugel mit Durchmesser 10 GENAU oben drauf.
// Die Kugel soll auf dem Zylinder sitzen und nicht in ihm stecken.
// Denkfrage: Wo ist die Mitte der Kugel, wenn sie oben aufliegt?
if (zeige == 3) {
    // dein Code hier

}

// AUFGABE 4
// Eine liegende Rolle: Zylinder mit Durchmesser 8 und Länge 30.
// Sie liegt entlang der X-Achse UND liegt auf dem Boden auf
// (nichts davon unter Z = 0).
if (zeige == 4) {
    // dein Code hier

}

// BONUS (Aufgabe 5)
// Ein Schneemann aus drei Kugeln: unten Ø 20, Mitte Ø 14, Kopf Ø 10.
// Die unterste liegt auf dem Boden, jede Kugel sitzt auf der darunter.
// Extra: ein Kegel als Nase (kleiner Tipp: rotate).
if (zeige == 5) {
    // dein Code hier

}
