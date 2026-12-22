# Hunderassen – Pfotenwelt

Web-App über Hunde und Hunderassen: Lexikon mit 60 Rassen, Geschichte, zwei Tests, Vergleich, Favoriten, Quiz, Ratgeber (erster Hund, Tierschutz, Erste Hilfe, Futter), Rechner für Alter und Kosten, Hundenamen, Kinder-Ecke und Suche. Installierbar und offline nutzbar.

## Starten

```bash
npm install
npm run dev
```

## Prüfen

```bash
npm run lint && npm test && npm run build
npx playwright install chromium   # einmalig
npm run e2e                       # klickt die gebaute Seite durch, Screenshots in screenshots/
```

## Veröffentlichen

Einmalig in GitHub unter **Settings → Pages → Source** „GitHub Actions“ wählen. Danach wird jeder Stand auf `main` geprüft und veröffentlicht.

## Rasse ergänzen

1. Eintrag in `src/data/breeds.json` nach dem Muster der vorhandenen anlegen (`id` eindeutig, Werte 1–5, Quelle angeben).
2. Foto (nur frei lizenziert) als `public/images/<id>.webp` ablegen, z. B. mit `python3 scripts/images.py <Ordner>`, und unter `bild` Urheber, Lizenz und Quelle eintragen. Ohne Foto: `"bild": null`.
3. `npm test` ausführen.

## Hinweis

Gesundheitsangaben ersetzen keinen Tierarzt. Quellen und Bildnachweise stehen in der App unter „Quellen“.
