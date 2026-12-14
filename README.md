# TALEMOVE Prototyp

Klickbarer Prototyp der TALEMOVE-Plattform zur Vermittlung indonesischer SMK-Absolventinnen und -Absolventen in deutsche Ausbildungsbetriebe.

- `app/`: App für Studierende (mobil, Bahasa Indonesia / Englisch / Deutsch)
- `dashboard/`: Dashboard für Ausbildungsbetriebe (Desktop, Deutsch und Englisch, umschaltbar) mit Admin-Bereich
- `shared/`: gemeinsame Beispieldaten (`data.js`), Demo-Zustand (`store.js`) und App-Texte (`i18n.js`)
- `index.html`: Startseite mit Links zu beiden Oberflächen

## Ansehen

Über GitHub Pages: Repository → **Settings → Pages** → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
Danach ist der Prototyp unter `https://<konto>.github.io/<repository>/` erreichbar.

Lokal: einen einfachen Webserver im Repository-Ordner starten, zum Beispiel `python3 -m http.server`, und `http://localhost:8000` öffnen.

## Wie die Demo funktioniert

- Reines HTML, CSS und JavaScript, kein Build-Schritt, kein Server.
- Der Demo-Zustand liegt im `localStorage` des Browsers. App und Dashboard im selben Browser bleiben synchron (zwei Tabs nebeneinander).
- „Demo zurücksetzen“ (App: Demo-Steuerung, Dashboard: obere Leiste) stellt den Ausgangszustand wieder her.

## Hinweise

- Alle Personen, Betriebe und Schulen sind erfunden. Kennzahlen im Admin-Bereich sind Beispieldaten.
- Die Provision von 3.000 € ist ein Platzhalter.
- Visum-Leitfäden im Infohub sind allgemeine Information (Stand Dezember 2026), keine Rechtsberatung, und sollten fachlich geprüft werden.
