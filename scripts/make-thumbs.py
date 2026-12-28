"""Run after adding recitation pages: makes the small card image for each first page."""
import glob, os
from PIL import Image

os.makedirs("public/images/thumbs", exist_ok=True)
for page in glob.glob("public/images/recitations/*-1.webp"):
    out = "public/images/thumbs/" + os.path.basename(page)[: -len("-1.webp")] + ".webp"
    if not os.path.exists(out):
        image = Image.open(page).convert("RGB")
        image.thumbnail((800, 2000), Image.LANCZOS)
        image.save(out, "WEBP", quality=80, method=6)
        print(out)
