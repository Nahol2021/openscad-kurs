// =====================================================================
// LEKTION 2 · Formen kombinieren: zusammenfügen, ausschneiden, hüllen
// =====================================================================
// Bedienung wie in Lektion 1: "zeige" umstellen, F5.
// Zielbilder: zielbilder/l2_a1.png …  Lösung: loesungen/lektion2_loesung.scad

zeige = 0;


// ---------------------------------------------------------------------
// ERKLÄRUNG
// ---------------------------------------------------------------------
// GESCHWEIFTE KLAMMERN { }
//   Alles zwischen { und } ist eine Gruppe. Ein Befehl davor wirkt
//   auf die ganze Gruppe:
//       translate([10, 0, 0]) {
//           cube(5);
//           sphere(d = 4);
//       }
//   → Würfel UND Kugel werden verschoben.
//
// union() { a; b; }          ZUSAMMENFÜGEN
//   Macht aus mehreren Formen eine. Formen, die einfach nacheinander
//   dastehen, werden sowieso zusammengefügt. union brauchst du vor
//   allem in einem difference (siehe unten), wenn mehrere Teile
//   zusammen als „das Erste“ zählen sollen.
//
// difference() { a; b; c; }  AUSSCHNEIDEN
//   Nimmt die ERSTE Form und schneidet alle weiteren heraus.
//   Damit macht man Löcher, Taschen und Aussparungen.
//   Die Reihenfolge ist wichtig: Das Erste ist das Werkstück, der Rest
//   sind die Bohrer.
//
// intersection() { a; b; }   SCHNITTMENGE
//   Übrig bleibt nur, was in ALLEN Formen gleichzeitig steckt.
//   Braucht man seltener.
//
// hull() { a; b; }           HÜLLE
//   Spannt eine Haut um alle Formen, wie Frischhaltefolie.
//   Zwei Zylinder in hull() ergeben ein Langloch / eine Pille.
//   So baut man abgerundete Laschen und Platten mit runden Ecken.
//
// DER -1-UND-+2-TRICK (wichtig!)
//   Ist ein Loch genau so hoch wie die Platte, liegen Ober- und
//   Unterkante genau aufeinander. Dann bleibt in der Vorschau eine
//   flackernde Haut stehen, und manchmal wird das Loch nicht sauber.
//   Deshalb lässt man den Bohrer überstehen: 1 mm tiefer anfangen
//   (z = -1) und 2 mm länger machen (h = dicke + 2).
//
// DER #-TRICK ZUM NACHSEHEN
//   Schreib # vor eine Form im difference, z. B.
//       #cylinder(h = 6, d = 4);
//   Dann zeigt F5 den Bohrer rot durchsichtig an. Damit siehst du
//   sofort, ob er an der richtigen Stelle sitzt. Zum Drucken wieder
//   entfernen (bei F6 wird er sowieso ignoriert).

$fn = 64;

if (zeige == 0) {
    // difference: Würfel mit Loch, Bohrer mit # sichtbar gemacht
    difference() {
        cube([20, 20, 5]);
        #translate([10, 10, -1])
            cylinder(h = 5 + 2, d = 6);
    }

    // hull: zwei Zylinder → Pille
    translate([35, 10, 0])
        hull() {
            cylinder(h = 5, d = 10);
            translate([20, 0, 0]) cylinder(h = 5, d = 10);
        }

    // intersection: nur, was Würfel UND Kugel gemeinsam haben
    translate([90, 10, 8])
        intersection() {
            cube(16, center = true);
            sphere(d = 20);
        }

    // union im difference: zwei Teile zusammen sind „das Erste“
    translate([115, 0, 0])
        difference() {
            union() {
                cube([20, 20, 4]);
                translate([10, 10, 0]) cylinder(h = 12, d = 12);
            }
            translate([10, 10, -1]) cylinder(h = 14, d = 6);
        }
}


// ---------------------------------------------------------------------
// AUFGABEN
// ---------------------------------------------------------------------

// AUFGABE 1
// Eine Platte 40 × 30, 4 mm dick (Ecke im Ursprung).
// Genau in der Mitte ein Loch mit Ø 6, ganz durch.
// Denk an den -1/+2-Trick.
if (zeige == 1) {
    // dein Code hier

}

// AUFGABE 2
// Dieselbe Platte, aber jetzt OHNE Mittelloch und mit 4 Löchern
// Ø 3 in den Ecken. Die Lochmitte ist jeweils 5 mm von beiden
// Rändern entfernt.
// (Ja, das ist viel Tipparbeit. Wie es kürzer geht, kommt später.)
if (zeige == 2) {
    // dein Code hier

}

// AUFGABE 3
// Ein Rohr: außen Ø 20, innen Ø 16, 30 mm hoch.
// Die Wand ist also 2 mm dick.
if (zeige == 3) {
    // dein Code hier

}

// AUFGABE 4
// Eine Pille mit hull(): zwei Zylinder Ø 10, 4 mm hoch,
// die Mittelpunkte 30 mm auseinander, entlang der X-Achse.
if (zeige == 4) {
    // dein Code hier

}

// BONUS (Aufgabe 5)
// Eine Platte 50 × 20, 3 mm dick, mit einem LANGLOCH in der Mitte:
// Langloch 6 mm breit, von Rundung zu Rundung 30 mm lang.
// Tipp: difference + hull. Rechne aus, wie weit die beiden
// Bohrer-Mitten auseinander sein müssen.
if (zeige == 5) {
    // dein Code hier

}
