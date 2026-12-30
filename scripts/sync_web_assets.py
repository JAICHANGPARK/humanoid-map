#!/usr/bin/env python3
"""Sync canonical data/, i18n/, and docs/ into web/public/content/ before Vite dev/build."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "web" / "public" / "content"


def reset_dir(path: Path) -> None:
    if path.exists():
        shutil.rmtree(path)
    path.mkdir(parents=True, exist_ok=True)


def extract_title(md_path: Path) -> str:
    for line in md_path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].replace("`", "").strip()
    return md_path.stem


def main() -> None:
    reset_dir(OUT)

    # 1. JSON datasets
    data_out = OUT / "data"
    data_out.mkdir(parents=True, exist_ok=True)
    for src in sorted((ROOT / "data").glob("*.json")):
        shutil.copy2(src, data_out / src.name)

    # 2. GeoJSON layers
    geo_out = OUT / "geo"
    geo_out.mkdir(parents=True, exist_ok=True)
    for src in sorted((ROOT / "data" / "geo").glob("*.geojson")):
        shutil.copy2(src, geo_out / src.name)

    # 3. 30-language i18n
    i18n_out = OUT / "i18n"
    i18n_out.mkdir(parents=True, exist_ok=True)
    for src in sorted((ROOT / "i18n").glob("*.json")):
        shutil.copy2(src, i18n_out / src.name)

    # 4. Research docs + manifest + final research visuals
    docs_out = OUT / "docs"
    docs_out.mkdir(parents=True, exist_ok=True)
    visuals_src = ROOT / "docs" / "visuals"
    if visuals_src.exists():
        visuals_out = docs_out / "visuals"
        visuals_out.mkdir(parents=True, exist_ok=True)
        for img in sorted(visuals_src.glob("*.png")):
            if any(tag in img.stem for tag in ("_cutout", "_draft", "_comp")):
                continue
            shutil.copy2(img, visuals_out / img.name)
    manifest = []
    doc_files = sorted((ROOT / "docs").glob("*.md"))
    # Put README.md first, then numbered docs
    doc_files.sort(key=lambda p: (0 if p.name == "README.md" else 1, p.name))
    for src in doc_files:
        shutil.copy2(src, docs_out / src.name)
        manifest.append({
            "filename": src.name,
            "title": extract_title(src),
            "size_bytes": src.stat().st_size,
        })
    (docs_out / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"Synced web assets to {OUT}: "
          f"{len(list(data_out.glob('*.json')))} data, "
          f"{len(list(geo_out.glob('*.geojson')))} geo, "
          f"{len(list(i18n_out.glob('*.json')))} i18n, "
          f"{len(manifest)} docs.")


if __name__ == "__main__":
    main()
