#!/usr/bin/env python3
"""Lädt die noch fehlenden Fotos aus scripts/bilder-offen.json nach (benötigt Pillow).

Wikimedia begrenzt Anfragen; das Skript hält die verlangten Pausen ein und kann
jederzeit abgebrochen und erneut gestartet werden.
"""
import io
import json
import pathlib
import sys
import time
import urllib.error
import urllib.request

from PIL import Image, ImageOps

wurzel = pathlib.Path(__file__).resolve().parent.parent
offen_pfad = wurzel / "scripts" / "bilder-offen.json"
rassen_pfad = wurzel / "src" / "data" / "breeds.json"
offen = json.loads(offen_pfad.read_text(encoding="utf-8"))

WARTEN = "--warten" in sys.argv  # bei Sperre die verlangte Pause abwarten statt abbrechen
warteschlange = list(offen.items())
sperren = 0

while warteschlange:
    rasse_id, eintrag = warteschlange.pop(0)
    anfrage = urllib.request.Request(eintrag["datei"], headers={"User-Agent": "PfotenweltBilder/1.0 (educational project)"})
    try:
        with urllib.request.urlopen(anfrage, timeout=60) as antwort:
            daten = antwort.read()
    except urllib.error.HTTPError as fehler:
        if fehler.code == 429:
            pause = int(fehler.headers.get("retry-after", "600"))
            sperren += 1
            if not WARTEN or sperren > 30:
                print(f"Limit erreicht. Bitte in {pause} Sekunden erneut starten.")
                break
            print(f"Limit erreicht, warte {pause} Sekunden.", flush=True)
            time.sleep(pause + 15)
            warteschlange.insert(0, (rasse_id, eintrag))
            continue
        print(rasse_id, "übersprungen: HTTP", fehler.code)
        continue
    bild = ImageOps.exif_transpose(Image.open(io.BytesIO(daten))).convert("RGB")
    bild.thumbnail((800, 800))
    bild.save(wurzel / "public" / "images" / f"{rasse_id}.webp", "WEBP", quality=78)
    # Erst jetzt lesen, damit zwischenzeitliche Änderungen an den Daten erhalten bleiben.
    rassen = json.loads(rassen_pfad.read_text(encoding="utf-8"))
    for rasse in rassen:
        if rasse["id"] == rasse_id:
            rasse["bild"] = {k: eintrag[k] for k in ("author", "license", "licenseUrl", "source")}
    rassen_pfad.write_text(json.dumps(rassen, ensure_ascii=False, indent=1), encoding="utf-8")
    offen = json.loads(offen_pfad.read_text(encoding="utf-8"))
    offen.pop(rasse_id, None)
    offen_pfad.write_text(json.dumps(offen, ensure_ascii=False, indent=1), encoding="utf-8")
    print(rasse_id, "geladen", flush=True)
    time.sleep(30)

print(f"Noch offen: {len(offen)}")
