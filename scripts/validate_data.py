#!/usr/bin/env python3
"""Validate all JSON, GeoJSON, referential integrity, and 30-language i18n files."""

from __future__ import annotations

import json
import math
import sys
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
GEO_DIR = DATA_DIR / "geo"
I18N_DIR = ROOT / "i18n"


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def haversine_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(min(1.0, a)))


def check_geo_sanity(
    lat: Any,
    lng: Any,
    cc: str,
    centroids: dict[str, tuple[float, float]],
    label: str,
    errors: list[str],
) -> None:
    if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)):
        return
    if lat == 0 and lng == 0:
        errors.append(f"{label}: Null Island coordinates (0, 0)")
        return
    if cc in ("CN", "JP", "KR", "TW", "HK", "SG", "AU", "NZ", "IN", "VN", "TH", "MY", "ID", "PH") and lng < 0:
        errors.append(f"{label}: Asia-Pacific country '{cc}' has negative longitude ({lng})")
        return
    if cc in ("US", "CA", "MX", "BR", "AR", "CL", "CO", "PE") and lng > 0:
        errors.append(f"{label}: Americas country '{cc}' has positive longitude ({lng})")
        return
    large_countries = {"RU", "CA", "US", "CN", "BR", "AU"}
    max_km = 7000.0 if cc in large_countries else 4500.0
    if cc in centroids:
        clat, clng = centroids[cc]
        dist = haversine_km(lat, lng, clat, clng)
        if dist > max_km:
            errors.append(f"{label}: coords ({lat}, {lng}) are {dist:.0f} km from '{cc}' centroid ({clat}, {clng})")


def check_lat_lng(lat: Any, lng: Any, label: str, errors: list[str]) -> None:
    if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)):
        errors.append(f"{label}: missing numeric lat/lng ({lat}, {lng})")
        return
    if not (-90 <= lat <= 90):
        errors.append(f"{label}: lat out of bounds: {lat}")
    if not (-180 <= lng <= 180):
        errors.append(f"{label}: lng out of bounds: {lng}")


def main() -> None:
    errors: list[str] = []
    warnings: list[str] = []

    # 1. Load & verify core JSON array files
    core_files = [
        "countries.json",
        "companies.json",
        "robots.json",
        "supply_chain.json",
        "institutions.json",
        "papers.json",
        "opensource.json",
        "investments.json",
        "policies.json",
        "deployments.json",
        "media_channels.json",
        "news.json",
        "stocks.json",
        "glossary.json",
    ]
    loaded: dict[str, list[dict[str, Any]]] = {}
    for fname in core_files:
        p = DATA_DIR / fname
        if not p.exists():
            errors.append(f"Missing required data file: {p}")
            continue
        try:
            obj = load_json(p)
        except json.JSONDecodeError as e:
            errors.append(f"Invalid JSON in {fname}: {e}")
            continue
        if not isinstance(obj, list) or len(obj) == 0:
            errors.append(f"{fname}: expected non-empty JSON array")
            continue
        loaded[fname] = obj

    # 1b. Trends object validation
    trends_path = DATA_DIR / "trends.json"
    trends_years = 0
    if not trends_path.exists():
        errors.append("Missing required data file: data/trends.json")
    else:
        trends = load_json(trends_path)
        yearly = trends.get("yearly") if isinstance(trends, dict) else None
        if not isinstance(yearly, list) or len(yearly) < 10:
            errors.append("data/trends.json: expected 'yearly' list with >= 10 entries")
        else:
            trends_years = len(yearly)

    # 1c. Timeline object validation
    timeline_path = DATA_DIR / "timeline.json"
    timeline_events = 0
    timeline_snaps = 0
    if not timeline_path.exists():
        errors.append("Missing required data file: data/timeline.json")
    else:
        tl = load_json(timeline_path)
        eras = tl.get("eras") if isinstance(tl, dict) else None
        tl_evs = tl.get("events") if isinstance(tl, dict) else None
        snaps = tl.get("yearly_snapshots") if isinstance(tl, dict) else None
        if not isinstance(eras, list) or len(eras) < 5:
            errors.append("data/timeline.json: expected 'eras' list with >= 5 entries")
        if not isinstance(tl_evs, list) or len(tl_evs) < 100:
            errors.append("data/timeline.json: expected 'events' list with >= 100 entries")
        else:
            timeline_events = len(tl_evs)
        if not isinstance(snaps, list) or len(snaps) < 20:
            errors.append("data/timeline.json: expected 'yearly_snapshots' list with >= 20 entries")
        else:
            timeline_snaps = len(snaps)

    # 1d. OSS Relationship Graph validation
    oss_graph_path = DATA_DIR / "oss_graph.json"
    oss_graph_nodes = 0
    oss_graph_edges = 0
    if not oss_graph_path.exists():
        errors.append("Missing required data file: data/oss_graph.json")
    else:
        og = load_json(oss_graph_path)
        gnodes = og.get("nodes") if isinstance(og, dict) else None
        gedges = og.get("edges") if isinstance(og, dict) else None
        if not isinstance(gnodes, list) or len(gnodes) < 40:
            errors.append("data/oss_graph.json: expected 'nodes' list with >= 40 entries")
        if not isinstance(gedges, list) or len(gedges) < 60:
            errors.append("data/oss_graph.json: expected 'edges' list with >= 60 entries")
        if isinstance(gnodes, list) and isinstance(gedges, list):
            oss_graph_nodes = len(gnodes)
            oss_graph_edges = len(gedges)
            node_ids = set()
            for n in gnodes:
                nid = n.get("id")
                if not nid or nid in node_ids:
                    errors.append(f"oss_graph: invalid/duplicate node id '{nid}'")
                node_ids.add(nid)
                x, y = n.get("x"), n.get("y")
                if not isinstance(x, (int, float)) or not isinstance(y, (int, float)) or not (math.isfinite(x) and math.isfinite(y)):
                    errors.append(f"oss_graph:{nid}: invalid x/y coordinates ({x}, {y})")
            for e in gedges:
                s, t = e.get("source"), e.get("target")
                if s == t:
                    errors.append(f"oss_graph: self-loop on '{s}'")
                if s not in node_ids or t not in node_ids:
                    errors.append(f"oss_graph: dangling edge ({s} -> {t})")

    # 1e. Software tech stack validation
    sw_stack_path = DATA_DIR / "software_stack.json"
    sw_layers_count = 0
    sw_tags_count = 0
    if not sw_stack_path.exists():
        errors.append("Missing required data file: data/software_stack.json")
    else:
        ss = load_json(sw_stack_path)
        slayers = ss.get("layers") if isinstance(ss, dict) else None
        stags = ss.get("tech_counts") if isinstance(ss, dict) else None
        if not isinstance(slayers, list) or len(slayers) < 7:
            errors.append("data/software_stack.json: expected 'layers' list with >= 7 entries")
        if not isinstance(stags, list) or len(stags) < 10:
            errors.append("data/software_stack.json: expected 'tech_counts' list with >= 10 entries")
        if isinstance(slayers, list) and isinstance(stags, list):
            sw_layers_count = len(slayers)
            sw_tags_count = len(stags)
            oss_ids = {o.get("id") for o in loaded.get("opensource.json", [])}
            for ly in slayers:
                for rid in ly.get("representative_repo_ids", []):
                    if rid not in oss_ids:
                        errors.append(f"software_stack:{ly.get('id')}: missing rep repo id '{rid}'")

    # 2. Country codes & coordinates
    country_codes: set[str] = set()
    centroids: dict[str, tuple[float, float]] = {}
    for c in loaded.get("countries.json", []):
        cc = c.get("country_code", "")
        if len(cc) != 2 or not cc.isupper():
            errors.append(f"countries.json: invalid ISO-2 code '{cc}'")
        country_codes.add(cc)
        check_lat_lng(c.get("lat"), c.get("lng"), f"countries:{cc}", errors)
        if isinstance(c.get("lat"), (int, float)) and isinstance(c.get("lng"), (int, float)):
            centroids[cc] = (float(c["lat"]), float(c["lng"]))

    for fname in ["companies.json", "robots.json", "supply_chain.json", "institutions.json", "opensource.json", "investments.json", "policies.json", "deployments.json", "stocks.json"]:
        for rec in loaded.get(fname, []):
            label = f"{fname}:{rec.get('id') or rec.get('openalex_id')}"
            cc = rec.get("country_code", "")
            if len(cc) != 2 or not cc.isupper():
                errors.append(f"{label}: invalid country_code '{cc}'")
            elif cc not in country_codes:
                warnings.append(f"{label}: country_code '{cc}' not in countries.json")
            check_lat_lng(rec.get("lat"), rec.get("lng"), label, errors)
            check_geo_sanity(rec.get("lat"), rec.get("lng"), cc, centroids, label, errors)

    for m in loaded.get("media_channels.json", []):
        cc = m.get("country_code", "")
        if len(cc) != 2 or not cc.isupper():
            errors.append(f"media_channels:{m.get('id')}: invalid country_code '{cc}'")
        if "lat" in m and "lng" in m:
            check_lat_lng(m["lat"], m["lng"], f"media_channels:{m.get('id')}", errors)
            check_geo_sanity(m.get("lat"), m.get("lng"), cc, centroids, f"media_channels:{m.get('id')}", errors)

    # 3. GeoJSON RFC 7946 validation ([lng, lat] order)
    geo_files = [
        "institutions.geojson",
        "countries.geojson",
        "robots_and_companies.geojson",
        "supply_chain.geojson",
        "global_all_layers.geojson",
    ]
    geo_counts: dict[str, int] = {}
    for gname in geo_files:
        p = GEO_DIR / gname
        if not p.exists():
            errors.append(f"Missing GeoJSON: {p}")
            continue
        fc = load_json(p)
        if fc.get("type") != "FeatureCollection" or not isinstance(fc.get("features"), list):
            errors.append(f"{gname}: invalid FeatureCollection")
            continue
        feats = fc["features"]
        geo_counts[gname] = len(feats)
        for idx, f in enumerate(feats):
            geom = f.get("geometry") or {}
            coords = geom.get("coordinates") or []
            props = f.get("properties") or {}
            if geom.get("type") != "Point" or len(coords) != 2:
                errors.append(f"{gname}[{idx}]: invalid Point geometry")
                continue
            lng, lat = coords[0], coords[1]
            check_lat_lng(lat, lng, f"{gname}[{idx}]", errors)
            if "lat" in props and "lng" in props:
                if abs(lng - props["lng"]) > 1e-4 or abs(lat - props["lat"]) > 1e-4:
                    errors.append(f"{gname}[{idx}]: coordinate order mismatch vs properties lat/lng")

    # 4. Paper checks & institution links
    inst_ids = {i["openalex_id"] for i in loaded.get("institutions.json", [])}
    paper_sources = Counter()
    linked_papers = 0
    for p in loaded.get("papers.json", []):
        paper_sources[p.get("source", "unknown")] += 1
        if any(iid in inst_ids for iid in p.get("institution_ids", [])):
            linked_papers += 1
        if not p.get("url"):
            errors.append(f"papers:{p.get('id')}: missing url")

    # 4b. URL hygiene & source_name attribution checks
    bad_url_fragments = (
        "kelisensing.com",
        "menteebotics.com",
        "boardwalkrobotics.com",
        "kscale.dev",
        "news.therobotreport.com",
        "70.32.23.118",
        "newmarketpitch.com",
        "aifundingtracker.com",
        "humanoidsdaily.com",
        "humanoidroboticstechnology.com",
    )
    url_field_map = {
        "companies.json": ("official_url",),
        "robots.json": ("official_url", "video_url"),
        "supply_chain.json": ("official_url",),
        "investments.json": ("source_url",),
        "policies.json": ("source_url",),
        "media_channels.json": ("url",),
        "news.json": ("url",),
        "stocks.json": ("yahoo_url",),
    }
    for fname, fields in url_field_map.items():
        for rec in loaded.get(fname, []):
            label = f"{fname}:{rec.get('id')}"
            for f in fields:
                u = rec.get(f)
                if not u:
                    continue
                if not str(u).startswith(("http://", "https://")):
                    errors.append(f"{label}.{f}: non-HTTP(S) url '{u}'")
                for bad in bad_url_fragments:
                    if bad in str(u).lower():
                        errors.append(f"{label}.{f}: blocked dead/hijacked url '{u}'")
            if fname == "companies.json":
                for rf in ("id", "name", "country_code", "city", "company_type", "core_technology", "summary_en", "summary_ko", "official_url"):
                    if not str(rec.get(rf, "")).strip():
                        errors.append(f"{label}: missing required company field '{rf}'")
            if fname in ("investments.json", "policies.json"):
                if not str(rec.get("source_name", "")).strip():
                    errors.append(f"{label}: missing explicit source_name attribution")
            if fname == "news.json":
                for rf in ("title", "source_name", "source_domain", "published_at", "language", "category"):
                    if not str(rec.get(rf, "")).strip():
                        errors.append(f"{label}: missing required news field '{rf}'")

    if timeline_path.exists():
        for ev_item in load_json(timeline_path).get("events", []):
            label = f"timeline:{ev_item.get('id')}"
            cc = ev_item.get("country_code", "")
            if len(cc) != 2 or not cc.isupper():
                errors.append(f"{label}: invalid country_code '{cc}'")
            check_lat_lng(ev_item.get("lat"), ev_item.get("lng"), label, errors)
            u = str(ev_item.get("source_url") or "")
            if u and not u.startswith(("http://", "https://")):
                errors.append(f"{label}.source_url: non-HTTP(S) url '{u}'")
            for bad in bad_url_fragments:
                if bad in u.lower():
                    errors.append(f"{label}.source_url: blocked dead/hijacked url '{u}'")
            if fname == "stocks.json":
                for rf in ("ticker", "company", "currency", "sector", "price_as_of"):
                    if not str(rec.get(rf, "")).strip():
                        errors.append(f"{label}: missing required stock field '{rf}'")
                if not isinstance(rec.get("price"), (int, float)) or rec.get("price") <= 0:
                    errors.append(f"{label}: invalid stock price '{rec.get('price')}'")

    # 5. 30-language i18n completeness
    locales_obj = load_json(I18N_DIR / "locales.json")
    locale_codes = [l["code"] for l in locales_obj.get("locales", [])]
    if len(locale_codes) != 30 or len(set(locale_codes)) != 30:
        errors.append(f"i18n/locales.json: expected exactly 30 unique locales, got {len(locale_codes)} ({len(set(locale_codes))} unique)")

    gl30 = load_json(I18N_DIR / "glossary-30lang.json")
    for section in ["ui_labels", "terms"]:
        block = gl30.get(section, {})
        if not block:
            errors.append(f"i18n/glossary-30lang.json: empty section '{section}'")
        for key, translations in block.items():
            missing = [lc for lc in locale_codes if not str(translations.get(lc, "")).strip()]
            if missing:
                errors.append(f"i18n:{section}.{key} missing locales: {missing}")

    ui30_path = I18N_DIR / "ui-messages-30lang.json"
    ui30_keys = 0
    if not ui30_path.exists():
        errors.append("Missing i18n/ui-messages-30lang.json")
    else:
        ui30 = load_json(ui30_path)
        msgs = ui30.get("messages", {})
        ui30_keys = len(msgs)
        if not msgs:
            errors.append("i18n/ui-messages-30lang.json: empty messages")
        for key, translations in msgs.items():
            missing = [lc for lc in locale_codes if not str(translations.get(lc, "")).strip()]
            if missing:
                errors.append(f"i18n:ui-messages.{key} missing locales: {missing}")

    # 5b. Ontology & Knowledge Graph integrity
    ont_json_path = DATA_DIR / "ontology.json"
    ont_nodes_cnt = 0
    ont_edges_cnt = 0
    ont_classes_cnt = 0
    ont_preds_cnt = 0
    ont_ttl_triples = 0
    if not ont_json_path.exists():
        errors.append("Missing data/ontology.json (run scripts/build_ontology.py)")
    else:
        ont = load_json(ont_json_path)
        schema = ont.get("schema") or {}
        classes = schema.get("classes") or []
        preds = schema.get("predicates") or []
        nodes = ont.get("nodes") or []
        edges = ont.get("edges") or []
        presets = ont.get("presets") or []
        ont_classes_cnt = len(classes)
        ont_preds_cnt = len(preds)
        ont_nodes_cnt = len(nodes)
        ont_edges_cnt = len(edges)
        ont_ttl_triples = int((ont.get("stats") or {}).get("full_ttl_triples") or 0)

        if not classes or not preds or not nodes or not edges or not presets:
            errors.append("data/ontology.json: classes, predicates, nodes, edges, and presets must be non-empty")
        valid_cls = {c["id"] for c in classes}
        valid_preds = {p["id"] for p in preds}
        valid_nids = {n["id"] for n in nodes}
        for n in nodes:
            if n.get("cls") not in valid_cls:
                errors.append(f"ontology node {n.get('id')}: unknown class '{n.get('cls')}'")
        dangling = 0
        for e in edges:
            if e.get("p") not in valid_preds:
                errors.append(f"ontology edge: unknown predicate '{e.get('p')}'")
            if e.get("s") not in valid_nids or e.get("t") not in valid_nids:
                dangling += 1
        if dangling:
            errors.append(f"data/ontology.json: {dangling} dangling edges")
        for pr in presets:
            if pr.get("focus_id") not in valid_nids:
                errors.append(f"ontology preset '{pr.get('id')}': missing focus_id '{pr.get('focus_id')}'")

    schema_ttl_path = ROOT / "ontology" / "schema.ttl"
    full_ttl_path = DATA_DIR / "ontology" / "humanoid-kg.ttl"
    jsonld_path = DATA_DIR / "ontology" / "humanoid-kg.jsonld"
    for fp in (schema_ttl_path, full_ttl_path, jsonld_path):
        if not fp.exists() or fp.stat().st_size == 0:
            errors.append(f"Missing or empty ontology export: {fp.relative_to(ROOT)}")
    if jsonld_path.exists() and jsonld_path.stat().st_size > 0:
        try:
            ld = load_json(jsonld_path)
            if "@context" not in ld or "@graph" not in ld:
                errors.append("data/ontology/humanoid-kg.jsonld: missing @context or @graph")
        except json.JSONDecodeError as e:
            errors.append(f"data/ontology/humanoid-kg.jsonld: invalid JSON ({e})")

    # 6. Summary report
    total_records = sum(len(loaded.get(fn, [])) for fn in core_files) + trends_years
    print("=== HUMANOID-MAP DATA VALIDATION SUMMARY ===")
    for fname in core_files:
        print(f"  data/{fname:<24} : {len(loaded.get(fname, [])):>5} records")
    print(f"  data/trends.json              : {trends_years:>5} years")
    print(f"  data/timeline.json            : {timeline_events:>5} events ({timeline_snaps} years)")
    print(f"  data/oss_graph.json           : {oss_graph_nodes:>5} nodes, {oss_graph_edges} edges")
    print(f"  data/software_stack.json      : {sw_layers_count:>5} layers, {sw_tags_count} tech tags")
    print(f"  data/ontology.json            : {ont_nodes_cnt:>5} nodes, {ont_edges_cnt} edges ({ont_classes_cnt} classes, {ont_preds_cnt} preds, {ont_ttl_triples} TTL triples)")
    print(f"  TOTAL STRUCTURED RECORDS      : {total_records:>5}")
    print(f"  papers by source              : {dict(paper_sources)}")
    print(f"  papers linked to mapped insts : {linked_papers}")
    for gname, cnt in geo_counts.items():
        print(f"  data/geo/{gname:<29} : {cnt:>5} features")
    print(f"  i18n locales                  : {len(locale_codes)} unique")
    print(f"  i18n ui_labels x 30 locales   : {len(gl30.get('ui_labels', {}))} keys")
    print(f"  i18n terms x 30 locales       : {len(gl30.get('terms', {}))} keys")
    print(f"  i18n ui_messages x 30 locales : {ui30_keys} keys")

    if "global_all_layers.geojson" in geo_counts:
        all_fc = load_json(GEO_DIR / "global_all_layers.geojson")
        layer_counts = Counter(f["properties"].get("layer") for f in all_fc["features"])
        print(f"  global_all_layers breakdown   : {dict(layer_counts)}")

    if warnings:
        print(f"\nWARNINGS ({len(warnings)}):")
        for w in warnings[:25]:
            print(f"  ! {w}")
        if len(warnings) > 25:
            print(f"  ... and {len(warnings) - 25} more warnings")

    if errors:
        print(f"\nERRORS ({len(errors)}):", file=sys.stderr)
        for e in errors[:40]:
            print(f"  X {e}", file=sys.stderr)
        sys.exit(1)

    print("\nVALIDATION PASSED (0 errors).")


if __name__ == "__main__":
    main()
