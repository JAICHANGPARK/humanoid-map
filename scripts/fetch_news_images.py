#!/usr/bin/env python3
"""Fetch and HTTP-verify real article images for data/news.json.

3-pass strategy (strictly live-verified, zero guessed URLs):
1. Extract <media:content>, <media:thumbnail>, <enclosure type="image/*">, and first
   <img src="..."> from the 7 direct robotics/science publisher RSS feeds.
2. Fetch article og:image / twitter:image metadata for remaining direct (non-Google-News) URLs.
3. For Google News aggregator articles without a direct image, match unambiguous robot/company
   keywords (en/ko/ja/de) to already-verified image_url entries in data/robots.json.

Updates data/news.json with image_url and image_source ("article" | "robot_match").
"""

from __future__ import annotations

import concurrent.futures
import html
import json
import re
import ssl
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
NEWS_PATH = ROOT / "data" / "news.json"
ROBOTS_PATH = ROOT / "data" / "robots.json"

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE

DIRECT_FEEDS = [
    "https://www.therobotreport.com/feed/",
    "https://spectrum.ieee.org/feeds/topic/robotics.rss",
    "https://news.mit.edu/topic/mitrobotics-rss.xml",
    "https://robohub.org/feed/",
    "https://blogs.nvidia.com/feed/",
    "https://roboticsandautomationnews.com/feed/",
    "https://www.sciencedaily.com/rss/computers_math/robotics.xml",
]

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
    "default-og",
    "og-default",
    "share-default",
    "1x1",
    "blank.",
    "spacer.",
    "sprite",
    "gravatar",
    "doubleclick",
    "googlesyndication",
    "pixel",
    "badge",
    "button",
    "banner-ad",
    "1456x180",
    "728x90",
    "300x250",
    "/ads/",
    "-ad.",
    "_ad.",
    "sponsor",
    "advert",
    "lh3.googleusercontent.com/J6_coFbogxhRI9iM864NL_liGXvsQp2AupsKei7z0cNNfDvGUmWUy20nuUhkREQyrpY4bEeIBuc",
)

BAD_CONTENT_TYPES = (
    "image/x-icon",
    "image/vnd.microsoft.icon",
    "image/svg+xml",
)

# Unambiguous multi-language keyword -> verified robot id in data/robots.json
ROBOT_MATCH_RULES: list[tuple[list[str], str]] = [
    (["optimus", "옵티머스", "オプティマス", "tesla bot"], "tesla-optimus"),
    (["atlas", "아틀라스", "アトラス", "boston dynamics", "보스턴 다이내믹스", "보스턴다이내믹스", "ボストン・ダイナミクス"], "bd-atlas-electric"),
    (["unitree g1", "유니트리 g1", "unitree", "유니트리", "ユニツリー"], "unitree-g1"),
    (["figure 02", "figure 03", "figure ai", "피겨 ai", "피겨02", "피겨03", "figure02", "figure03"], "figure-03"),
    (["agility robotics", "digit robot", "어질리티 로보틱스", "어질리티"], "agility-digit"),
    (["rainbow robotics", "rb-y1", "레인보우로보틱스", "레인보우 로보틱스"], "rainbow-rby1"),
    (["holiday robotics", "홀리데이 로보틱스", "홀리데이로보틱스"], "holiday-friday"),
    (["1x technologies", "neo gamma", "1x neo", "네오 감마"], "1x-neo"),
    (["ameca", "아메카", "engineered arts"], "ea-ameca"),
    (["booster t1", "booster robotics", "부스터 로보틱스"], "booster-t1"),
    (["noetix", "노에틱스"], "noetix-n2"),
    (["asimo", "아시모", "アシモ"], "honda-asimo"),
    (["icub", "ergocub", "아이컵"], "iit-ergocub"),
    (["anymal", "애니멀"], "anybotics-anymal"),
    (["pepper robot", "페퍼 로봇", "소프트뱅크 페퍼"], "aldebaran-pepper"),
    (["nao robot", "나오 로봇"], "aldebaran-nao"),
    (["hubo", "휴보"], "rainbow-drc-hubo"),
    (["raibo", "라이보"], "kaist-raibo2"),
    (["spot robot", "boston dynamics spot", "스팟 로봇"], "bd-spot"),
    (["valkyrie", "발키리", "nasa humanoid"], "nasa-valkyrie"),
    (["robonaut", "로보너트"], "nasa-robonaut2"),
    (["mobile aloha", "알로하 로봇"], "google-aloha-mobile"),
    (["pollen robotics", "reachy 2", "reachy2"], "pollen-reachy2"),
    (["mirokai", "mirokaï", "enchanted tools"], "enchanted-mirokai"),
    (["humanoid hmnd", "hmnd 01"], "humanoid-hmnd01"),
    (["punyo", "t-hr3"], "toyota-punyo"),
    (["torobo", "토로보"], "tokyo-robotics-torobo"),
    (["gitai", "기타이"], "gitai-s2"),
    (["wandercraft", "calvin-40"], "wandercraft-calvin40"),
    (["addverb"], "addverb-humanoid"),
    (["robee", "oversonic"], "oversonic-rotiro"),
]


def clean_url(raw: str, base_url: str = "") -> str:
    if not raw:
        return ""
    u = html.unescape(raw.strip())
    if base_url:
        u = urllib.parse.urljoin(base_url, u)
    if u.startswith("http://"):
        # Prefer HTTPS to avoid mixed-content blocks on GitHub Pages
        u = "https://" + u[len("http://"):]
    return u


def is_candidate_clean(url: str) -> bool:
    if not url or not url.startswith("https://"):
        return False
    low = url.lower()
    if low.endswith((".svg", ".ico")):
        return False
    return not any(p in low for p in BAD_URL_PATTERNS)


def verify_image(url: str, timeout: int = 7) -> bool:
    if not is_candidate_clean(url):
        return False
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=CTX) as resp:
            if resp.status != 200:
                return False
            ctype = (resp.headers.get("Content-Type") or "").split(";")[0].strip().lower()
            if not ctype.startswith("image/") or ctype in BAD_CONTENT_TYPES:
                return False
            clen = resp.headers.get("Content-Length")
            if clen and clen.isdigit() and int(clen) < 5000:
                return False
            chunk = resp.read(32768)
            return len(chunk) >= 5000
    except Exception:
        return False


def extract_rss_image(item: ET.Element, link: str) -> str:
    # Check media:content, media:thumbnail, enclosure, content:encoded, description
    for elem in item:
        tag = elem.tag.lower()
        if tag.endswith("}content") or tag == "media:content":
            u = clean_url(elem.attrib.get("url", ""), link)
            t = elem.attrib.get("type", "").lower()
            if u and (not t or t.startswith("image/")) and is_candidate_clean(u):
                return u
        if tag.endswith("}thumbnail") or tag == "media:thumbnail":
            u = clean_url(elem.attrib.get("url", ""), link)
            if u and is_candidate_clean(u):
                return u
        if tag == "enclosure":
            t = elem.attrib.get("type", "").lower()
            u = clean_url(elem.attrib.get("url", ""), link)
            if u and t.startswith("image/") and is_candidate_clean(u):
                return u
    for elem in item:
        tag = elem.tag.lower()
        if tag.endswith("encoded") or tag == "description":
            txt = elem.text or ""
            for m in re.finditer(r'''<img[^>]+src=["']([^"']+)["']''', txt, re.IGNORECASE):
                u = clean_url(m.group(1), link)
                if is_candidate_clean(u):
                    return u
    return ""


def fetch_rss_media_map() -> dict[str, str]:
    media_map: dict[str, str] = {}
    for feed_url in DIRECT_FEEDS:
        req = urllib.request.Request(
            feed_url,
            headers={
                "User-Agent": UA,
                "Accept": "application/rss+xml,application/atom+xml,text/xml,*/*;q=0.8",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=12, context=CTX) as resp:
                xml_bytes = resp.read()
            root = ET.fromstring(xml_bytes)
        except Exception as e:
            print(f"  [warn] RSS fetch failed {feed_url}: {str(e)[:70]}")
            continue
        for item in root.findall(".//item"):
            link = (item.findtext("link") or "").strip()
            if not link:
                continue
            img = extract_rss_image(item, link)
            if img:
                media_map[link] = img
    return media_map


def extract_meta_images(page_html: str, base_url: str) -> list[str]:
    out: list[str] = []
    tags = re.findall(r"<meta\s+[^>]*>", page_html, re.IGNORECASE)
    wanted = ("og:image:secure_url", "og:image", "twitter:image:src", "twitter:image")
    buckets: dict[str, list[str]] = {k: [] for k in wanted}
    for tag in tags:
        pm = re.search(r'''(?:property|name)\s*=\s*["']([^"']+)["']''', tag, re.IGNORECASE)
        cm = re.search(r'''content\s*=\s*["']([^"']+)["']''', tag, re.IGNORECASE)
        if not pm or not cm:
            continue
        k = pm.group(1).strip().lower()
        if k in buckets:
            u = clean_url(cm.group(1), base_url)
            if u and is_candidate_clean(u) and u not in buckets[k]:
                buckets[k].append(u)
    for k in wanted:
        for u in buckets[k]:
            if u not in out:
                out.append(u)
    return out


def fetch_article_og_image(article_url: str) -> str:
    req = urllib.request.Request(
        article_url,
        headers={
            "User-Agent": UA,
            "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=6, context=CTX) as resp:
            if resp.status != 200:
                return ""
            final_url = resp.geturl() or article_url
            raw = resp.read(131072)
            text = raw.decode("utf-8", errors="ignore")
    except Exception:
        return ""
    for cand in extract_meta_images(text, final_url):
        if verify_image(cand, timeout=6):
            return cand
    return ""


def main() -> None:
    news: list[dict[str, Any]] = json.loads(NEWS_PATH.read_text(encoding="utf-8"))
    robots: list[dict[str, Any]] = json.loads(ROBOTS_PATH.read_text(encoding="utf-8"))
    robot_img = {r["id"]: r["image_url"] for r in robots if r.get("image_url")}

    print("Pass 1: Extracting media fields from 7 direct publisher RSS feeds...")
    rss_map = fetch_rss_media_map()
    print(f"  RSS media candidates found: {len(rss_map)}")

    # Verify RSS candidates in parallel
    rss_targets = {
        n["url"]: rss_map[n["url"]]
        for n in news
        if n.get("url") in rss_map
    }
    verified_direct: dict[str, str] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        futs = {pool.submit(verify_image, img): url for url, img in rss_targets.items()}
        for fut in concurrent.futures.as_completed(futs):
            url = futs[fut]
            try:
                if fut.result():
                    verified_direct[url] = rss_targets[url]
            except Exception:
                pass
    print(f"  RSS images HTTP-verified: {len(verified_direct)}")

    # Pass 2: og:image scraping for remaining direct (non-Google-News) URLs
    og_urls = [
        n["url"]
        for n in news
        if "news.google.com" not in (n.get("url") or "")
        and n["url"] not in verified_direct
    ]
    print(f"Pass 2: Scraping og:image for {len(og_urls)} remaining direct articles...")
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        futs = {pool.submit(fetch_article_og_image, u): u for u in og_urls}
        for fut in concurrent.futures.as_completed(futs):
            u = futs[fut]
            try:
                res = fut.result()
                if res:
                    verified_direct[u] = res
            except Exception:
                pass
    print(f"  Total verified direct article images: {len(verified_direct)}")

    # Assign images (article > robot_match)
    article_count = 0
    robot_match_count = 0
    none_count = 0

    for n in news:
        u = n.get("url") or ""
        if u in verified_direct:
            n["image_url"] = verified_direct[u]
            n["image_source"] = "article"
            article_count += 1
            continue

        # Pass 3: Unambiguous keyword match against verified robots.json images
        blob = f"{n.get('title', '')} {n.get('summary', '')}".lower()
        matched_url = ""
        for kws, rid in ROBOT_MATCH_RULES:
            img = robot_img.get(rid)
            if not img:
                continue
            if any(kw in blob for kw in kws):
                matched_url = img
                break
        if matched_url:
            n["image_url"] = matched_url
            n["image_source"] = "robot_match"
            robot_match_count += 1
        else:
            n.pop("image_url", None)
            n.pop("image_source", None)
            none_count += 1

    # Save compact JSON without em dashes
    NEWS_PATH.write_text(
        json.dumps(news, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )

    total = len(news)
    with_img = article_count + robot_match_count
    print("\n=== NEWS IMAGE VERIFICATION SUMMARY ===")
    print(f"  Total news articles    : {total}")
    print(f"  Direct article photos  : {article_count}")
    print(f"  Matched robot photos   : {robot_match_count}")
    print(f"  TOTAL WITH IMAGES      : {with_img} ({with_img / total * 100:.1f}%)")
    print(f"  Text-only              : {none_count}")

    # Domain distribution of article photos
    from collections import Counter
    doms = Counter(n.get("source_domain") for n in news if n.get("image_source") == "article")
    print("  Top article-image publishers:", doms.most_common(10))


if __name__ == "__main__":
    main()
