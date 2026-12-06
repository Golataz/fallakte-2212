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
  data/case.ts          Falldaten: Aktennummer, Termine, Passwort, Hinweis-Slots
  hooks/useView.ts      Hash-Navigation (#/login, #/recovery) – neue Ansichten hier ergänzen
  hooks/useClock.ts     Systemuhr
  components/           Shell, Kopf-/Fußzeile, Panel, Aktendeckel, Hinweiskarten, Rätsel-Platzhalter
  views/                LoginView, RecoveryView
  styles/tokens.css     Farben, Schriften, Abstände, Papierkörnung
  styles/base.css       Grundlayout, Atmosphäre, Animationen
```

## Später erweitern

- **Passwort aktivieren:** `npm run hash -- "passwort"` ausführen und den Hash als `ACCESS_PASSWORD_HASH` in `src/data/case.ts` eintragen. Der Quelltext ist öffentlich – niemals Klartext-Lösungen eintragen.
- **Hinweise freischalten:** in `RECOVERY_HINTS` `status: 'available'` und `content` setzen.
- **Rätsel einbauen:** `components/PuzzlePlaceholder.tsx` ersetzen oder erweitern (Antwortfeld ist schon vorhanden, aber deaktiviert).
- **Neue Ansicht:** Komponente in `views/` anlegen, ID in `useView.ts` eintragen, in `App.tsx` rendern.
- **Veröffentlichen:** Jeder Push auf `main` baut und veröffentlicht die Seite automatisch über GitHub Actions auf GitHub Pages (`.github/workflows/deploy.yml`).
