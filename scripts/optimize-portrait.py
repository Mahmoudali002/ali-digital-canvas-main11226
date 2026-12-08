from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PORTRAIT_DIR = ROOT / "public" / "images" / "portrait"
SOURCE = PORTRAIT_DIR / "mahmoud-about.jpg"

TARGETS = [
    (480, PORTRAIT_DIR / "mahmoud-about-480.webp", 82),
    (896, PORTRAIT_DIR / "mahmoud-about-896.webp", 84),
]


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(f"Primary portrait missing: {SOURCE}")

    orig_bytes = SOURCE.stat().st_size
    with Image.open(SOURCE) as img:
        img = ImageOps.exif_transpose(img).convert("RGB")
        orig_w, orig_h = img.size
        print(f"Source: {SOURCE.name} ({orig_w}x{orig_h}, {orig_bytes:,} bytes)")

        for target_w, dest, quality in TARGETS:
            scale = min(1.0, target_w / orig_w)
            new_w = round(orig_w * scale)
            new_h = round(orig_h * scale)
            resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
            resized.save(dest, format="WEBP", quality=quality, method=6)
            out_bytes = dest.stat().st_size
            savings = (1.0 - out_bytes / orig_bytes) * 100.0
            print(f"Generated: {dest.name} ({new_w}x{new_h}, {out_bytes:,} bytes, -{savings:.1f}%)")


if __name__ == "__main__":
    main()
