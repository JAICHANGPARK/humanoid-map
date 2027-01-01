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
    locales_data = json.loads((ROOT / "i18n" / "locales.json").read_text(encoding="utf-8"))
    all_locale_codes = [loc["code"] for loc in locales_data["locales"]]
    doc_files = sorted((ROOT / "docs").glob("*.md"))
    # Put README.md first, then numbered docs
    doc_files.sort(key=lambda p: (0 if p.name == "README.md" else 1, p.name))
    for src in doc_files:
        shutil.copy2(src, docs_out / src.name)
        available = []
        for loc in all_locale_codes:
            if loc == "ko":
                available.append("ko")
                continue
            loc_src = ROOT / "docs" / loc / src.name
            if loc_src.exists():
                loc_out = docs_out / loc
                loc_out.mkdir(parents=True, exist_ok=True)
                shutil.copy2(loc_src, loc_out / src.name)
                available.append(loc)
        prefix = "readme" if src.name == "README.md" else src.name.split("-", 1)[0].lower()
        manifest.append({
            "filename": src.name,
            "title": extract_title(src),
            "title_key": f"doc_title_{prefix}",
            "available_locales": available,
            "size_bytes": src.stat().st_size,
        })
    (docs_out / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    # 5. Open Knowledge Format (OKF) bundle + interactive graph viewer
    okf_src = ROOT / "okf"
    okf_count = 0
    if okf_src.exists():
        okf_out = OUT / "okf"
        okf_out.mkdir(parents=True, exist_ok=True)
        for src in sorted(okf_src.rglob("*")):
            if not src.is_file():
                continue
            if src.suffix not in (".md", ".html"):
                continue
            rel = src.relative_to(okf_src)
            dst = okf_out / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            okf_count += 1

    # 6. Formal Ontology standard exports (.ttl, .jsonld)
    ont_out = OUT / "ontology"
    ont_count = 0
    schema_ttl = ROOT / "ontology" / "schema.ttl"
    if schema_ttl.exists():
        ont_out.mkdir(parents=True, exist_ok=True)
        shutil.copy2(schema_ttl, ont_out / "schema.ttl")
        ont_count += 1
    ont_data_dir = ROOT / "data" / "ontology"
    if ont_data_dir.exists():
        ont_out.mkdir(parents=True, exist_ok=True)
        for src in sorted(ont_data_dir.iterdir()):
            if src.is_file() and src.suffix in (".ttl", ".jsonld"):
                shutil.copy2(src, ont_out / src.name)
                ont_count += 1

    print(f"Synced web assets to {OUT}: "
          f"{len(list(data_out.glob('*.json')))} data, "
          f"{len(list(geo_out.glob('*.geojson')))} geo, "
          f"{len(list(i18n_out.glob('*.json')))} i18n, "
          f"{len(manifest)} docs, "
          f"{okf_count} okf, "
          f"{ont_count} ontology.")


if __name__ == "__main__":
    main()
