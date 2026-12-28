"""Ready-made phone-sized copies of the large photographs, so nothing is resized while a visitor waits.

Run from the project root after adding or changing a photo in images/karbala or images/shrines:
    python scripts/make-small-images.py        (needs Pillow)
"""
import json
from pathlib import Path
from PIL import Image

SMALL = 640
widths = {}
for folder in ["karbala", "shrines"]:
    out = Path("public/images/small", folder)
    out.mkdir(parents=True, exist_ok=True)
    for photo in sorted(Path("public/images", folder).glob("*.jpg")):
        image = Image.open(photo).convert("RGB")
        if image.width <= SMALL:
            continue
        widths[f"/images/{folder}/{photo.name}"] = image.width
        small = image.resize((SMALL, round(image.height * SMALL / image.width)), Image.LANCZOS)
        small.save(out / photo.name, quality=76, optimize=True, progressive=True)
Path("lib/photo-widths.json").write_text(json.dumps(widths, indent=1) + "\n", encoding="utf-8")
