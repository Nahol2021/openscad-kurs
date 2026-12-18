// Inhalt des OpenSCAD-Kurses.
// Jede Lektion hat Schritte:
//   art "info": Erklärung. text = HTML, code = Beispiel, das im Editor landet.
//   art "auf":  Aufgabe.   text = HTML, start = Anfangscode, loes = Musterlösung,
//               tipps = Liste, D = zusätzliche Prüfrunde mit geänderten Variablen
//               (z. B. ["chip_d = 30"]), weiter = true → startet mit dem Code der
//               vorigen Aufgabe.
// Die Kennung eines Schritts ist Lektionsnummer + Titel. Titel ändern = Fortschritt
// dieses Schritts geht verloren.
// <pre class="scad"> in Texten wird eingefärbt.

const KURS = [
// =====================================================================
{ nr: 1, titel: "Grundformen", schritte: [

{ art: "info", titel: "So funktioniert die Seite", text: `
<p>Links steht die Erklärung, <strong>in der Mitte</strong> siehst du dein Modell, <strong>rechts</strong> schreibst du den Code.</p>
<p>Wenn du etwas am Code geändert hast, drück <code>F5</code> (wie im echten OpenSCAD) oder den Knopf
<strong>ausführen</strong>. Dann rechnet OpenSCAD das Modell neu.</p>
<p><strong>Modell drehen:</strong> mit der linken Maustaste ziehen. <strong>Verschieben:</strong> rechte Maustaste.
<strong>Zoomen:</strong> Mausrad. Oben über dem Modell gibt es Knöpfe für feste Ansichten.</p>
<p>Probier es aus: Ändere rechts die Zahlen im Code und schau, was passiert.</p>`,
code: `cube([20, 10, 5]);
` },

{ art: "info", titel: "Das Koordinatensystem", text: `
<p>Jeder Punkt hat drei Zahlen: <code>[x, y, z]</code>.</p>
<ul>
<li><strong style="color:#ff6b6b">X</strong> = nach rechts (rote Achse)</li>
<li><strong style="color:#7bd88f">Y</strong> = nach hinten (grüne Achse)</li>
<li><strong style="color:#6cb6ff">Z</strong> = nach oben (blaue Achse)</li>
</ul>
<p>Die Zahlen sind <strong>Millimeter</strong>. So liest sie auch der Slicer. Das Gitter auf dem Boden hat 10-mm-Kästchen.</p>
<p>Der Punkt <code>[0, 0, 0]</code> heißt <strong>Ursprung</strong>. Dort liegt am Anfang jede Form.</p>
<p>Schau dir den Quader an: Seine linke vordere untere Ecke sitzt genau im Ursprung.
Er ist 20 mm breit (X), 10 mm tief (Y) und 5 mm hoch (Z).</p>`,
code: `cube([20, 10, 5]);
` },

{ art: "info", titel: "Quader", text: `
<pre class="scad">cube([breite, tiefe, hoehe]);</pre>
<p>Eine Ecke liegt im Ursprung. Mit <code>center = true</code> liegt stattdessen die <strong>Mitte</strong> im Ursprung:</p>
<pre class="scad">cube([20, 10, 5], center = true);</pre>
<p>Jeder Befehl endet mit einem <strong>Semikolon</strong> <code>;</code>. Fehlt es, meldet OpenSCAD einen Fehler.</p>
<p>Alles hinter <code>//</code> ist ein <strong>Kommentar</strong>, eine Notiz für dich. OpenSCAD überliest sie.</p>
<p>Im Beispiel liegen zwei Quader übereinander, einer mit <code>center</code>, einer ohne. Lösch mal das <code>center = true</code>.</p>`,
code: `// Ecke im Ursprung
cube([20, 10, 5]);

// Mitte im Ursprung
cube([20, 10, 5], center = true);
` },

{ art: "info", titel: "Zylinder, Kegel, Kugel", text: `
<pre class="scad">cylinder(h = 15, d = 12);</pre>
<p>Zylinder: Höhe <code>h</code>, Durchmesser <code>d</code>. Er steht mit der Mitte seiner Bodenfläche im Ursprung.
Statt <code>d</code> geht auch <code>r</code> (Radius, also halber Durchmesser). Bleib bei <code>d</code>:
Das misst du auch mit dem Messschieber.</p>
<pre class="scad">cylinder(h = 15, d1 = 14, d2 = 4);</pre>
<p>Kegel: unten <code>d1</code>, oben <code>d2</code>.</p>
<pre class="scad">sphere(d = 10);</pre>
<p>Kugel: Hier liegt die <strong>Mitte</strong> im Ursprung. Die Kugel ragt also halb unter den Boden.</p>
<p><strong>Rundungen:</strong> Ein Kreis besteht in Wahrheit aus Ecken. <code>$fn = 64;</code> sagt: 64 Ecken.
Ohne diese Zeile sehen kleine Zylinder eckig aus. Stell im Beispiel mal <code>$fn = 6</code> ein.</p>`,
code: `$fn = 64;

cylinder(h = 15, d = 12);
` },

{ art: "info", titel: "Verschieben und drehen", text: `
<pre class="scad">translate([x, y, z]) form;</pre>
<p>Schiebt die Form, die <strong>direkt dahinter</strong> steht. Zwischen <code>translate(...)</code> und der Form kommt
<strong>kein</strong> Semikolon. translate ist wie ein Vorsatz: „verschoben: Würfel“.</p>
<pre class="scad">rotate([x, y, z]) form;</pre>
<p>Dreht um die X-, Y- und Z-Achse, in Grad. <code>rotate([0, 90, 0])</code> kippt einen stehenden Zylinder um,
dann liegt er entlang der X-Achse.</p>
<p>Beides kann man stapeln. Gelesen wird <strong>von rechts nach links</strong>:</p>
<pre class="scad">translate([0, 30, 3]) rotate([0, 90, 0]) cylinder(h = 40, d = 6);</pre>
<p>Also erst kippen, dann verschieben. Im Beispiel siehst du alle Grundformen nebeneinander. Spiel mit den Zahlen.</p>`,
code: `$fn = 64;

cube([20, 10, 5]);

translate([40, 0, 0])
    cube([20, 10, 5], center = true);

translate([70, 0, 0])
    cylinder(h = 15, d = 12);

translate([95, 0, 0])
    cylinder(h = 15, d1 = 14, d2 = 4);

// 5 mm hochgehoben, damit die Kugel auf dem Boden liegt
translate([120, 0, 5])
    sphere(d = 10);

// erst kippen, dann verschieben
translate([0, 30, 3])
    rotate([0, 90, 0])
        cylinder(h = 40, d = 6);
` },

{ art: "auf", titel: "Aufgabe 1 · Quader", text: `
<p>Ein Quader: <strong>30 mm</strong> breit, <strong>20 mm</strong> tief, <strong>10 mm</strong> hoch.
Eine Ecke soll im Ursprung liegen.</p>
<p>Die Zielform siehst du in der Mitte durchsichtig in Koralle. Wenn deins genau darin liegt: <strong>prüfen</strong>.</p>`,
start: `// dein Code hier
`,
loes: `cube([30, 20, 10]);`,
tipps: ["Der Befehl heißt cube, und die drei Maße stehen in eckigen Klammern.",
        "Reihenfolge: Breite (X), Tiefe (Y), Höhe (Z). Semikolon am Ende."] },

{ art: "auf", titel: "Aufgabe 2 · Zylinder verschieben", text: `
<p>Ein Zylinder mit Durchmesser <strong>10</strong> und Höhe <strong>15</strong>.
Er soll <strong>40 mm rechts</strong> vom Ursprung stehen.</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
translate([40, 0, 0])
    cylinder(h = 15, d = 10);`,
tipps: ["Rechts ist die X-Richtung.",
        "translate([40, 0, 0]) direkt vor den Zylinder schreiben, ohne Semikolon dazwischen."] },

{ art: "auf", titel: "Aufgabe 3 · Kugel obendrauf", text: `
<p>Nimm den Zylinder aus Aufgabe 2 und leg eine Kugel mit Durchmesser <strong>10</strong> genau oben drauf.
Die Kugel soll <strong>auf</strong> dem Zylinder sitzen und nicht in ihm stecken.</p>
<p><strong>Denkfrage:</strong> Wo ist die Mitte der Kugel, wenn sie oben aufliegt?</p>`,
start: `$fn = 64;

// dein Code hier
`, weiter: true,
loes: `$fn = 64;
translate([40, 0, 0]) cylinder(h = 15, d = 10);
translate([40, 0, 20]) sphere(d = 10);`,
tipps: ["Die Kugel hat ihren Mittelpunkt im Ursprung. Du musst sie also so hoch schieben, dass ihr unterster Punkt auf 15 liegt.",
        "Zylinderhöhe + halber Kugeldurchmesser = 15 + 5."] },

{ art: "auf", titel: "Aufgabe 4 · Liegende Rolle", text: `
<p>Eine liegende Rolle: Zylinder mit Durchmesser <strong>8</strong> und Länge <strong>30</strong>.
Sie liegt entlang der <strong>X-Achse</strong> und liegt auf dem Boden auf (nichts davon unter Z = 0).</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
translate([0, 0, 4])
    rotate([0, 90, 0])
        cylinder(h = 30, d = 8);`,
tipps: ["Erst kippen mit rotate, dann mit translate hochheben.",
        "Nach dem Kippen liegt die Mittelachse auf Z = 0, die Rolle ragt also einen halben Durchmesser unter den Boden.",
        "Um die Y-Achse drehen: rotate([0, 90, 0])."] },

{ art: "auf", titel: "Bonus · Schneemann", text: `
<p>Ein Schneemann aus drei Kugeln: unten <strong>Ø 20</strong>, Mitte <strong>Ø 14</strong>, Kopf <strong>Ø 10</strong>.
Die unterste liegt auf dem Boden, jede Kugel sitzt auf der darunter.</p>
<p>Extra: ein Kegel als Nase, der nach vorne zeigt (vorne = minus Y). Die Nase ist ein Extra: Prüf am besten erst ohne Nase und bau sie danach an.</p>`,
start: `$fn = 48;

// dein Code hier
`,
loes: `$fn = 48;
translate([0, 0, 10]) sphere(d = 20);
translate([0, 0, 27]) sphere(d = 14);
translate([0, 0, 39]) sphere(d = 10);`,
tipps: ["Unterste Kugel: Mitte auf Höhe ihres Radius, also 10.",
        "Nächste Mitte = Oberkante der unteren Kugel + eigener Radius: 20 + 7.",
        "Kopf: 27 + 7 + 5. Nase: translate([0, -4, 39]) rotate([90, 0, 0]) cylinder(h = 6, d1 = 2.5, d2 = 0);"] },
]},

// =====================================================================
{ nr: 2, titel: "Kombinieren", schritte: [

{ art: "info", titel: "Gruppen mit geschweiften Klammern", text: `
<p>Alles zwischen <code>{</code> und <code>}</code> ist eine <strong>Gruppe</strong>.
Ein Befehl davor wirkt auf die ganze Gruppe:</p>
<pre class="scad">translate([30, 0, 0]) {
    cube(10);
    sphere(d = 8);
}</pre>
<p>Würfel <strong>und</strong> Kugel werden verschoben. Ohne die Klammern würde nur der Würfel wandern.
Nimm im Beispiel mal die Klammern weg.</p>`,
code: `$fn = 48;

translate([30, 0, 0]) {
    cube(10);
    sphere(d = 8);
}
` },

{ art: "info", titel: "difference: ausschneiden", text: `
<pre class="scad">difference() {
    werkstueck;
    bohrer;
    noch_ein_bohrer;
}</pre>
<p>Nimmt die <strong>erste</strong> Form und schneidet alle weiteren heraus. Damit macht man Löcher, Taschen
und Aussparungen. Die Reihenfolge ist wichtig: Das Erste ist das Werkstück, der Rest sind die Bohrer.</p>
<p><strong>Der -1/+2-Trick:</strong> Ist ein Loch genau so hoch wie die Platte, liegen die Flächen genau aufeinander.
Dann bleibt manchmal eine hauchdünne Haut stehen. Deshalb lässt man den Bohrer überstehen:
<strong>1 mm tiefer</strong> anfangen (<code>z = -1</code>) und <strong>2 mm länger</strong> machen (<code>h = dicke + 2</code>).</p>
<p>Im echten OpenSCAD kannst du ein <code>#</code> vor den Bohrer schreiben. Dann zeigt F5 ihn rot durchsichtig an.
Auf dieser Seite geht das nicht, hier hilft dir stattdessen die rote Markierung beim Prüfen.</p>`,
code: `$fn = 64;

difference() {
    cube([20, 20, 5]);
    translate([10, 10, -1])
        cylinder(h = 5 + 2, d = 6);
}
` },

{ art: "info", titel: "union: zusammenfügen", text: `
<p>Formen, die einfach nacheinander dastehen, werden sowieso zu einer zusammengefügt.
<code>union() { ... }</code> brauchst du vor allem <strong>in einem difference</strong>: wenn mehrere Teile
zusammen „das Erste“ sein sollen.</p>
<p>Im Beispiel sind Platte und Röhrchen zusammen das Werkstück, und das Loch geht durch beide.
Nimm mal das <code>union() {</code> und die passende <code>}</code> weg und schau, was dann passiert.</p>`,
code: `$fn = 64;

difference() {
    union() {
        cube([20, 20, 4]);
        translate([10, 10, 0]) cylinder(h = 12, d = 12);
    }
    translate([10, 10, -1]) cylinder(h = 14, d = 6);
}
` },

{ art: "info", titel: "hull und intersection", text: `
<pre class="scad">hull() { a; b; }</pre>
<p><strong>hull</strong> spannt eine Haut um alle Formen, wie Frischhaltefolie. Zwei Zylinder in hull ergeben eine
<strong>Pille</strong>. So baut man Langlöcher, abgerundete Laschen und Platten mit runden Ecken.</p>
<pre class="scad">intersection() { a; b; }</pre>
<p><strong>intersection</strong>: Übrig bleibt nur, was in <strong>allen</strong> Formen gleichzeitig steckt. Das braucht man seltener.</p>`,
code: `$fn = 64;

// hull: zwei Zylinder → Pille
hull() {
    cylinder(h = 5, d = 10);
    translate([20, 0, 0]) cylinder(h = 5, d = 10);
}

// intersection: nur was Würfel UND Kugel gemeinsam haben
translate([50, 0, 8])
    intersection() {
        cube(16, center = true);
        sphere(d = 20);
    }
` },

{ art: "auf", titel: "Aufgabe 1 · Platte mit Loch", text: `
<p>Eine Platte <strong>40 × 30</strong>, <strong>4 mm</strong> dick (Ecke im Ursprung).
Genau in der Mitte ein Loch mit <strong>Ø 6</strong>, ganz durch.</p>
<p>Denk an den -1/+2-Trick.</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
difference() {
    cube([40, 30, 4]);
    translate([20, 15, -1]) cylinder(h = 6, d = 6);
}`,
tipps: ["difference() { Platte; Zylinder; }",
        "Die Mitte der Platte liegt bei der halben Breite und der halben Tiefe: x = 20, y = 15."] },

{ art: "auf", titel: "Aufgabe 2 · Vier Eckenlöcher", text: `
<p>Dieselbe Platte, jetzt <strong>ohne</strong> Mittelloch und mit <strong>4 Löchern Ø 3</strong> in den Ecken.
Die Lochmitte ist jeweils <strong>5 mm</strong> von beiden Rändern entfernt.</p>
<p>(Ja, das ist viel Tipparbeit. Wie es kürzer geht, kommt mit den Schleifen.)</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
difference() {
    cube([40, 30, 4]);
    translate([ 5,  5, -1]) cylinder(h = 6, d = 3);
    translate([35,  5, -1]) cylinder(h = 6, d = 3);
    translate([ 5, 25, -1]) cylinder(h = 6, d = 3);
    translate([35, 25, -1]) cylinder(h = 6, d = 3);
}`,
tipps: ["In ein difference dürfen beliebig viele Bohrer.",
        "5 mm vom rechten Rand: 40 − 5 = 35. Vom hinteren Rand: 30 − 5 = 25."] },

{ art: "auf", titel: "Aufgabe 3 · Rohr", text: `
<p>Ein Rohr: außen <strong>Ø 20</strong>, innen <strong>Ø 16</strong>, <strong>30 mm</strong> hoch.
Die Wand ist also 2 mm dick.</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
difference() {
    cylinder(h = 30, d = 20);
    translate([0, 0, -1]) cylinder(h = 32, d = 16);
}`,
tipps: ["Ein dicker Zylinder minus ein dünnerer.",
        "Der innere braucht auch den -1/+2-Trick: translate([0, 0, -1]) und h = 32."] },

{ art: "auf", titel: "Aufgabe 4 · Pille", text: `
<p>Eine Pille mit <code>hull()</code>: zwei Zylinder <strong>Ø 10</strong>, <strong>4 mm</strong> hoch,
die Mittelpunkte <strong>30 mm</strong> auseinander, entlang der X-Achse. Der erste steht im Ursprung.</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
hull() {
    cylinder(h = 4, d = 10);
    translate([30, 0, 0]) cylinder(h = 4, d = 10);
}`,
tipps: ["hull() { erster Zylinder; zweiter Zylinder; }",
        "Der zweite steht bei translate([30, 0, 0])."] },

{ art: "auf", titel: "Bonus · Langloch", text: `
<p>Eine Platte <strong>50 × 20</strong>, <strong>3 mm</strong> dick, mit einem <strong>Langloch</strong> in der Mitte:
<strong>6 mm</strong> breit, von Rundung zu Rundung <strong>30 mm</strong> lang.</p>
<p>Das ist difference und hull zusammen. Rechne aus, wie weit die beiden Bohrer-Mitten auseinander sein müssen.</p>`,
start: `$fn = 64;

// dein Code hier
`,
loes: `$fn = 64;
difference() {
    cube([50, 20, 3]);
    hull() {
        translate([13, 10, -1]) cylinder(h = 5, d = 6);
        translate([37, 10, -1]) cylinder(h = 5, d = 6);
    }
}`,
tipps: ["Das Langloch ist eine Pille, und die Pille ist der Bohrer im difference.",
        "An jedem Ende steht eine Rundung mit Radius 3 über. Die Mitten liegen also 30 − 6 = 24 mm auseinander.",
        "Plattenmitte ist x = 25. Die Bohrer stehen bei 25 − 12 und 25 + 12, y = 10."] },
]},

// =====================================================================
{ nr: 3, titel: "Variablen · Chip", schritte: [

{ art: "info", titel: "Variablen", text: `
<p>Eine <strong>Variable</strong> ist ein Name für eine Zahl:</p>
<pre class="scad">dicke = 2.3;
cylinder(h = dicke, d = 20);</pre>
<p>Warum? Willst du die Zahl ändern, änderst du sie an <strong>einer</strong> Stelle, und alles, was sie benutzt, passt sich an.</p>
<ul>
<li>Kommazahlen mit <strong>Punkt</strong>: <code>2.3</code>, nicht <code>2,3</code>.</li>
<li>Namen ohne Leerzeichen und ohne Umlaute: <code>loch_d</code>, nicht „Loch Ø“.</li>
<li>Rechnen geht wie im Taschenrechner: <code>+ - * /</code> und Klammern.</li>
</ul>
<p>Im Beispiel sind drei Klötze aus denselben Variablen gebaut. Ändere <code>breite</code> und schau, wie alle mitwandern.</p>`,
code: `breite  = 30;
hoehe   = 8;
abstand = 5;

cube([breite, 10, hoehe]);
translate([breite + abstand, 0, 0])
    cube([breite, 10, hoehe * 2]);
translate([2 * (breite + abstand), 0, 0])
    cube([breite, 10, hoehe * 3]);
` },

{ art: "info", titel: "Die große Falle", text: `
<p>In OpenSCAD hat eine Variable nur <strong>einen</strong> Wert. Schreibst du</p>
<pre class="scad">a = 5;
a = 10;</pre>
<p>dann ist <code>a</code> <strong>überall</strong> 10, auch in den Zeilen vor <code>a = 10</code>. Die letzte Zuweisung gewinnt.</p>
<p>Man kann also nicht „weiterzählen“ wie in Python (<code>a = a + 1</code> geht nicht).
Die Lösung: Gib jedem Wert einen eigenen Namen.</p>
<p>Im Beispiel soll der erste Würfel 5 groß sein. Ist er aber nicht. Die Warnung unter dem Code erklärt, warum.</p>`,
code: `a = 5;
cube(a);

a = 10;
translate([20, 0, 0]) cube(a);
` },

{ art: "info", titel: "Der Chip", text: `
<p>Jetzt baust du deinen <strong>Einkaufswagen-Chip</strong> von Grund auf: ein Chip in Größe einer 1-€-Münze
mit einer Lasche für den Schlüsselring.</p>
<p>Echte 1-€-Münze: Ø 23,25 mm, 2,33 mm dick. Der Drucker druckt außen meist etwas zu dick, deshalb nehmen wir
<strong>23.1</strong>. Klemmt er im Einkaufswagen, probierst du 23.0.</p>
<svg viewBox="0 0 300 150" class="skizze" role="img" aria-label="Skizze des Chips von oben">
  <circle cx="90" cy="80" r="69" fill="none" stroke="#2ec4b6" stroke-width="2"/>
  <path d="M90 53 H189 A27 27 0 0 1 189 107 H90" fill="none" stroke="#2ec4b6" stroke-width="2"/>
  <circle cx="189" cy="80" r="13.5" fill="none" stroke="#ff8a5c" stroke-width="2"/>
  <circle cx="90" cy="80" r="2.5" fill="#dfe2e7"/>
  <circle cx="189" cy="80" r="2" fill="#ff8a5c"/>
  <line x1="90" y1="20" x2="159" y2="20" stroke="#8c93a0"/><line x1="90" y1="15" x2="90" y2="25" stroke="#8c93a0"/><line x1="159" y1="15" x2="159" y2="25" stroke="#8c93a0"/>
  <text x="124" y="13" fill="#dfe2e7" font-size="11" text-anchor="middle" font-family="monospace">chip_d / 2</text>
  <line x1="159" y1="40" x2="216" y2="40" stroke="#8c93a0"/><line x1="216" y1="35" x2="216" y2="45" stroke="#8c93a0"/>
  <text x="188" y="34" fill="#dfe2e7" font-size="11" text-anchor="middle" font-family="monospace">lasche_l</text>
  <line x1="232" y1="53" x2="232" y2="107" stroke="#8c93a0"/>
  <text x="238" y="84" fill="#dfe2e7" font-size="11" font-family="monospace">lasche_b</text>
  <text x="90" y="98" fill="#8c93a0" font-size="10" text-anchor="middle" font-family="monospace">Ursprung</text>
  <text x="189" y="128" fill="#ff8a5c" font-size="10" text-anchor="middle" font-family="monospace">Loch (loch_d)</text>
</svg>
<p>Die Lasche ist eine <strong>Pille</strong> (hull aus zwei Zylindern mit Ø <code>lasche_b</code>).
Der eine Zylinder steht im Ursprung, versteckt im Chip. Der andere steht am Ende der Lasche.</p>
<p>Du baust ihn in drei Schritten, jeder baut auf dem vorigen auf.</p>`,
code: `// Gleich geht's los
` },

{ art: "auf", titel: "Schritt 1 · Variablen und Scheibe", text: `
<p>Lege diese Variablen an:</p>
<pre class="scad">chip_d   = 23.1;
dicke    = 2.3;
lasche_b = 9;
lasche_l = 11;
loch_d   = 4.5;</pre>
<p>Dann: eine Scheibe (Zylinder) mit <code>chip_d</code> und <code>dicke</code>. Die Mitte liegt im Ursprung.</p>
<p>Benutze die Variablen, keine festen Zahlen. Die Seite prüft das nach: Sie stellt <code>chip_d</code> heimlich auf 30
und schaut, ob dein Chip mitwächst.</p>`,
start: `$fn = 96;

// deine Variablen hier


// deine Scheibe hier
`,
D: ["chip_d = 30"],
loes: `$fn = 96;
chip_d = 23.1; dicke = 2.3; lasche_b = 9; lasche_l = 11; loch_d = 4.5;
cylinder(h = dicke, d = chip_d);`,
tipps: ["Variablen schreibst du einfach untereinander: name = wert;",
        "cylinder(h = dicke, d = chip_d);"] },

{ art: "auf", titel: "Schritt 2 · Lasche", text: `
<p>Jetzt die Lasche: eine Pille mit <code>hull()</code> aus zwei Zylindern (Ø <code>lasche_b</code>, Höhe <code>dicke</code>).
Einer steht im Ursprung, einer am Laschen-Ende.</p>
<p><strong>Denkfrage:</strong> Wie weit rechts steht die Mitte des zweiten Zylinders?</p>
<ul>
<li>Der Chiprand ist bei <code>chip_d / 2</code>.</li>
<li>Die Lasche ragt <code>lasche_l</code> darüber hinaus. So weit reicht ihre <strong>äußere</strong> Kante.</li>
<li>Die Mitte des Zylinders liegt eine halbe Laschenbreite weiter innen.</li>
</ul>
<p>Schreib es als <strong>Rechnung mit Variablen</strong>. Gut ist eine eigene Variable, z. B. <code>lasche_x = ...;</code></p>`,
start: `$fn = 96;
`, weiter: true,
D: ["chip_d = 30"],
loes: `$fn = 96;
chip_d = 23.1; dicke = 2.3; lasche_b = 9; lasche_l = 11; loch_d = 4.5;
lasche_x = chip_d / 2 + lasche_l - lasche_b / 2;
cylinder(h = dicke, d = chip_d);
hull() {
    cylinder(h = dicke, d = lasche_b);
    translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
}`,
tipps: ["Die äußere Kante der Lasche liegt bei chip_d / 2 + lasche_l.",
        "Mitte des zweiten Zylinders: chip_d / 2 + lasche_l − lasche_b / 2.",
        "hull() { cylinder(h = dicke, d = lasche_b); translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b); }"] },

{ art: "auf", titel: "Schritt 3 · Loch", text: `
<p>Ein Loch mit <code>loch_d</code> an derselben Stelle wie der zweite Laschen-Zylinder.</p>
<p>Dafür muss alles in ein <code>difference()</code>. Scheibe und Lasche sollen zusammen „das Erste“ sein.
Was brauchst du dafür? (Lektion 2, union.) Den -1/+2-Trick nicht vergessen.</p>
<p>Wenn das klappt, hast du deinen Chip komplett selbst gebaut. 🙂</p>`,
start: `$fn = 96;
`, weiter: true,
D: ["chip_d = 30"],
loes: `$fn = 96;
chip_d = 23.1; dicke = 2.3; lasche_b = 9; lasche_l = 11; loch_d = 4.5;
lasche_x = chip_d / 2 + lasche_l - lasche_b / 2;
difference() {
    union() {
        cylinder(h = dicke, d = chip_d);
        hull() {
            cylinder(h = dicke, d = lasche_b);
            translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
        }
    }
    translate([lasche_x, 0, -1]) cylinder(h = dicke + 2, d = loch_d);
}`,
tipps: ["difference() { union() { Scheibe; Lasche; } Loch; }",
        "Das Loch: translate([lasche_x, 0, -1]) cylinder(h = dicke + 2, d = loch_d);"] },

{ art: "auf", titel: "Bonus · Fase", text: `
<p>Schräg die Kante des Chips an (<code>fase = 0.4</code>), damit er leichter ins Schloss rutscht.</p>
<p>Ersetze die glatte Scheibe durch ein <code>hull()</code> aus zwei Zylindern:</p>
<ul>
<li>einer von unten bis oben, aber um <code>2 * fase</code> schmaler,</li>
<li>einer in voller Breite, aber oben und unten um <code>fase</code> kürzer (fängt also bei <code>z = fase</code> an).</li>
</ul>
<p>Zoom an die Kante heran. Mit „von vorn“ siehst du die Schräge am besten.</p>`,
start: `$fn = 96;
`, weiter: true,
D: ["chip_d = 30"],
loes: `$fn = 96;
chip_d = 23.1; dicke = 2.3; lasche_b = 9; lasche_l = 11; loch_d = 4.5; fase = 0.4;
lasche_x = chip_d / 2 + lasche_l - lasche_b / 2;
difference() {
    union() {
        hull() {
            cylinder(h = dicke, d = chip_d - 2 * fase);
            translate([0, 0, fase]) cylinder(h = dicke - 2 * fase, d = chip_d);
        }
        hull() {
            cylinder(h = dicke, d = lasche_b);
            translate([lasche_x, 0, 0]) cylinder(h = dicke, d = lasche_b);
        }
    }
    translate([lasche_x, 0, -1]) cylinder(h = dicke + 2, d = loch_d);
}`,
tipps: ["Lege zuerst die Variable fase = 0.4; an.",
        "Schmaler Zylinder: cylinder(h = dicke, d = chip_d - 2 * fase);",
        "Breiter Zylinder: translate([0, 0, fase]) cylinder(h = dicke - 2 * fase, d = chip_d);"] },

{ art: "info", titel: "Geschafft · Vergleich mit dem Original", text: `
<p>Dein Chip ist fertig. Zum Drucken kopierst du den Code in eine <code>.scad</code>-Datei, öffnest sie im echten OpenSCAD,
drückst F6 und dann F7 (STL speichern).</p>
<p>Schau dir jetzt dein altes Original an: <code>7_Hobby/openscad/einkaufswagen_chip.scad</code>.
Das meiste erkennst du wieder. Eines ist neu: <code>module scheibe(...)</code>. Damit baut man sich
<strong>eigene Befehle</strong>. Das kommt in einer späteren Lektion.</p>
<p>Als Nächstes kommen <strong>Schleifen</strong>, damit baust du die Rändelmutter nach.</p>`,
code: `// Hier ist Platz zum Herumprobieren.
` },
]},
];
