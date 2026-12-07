# FALLAKTE 22/12 – Digitale Ermittlungsplattform

Interaktives Ermittlungsportal für eine private, mehrtägige Schatzsuche.
React + Vite + TypeScript, eigenes CSS, keine Datenbank, keine externen Dienste (Schriften liegen lokal über `@fontsource`).

## Starten

```powershell
npm install
npm run dev        # http://localhost:5173 (auch im WLAN per IP erreichbar)
npm run build      # statischer Build in dist/
npm run preview    # Build lokal ansehen
```

## Struktur

```
src/
  data/case.ts          Falldaten: Aktennummer, Termine, Passwort-Hash, Beweismittel-Karten
  puzzles/              Rätsel: Inhalte (hnw01.ts), Typen, Registry, Lösungsprüfung (verify.ts)
  lib/progress.ts       Fortschrittsmodell + localStorage-Store (austauschbar)
  state/                ProgressProvider / usePuzzleProgress
  hooks/useView.ts      Hash-Navigation (#/login, #/recovery) – neue Ansichten hier ergänzen
  hooks/useClock.ts     Systemuhr
  components/           Shell, Kopf-/Fußzeile, Panel, Aktendeckel, Beweismittel-Karten und -Board
  components/evidence/  Geöffnetes Beweismittel: Dokument, Hinweise, Eingabe, Erfolgsmeldung
  views/                LoginView, RecoveryView
  styles/tokens.css     Farben, Schriften, Abstände, Papierkörnung
  styles/base.css       Grundlayout, Atmosphäre, Animationen
```

## Später erweitern

- **Passwort aktivieren:** `npm run hash -- "passwort"` ausführen und den Hash als `ACCESS_PASSWORD_HASH` in `src/data/case.ts` eintragen. Der Quelltext ist öffentlich – niemals Klartext-Lösungen eintragen.
- **Neues Rätsel (z. B. HNW-02):** Inhalt als `puzzles/hnw02.ts` anlegen (Struktur wie `hnw01.ts`), in `puzzles/registry.tsx` und `puzzles/verify.ts` eintragen und in `RECOVERY_EVIDENCE` (`data/case.ts`) bei der Karte `puzzleId` setzen. Ohne `puzzleId` bleibt eine Karte versiegelt.
- **HNW-02 – Fotos:** Die sechs Aufnahmen gehören nach `public/evidence/hnw-02/` (Dateinamen siehe `LIESMICH.txt` dort). Fehlt ein Bild, zeigt die Seite eine schematische Skizze. Lösung, Bildprompts und Positionen der Markierungen: `docs/hnw-02-loesung-und-bildprompts.md` (nur lokal, nicht im Repo).
- **Ergebnisse für spätere Beweismittel:** `usePuzzleResult('hnw-02')` liefert das gespeicherte Lösungswort.
- **Fortschritt:** liegt im Browser unter dem localStorage-Schlüssel `fallakte-2212:progress`. Zum Testen `?reset` an die Adresse hängen (z. B. `…/fallakte-2212/?reset#/recovery`), dann ist alles wieder auf Anfang.
- **Geräteübergreifend speichern:** einen eigenen `ProgressStore` (siehe `lib/progress.ts`) schreiben und an `<ProgressProvider store={…}>` übergeben. `mergeProgress` führt lokale und entfernte Stände zusammen.
- **Sicherheit:** Die Rätselprüfung läuft im Browser und ist nicht manipulationssicher – Lösungen stehen lesbar im Quelltext. Für ein privates Spiel genügt das; `puzzles/verify.ts` kann später auf eine Serverfunktion umgestellt werden.
- **Neue Ansicht:** Komponente in `views/` anlegen, ID in `useView.ts` eintragen, in `App.tsx` rendern.
- **Veröffentlichen:** Jeder Push auf `main` baut und veröffentlicht die Seite automatisch über GitHub Actions auf GitHub Pages (`.github/workflows/deploy.yml`).
