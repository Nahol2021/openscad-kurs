# OpenSCAD-Kurs (für Claude)

Johan will OpenSCAD wieder **selbst** verstehen. Nichts für ihn fertig bauen; bei Fragen Hinweise statt fertigem Code
(außer er fragt ausdrücklich).

## Lernseite (Hauptsache)
Statische Seite ohne Build, läuft per Doppelklick auf `index.html`. Aufteilung von Johan gewünscht:
**Erklärung links · Modell Mitte · Code rechts.** Aussehen wie der Python-Kurs (dunkel, eckig, Türkis/Koralle).
- `kurs.js`: der ganze Inhalt (Format oben in der Datei). Kennung eines Schritts = Lektionsnummer + Titel.
- `app.js`: Editor (Textfeld mit Farb-Overlay), 3D-Ansicht (three.js 0.170 vom CDN), Rechnen, Prüfen,
  Lernstand in `localStorage` (`scadkurs.v1`).
- OpenSCAD im Browser: npm-Paket `openscad-wasm-prebuilt@1.2.0` (OpenSCAD 2025.01.19, Wasm in die JS-Datei eingebettet,
  11 MB) über jsDelivr. Eine Instanz wird wiederverwendet (`callMain` mit `--backend=Manifold`).
  Sie stürzte beim 2. Lauf ab („Fehler: 1111688“, 29.11.): seitdem wird sie bei Absturz verworfen und der Lauf
  einmal mit frischer Instanz wiederholt. Hilft das nicht: grundsätzlich pro Lauf eine neue Instanz.
- **Prüfen:** Code des Schülers und Lösung werden je in ein Modul gepackt (`$fn` auf 64 vereinheitlicht, D-Zuweisungen
  am Modulende gewinnen), dann `difference` in beide Richtungen. Restvolumen ≤ 0,5 + 0,2 % → richtig. Rest wird rot
  angezeigt, Hinweis kommt aus dem Vergleich der Außenmaße. `D: ["chip_d = 30"]` = zweite Runde gegen feste Zahlen.
- **Nach jeder Änderung an `kurs.js`:** `node tools/pruefe.mjs` (rechnet mit dem lokalen OpenSCAD 2021: Lösungen,
  Beispiele, Lösung-gegen-Lösung, falsche/andere richtige Varianten). Das heruntergeladene Wasm-Paket in Node
  auszuführen, hat die Sicherheitsprüfung abgelehnt; der Browser-Teil wird von Johan getestet.
- Gerechnet wird **nur auf Knopfdruck** (F5, Strg+Enter, „ausführen“). Automatisches Rechnen beim Tippen hat Johan
  abgeschaltet (29.11.), nicht wieder einbauen.
- Version in `index.html` bei jeder Änderung an allen drei Stellen erhöhen.
- In der Link-Übersicht als lokaler Eintrag (Gruppe Hobby).

## Alte .scad-Lektionen
`lektion1_…scad` bis `lektion3_…scad`, `loesungen/`, `zielbilder/`: erste Fassung zum Öffnen im echten OpenSCAD.
Johan fand das unanschaulich; die Seite hat sie ersetzt. Nicht weiterpflegen.
Installiert ist OpenSCAD **2021.01**: Kursinhalt darf nichts Neueres brauchen.

## Faden
Jeder Abschnitt endet mit einem Nachbau seiner gedruckten Teile: Chip (L3) → Rändelmutter (Schleifen) →
Zirkel-Aufsatz (Module, Toleranzen) → Filamentsensor-Gehäuse. Neue Konzepte erst einführen, wenn sie dran sind.
