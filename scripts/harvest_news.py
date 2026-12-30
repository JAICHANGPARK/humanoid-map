#!/usr/bin/env python3
"""Harvest diverse, multi-language global humanoid robotics news via live RSS/Atom feeds.

Sources (direct publisher RSS + multi-language Google News RSS with exact publisher attribution):
  - Direct RSS: The Robot Report, IEEE Spectrum Robotics, MIT News Robotics, Robohub,
                NVIDIA Blog (robotics/physical AI filtered), Robotics & Automation News,
                ScienceDaily Robotics
  - Multi-language Google News RSS (preserving <source url="..."> exact publisher name & domain):
      en: "humanoid robot", "bipedal robot" OR "humanoid robotics", "embodied AI" robotics
      ko: 휴머노이드 로봇, 피지컬 AI 로봇
      ja: ヒューマノイドロボット
      de: Humanoider Roboter

Output: data/news.json (compact JSON, deduplicated, sorted by published_at descending)
"""

from __future__ import annotations

import email.utils
import hashlib
import html
import json
import re
import ssl
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "news.json"

CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE

DIRECT_FEEDS: list[tuple[str, str, str, str, bool]] = [
    # (source_name, domain, url, country_code, filter_robotics_kw)
    ("The Robot Report", "therobotreport.com", "https://www.therobotreport.com/feed/", "US", False),
    ("IEEE Spectrum Robotics", "spectrum.ieee.org", "https://spectrum.ieee.org/feeds/topic/robotics.rss", "US", False),
    ("MIT News Robotics", "news.mit.edu", "https://news.mit.edu/topic/mitrobotics-rss.xml", "US", False),
    ("Robohub", "robohub.org", "https://robohub.org/feed/", "US", False),
    ("NVIDIA Blog", "blogs.nvidia.com", "https://blogs.nvidia.com/feed/", "US", True),
    ("Robotics & Automation News", "roboticsandautomationnews.com", "https://roboticsandautomationnews.com/feed/", "GB", False),
    ("ScienceDaily Robotics", "sciencedaily.com", "https://www.sciencedaily.com/rss/computers_math/robotics.xml", "US", False),
]

GNEWS_FEEDS: list[tuple[str, str, str]] = [
    # (language, default_country_code, url)
    ("en", "US", "https://news.google.com/rss/search?q=%22humanoid+robot%22&hl=en-US&gl=US&ceid=US:en"),
    ("en", "US", "https://news.google.com/rss/search?q=%22bipedal+robot%22+OR+%22humanoid+robotics%22&hl=en-US&gl=US&ceid=US:en"),
    ("en", "US", "https://news.google.com/rss/search?q=%22embodied+AI%22+robotics&hl=en-US&gl=US&ceid=US:en"),
    ("ko", "KR", "https://news.google.com/rss/search?q=%ED%9C%B4%EB%A8%B8%EB%85%B8%EC%9D%B4%EB%93%9C+%EB%A1%9C%EB%B4%87&hl=ko&gl=KR&ceid=KR:ko"),
    ("ko", "KR", "https://news.google.com/rss/search?q=%ED%94%BC%EC%A7%80%EC%BB%AC+AI+%EB%A1%9C%EB%B4%87&hl=ko&gl=KR&ceid=KR:ko"),
    ("ja", "JP", "https://news.google.com/rss/search?q=%E3%83%92%E3%83%A5%E3%83%BC%E3%83%9E%E3%83%8E%E3%82%A4%E3%83%89%E3%83%AD%E3%83%9C%E3%83%83%E3%83%88&hl=ja&gl=JP&ceid=JP:ja"),
    ("de", "DE", "https://news.google.com/rss/search?q=Humanoider+Roboter&hl=de&gl=DE&ceid=DE:de"),
]

ROBOTICS_FILTER_RE = re.compile(
    r"\b(robot|robotics|humanoid|isaac|gr00t|groot|cosmos|physical ai|omniverse|actuator|autonomous)\b",
    re.IGNORECASE,
)


def strip_html(text: str) -> str:
    if not text:
        return ""
    s = html.unescape(text)
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def extract_domain(url: str) -> str:
    m = re.match(r"https?://(?:www\.)?([^/:?#]+)", url or "", re.IGNORECASE)
    return m.group(1).lower() if m else ""


def parse_date(raw: str) -> str:
    if not raw:
        return datetime.now(timezone.utc).strftime("%Y-%m-%d")
    raw = raw.strip()
    try:
        dt = email.utils.parsedate_to_datetime(raw)
        return dt.strftime("%Y-%m-%d")
    except Exception:
        pass
    m = re.match(r"(\d{4}-\d{2}-\d{2})", raw)
    if m:
        return m.group(1)
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def infer_category(title: str, summary: str) -> str:
    blob = f"{title} {summary}".lower()
    if any(k in blob for k in ["funding", "raised", "million", "billion", "ipo", "acquisition", "acquires", "investment", "valuation", "series ", "investor", "투자", "상장", "인수", "펀딩", "억원", "조원", "市場", "投資", "milliarden", "finanzierung"]):
        return "funding_market"
    if any(k in blob for k in ["policy", "standard", "iso", "regulation", "safety", "export", "government", "act", "alliance", "정책", "표준", "안전", "규제", "얼라이언스", "規制", "標準", "sicherheit", "gesetz"]):
        return "policy_safety"
    if any(k in blob for k in ["research", "paper", "study", "model", "vla", "reinforcement learning", "sim", "university", "mit ", "stanford", "cmu", "eth", "연구", "논문", "학습", "ai 모델", "研究", "論文", "forschung", "studie"]):
        return "research_ai"
    if any(k in blob for k in ["factory", "warehouse", "plant", "deploy", "pilot", "assembly", "logistics", "bmw", "hyundai", "amazon", "tesla", "공장", "물류", "현장", "투입", "양산", "工場", "導入", "fabrik", "einsatz"]):
        return "industry_deployment"
    return "product_launch"


def clean_gnews_title(title: str, source_name: str) -> str:
    t = title.strip()
    if source_name and t.endswith(f" - {source_name}"):
        t = t[: -len(f" - {source_name}")].strip()
    return t


def norm_title(t: str) -> str:
    return re.sub(r"[\W_]+", " ", t.lower()).strip()


def extract_rss_image(item: ET.Element, base_url: str) -> str:
    for elem in item:
        tag = elem.tag.lower()
        if tag.endswith("}content") or tag == "media:content":
            u = html.unescape((elem.attrib.get("url") or "").strip())
            t = (elem.attrib.get("type") or "").lower()
            if u.startswith("http") and (not t or t.startswith("image/")):
                return u.replace("http://", "https://", 1) if u.startswith("http://") else u
        if tag.endswith("}thumbnail") or tag == "media:thumbnail":
            u = html.unescape((elem.attrib.get("url") or "").strip())
            if u.startswith("http"):
                return u.replace("http://", "https://", 1) if u.startswith("http://") else u
        if tag == "enclosure":
            t = (elem.attrib.get("type") or "").lower()
            u = html.unescape((elem.attrib.get("url") or "").strip())
            if u.startswith("http") and t.startswith("image/"):
                return u.replace("http://", "https://", 1) if u.startswith("http://") else u
    for elem in item:
        tag = elem.tag.lower()
        if tag.endswith("encoded") or tag == "description":
            txt = elem.text or ""
            m = re.search(r'''<img[^>]+src=["'](https?://[^"']+)["']''', txt, re.IGNORECASE)
            if m:
                u = html.unescape(m.group(1).strip())
                return u.replace("http://", "https://", 1) if u.startswith("http://") else u
    return ""


def fetch_xml(url: str) -> ET.Element | None:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
            "Accept": "application/rss+xml,application/atom+xml,text/xml,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=12, context=CTX) as resp:
            data = resp.read()
        return ET.fromstring(data)
    except Exception as e:
        print(f"  [warn] failed {url}: {str(e)[:90]}")
        return None


def main() -> None:
    records: list[dict[str, Any]] = []
    seen_titles: set[str] = set()
    seen_urls: set[str] = set()

    print("=== 1. Direct Robotics & Science Media RSS ===")
    for source_name, domain, url, cc, kw_filter in DIRECT_FEEDS:
        root = fetch_xml(url)
        if root is None:
            continue
        items = root.findall(".//item")
        added = 0
        for item in items:
            title = strip_html(item.findtext("title") or "")
            link = (item.findtext("link") or "").strip()
            pub = parse_date(item.findtext("pubDate") or "")
            desc = strip_html(item.findtext("description") or "")
            if not title or not link.startswith(("http://", "https://")):
                continue
            if kw_filter and not ROBOTICS_FILTER_RE.search(f"{title} {desc}"):
                continue
            nt = norm_title(title)
            if nt in seen_titles or link in seen_urls:
                continue
            seen_titles.add(nt)
            seen_urls.add(link)
            if len(desc) > 260:
                desc = desc[:257].rstrip() + "..."
            nid = "news-" + hashlib.sha1(link.encode("utf-8")).hexdigest()[:12]
            rec: dict[str, Any] = {
                "id": nid,
                "title": title,
                "url": link,
                "source_name": source_name,
                "source_domain": extract_domain(link) or domain,
                "published_at": pub,
                "language": "en",
                "category": infer_category(title, desc),
                "country_code": cc,
                "summary": desc,
                "feed_type": "direct_rss",
            }
            img = extract_rss_image(item, link)
            if img:
                rec["image_url"] = img
                rec["image_source"] = "article"
            records.append(rec)
            added += 1
        print(f"  [ok] {source_name:<28} +{added} articles")
        time.sleep(0.4)

    print("\n=== 2. Multi-Language Google News RSS (with publisher attribution) ===")
    for lang, cc, url in GNEWS_FEEDS:
        root = fetch_xml(url)
        if root is None:
            continue
        items = root.findall(".//item")
        added = 0
        for item in items[:65]:
            raw_title = strip_html(item.findtext("title") or "")
            link = (item.findtext("link") or "").strip()
            pub = parse_date(item.findtext("pubDate") or "")
            src_el = item.find("source")
            src_name = strip_html(src_el.text or "") if src_el is not None and src_el.text else ""
            src_url = (src_el.attrib.get("url") or "").strip() if src_el is not None else ""
            src_domain = extract_domain(src_url) or "news.google.com"
            if not src_name:
                src_name = src_domain
            title = clean_gnews_title(raw_title, src_name)
            if not title or not link.startswith(("http://", "https://")):
                continue
            nt = norm_title(title)
            if nt in seen_titles or link in seen_urls:
                continue
            seen_titles.add(nt)
            seen_urls.add(link)
            desc = strip_html(item.findtext("description") or "")
            # Google News description repeats title + publisher; clean it out
            if title in desc:
                desc = ""
            if len(desc) > 260:
                desc = desc[:257].rstrip() + "..."
            nid = "news-" + hashlib.sha1(link.encode("utf-8")).hexdigest()[:12]
            records.append({
                "id": nid,
                "title": title,
                "url": link,
                "source_name": src_name,
                "source_domain": src_domain,
                "published_at": pub,
                "language": lang,
                "category": infer_category(title, desc),
                "country_code": cc,
                "summary": desc,
                "feed_type": "news_aggregator",
            })
            added += 1
        print(f"  [ok] Google News ({lang}) +{added} articles")
        time.sleep(0.5)

    # Sort newest first
    records.sort(key=lambda r: (r["published_at"], r["feed_type"] == "direct_rss", r["source_name"]), reverse=True)
    OUT.write_text(json.dumps(records, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    # Summary stats
    by_lang: dict[str, int] = {}
    by_cat: dict[str, int] = {}
    pubs = set()
    for r in records:
        by_lang[r["language"]] = by_lang.get(r["language"], 0) + 1
        by_cat[r["category"]] = by_cat.get(r["category"], 0) + 1
        pubs.add(r["source_name"])

    print(f"\nSaved {len(records)} unique news articles from {len(pubs)} publishers -> {OUT}")
    print(f"  by language : {by_lang}")
    print(f"  by category : {by_cat}")


if __name__ == "__main__":
    main()
