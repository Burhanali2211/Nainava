"""Link-preview pictures for recitations: the top of page 1, as a 1200x630 JPEG.

Run from the project root after adding recitation pages:  python scripts/make-share-images.py
Needs Pillow.
"""
from pathlib import Path
from PIL import Image

out = Path("public/images/share")
out.mkdir(parents=True, exist_ok=True)
for page in sorted(Path("public/images/recitations").glob("*-1.webp")):
    image = Image.open(page).convert("RGB")
    width = image.width
    top = image.crop((0, 0, width, round(width * 630 / 1200)))
    top.resize((1200, 630), Image.LANCZOS).save(out / f"{page.stem[:-2]}.jpg", quality=78, optimize=True, progressive=True)
