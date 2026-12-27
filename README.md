# Lernstrom

[Lernstrom im Browser öffnen](https://wuerfelduell.github.io/lernstrom/)

Kurze animierte Lernvideos mit deutscher Stimme, eingeblendeten Erklärungen und Übungen. Die App läuft ohne Nutzerkonto und speichert Fortschritt im Browser.

## Bedienung

- Wische im Video hoch oder runter. Auf dem Desktop funktionieren auch Mausrad und Pfeiltasten.
- Tippe auf das Video zum Pausieren. „Mit Ton abspielen“ startet den Clip bei Bedarf noch einmal von vorne.
- Unter „Rechenweg“ findest du die einzelnen Schritte, Sprungmarken und zugehörige Mathematica-Eingaben. In den weiteren Fächern gibt es Anwendungsbeispiele.
- Im Quiz bekommst du direkt eine Begründung. Offene Fehler landen unter „Fortschritt“.
- Unter „Gemerkt“ kannst du einzelne Videos für unterwegs speichern. Der Offline-Speicher gehört zum jeweiligen Browser.
- Über „Fortschritt“ → „Einstellungen“ lässt sich der Lernstand exportieren und auf einem anderen Gerät importieren.

Der Feed wird anhand des lokalen Datums neu gemischt. Jede Runde zeigt alle Clips des ausgewählten Filters. Die App erzeugt außerdem Rechenvarianten. Weitere vertonte Videos erscheinen mit Inhaltsupdates. Die Stimme wurde synthetisch mit Sound erzeugt.

## Entwicklung

Benötigt werden Node.js ab Version 22.14 und npm. Das fertige Webangebot steht unter `docs/`. Für die Wiedergabe ist kein Build nötig.

```sh
npm ci
npm start
```

Der lokale Server stellt die App unter [localhost](http://127.0.0.1:4173/lernstrom/) bereit. Für die automatisierten Browsertests wird Chrome benötigt.

```sh
npm test
npm run check
```

## Videos erstellen

Jeder Eintrag in `studio/lessons/` enthält den Text, Zeiten in Sekunden, eine Formel je Szene und die Aufgaben mit Begründung. Im Quelldatensatz ist die erste Antwort richtig. Die App mischt die Optionen. Die zugehörigen Zeichenfunktionen in `studio/art/scene-*.cjs` zeichnen jedes Bild anhand der Zeit und des aktuellen Schrittes.

1. Lege eine eigene, passend eingesprochene WAV-Datei unter dem Namen der Clip-ID in einem separaten Ordner ab. Setze `VOICE_DIR` auf diesen Ordner. Der Renderer braucht FFmpeg und FFprobe.
2. Erzeuge eine Vorschau mit `node studio/boards.cjs drehung`.
3. Rendere die ausgewählten Clips mit `node studio/render.cjs drehung --replace`. Ohne `--replace` bleiben bestehende Filme erhalten.
4. Aktualisiere den Katalog und den Offline-Speicher mit `node studio/build.cjs`. Prüfe vor dem Veröffentlichen Tests, Untertitel, Animation, Ton und die Dateiliste.

GitHub Pages stellt ausschließlich das Verzeichnis `docs/` des Branches `main` bereit. Mediadateien tragen eine Versionskennung im Abrufpfad. Für lokal ausgelieferte Schriften liegen die Lizenztexte in `docs/fonts/`.
