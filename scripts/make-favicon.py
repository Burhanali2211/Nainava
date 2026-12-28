"""Makes the site icons from the round emblem in public/images/logo.

Run from the project root:  python scripts/make-favicon.py   (needs Pillow)
Then run scripts/make-share-images.py so link previews carry the same emblem.
"""
from PIL import Image, ImageDraw, ImageOps

source = Image.open("public/images/logo").convert("RGB")
# Trim the white margin, down to the outer ring
box = ImageOps.invert(source.convert("L")).point(lambda v: 255 if v > 90 else 0).getbbox()
emblem = source.crop(box)

# A white disc, a little wider than the ring, with see-through corners
size = 1024
pad = 24
disc = Image.new("RGB", (size, size), "white")
disc.paste(emblem.resize((size - 2 * pad, size - 2 * pad), Image.LANCZOS), (pad, pad))
mask = Image.new("L", (size * 2, size * 2), 0)
ImageDraw.Draw(mask).ellipse((0, 0, size * 2 - 1, size * 2 - 1), fill=255)
round_logo = disc.convert("RGBA")
round_logo.putalpha(mask.resize((size, size), Image.LANCZOS))


def at(width):
    return round_logo.resize((width, width), Image.LANCZOS)


at(512).save("public/images/logo-round.png", optimize=True)
at(192).save("app/icon.png", optimize=True)
at(256).save("app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
# iPhones paint see-through corners black and round the square themselves
square = Image.new("RGBA", (180, 180), "white")
square.alpha_composite(at(172), (4, 4))
square.convert("RGB").save("app/apple-icon.png", optimize=True)
