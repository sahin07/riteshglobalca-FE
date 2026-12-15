"""Compress public images for Phase 2 (D11). Writes .webp siblings and shrinks originals."""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public"
MIN_BYTES = 80 * 1024


def has_useful_alpha(im: Image.Image) -> bool:
    if im.mode != "RGBA":
        return False
    # Sample a grid instead of every pixel
    w, h = im.size
    step_x = max(1, w // 64)
    step_y = max(1, h // 64)
    px = im.load()
    for y in range(0, h, step_y):
        for x in range(0, w, step_x):
            if px[x, y][3] < 250:
                return True
    return False


def optimize_file(path: Path) -> None:
    before = path.stat().st_size
    try:
        raw = Image.open(path)
        raw.load()
    except Exception as e:
        print("skip", path.name, e)
        return

    alpha = has_useful_alpha(raw.convert("RGBA")) if raw.mode in ("RGBA", "P") else False
    im = raw.convert("RGBA") if alpha else raw.convert("RGB")

    w, h = im.size
    name = path.name.lower()
    max_w = 1920 if "hero" in name or "banner" in name else 1400
    if "logo" in name:
        max_w = 600
    if w > max_w:
        im = im.resize((max_w, int(h * (max_w / w))), Image.Resampling.LANCZOS)

    webp_path = path.with_suffix(".webp")
    quality = 72 if "hero" in name else 70
    if alpha:
        im.save(webp_path, format="WEBP", quality=80, method=6)
    else:
        im.convert("RGB").save(webp_path, format="WEBP", quality=quality, method=6)

    tmp = path.with_suffix(path.suffix + ".tmp")
    suffix = path.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        im.convert("RGB").save(tmp, format="JPEG", quality=78, optimize=True, progressive=True)
    elif suffix == ".png":
        if alpha:
            im.save(tmp, format="PNG", optimize=True)
        else:
            # Opaque photo-like PNG: rewrite as JPEG bytes under .png is invalid.
            # Keep a lean PNG via quantization for compatibility.
            q = im.convert("RGB").quantize(colors=256, method=Image.Quantize.MEDIANCUT)
            q.save(tmp, format="PNG", optimize=True)
    else:
        return

    after = tmp.stat().st_size
    webp_kb = webp_path.stat().st_size // 1024
    if after < before:
        tmp.replace(path)
        print(f"OK  {path.relative_to(ROOT)} {before // 1024}KB -> {path.stat().st_size // 1024}KB  webp={webp_kb}KB")
    else:
        tmp.unlink(missing_ok=True)
        print(f"webp {path.relative_to(ROOT)} kept original {before // 1024}KB  webp={webp_kb}KB")


def main() -> None:
    files = [p for p in ROOT.rglob("*") if p.suffix.lower() in {".jpg", ".jpeg", ".png"} and p.is_file()]
    targets = [p for p in files if p.stat().st_size >= MIN_BYTES]
    print(f"Optimizing {len(targets)} / {len(files)} images")
    for path in sorted(targets, key=lambda p: -p.stat().st_size):
        optimize_file(path)


if __name__ == "__main__":
    main()
