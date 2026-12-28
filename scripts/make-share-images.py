"""Link-preview pictures (1200x630 JPEG) with the round emblem in the corner.

One per recitation (the top of page 1) and one for the rest of the site.
Run from the project root after adding recitation pages:  python scripts/make-share-images.py
Needs Pillow, and public/images/logo-round.png from scripts/make-favicon.py.
"""
from pathlib import Path
from PIL import Image

out = Path("public/images/share")
out.mkdir(parents=True, exist_ok=True)
badge = Image.open("public/images/logo-round.png").convert("RGBA").resize((176, 176), Image.LANCZOS)


def save(image, name):
    card = image.resize((1200, 630), Image.LANCZOS).convert("RGBA")
    card.alpha_composite(badge, (1200 - 176 - 28, 28))
    card.convert("RGB").save(out / f"{name}.jpg", quality=80, optimize=True, progressive=True)


def top(image):
    """The full width of a picture, cut to the preview's shape from the top."""
    return image.crop((0, 0, image.width, round(image.width * 630 / 1200)))


for page in sorted(Path("public/images/recitations").glob("*-1.webp")):
    save(top(Image.open(page).convert("RGB")), page.stem[:-2])

hero = Image.open("public/images/karbala/hero-nainava.jpg").convert("RGB")
width = min(hero.width, round(hero.height * 1200 / 630))
height = round(width * 630 / 1200)
left, upper = (hero.width - width) // 2, (hero.height - height) // 2
save(hero.crop((left, upper, left + width, upper + height)), "home")
