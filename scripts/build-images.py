"""Generate responsive WebP renames + optimized JPG fallbacks.

Run from the project root:  python scripts/build-images.py
Source originals live in assets/img/source/ and are never modified.
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "img" / "source"
OUT = ROOT / "assets" / "img"

# name -> list of widths to export
TARGETS = {
    "signboard-night": [800, 1600],
    "storefront-interior": [600, 900, 1200],
    "interior-coffee-wall": [640, 1024, 1600],
    "counter-chess": [640, 1024],
    "menu-board": [640, 1024, 1600],
}


def build(name: str, widths: list[int]) -> None:
    src_path = SRC / f"{name}.jpg"
    with Image.open(src_path) as img:
        img = img.convert("RGB")
        for width in widths:
            height = round(img.height * width / img.width)
            resized = img.resize((width, height), Image.LANCZOS)
            webp_path = OUT / f"{name}-{width}.webp"
            jpg_path = OUT / f"{name}-{width}.jpg"
            resized.save(webp_path, "WEBP", quality=78, method=6)
            resized.save(jpg_path, "JPEG", quality=80, optimize=True, progressive=True)
            print(f"{name}-{width}: {width}x{height}")


if __name__ == "__main__":
    for image_name, image_widths in TARGETS.items():
        build(image_name, image_widths)
