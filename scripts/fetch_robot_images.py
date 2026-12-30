#!/usr/bin/env python3
"""Fetch and HTTP-verify real robot product images for data/robots.json.

Sources (strictly live-verified, never guessed):
1. Wikipedia REST v1 summary API (upload.wikimedia.org thumbnails) for known robot articles.
2. Official OEM site og:image / twitter:image meta tags extracted from each robot's official_url.

Updates:
- data/robots.json (adds image_url, image_source, image_credit ONLY for verified URLs)
- data/geo/robots_and_companies.geojson
- data/geo/global_all_layers.geojson
"""

from __future__ import annotations

import concurrent.futures
import html
import json
import re
import ssl
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
GEO_DIR = DATA_DIR / "geo"

WIKI_UA = "HumanoidMapAtlas/1.0 (https://github.com/JAICHANGPARK/humanoid-map)"
BROWSER_UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

# Curated Wikimedia Commons direct thumbnail URLs (visually/title-verified)
COMMONS_DIRECT_URLS: dict[str, tuple[str, str]] = {
    "unitree-g1": (
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Unitree_G1.jpg/640px-Unitree_G1.jpg",
        "Wikimedia Commons (Unitree G1)",
    ),
    "anybotics-anymal": (
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/ANYmal_ARCHE_2019_1.jpg/640px-ANYmal_ARCHE_2019_1.jpg",
        "Wikimedia Commons (ANYmal)",
    ),
    "eth-anymal-d": (
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/ANYmal_ARCHE_2019_1.jpg/640px-ANYmal_ARCHE_2019_1.jpg",
        "Wikimedia Commons (ANYmal)",
    ),
    "waseda-wabian2r": (
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/WABIAN_2R_and_Boris_Johnson_20170720.jpg/640px-WABIAN_2R_and_Boris_Johnson_20170720.jpg",
        "Wikimedia Commons (WABIAN-2R)",
    ),
}

# Specific robot article titles ONLY (never generic company headquarters/logos/people)
WIKIPEDIA_ROBOT_TITLES: dict[str, str] = {
    "tesla-optimus": "Optimus_(robot)",
    "bd-atlas-electric": "Atlas_(robot)",
    "bd-atlas-hydraulic": "Atlas_(robot)",
    "bd-spot": "Spot_(Boston_Dynamics)",
    "agility-digit": "Digit_(robot)",
    "ea-ameca": "Ameca_(robot)",
    "honda-asimo": "ASIMO",
    "sony-qrio": "QRIO",
    "iit-ergocub": "ICub",
    "aldebaran-nao": "Nao_(robot)",
    "aldebaran-pepper": "Pepper_(robot)",
    "nasa-valkyrie": "Valkyrie_(robot)",
    "nasa-robonaut2": "Robonaut",
    "rainbow-drc-hubo": "HUBO",
    "aist-hrp4": "HRP-4C",
    "aist-hrp5p": "HRP-5P",
    "robotis-darwin-op": "DARwIn-OP",
    "iran-surena4": "Surena_(robot)",
}

# Skip OG scraping for IDs whose company homepage OG image shows a different robot or generic brand banner
SKIP_OG_IDS: set[str] = {
    "unitree-g1",
    "unitree-h1",
    "unitree-r1",
    "unitree-b2",
    "unitree-h2",
    "unitree-go2",
    "agility-cassie",
    "1x-eve",
    "xpeng-iron",
    "tiangong",
    "cartwheel-yogi",
    "eth-anymal-on-wheels",
    "naver-ambidex",
    "robotis-ai-worker",
    "robotis-thormang3",
    "kawasaki-kaleido",
    "osaka-geminoid",
}

BAD_URL_PATTERNS = (
    "favicon",
    "icon-",
    "/icon",
    "apple-touch-icon",
    "/logo",
    "logo.",
    "logo-",
    "logo_",
    "_logo",
    "-logo",
    "wordmark",
    "placeholder",
    "default-avatar",
    "default_avatar",
    "1x1",
    "blank.",
    "spacer.",
    "sprite",
    "og-default",
    "share-default",
    "gravatar",
    "_256x",
    "default_og",
    "default/ogp",
    "share-icon",
    "index_banner",
    "mothercare",
    "og_naver_labs",
    "robotis_og",
    "unitree_building",
    "hiroshi_ishiguro",
)

BAD_CONTENT_TYPES = (
    "image/x-icon",
    "image/vnd.microsoft.icon",
    "image/svg+xml",
)

SSL_CTX = ssl.create_default_context()


def is_candidate_url_clean(url: str) -> bool:
    if not url or not (url.startswith("http://") or url.startswith("https://")):
        return False
    low = url.lower()
    if low.endswith(".svg") or low.endswith(".ico"):
        return False
    return not any(p in low for p in BAD_URL_PATTERNS)


def verify_image_url(url: str, ua: str = BROWSER_UA, timeout: int = 8) -> bool:
    if not is_candidate_url_clean(url):
        return False
    headers = {
        "User-Agent": ua,
        "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
            if resp.status != 200:
                return False
            ctype = (resp.headers.get("Content-Type") or "").split(";")[0].strip().lower()
            if not ctype.startswith("image/") or ctype in BAD_CONTENT_TYPES:
                return False
            clen = resp.headers.get("Content-Length")
            if clen and clen.isdigit() and int(clen) < 6000:
                return False
            chunk = resp.read(65536)
            if len(chunk) < 6000:
                return False
            return True
    except Exception:
        return False


def fetch_wikipedia_image(wiki_title: str) -> tuple[str, str] | None:
    encoded = urllib.parse.quote(wiki_title, safe="_-()'")
    api_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{encoded}"
    req = urllib.request.Request(api_url, headers={"User-Agent": WIKI_UA})
    try:
        with urllib.request.urlopen(req, timeout=8, context=SSL_CTX) as resp:
            if resp.status != 200:
                return None
            data = json.loads(resp.read().decode("utf-8", errors="ignore"))
    except Exception:
        return None
    if data.get("type") == "disambiguation":
        return None
    thumb = (data.get("thumbnail") or {}).get("source")
    original = (data.get("originalimage") or {}).get("source")
    candidate = thumb or original
    if not candidate:
        return None
    # Prefer a reasonably sized thumbnail (~640-960px) rather than massive 4K raw files
    if isinstance(thumb, str) and "upload.wikimedia.org" in thumb:
        candidate = re.sub(r"/\d+px-", "/640px-", thumb)
        if not verify_image_url(candidate, ua=WIKI_UA):
            candidate = thumb
            if not verify_image_url(candidate, ua=WIKI_UA):
                return None
    else:
        if not verify_image_url(candidate, ua=WIKI_UA):
            return None
    title_clean = data.get("title") or wiki_title.replace("_", " ")
    return candidate, f"Wikimedia Commons ({title_clean})"


def extract_meta_images(page_html: str, base_url: str) -> list[str]:
    candidates: list[str] = []
    # Match <meta ...> tags regardless of attribute order
    meta_tags = re.findall(r"<meta\s+[^>]*>", page_html, flags=re.IGNORECASE)
    wanted_keys = (
        "og:image:secure_url",
        "og:image",
        "twitter:image:src",
        "twitter:image",
    )
    by_key: dict[str, list[str]] = {k: [] for k in wanted_keys}
    for tag in meta_tags:
        prop_match = re.search(
            r'''(?:property|name)\s*=\s*["']([^"']+)["']''',
            tag,
            flags=re.IGNORECASE,
        )
        content_match = re.search(
            r'''content\s*=\s*["']([^"']+)["']''',
            tag,
            flags=re.IGNORECASE,
        )
        if not prop_match or not content_match:
            continue
        key = prop_match.group(1).strip().lower()
        if key in by_key:
            raw_val = html.unescape(content_match.group(1).strip())
            resolved = urllib.parse.urljoin(base_url, raw_val)
            if resolved not in by_key[key]:
                by_key[key].append(resolved)
    for k in wanted_keys:
        for u in by_key[k]:
            if u not in candidates:
                candidates.append(u)
    return candidates


def fetch_official_og_image(official_url: str, company: str) -> tuple[str, str] | None:
    if not official_url or not official_url.startswith("http"):
        return None
    # Skip GitHub repo root pages only? Actually GitHub og:image is a generic repo card, skip github.com
    parsed = urllib.parse.urlparse(official_url)
    if parsed.netloc.lower() in ("github.com", "www.github.com"):
        return None
    req = urllib.request.Request(
        official_url,
        headers={
            "User-Agent": BROWSER_UA,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=7, context=SSL_CTX) as resp:
            if resp.status != 200:
                return None
            final_url = resp.geturl() or official_url
            raw = resp.read(262144)  # first 256 KB is plenty for <head>
            text = raw.decode("utf-8", errors="ignore")
    except Exception:
        return None

    for cand in extract_meta_images(text, final_url):
        if "opengraph.githubassets.com" in cand.lower():
            continue
        if cand.startswith("http://static1.squarespace.com"):
            cand = "https://" + cand[len("http://"):]
        if verify_image_url(cand, ua=BROWSER_UA, timeout=7):
            return cand, f"{company} official"
    return None


def resolve_robot_image(robot: dict[str, Any], og_cache: dict[str, tuple[str, str] | None]) -> dict[str, Any]:
    rid = robot["id"]
    company = robot.get("company", "")
    # Source 1: Curated Wikipedia article
    if rid in WIKIPEDIA_ROBOT_TITLES:
        res = fetch_wikipedia_image(WIKIPEDIA_ROBOT_TITLES[rid])
        if res:
            return {"id": rid, "image_url": res[0], "image_source": "wikimedia", "image_credit": res[1]}
    # Source 2: Official site og:image / twitter:image (cached per URL)
    official_url = (robot.get("official_url") or "").strip()
    if official_url:
        if official_url in og_cache:
            res = og_cache[official_url]
        else:
            res = fetch_official_og_image(official_url, company)
            og_cache[official_url] = res
        if res:
            return {"id": rid, "image_url": res[0], "image_source": "official_og", "image_credit": res[1]}
    return {"id": rid, "image_url": None, "image_source": None, "image_credit": None}


def update_geojson(path: Path, img_by_id: dict[str, dict[str, Any]]) -> int:
    if not path.exists():
        return 0
    fc = json.loads(path.read_text(encoding="utf-8"))
    updated = 0
    for f in fc.get("features", []):
        props = f.get("properties") or {}
        if props.get("layer") != "robot_oem":
            continue
        rid = props.get("id")
        if rid in img_by_id:
            info = img_by_id[rid]
            if info["image_url"]:
                props["image_url"] = info["image_url"]
                props["image_source"] = info["image_source"]
                props["image_credit"] = info["image_credit"]
                updated += 1
            else:
                props.pop("image_url", None)
                props.pop("image_source", None)
                props.pop("image_credit", None)
    path.write_text(json.dumps(fc, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    return updated


def main() -> None:
    robots_path = DATA_DIR / "robots.json"
    robots: list[dict[str, Any]] = json.loads(robots_path.read_text(encoding="utf-8"))

    # Pre-fetch unique official URLs in parallel (avoids hammering the same OEM site)
    unique_urls: dict[str, str] = {}
    for r in robots:
        u = (r.get("official_url") or "").strip()
        if u and u not in unique_urls:
            unique_urls[u] = r.get("company", "")

    og_cache: dict[str, tuple[str, str] | None] = {}
    print(f"Checking {len(WIKIPEDIA_ROBOT_TITLES)} Wikimedia titles and {len(unique_urls)} unique official URLs...")

    wiki_results: dict[str, tuple[str, str] | None] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        commons_futs = {
            pool.submit(verify_image_url, url, WIKI_UA): (rid, url, credit)
            for rid, (url, credit) in COMMONS_DIRECT_URLS.items()
        }
        wiki_futs = {
            pool.submit(fetch_wikipedia_image, title): rid
            for rid, title in WIKIPEDIA_ROBOT_TITLES.items()
        }
        og_futs = {
            pool.submit(fetch_official_og_image, url, company): url
            for url, company in unique_urls.items()
        }
        for fut in concurrent.futures.as_completed(commons_futs):
            rid, url, credit = commons_futs[fut]
            try:
                if fut.result():
                    wiki_results[rid] = (url, credit)
            except Exception:
                pass
        for fut in concurrent.futures.as_completed(wiki_futs):
            rid = wiki_futs[fut]
            try:
                if fut.result():
                    wiki_results[rid] = fut.result()
            except Exception:
                wiki_results.setdefault(rid, None)
        for fut in concurrent.futures.as_completed(og_futs):
            url = og_futs[fut]
            try:
                og_cache[url] = fut.result()
            except Exception:
                og_cache[url] = None

    img_by_id: dict[str, dict[str, Any]] = {}
    wiki_count = 0
    og_count = 0
    fallback_count = 0

    for r in robots:
        rid = r["id"]
        if wiki_results.get(rid):
            img_url, credit = wiki_results[rid]  # type: ignore[misc]
            r["image_url"] = img_url
            r["image_source"] = "wikimedia"
            r["image_credit"] = credit
            wiki_count += 1
        elif rid not in SKIP_OG_IDS and og_cache.get((r.get("official_url") or "").strip()):
            img_url, credit = og_cache[(r.get("official_url") or "").strip()]  # type: ignore[misc]
            r["image_url"] = img_url
            r["image_source"] = "official_og"
            r["image_credit"] = credit
            og_count += 1
        else:
            r.pop("image_url", None)
            r.pop("image_source", None)
            r.pop("image_credit", None)
            fallback_count += 1
        img_by_id[rid] = {
            "image_url": r.get("image_url"),
            "image_source": r.get("image_source"),
            "image_credit": r.get("image_credit"),
        }

    robots_path.write_text(json.dumps(robots, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    n1 = update_geojson(GEO_DIR / "robots_and_companies.geojson", img_by_id)
    n2 = update_geojson(GEO_DIR / "global_all_layers.geojson", img_by_id)

    total = len(robots)
    verified = wiki_count + og_count
    print(f"\n=== ROBOT IMAGE VERIFICATION SUMMARY ===")
    print(f"  Total robots           : {total}")
    print(f"  Verified Wikimedia     : {wiki_count}")
    print(f"  Verified official OG   : {og_count}")
    print(f"  TOTAL VERIFIED IMAGES  : {verified} ({verified / total * 100:.1f}%)")
    print(f"  Blueprint SVG fallback : {fallback_count}")
    print(f"  GeoJSON updated        : robots_and_companies={n1}, global_all_layers={n2}")

    print("\n-- Verified Wikimedia samples --")
    for r in robots:
        if r.get("image_source") == "wikimedia":
            print(f"  [WIKI] {r['id']} -> {r['image_url']}")
    print("\n-- Verified Official OG samples (first 25) --")
    shown = 0
    for r in robots:
        if r.get("image_source") == "official_og":
            print(f"  [OG]   {r['id']} -> {r['image_url']}")
            shown += 1
            if shown >= 25:
                break


if __name__ == "__main__":
    main()
