// =====================================================================
// LEKTION 3 · Variablen – und dein Einkaufswagen-Chip von Grund auf
// =====================================================================
// zeige = 0 → Beispiele zu Variablen
// zeige = 1 → DEIN Chip (hier baust du Schritt für Schritt weiter)
// Zielbilder: zielbilder/l3_schritt1.png … l3_schritt3.png, l3_bonus.png
// Lösung: loesungen/lektion3_loesung.scad
// Dein altes Original zum Vergleichen: ../einkaufswagen_chip.scad
// (erst NACH dem Bauen anschauen)

zeige = 0;


// ---------------------------------------------------------------------
// ERKLÄRUNG
// ---------------------------------------------------------------------
// VARIABLEN
//   Eine Variable ist ein Name für eine Zahl:
//       dicke = 2.3;
//       cylinder(h = dicke, d = 20);
//   Warum? Wenn du die Zahl ändern willst, änderst du sie an EINER
//   Stelle, und alles, was sie benutzt, passt sich an.
//
//   Kommazahlen mit PUNKT: 2.3, nicht 2,3.
//   Namen ohne Leerzeichen und ohne Umlaute: loch_d, nicht „Loch Ø“.
//
// RECHNEN
//   + - * /  und Klammern, wie im Taschenrechner:
//       radius = chip_d / 2;
//       translate([chip_d / 2 + 3, 0, 0]) ...
//
// DIE GROSSE FALLE
//   In OpenSCAD hat eine Variable nur EINEN Wert. Schreibst du
//       a = 5;
//       a = 10;
//   dann ist a ÜBERALL 10, auch in den Zeilen vor „a = 10“.
//   Die letzte Zuweisung gewinnt. Man kann also nicht „weiterzählen“
//   wie in Python (a = a + 1 geht nicht). Lösung: jedem Wert einen
//   eigenen Namen geben.
//
// DER CUSTOMIZER (kleines Extra)
//   Menü „Fenster“ → „Customizer“. Dort erscheinen die Variablen vom
//   Dateianfang als Eingabefelder. Bei deinem Chip kannst du dann
//   Maße mit der Maus ändern, ohne im Code zu suchen.

$fn = 96;

if (zeige == 0) {
    breite = 30;
    hoehe  = 8;
    abstand = 5;

    // Drei Klötze, alle aus denselben Variablen gebaut.
    // Ändere oben "breite" und schau, wie alle mitwandern.
    cube([breite, 10, hoehe]);
    translate([breite + abstand, 0, 0])
        cube([breite, 10, hoehe * 2]);
    translate([2 * (breite + abstand), 0, 0])
        cube([breite, 10, hoehe * 3]);
}


// ---------------------------------------------------------------------
// DER CHIP
// ---------------------------------------------------------------------
// Ziel: ein Chip in Größe einer 1-€-Münze mit Lasche für den
// Schlüsselring. Die Mitte des Chips liegt im Ursprung.
//
// Echte 1-€-Münze: Ø 23,25 mm, 2,33 mm dick.
// Der Drucker druckt außen meist etwas zu dick, deshalb nehmen wir
// 23.1. (Klemmt er im Einkaufswagen: 23.0 probieren.)
//
// So sieht der Chip von oben aus:
//
//                 chip_d / 2      lasche_l
//            |<--------------->|<---------->|
//          ___________
//        /             \ _______________
//       |       +        |      ( o )   )     ← Lasche mit Loch
//        \ _____________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾
//            ^                      ^
//         Ursprung          Mitte des Lochs
//
// Die Lasche ist eine Pille (hull aus zwei Zylindern, Ø lasche_b).
// Der eine Zylinder steht im Ursprung (versteckt im Chip),
// der andere am Ende der Lasche.

// SCHRITT 1 · Variablen und Scheibe
//   Lege oben im Block diese Variablen an:
//     chip_d = 23.1, dicke = 2.3,
//     lasche_b = 9, lasche_l = 11, loch_d = 4.5
//   Dann: eine Scheibe (Zylinder) mit chip_d und dicke.
//   → Ziel: zielbilder/l3_schritt1.png
//
// SCHRITT 2 · Lasche
//   Eine Pille mit hull() aus zwei Zylindern (Ø lasche_b, Höhe dicke):
//   einer im Ursprung, einer am Laschen-Ende.
//   Denkfrage: Wie weit rechts steht die Mitte des zweiten Zylinders?
//     - Der Chiprand ist bei chip_d / 2.
//     - Die Lasche ragt lasche_l darüber hinaus. So weit reicht ihre
//       ÄUSSERE Kante.
//     - Die Mitte des Zylinders ist eine halbe Laschenbreite weiter
//       innen.
//   Schreib es als Rechnung mit Variablen, nicht als fertige Zahl!
//   → Ziel: zielbilder/l3_schritt2.png
//   Weiße flackernde Streifen auf der Lasche bei F5? Kein Fehler:
//   Chip und Lasche haben genau dieselbe Oberseite, die Vorschau weiß
//   nicht, welche sie zeigen soll. F6 (volles Rendern) ist sauber.
//
// SCHRITT 3 · Loch
//   Ein Loch mit loch_d an derselben Stelle wie der zweite Zylinder.
//   Dafür muss alles in ein difference(). Scheibe und Lasche sollen
//   zusammen „das Erste“ sein (was braucht man dafür? → Lektion 2).
//   -1/+2-Trick nicht vergessen.
//   → Ziel: zielbilder/l3_schritt3.png
//
// SCHRITT 4 · Probe
//   Stell chip_d auf 30. Wandern Lasche und Loch mit nach außen?
//   Wenn ja: Du hast alles mit Variablen gerechnet. Super.
//   Wenn das Loch im Chip landet: irgendwo steht noch eine feste Zahl.
//   Danach chip_d wieder auf 23.1.
//
// BONUS · Fase
//   Die Kante des Chips abschrägen (fase = 0.4), damit er leichter
//   ins Schloss rutscht. Tipp: hull() aus zwei Zylindern,
//     - einer unten bis oben, aber um 2 × fase schmaler,
//     - einer in voller Breite, aber oben und unten um fase kürzer
//       (also bei z = fase anfangen).
//   Schau dir die Kante mit F5 von der Seite an.
//   → Ziel: zielbilder/l3_bonus.png

if (zeige == 1) {
    // deine Variablen hier


    // dein Chip hier

}
