"""Draws the site icon (the golden dome of Karbala with its red flag) as SVG, PNG and ICO."""
from PIL import Image, ImageDraw

NIGHT, GOLD, RED = "#0A0807", "#E0B65A", "#D6242A"


def curve(p0, p1, p2, p3, steps=60):
    for i in range(steps + 1):
        t = i / steps
        yield tuple(
            (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t**3 * d
            for a, b, c, d in zip(p0, p1, p2, p3)
        )


# All shapes on a 64 x 64 grid. The dome is its left half, mirrored.
LEFT = [((17, 47), (9, 36), (15, 27), (24, 23)), ((24, 23), (28, 21), (31, 19), (32, 16))]
RIGHT = [tuple((64 - x, y) for x, y in reversed(c)) for c in reversed(LEFT)]
DOME = LEFT + RIGHT
BASE = (13, 49, 51, 56)
POLE = (31, 6, 33, 18)
FLAG = [(33, 6), (48, 9.5), (33, 14)]

d = f"M{DOME[0][0][0]} {DOME[0][0][1]}" + "".join(
    "C" + " ".join(f"{x} {y}" for x, y in c[1:]) for c in DOME
) + "Z"
rect = lambda r, fill: f'<rect x="{r[0]}" y="{r[1]}" width="{r[2]-r[0]}" height="{r[3]-r[1]}" fill="{fill}"/>'
with open("app/icon.svg", "w", encoding="utf-8") as svg:
    svg.write(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        f'<rect width="64" height="64" rx="14" fill="{NIGHT}"/>'
        f'<path d="{d}" fill="{GOLD}"/>{rect(BASE, GOLD)}{rect(POLE, GOLD)}'
        f'<path d="M{" L".join(f"{x} {y}" for x, y in FLAG)}Z" fill="{RED}"/></svg>\n'
    )


def draw(size, radius):
    s = 16  # draw large, then shrink for smooth edges
    image = Image.new("RGBA", (64 * s, 64 * s))
    pen = ImageDraw.Draw(image)
    pen.rounded_rectangle((0, 0, 64 * s - 1, 64 * s - 1), radius * s, fill=NIGHT)
    pen.polygon([(x * s, y * s) for c in DOME for x, y in curve(*c)], fill=GOLD)
    for r in (BASE, POLE):
        pen.rectangle([v * s for v in r], fill=GOLD)
    pen.polygon([(x * s, y * s) for x, y in FLAG], fill=RED)
    return image.resize((size, size), Image.LANCZOS)


draw(180, 0).save("app/apple-icon.png")  # phones round the corners themselves
draw(256, 14).save("app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
# Preview: draw(512, 14).show()
