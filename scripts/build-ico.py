from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SRC_PNG = PUBLIC / "icon-512.png"
DEST_ICO = PUBLIC / "favicon.ico"


def main() -> None:
    if not SRC_PNG.exists():
        raise FileNotFoundError(f"Missing source icon: {SRC_PNG}")
    with Image.open(SRC_PNG) as img:
        rgba = img.convert("RGBA")
        rgba.save(DEST_ICO, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    print(f"Generated {DEST_ICO.name} ({DEST_ICO.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
