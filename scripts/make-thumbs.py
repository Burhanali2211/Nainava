"""Run after adding recitation pages: makes the small card image for each first page.

Only the strip the card shows is kept (heading and opening lines), so a phone downloads
and decodes far less. Pass --all to remake the existing ones too.
"""
import glob, os, sys
from PIL import Image

WIDTH, HEIGHT = 640, 480  # 4:3, the shape of the picture on a card
TOP = 0.105  # skip the blank top margin, as a share of the page width

os.makedirs("public/images/thumbs", exist_ok=True)
for page in glob.glob("public/images/recitations/*-1.webp"):
    out = "public/images/thumbs/" + os.path.basename(page)[: -len("-1.webp")] + ".webp"
    if "--all" in sys.argv or not os.path.exists(out):
        image = Image.open(page).convert("RGB")
        image = image.resize((WIDTH, round(image.height * WIDTH / image.width)), Image.LANCZOS)
        top = round(WIDTH * TOP)
        image.crop((0, top, WIDTH, top + HEIGHT)).save(out, "WEBP", quality=72, method=6)
        print(out)
