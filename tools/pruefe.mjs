// Prüft den Kursinhalt mit dem installierten OpenSCAD (nicht mit der Browser-Version):
//  - jedes Beispiel und jede Musterlösung lässt sich ohne Fehler rechnen
//  - der Vergleich aus app.js (verpacke + difference in beide Richtungen) ergibt
//    für Lösung gegen Lösung "gleich", auch mit den D-Prüfrunden
//  - optional: falsche Varianten werden erkannt (FALSCH-Liste unten)
// Aufruf: node tools/pruefe.mjs   (aus dem Ordner kurs/)
import { readFileSync, writeFileSync, mkdtempSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vm from "node:vm";

const ctx = {};
vm.runInNewContext(readFileSync(new URL("../kurs.js", import.meta.url), "utf8") + "\nthis.KURS = KURS;", ctx);
const KURS = ctx.KURS;
const tmp = mkdtempSync(join(process.env.TMPDIR || tmpdir(), "scadkurs-"));

// gleiche Funktion wie in app.js
function verpacke(name, code, D) {
  return `module ${name}() {\n${code.replace(/\$fn\s*=\s*[\d.]+/g, "$fn = 64")}\n$fn = 64;\n${D.map(d => d + ";").join("\n")}\n}\n`;
}
function rechne(code) {
  const ein = join(tmp, "in.scad"), aus = join(tmp, "out.stl");
  writeFileSync(ein, code);
  if (existsSync(aus)) rmSync(aus);
  let log = "";
  try { log = execFileSync("openscad", ["-o", aus, ein], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); }
  catch (e) { log = String(e.stderr || e); }
  return { stl: existsSync(aus) ? readFileSync(aus, "utf8") : null, log };
}
function vol(stl) {
  if (!stl) return 0;
  const p = [...stl.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map(m => [+m[1], +m[2], +m[3]]);
  let v = 0;
  for (let i = 0; i + 2 < p.length; i += 3) {
    const [a, b, c] = [p[i], p[i + 1], p[i + 2]];
    v += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  }
  return Math.abs(v) / 6;
}
function vergleiche(code, loes, D) {
  const kopf = verpacke("__dein", code, D) + verpacke("__ziel", loes, D);
  const l = rechne(kopf + "__ziel();");
  const va = vol(rechne(kopf + "difference() { __dein(); __ziel(); }").stl);
  const vb = vol(rechne(kopf + "difference() { __ziel(); __dein(); }").stl);
  const tol = 0.5 + 0.002 * vol(l.stl);
  return { gleich: va + vb <= tol, va, vb, tol };
}
const fehlerIn = (log) => log.split("\n").filter(z => /ERROR|WARNING/.test(z) && !/was assigned on line/.test(z));

// Falsche Lösungen, die NICHT als richtig durchgehen dürfen: [Lektion, Titel, Code]
const FALSCH = [
  [2, "Aufgabe 1 · Platte mit Loch", "difference(){cube([40,30,4]); translate([20,15,0]) cylinder(h=4,d=5,$fn=64);}"],
  [2, "Aufgabe 2 · Vier Eckenlöcher", "difference(){cube([40,30,4]); translate([5,5,-1]) cylinder(h=6,d=3); translate([35,5,-1]) cylinder(h=6,d=3); translate([5,25,-1]) cylinder(h=6,d=3);}"],
  [3, "Schritt 1 · Variablen und Scheibe", "chip_d = 23.1; dicke = 2.3; cylinder(h = dicke, d = 23.1);"],
  [3, "Schritt 3 · Loch", "chip_d=23.1; dicke=2.3; lasche_b=9; lasche_l=11; loch_d=4.5; x=18.05; difference(){ union(){ cylinder(h=dicke,d=chip_d); hull(){ cylinder(h=dicke,d=lasche_b); translate([x,0,0]) cylinder(h=dicke,d=lasche_b);} } translate([x,0,-1]) cylinder(h=dicke+2,d=loch_d);}"],
  [3, "Bonus · Fase", "chip_d=23.1; dicke=2.3; lasche_b=9; lasche_l=11; loch_d=4.5; lx=chip_d/2+lasche_l-lasche_b/2; difference(){ union(){ cylinder(h=dicke,d=chip_d); hull(){ cylinder(h=dicke,d=lasche_b); translate([lx,0,0]) cylinder(h=dicke,d=lasche_b);} } translate([lx,0,-1]) cylinder(h=dicke+2,d=loch_d);}"],
];
// Andere richtige Wege, die als richtig durchgehen MÜSSEN
const RICHTIG = [
  [1, "Aufgabe 4 · Liegende Rolle", "translate([30,0,4]) rotate([0,-90,0]) cylinder(h=30, d=8);"],
  [2, "Aufgabe 3 · Rohr", "$fn=32; difference(){ cylinder(h=30,r=10); translate([0,0,-5]) cylinder(h=40,r=8); }"],
  [1, "Bonus · Schneemann", "$fn=48; translate([0,0,10]) sphere(d=20); translate([0,0,27]) sphere(d=14); translate([0,0,39]) sphere(d=10); translate([0,-4,39]) rotate([90,0,0]) cylinder(h=6,d1=2.5,d2=0);"],
];

let probleme = 0;
const melde = (t) => { probleme++; console.log("  ✗ " + t); };
for (const lek of KURS) {
  console.log(`Lektion ${lek.nr} · ${lek.titel}`);
  for (const s of lek.schritte) {
    const code = s.art === "info" ? s.code : s.loes;
    const r = rechne(code);
    const f = fehlerIn(r.log);
    if (f.length) melde(`${s.titel}: ${f.join(" | ")}`);
    if (s.art !== "auf") continue;
    if (!r.stl) { melde(`${s.titel}: Lösung erzeugt nichts`); continue; }
    for (const D of [[]].concat(s.D ? [s.D] : [])) {
      const e = vergleiche(s.loes, s.loes, D);
      if (!e.gleich) melde(`${s.titel}: Lösung ≠ Lösung (D=${D}) ${e.va.toFixed(2)}+${e.vb.toFixed(2)}>${e.tol.toFixed(2)}`);
    }
    console.log(`  ✓ ${s.titel}`);
  }
}
const finde = (nr, titel) => KURS.find(l => l.nr === nr).schritte.find(s => s.titel === titel);
console.log("Falsche Varianten:");
for (const [nr, titel, code] of FALSCH) {
  const s = finde(nr, titel);
  const runden = [[]].concat(s.D ? [s.D] : []);
  const erkannt = runden.some(D => !vergleiche(code, s.loes, D).gleich);
  erkannt ? console.log(`  ✓ erkannt: ${titel}`) : melde(`NICHT erkannt: ${titel}`);
}
console.log("Andere richtige Wege:");
for (const [nr, titel, code] of RICHTIG) {
  const s = finde(nr, titel);
  const e = vergleiche(code, s.loes, []);
  e.gleich ? console.log(`  ✓ akzeptiert: ${titel}`) : melde(`abgelehnt: ${titel} (${e.va.toFixed(2)}+${e.vb.toFixed(2)}>${e.tol.toFixed(2)})`);
}
rmSync(tmp, { recursive: true, force: true });
console.log(probleme ? `\n${probleme} Problem(e)` : "\nAlles in Ordnung.");
process.exit(probleme ? 1 : 0);
