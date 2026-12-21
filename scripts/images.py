#!/usr/bin/env python3
"""Verkleinert heruntergeladene Fotos nach public/images/<id>.webp (benötigt Pillow).

Aufruf: python3 scripts/images.py <Ordner mit Originalen, Dateiname = Rassen-id>
"""
import pathlib
import sys

from PIL import Image, ImageOps

ziel = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"
for datei in sorted(pathlib.Path(sys.argv[1]).iterdir()):
    bild = ImageOps.exif_transpose(Image.open(datei)).convert("RGB")
    bild.thumbnail((800, 800))
    bild.save(ziel / f"{datei.stem}.webp", "WEBP", quality=78)
    print(datei.stem, bild.size)
