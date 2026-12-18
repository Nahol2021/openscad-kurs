"use strict";
// OpenSCAD-Kurs: Anzeige, Editor, 3D-Ansicht, Rechnen, Prüfen.
// three.js und OpenSCAD (WebAssembly) kommen aus index.html über window.appStart.
(() => {
const SPEICHER = "scadkurs.v1";
let stand;
try { stand = JSON.parse(localStorage.getItem(SPEICHER)) || {}; } catch (e) { stand = {}; }
stand.code = stand.code || {}; stand.ok = stand.ok || {}; stand.pos = stand.pos || { l: 0, s: 0 };
const sichern = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* voll/privat */ } };

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const kennung = (l, s) => KURS[l].nr + "/" + KURS[l].schritte[s].titel;
let L = Math.min(stand.pos.l, KURS.length - 1);
let S = Math.min(stand.pos.s, KURS[L].schritte.length - 1);
const schritt = () => KURS[L].schritte[S];
let LIB = null;

// =====================================================================
// Färben
// =====================================================================
const BEFEHLE = new Set(("cube sphere cylinder polyhedron square circle polygon text translate rotate scale mirror resize multmatrix " +
  "color offset hull minkowski union difference intersection linear_extrude rotate_extrude projection import surface render children " +
  "echo assert len abs sin cos tan asin acos atan atan2 floor ceil round sqrt pow min max norm cross concat str chr ord lookup " +
  "search rands exp ln log sign").split(" "));
const WOERTER = new Set("module function if else for let each true false undef include use intersection_for".split(" "));
function faerben(src) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?)|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|(\$[A-Za-z_]\w*)|([A-Za-z_]\w*)/g;
  let out = "", last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    let k = null;
    if (m[1]) k = "kom"; else if (m[2]) k = "str"; else if (m[3]) k = "zahl"; else if (m[4]) k = "spez";
    else if (BEFEHLE.has(m[5])) k = "bef"; else if (WOERTER.has(m[5])) k = "wort";
    out += k ? `<span class="s-${k}">${esc(m[0])}</span>` : esc(m[0]);
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}

// =====================================================================
// Editor
// =====================================================================
const ta = $("#code"), farbe = $("#farbe"), nrSpalte = $("#nr");
let fehlerZeilen = new Set();
function editorMalen() {
  farbe.innerHTML = faerben(ta.value) + "\n\n";
  const n = ta.value.split("\n").length;
  let s = "";
  for (let i = 1; i <= n; i++) s += (fehlerZeilen.has(i) ? `<span class="fehl">${i}</span>` : i) + "\n";
  nrSpalte.innerHTML = s + "\n";
  scrollAbgleich();
}
function scrollAbgleich() {
  farbe.scrollTop = ta.scrollTop; farbe.scrollLeft = ta.scrollLeft; nrSpalte.scrollTop = ta.scrollTop;
}
function einfuegen(text) {
  ta.focus();
  if (!document.execCommand("insertText", false, text)) {
    ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
    ta.dispatchEvent(new Event("input"));
  }
}
ta.addEventListener("scroll", scrollAbgleich);
ta.addEventListener("keydown", (e) => {
  if (e.key === "Tab" && !e.ctrlKey && !e.altKey && !e.shiftKey) { e.preventDefault(); einfuegen("    "); }
  else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault();
    const vor = ta.value.slice(0, ta.selectionStart);
    const zeile = vor.slice(vor.lastIndexOf("\n") + 1);
    let einzug = zeile.match(/^[ \t]*/)[0];
    if (/[{(\[]\s*$/.test(zeile)) einzug += "    ";
    einfuegen("\n" + einzug);
  }
});
let tippTimer = null;
ta.addEventListener("input", () => {
  stand.code[kennung(L, S)] = ta.value; sichern();
  fehlerZeilen = new Set(); editorMalen();
  // Kein automatisches Rechnen beim Tippen (von Johan abgeschaltet): nur F5, Strg+Enter, Knopf.
});
document.addEventListener("keydown", (e) => {
  if (!LIB) return;
  const strg = e.ctrlKey || e.metaKey;
  if (e.key === "F5" || (strg && e.key === "Enter") || (strg && e.key.toLowerCase() === "s")) {
    e.preventDefault(); clearTimeout(tippTimer); ausfuehren();
  }
});

// =====================================================================
// OpenSCAD
// =====================================================================
let inst = null, instLaedt = null;
const log = [];
function holeScad() {
  if (inst) return Promise.resolve(inst);
  if (!instLaedt) {
    instLaedt = (async () => {
      const m = await LIB.ladeOpenSCAD();
      const o = await m.createOpenSCAD({ print: t => log.push(t), printErr: t => log.push(t) });
      inst = o.getInstance();
      return inst;
    })().catch((e) => { instLaedt = null; throw e; });
  }
  return instLaedt;
}
// Rechnet Code zu einem STL. Gibt { stl (Text oder null), log } zurück.
// Stürzt OpenSCAD ab (wirft z. B. eine bloße Zahl), wird die Instanz verworfen
// und derselbe Lauf mit einer frischen Instanz wiederholt.
async function rechne(code, nochmal = true) {
  const sc = await holeScad();
  log.length = 0;
  sc.FS.writeFile("/in.scad", code);
  try { sc.FS.unlink("/out.stl"); } catch (e) { /* gab es nicht */ }
  let abgestuerzt = false, grund = null;
  try { sc.callMain(["/in.scad", "-o", "/out.stl", "--backend=Manifold"]); }
  catch (e) { abgestuerzt = true; grund = e; }
  if (abgestuerzt) {
    inst = null; instLaedt = null;
    console.warn("OpenSCAD abgestürzt, neue Instanz:", grund);
    if (nochmal) return rechne(code, false);
    log.length = 0;
    log.push("ERROR: OpenSCAD ist abgestürzt. Drück F5, um es nochmal zu versuchen.");
    return { stl: null, log: log.slice() };
  }
  let stl = null;
  try { stl = sc.FS.readFile("/out.stl", { encoding: "utf8" }); } catch (e) { /* nichts entstanden */ }
  return { stl, log: log.slice() };
}
// Immer nur ein Lauf gleichzeitig.
let kette = Promise.resolve();
function inReihe(fn) { const p = kette.then(fn, fn); kette = p.catch(() => {}); return p; }
const malPause = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

function stlPunkte(text) {
  const p = [], re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g;
  let m;
  while ((m = re.exec(text))) p.push(+m[1], +m[2], +m[3]);
  return new Float32Array(p);
}
function vermessen(p) {
  let v = 0;
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i + 8 < p.length; i += 9) {
    const ax = p[i], ay = p[i + 1], az = p[i + 2], bx = p[i + 3], by = p[i + 4], bz = p[i + 5], cx = p[i + 6], cy = p[i + 7], cz = p[i + 8];
    v += ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx);
  }
  for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) {
    if (p[i + k] < min[k]) min[k] = p[i + k];
    if (p[i + k] > max[k]) max[k] = p[i + k];
  }
  return { vol: Math.abs(v) / 6, min, max, leer: p.length === 0 };
}

// OpenSCAD-Meldungen auf Deutsch
function meldungen(roh) {
  const z = [], zeilen = new Set();
  let leer = false;
  for (const r of roh) {
    const l = r.replace(/ in file [^,]*,/g, "");
    let m;
    if (/top level object is empty/i.test(l)) { leer = true; continue; }
    if ((m = l.match(/Parser error.*?line (\d+)/i))) {
      zeilen.add(+m[1]);
      z.push(["fehler", `Zeile ${m[1]}: Hier stimmt die Schreibweise nicht. Oft fehlt ein ; (auch am Ende der Zeile davor), eine Klammer ( ) [ ] { } oder ein Komma. Kommazahlen mit Punkt: 2.5`]);
    } else if ((m = l.match(/unknown variable ['"]?([\w$]+)['"]?.*?line (\d+)/i))) {
      zeilen.add(+m[2]);
      z.push(["warn", `Zeile ${m[2]}: „${m[1]}“ kennt OpenSCAD nicht. Vertippt, oder die Variable ist noch nicht angelegt?`]);
    } else if ((m = l.match(/unknown module ['"]?([\w$]+)['"]?.*?line (\d+)/i))) {
      zeilen.add(+m[2]);
      z.push(["warn", `Zeile ${m[2]}: Einen Befehl „${m[1]}“ gibt es nicht. Vertippt?`]);
    } else if ((m = l.match(/unknown function ['"]?([\w$]+)['"]?.*?line (\d+)/i))) {
      zeilen.add(+m[2]);
      z.push(["warn", `Zeile ${m[2]}: Eine Funktion „${m[1]}“ gibt es nicht. Vertippt?`]);
    } else if ((m = l.match(/variable ['"]?([\w$]+)['"]? not specified as parameter.*?line (\d+)/i))) {
      zeilen.add(+m[2]);
      z.push(["warn", `Zeile ${m[2]}: „${m[1]}“ versteht dieser Befehl nicht. Vertippt? (Bei cylinder z. B. h, d, d1, d2, center)`]);
    } else if ((m = l.match(/([\w$]+) was assigned on line (\d+).*?overwritten on line (\d+)/i))) {
      zeilen.add(+m[2]); zeilen.add(+m[3]);
      z.push(["warn", `„${m[1]}“ bekommt in Zeile ${m[2]} und in Zeile ${m[3]} einen Wert. Es gilt nur der letzte, und zwar überall (die große Falle).`]);
    } else if (/^ECHO:/.test(l)) {
      z.push(["leise", l]);
    } else if (/^\s*(ERROR|WARNING)/i.test(l)) {
      const lm = l.match(/line (\d+)/); if (lm) zeilen.add(+lm[1]);
      z.push([/ERROR/i.test(l) ? "fehler" : "warn", l.replace(/^\s*WARNING:/i, "Warnung:").replace(/^\s*ERROR:/i, "Fehler:")]);
    }
  }
  return { z, zeilen, leer };
}
const hatFehler = (roh) => roh.some(l => /ERROR/i.test(l));

// =====================================================================
// 3D-Ansicht
// =====================================================================
let T, renderer, scene, camera, controls, gModell, gZiel, gAbw;
let neuEinpassen = true;
const BLICKE = { schraeg: [1, -1.5, 1.1], oben: [0, -0.0001, 1], vorn: [0, -1, 0.0001], rechts: [1, 0, 0.0001] };

function ansichtBauen() {
  T = LIB.THREE;
  const el = $("#ansicht");
  renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  el.prepend(renderer.domElement);
  scene = new T.Scene();
  scene.background = new T.Color(0x0e0f12);
  camera = new T.PerspectiveCamera(35, 1, 0.1, 10000);
  camera.up.set(0, 0, 1);
  camera.position.set(80, -120, 90);
  controls = new LIB.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.15;
  const hemi = new T.HemisphereLight(0xffffff, 0x2a2d35, 1.4);
  hemi.position.set(0, 0, 1);
  scene.add(hemi);
  const licht = new T.DirectionalLight(0xffffff, 1.8);
  licht.position.set(0.4, 0.6, 1);
  camera.add(licht);
  scene.add(camera);
  bodenBauen();
  gModell = new T.Group(); gZiel = new T.Group(); gAbw = new T.Group();
  scene.add(gModell, gZiel, gAbw);
  new ResizeObserver(groesse).observe(el);
  groesse();
  renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
}
function groesse() {
  const el = $("#ansicht"), w = el.clientWidth || 1, h = el.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
function schild(text, farbe, hoehe) {
  const c = document.createElement("canvas"); c.width = 128; c.height = 64;
  const x = c.getContext("2d");
  x.font = "bold 40px ui-monospace, DejaVu Sans Mono, monospace"; x.fillStyle = farbe;
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 64, 34);
  const tex = new T.CanvasTexture(c); tex.anisotropy = 4;
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(hoehe * 2, hoehe, 1);
  return s;
}
function bodenBauen() {
  const gitter = new T.GridHelper(200, 20, 0x454a55, 0x262930);
  gitter.rotation.x = Math.PI / 2; gitter.position.z = -0.02;
  scene.add(gitter);
  const achsen = [[new T.Vector3(1, 0, 0), 0xff6b6b, "#ff6b6b", "X"], [new T.Vector3(0, 1, 0), 0x7bd88f, "#7bd88f", "Y"], [new T.Vector3(0, 0, 1), 0x6cb6ff, "#6cb6ff", "Z"]];
  for (const [r, farbe, css, name] of achsen) {
    const plus = new T.BufferGeometry().setFromPoints([new T.Vector3(), r.clone().multiplyScalar(100)]);
    scene.add(new T.Line(plus, new T.LineBasicMaterial({ color: farbe })));
    const minus = new T.BufferGeometry().setFromPoints([new T.Vector3(), r.clone().multiplyScalar(-100)]);
    const ml = new T.Line(minus, new T.LineDashedMaterial({ color: farbe, dashSize: 2, gapSize: 2, transparent: true, opacity: 0.45 }));
    ml.computeLineDistances(); scene.add(ml);
    const s = schild(name, css, 6); s.position.copy(r.clone().multiplyScalar(106)); scene.add(s);
    for (let k = -100; k <= 100; k += 10) {
      if (k === 0 || (name === "Z" && k < 0)) continue;
      const z = schild(String(k), "#8c93a0", 3);
      const p = r.clone().multiplyScalar(k);
      if (name === "X") p.y -= 3; else if (name === "Y") p.x -= 4; else p.x -= 4;
      z.position.copy(p); scene.add(z);
    }
  }
}
function leeren(g) {
  for (const k of [...g.children]) {
    g.remove(k); k.geometry && k.geometry.dispose();
    if (k.material) { k.material.map && k.material.map.dispose(); k.material.dispose(); }
  }
}
function zeigeIn(g, p, art) {
  leeren(g);
  if (!p || !p.length) return;
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(p, 3));
  geo.computeVertexNormals();
  let mat, kantenFarbe, kantenDeck = 1;
  if (art === "modell") {
    mat = new T.MeshStandardMaterial({ color: 0x4fd1c5, roughness: 0.65, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    kantenFarbe = 0x0b3b37;
  } else if (art === "ziel") {
    mat = new T.MeshBasicMaterial({ color: 0xff8a5c, transparent: true, opacity: 0.16, depthWrite: false });
    kantenFarbe = 0xff8a5c; kantenDeck = 0.75;
  } else {
    mat = new T.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.8, depthTest: false });
    kantenFarbe = 0xffd0d0;
  }
  const mesh = new T.Mesh(geo, mat);
  if (art === "abw") mesh.renderOrder = 10;
  g.add(mesh);
  const kanten = new T.LineSegments(new T.EdgesGeometry(geo, 28),
    new T.LineBasicMaterial({ color: kantenFarbe, transparent: kantenDeck < 1 || art === "abw", opacity: kantenDeck, depthTest: art !== "abw" }));
  if (art === "abw") kanten.renderOrder = 11;
  g.add(kanten);
}
function einpassen(richtung) {
  const b = new T.Box3();
  for (const g of [gModell, gZiel, gAbw]) if (g.visible) b.expandByObject(g);
  if (b.isEmpty()) b.set(new T.Vector3(-10, -10, 0), new T.Vector3(10, 10, 10));
  const mitte = b.getCenter(new T.Vector3());
  const r = Math.max(b.getBoundingSphere(new T.Sphere()).radius, 8);
  let dist = r / Math.sin(T.MathUtils.degToRad(camera.fov / 2)) * 1.1;
  if (camera.aspect < 1) dist /= camera.aspect;
  const dir = richtung ? new T.Vector3(...richtung) : camera.position.clone().sub(controls.target);
  dir.normalize();
  controls.target.copy(mitte);
  camera.position.copy(mitte).addScaledVector(dir, dist);
  camera.near = dist / 200; camera.far = dist * 50; camera.updateProjectionMatrix();
}
document.querySelectorAll("[data-blick]").forEach(b => b.addEventListener("click", () => {
  if (!T) return;
  const k = b.dataset.blick;
  einpassen(k === "passend" ? null : BLICKE[k]);
}));
$("#zielan").addEventListener("change", () => { if (gZiel) gZiel.visible = $("#zielan").checked; });

// =====================================================================
// Ausführen (Anzeige)
// =====================================================================
const zielCache = new Map();
async function zielPunkte(sch) {
  if (zielCache.has(sch.loes)) return zielCache.get(sch.loes);
  const r = await rechne(sch.loes);
  const p = r.stl ? stlPunkte(r.stl) : null;
  zielCache.set(sch.loes, p);
  return p;
}
function rechnetAnzeigen(an) { $("#rechnet").classList.toggle("an", an); }
function ausgabeSetzen(zeilen) {
  $("#ausgabe").innerHTML = zeilen.map(([k, t]) => `<div class="${k}">${esc(t)}</div>`).join("");
}
let laufNr = 0;
async function ausfuehren() {
  if (!LIB) return;
  const nr = ++laufNr, code = ta.value, sch = schritt();
  rechnetAnzeigen(true);
  try {
    const t0 = performance.now();
    const erg = await inReihe(async () => {
      await malPause();
      const r = await rechne(code);
      const ziel = sch.art === "auf" ? await zielPunkte(sch) : null;
      return { r, ziel };
    });
    if (nr !== laufNr) return;
    const { r, ziel } = erg;
    const { z, zeilen, leer } = meldungen(r.log);
    fehlerZeilen = zeilen; editorMalen();
    if (r.stl) zeigeIn(gModell, stlPunkte(r.stl), "modell");
    else if (leer || !hatFehler(r.log)) leeren(gModell);
    leeren(gAbw);
    if (sch.art === "auf") { zeigeIn(gZiel, ziel, "ziel"); gZiel.visible = $("#zielan").checked; } else leeren(gZiel);
    if (!z.some(([k]) => k === "fehler")) {
      if (leer || !r.stl) z.push(["leise", "Noch nichts zu sehen. Schreib einen Befehl, z. B. cube(10);"]);
      else z.push(["ok", `✓ fertig (${((performance.now() - t0) / 1000).toFixed(1).replace(".", ",")} s)`]);
    }
    ausgabeSetzen(z);
    $("#hinweis3d").textContent = "";
    if (neuEinpassen && (r.stl || ziel)) { einpassen(BLICKE.schraeg); neuEinpassen = false; }
  } catch (e) {
    console.error(e);
    $("#hinweis3d").innerHTML = "OpenSCAD konnte nicht geladen werden.<br><small>Besteht eine Internetverbindung? Seite neu laden mit Strg + R.</small>";
    ausgabeSetzen([["fehler", "OpenSCAD konnte nicht geladen werden: " + ((e && e.message) || e)]]);
  } finally {
    if (nr === laufNr) rechnetAnzeigen(false);
  }
}

// =====================================================================
// Prüfen
// =====================================================================
// Packt Code in ein Modul. $fn wird für den Vergleich überall gleich gesetzt,
// D (z. B. "chip_d = 30") wird am Ende zugewiesen und gewinnt deshalb.
function verpacke(name, code, D) {
  return `module ${name}() {\n${code.replace(/\$fn\s*=\s*[\d.]+/g, "$fn = 64")}\n$fn = 64;\n${D.map(d => d + ";").join("\n")}\n}\n`;
}
async function vergleiche(code, loes, D) {
  const kopf = verpacke("__dein", code, D) + verpacke("__ziel", loes, D);
  const u = await rechne(kopf + "__dein();");
  if (!u.stl) return { fehler: hatFehler(u.log) ? "code" : "leer" };
  const l = await rechne(kopf + "__ziel();");
  if (!l.stl) return { fehler: "loesung" };
  const a = await rechne(kopf + "difference() { __dein(); __ziel(); }");
  const b = await rechne(kopf + "difference() { __ziel(); __dein(); }");
  const pa = a.stl ? stlPunkte(a.stl) : new Float32Array(0), pb = b.stl ? stlPunkte(b.stl) : new Float32Array(0);
  const mu = vermessen(stlPunkte(u.stl)), ml = vermessen(stlPunkte(l.stl));
  const va = vermessen(pa).vol, vb = vermessen(pb).vol;
  return { gleich: va + vb <= 0.5 + 0.002 * ml.vol, mu, ml, va, vb, pa, pb };
}
const zahl = (x) => String(Math.round(x * 10) / 10).replace(".", ",");
function hinweisText(e, D) {
  if (D.length) {
    return `<p><strong>Fast!</strong> Mit den Maßen aus der Aufgabe passt es. Aber die Seite hat zur Probe
      <code>${esc(D.join(", "))}</code> gesetzt, und dann wächst dein Teil nicht richtig mit.</p>
      <p>Irgendwo steht noch eine feste Zahl, wo eine Variable hingehört. Oder eine Variable heißt anders als in der Aufgabe.</p>`;
  }
  const ACH = [["X", "breit", "rechts", "links"], ["Y", "tief", "hinten", "vorne"], ["Z", "hoch", "oben", "unten"]];
  const s = [];
  for (let i = 0; i < 3; i++) {
    const du = e.mu.max[i] - e.mu.min[i], dl = e.ml.max[i] - e.ml.min[i];
    if (Math.abs(du - dl) > 0.05) s.push(`In ${ACH[i][0]}-Richtung ist dein Teil <strong>${zahl(du)} mm</strong> ${ACH[i][1]}, das Ziel ${zahl(dl)} mm.`);
  }
  if (!s.length) for (let i = 0; i < 3; i++) {
    const d = (e.mu.max[i] + e.mu.min[i]) / 2 - (e.ml.max[i] + e.ml.min[i]) / 2;
    if (Math.abs(d) > 0.05) s.push(`Dein Teil liegt <strong>${zahl(Math.abs(d))} mm zu weit ${d > 0 ? ACH[i][2] : ACH[i][3]}</strong> (${ACH[i][0]}-Richtung).`);
  }
  if (!s.length) {
    s.push(e.va > e.vb
      ? "Die Außenmaße stimmen, aber bei dir ist an einer Stelle <strong>zu viel</strong> Material. Fehlt ein Loch, oder ist es zu klein?"
      : "Die Außenmaße stimmen, aber bei dir <strong>fehlt</strong> an einer Stelle Material. Ist ein Loch zu groß oder an der falschen Stelle?");
  }
  return `<p><strong>Noch nicht ganz.</strong></p><p>${s.join("<br>")}</p><p class="klein">Rot im Modell: Dort weicht dein Teil vom Ziel ab.</p>`;
}
async function pruefen() {
  const sch = schritt(), k = kennung(L, S), code = ta.value;
  const box = $("#pruefmeldung"), knopf = $("#pruefknopf");
  if (!LIB) return;
  box.className = "meldung warte"; box.innerHTML = "<p>wird geprüft …</p>";
  knopf.disabled = true; rechnetAnzeigen(true);
  try {
    const runden = [[]].concat(sch.D ? [sch.D] : []);
    for (const D of runden) {
      const e = await inReihe(async () => { await malPause(); return vergleiche(code, sch.loes, D); });
      if (e.fehler) {
        box.className = "meldung schlecht";
        box.innerHTML = e.fehler === "code" ? "<p>Dein Code hat noch einen Fehler. Schau unter dem Code nach, was OpenSCAD meldet.</p>"
          : e.fehler === "leer" ? "<p>Dein Code erzeugt noch keine Form.</p>"
          : "<p>Die Musterlösung ließ sich nicht rechnen. Das ist ein Fehler der Seite, nicht deiner.</p>";
        return;
      }
      if (!e.gleich) {
        box.className = "meldung schlecht";
        box.innerHTML = hinweisText(e, D);
        if (!D.length) {
          const p = new Float32Array(e.pa.length + e.pb.length); p.set(e.pa); p.set(e.pb, e.pa.length);
          zeigeIn(gAbw, p, "abw");
        }
        return;
      }
    }
    leeren(gAbw);
    stand.ok[k] = true; sichern();
    box.className = "meldung gut";
    box.innerHTML = "<p><strong>Richtig!</strong> Deine Form passt genau zum Ziel.</p>" +
      (sch.D ? "<p>Auch mit geänderten Maßen wächst sie richtig mit. Du hast alles mit Variablen gerechnet.</p>" : "");
    punkteMalen(); lektionsleiste();
    $("#marke").classList.add("ok");
  } catch (e) {
    console.error(e);
    box.className = "meldung schlecht"; box.innerHTML = "<p>Beim Prüfen ging etwas schief: " + esc((e && e.message) || e) + "</p>";
  } finally {
    knopf.disabled = false; rechnetAnzeigen(false);
  }
}

// =====================================================================
// Seite aufbauen
// =====================================================================
function lektionsleiste() {
  const nav = $("#lektionen");
  nav.innerHTML = "";
  KURS.forEach((lek, l) => {
    const aufg = lek.schritte.map((s, i) => [s, i]).filter(([s]) => s.art === "auf");
    const ok = aufg.filter(([, i]) => stand.ok[kennung(l, i)]).length;
    const b = document.createElement("button");
    b.className = l === L ? "hier" : "";
    b.innerHTML = `${lek.nr} · ${esc(lek.titel)}<small>${ok}/${aufg.length}</small>`;
    b.addEventListener("click", () => gehe(l, 0));
    nav.append(b);
  });
}
function punkteMalen() {
  const box = $("#punkte");
  if (!box) return;
  box.innerHTML = "";
  KURS[L].schritte.forEach((s, i) => {
    const b = document.createElement("button");
    b.title = s.titel;
    b.className = [s.art === "auf" ? "aufg" : "", stand.ok[kennung(L, i)] ? "ok" : "", i === S ? "hier" : ""].join(" ");
    b.addEventListener("click", () => gehe(L, i));
    box.append(b);
  });
}
function startCode() {
  const k = kennung(L, S), sch = schritt();
  if (k in stand.code) return stand.code[k];
  if (sch.art === "info") return sch.code || "";
  if (sch.weiter) {
    for (let s = S - 1; s >= 0; s--) {
      if (KURS[L].schritte[s].art !== "auf") continue;
      const v = stand.code[kennung(L, s)];
      if (v) return v;
      break;
    }
  }
  return sch.start || "";
}
function gehe(l, s) {
  L = l; S = s;
  zeigeSchritt();
}
let tippZahl = 0;
function zeigeSchritt() {
  const lek = KURS[L], sch = schritt(), k = kennung(L, S), auf = sch.art === "auf";
  stand.pos = { l: L, s: S }; sichern();
  tippZahl = 0;
  lektionsleiste();
  const el = $("#erklaerung");
  const letzte = L === KURS.length - 1 && S === lek.schritte.length - 1;
  el.innerHTML = `
    <div class="lektionskopf">Lektion ${lek.nr} · ${esc(lek.titel)}</div>
    <div class="punkte" id="punkte"></div>
    <div class="marke ${auf ? "auf" : ""} ${stand.ok[k] ? "ok" : ""}" id="marke">${auf ? "Aufgabe" : "Erklärung"}</div>
    <h1>${esc(sch.titel)}</h1>
    <div class="text">${sch.text}</div>
    ${auf ? `<div class="leiste">
        <button class="knopf koralle" id="pruefknopf">prüfen</button>
        ${sch.tipps && sch.tipps.length ? `<button class="knopf leise" id="tippknopf">tipp (0/${sch.tipps.length})</button>` : ""}
        <button class="knopf leise" id="loesknopf">lösung ansehen</button>
      </div>
      <div id="pruefmeldung"></div><div id="tipps"></div><div id="loesung" class="loesung"></div>` : ""}
    <div class="nav">
      <button class="knopf leise" id="zurueck" ${L === 0 && S === 0 ? "disabled" : ""}>← zurück</button>
      ${letzte ? "" : `<button class="knopf ${auf ? "leise" : ""}" id="weiter">weiter →</button>`}
    </div>`;
  el.querySelectorAll("pre.scad").forEach(p => { p.innerHTML = faerben(p.textContent); });
  punkteMalen();
  if (auf) {
    $("#pruefknopf").addEventListener("click", pruefen);
    const tk = $("#tippknopf");
    if (tk) tk.addEventListener("click", () => {
      if (tippZahl >= sch.tipps.length) return;
      $("#tipps").insertAdjacentHTML("beforeend", `<div class="tipp">${esc(sch.tipps[tippZahl])}</div>`);
      tippZahl++;
      tk.textContent = `tipp (${tippZahl}/${sch.tipps.length})`;
      if (tippZahl >= sch.tipps.length) tk.disabled = true;
    });
    $("#loesknopf").addEventListener("click", () => {
      const box = $("#loesung");
      if (box.innerHTML) { box.innerHTML = ""; return; }
      box.innerHTML = `<p class="klein" style="margin-top:12px">Musterlösung (andere Wege sind auch richtig, wenn die Form gleich ist):</p><pre>${faerben(sch.loes)}</pre>`;
    });
  }
  $("#zurueck").addEventListener("click", () => {
    if (S > 0) gehe(L, S - 1); else if (L > 0) gehe(L - 1, KURS[L - 1].schritte.length - 1);
  });
  const w = $("#weiter");
  if (w) w.addEventListener("click", () => {
    if (S < lek.schritte.length - 1) gehe(L, S + 1); else gehe(L + 1, 0);
  });
  $("#zielschalter").style.display = auf ? "" : "none";
  $("#legende").innerHTML = auf
    ? `<span><i style="background:#4fd1c5"></i>dein Teil</span><span><i style="background:#ff8a5c;opacity:.6"></i>Ziel</span>`
    : "";
  ta.value = startCode();
  fehlerZeilen = new Set();
  editorMalen();
  ta.scrollTop = 0; scrollAbgleich();
  el.scrollTop = 0;
  if (gAbw) leeren(gAbw);
  neuEinpassen = true;
  ausfuehren();
}
$("#ausfuehren").addEventListener("click", () => { clearTimeout(tippTimer); ausfuehren(); });
$("#zuruecksetzen").addEventListener("click", () => {
  if (!confirm("Code dieses Schritts auf den Anfang zurücksetzen? Deine Änderungen hier gehen verloren.")) return;
  delete stand.code[kennung(L, S)]; sichern();
  ta.value = startCode(); fehlerZeilen = new Set(); editorMalen(); ausfuehren();
});

zeigeSchritt();
setTimeout(() => {
  if (!LIB) $("#hinweis3d").innerHTML = "Die 3D-Anzeige konnte nicht geladen werden.<br><small>Besteht eine Internetverbindung? Seite neu laden mit Strg + R.</small>";
}, 15000);

window.appStart = (lib) => {
  LIB = lib;
  ansichtBauen();
  ausfuehren();
};
})();
