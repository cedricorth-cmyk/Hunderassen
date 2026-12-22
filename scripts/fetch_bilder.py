#!/usr/bin/env python3
"""Lädt die noch fehlenden Fotos aus scripts/bilder-offen.json nach (benötigt Pillow).

Wikimedia begrenzt Anfragen; das Skript hält die verlangten Pausen ein und kann
jederzeit abgebrochen und erneut gestartet werden.
"""
import io
import json
import pathlib
import time
import urllib.error
import urllib.request

from PIL import Image, ImageOps

wurzel = pathlib.Path(__file__).resolve().parent.parent
offen_pfad = wurzel / "scripts" / "bilder-offen.json"
rassen_pfad = wurzel / "src" / "data" / "breeds.json"
offen = json.loads(offen_pfad.read_text(encoding="utf-8"))
rassen = json.loads(rassen_pfad.read_text(encoding="utf-8"))

for rasse_id, eintrag in list(offen.items()):
    anfrage = urllib.request.Request(eintrag["datei"], headers={"User-Agent": "PfotenweltBilder/1.0 (educational project)"})
    try:
        with urllib.request.urlopen(anfrage, timeout=60) as antwort:
            daten = antwort.read()
    except urllib.error.HTTPError as fehler:
        if fehler.code == 429:
            print(f"Limit erreicht. Bitte in {fehler.headers.get('retry-after', '600')} Sekunden erneut starten.")
            break
        print(rasse_id, "übersprungen: HTTP", fehler.code)
        continue
    bild = ImageOps.exif_transpose(Image.open(io.BytesIO(daten))).convert("RGB")
    bild.thumbnail((800, 800))
    bild.save(wurzel / "public" / "images" / f"{rasse_id}.webp", "WEBP", quality=78)
    for rasse in rassen:
        if rasse["id"] == rasse_id:
            rasse["bild"] = {k: eintrag[k] for k in ("author", "license", "licenseUrl", "source")}
    del offen[rasse_id]
    rassen_pfad.write_text(json.dumps(rassen, ensure_ascii=False, indent=1), encoding="utf-8")
    offen_pfad.write_text(json.dumps(offen, ensure_ascii=False, indent=1), encoding="utf-8")
    print(rasse_id, "geladen")
    time.sleep(10)

print(f"Noch offen: {len(offen)}")
