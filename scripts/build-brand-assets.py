"""Build favicon PNGs and the Open Graph image from the supplied photography.

Run from the project root:  python scripts/build-brand-assets.py
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
IMG = ASSETS / "img"

ESPRESSO = (74, 44, 29, 255)
CARAMEL = (212, 149, 47, 255)
CREAM = (255, 244, 220, 255)


def draw_badge(size: int) -> Image.Image:
    scale = 8
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Cream plate + espresso badge, leaving a small transparent gutter.
    d.ellipse((0, 0, s - 1, s - 1), fill=CREAM)
    inset = s * 0.035
    d.ellipse((inset, inset, s - inset, s - inset), fill=ESPRESSO)
    ring = s * 0.075
    d.ellipse((ring, ring, s - ring, s - ring), outline=CARAMEL, width=int(s * 0.014))
    inner = s * 0.30
    d.ellipse((inner, inner, s - inner, s - inner), fill=CREAM)

    # Cup
    left, right = s * 0.40, s * 0.60
    top, bottom = s * 0.42, s * 0.61
    d.rounded_rectangle((left, top, right, bottom), radius=s * 0.035, fill=ESPRESSO)
    d.ellipse((left, top - s * 0.018, right, top + s * 0.018), fill=CARAMEL)
    # Handle
    d.arc((s * 0.57, s * 0.44, s * 0.68, s * 0.57), start=-90, end=90, fill=CARAMEL, width=int(s * 0.022))
    # Saucer
    d.rounded_rectangle((s * 0.345, s * 0.625, s * 0.655, s * 0.655), radius=s * 0.015, fill=ESPRESSO)
    # Steam
    for x in (0.46, 0.50, 0.54):
        d.arc(
            (s * (x - 0.018), s * 0.30, s * (x + 0.018), s * 0.39),
            start=200,
            end=340,
            fill=CARAMEL,
            width=int(s * 0.016),
        )

    return img.resize((size, size), Image.LANCZOS)


def build() -> None:
    draw_badge(180).save(ASSETS / "apple-touch-icon.png", "PNG", optimize=True)
    draw_badge(32).save(ASSETS / "favicon-32.png", "PNG", optimize=True)

    # Open Graph card: centre-crop the hero signboard to 1200x630.
    with Image.open(IMG / "source" / "signboard-night.jpg") as src:
        src = src.convert("RGB")
        ratio = 1200 / 630
        if src.width / src.height > ratio:
            new_w = int(src.height * ratio)
            left = (src.width - new_w) // 2
            src = src.crop((left, 0, left + new_w, src.height))
        else:
            new_h = int(src.width / ratio)
            top = (src.height - new_h) // 2
            src = src.crop((0, top, src.width, top + new_h))
        src = src.resize((1200, 630), Image.LANCZOS)
        src.save(ASSETS / "og-image.jpg", "JPEG", quality=82, optimize=True, progressive=True)


if __name__ == "__main__":
    build()
    print("Built favicon-32.png, apple-touch-icon.png, og-image.jpg")
