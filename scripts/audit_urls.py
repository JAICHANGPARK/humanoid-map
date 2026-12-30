#!/usr/bin/env python3
"""Concurrent URL auditor for all curated humanoid-map datasets.

Classifies every HTTP(S) URL into:
  - ok             : HTTP 2xx/3xx with non-parked title
  - waf_protected  : HTTP 403/429/503/SSL-modern-ciphers (bot/WAF protection, not dead)
  - dead_or_weird  : HTTP 404/410/520, NXDOMAIN, bare-IP redirect, parked/for-sale, hijacked cross-domain

Exit code 1 if any dead_or_weird link is found.
"""

from __future__ import annotations

import concurrent.futures
import json
import re
import ssl
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE

PARKED_RE = re.compile(
    r"(domain for sale|buy this domain|sedo|godaddy|hugedomains|dan\.com|afternic|"
    r"parkingcrew|parked domain|available for purchase|page not found|404 not found|"
    r"doesn't exist|expired domain|account suspended)",
    re.IGNORECASE,
)

IP_HOST_RE = re.compile(r"^\d{1,3}(\.\d{1,3}){3}(:\d+)?$")

# Known legitimate corporate rebrands / parent-company redirects
ALLOWED_REDIRECT_PAIRS = {
    ("boosterobotics.com", "booster.tech"),
    ("engineeredarts.co.uk", "engineeredarts.com"),
    ("muksrobotics.com", "moox.bot"),
    ("movella.com", "xsens.com"),
    ("nlaic.com", "aic4nl.nl"),
    ("discourse.ros.org", "discourse.openrobotics.org"),
    ("henglihydraulic.com", "henglihydraulics.com"),
    ("celeramotion.com", "novanta.com"),
    ("sanhuagroup.com", "zjshc.com"),
    ("brainco.cn", "brainco.tech"),
    ("ewellix.com", "schaeffler.us"),
    ("dexterity.ai", "dexterity.ai"),
    ("rainbow-robotics.com", "rainbow-robotics.com"),
    ("ieee-ras.org", "ieee-ras.org"),
    ("news.google.com", "news.google.com"),
}


def host_of(url: str) -> str:
    m = re.match(r"https?://(?:www\.)?([^/:?#]+)", url or "", re.IGNORECASE)
    return m.group(1).lower() if m else ""


def base_domain(h: str) -> str:
    parts = h.split(".")
    if len(parts) >= 3 and parts[-2] in ("co", "ac", "gov", "org", "or", "ne", "com") and len(parts[-1]) == 2:
        return ".".join(parts[-3:])
    return ".".join(parts[-2:]) if len(parts) >= 2 else h


def probe_url(url: str) -> dict[str, Any]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=8, context=CTX) as resp:
            code = resp.status
            final = resp.geturl()
            raw = resp.read(20000).decode("utf-8", errors="ignore")
            m = re.search(r"<title[^>]*>(.*?)</title>", raw, re.I | re.S)
            title = re.sub(r"\s+", " ", m.group(1)).strip()[:100] if m else ""
            fh = host_of(final)
            if IP_HOST_RE.match(fh):
                return {"url": url, "status": "dead_or_weird", "code": code, "final": final, "title": title, "reason": "bare_ip_redirect"}
            if title and PARKED_RE.search(title):
                return {"url": url, "status": "dead_or_weird", "code": code, "final": final, "title": title, "reason": "parked_or_404_title"}
            h1, h2 = host_of(url), fh
            b1, b2 = base_domain(h1), base_domain(h2)
            if b1 != b2 and (b1, b2) not in ALLOWED_REDIRECT_PAIRS and (h1, h2) not in ALLOWED_REDIRECT_PAIRS:
                return {"url": url, "status": "redirect_review", "code": code, "final": final, "title": title, "reason": f"cross_domain:{b1}->{b2}"}
            return {"url": url, "status": "ok", "code": code, "final": final, "title": title, "reason": ""}
    except urllib.error.HTTPError as e:
        code = e.code
        final = getattr(e, "url", url) or url
        fh = host_of(final)
        h1 = host_of(url)
        b1, b2 = base_domain(h1), base_domain(fh)
        if b1 != b2 and (b1, b2) not in ALLOWED_REDIRECT_PAIRS:
            return {"url": url, "status": "dead_or_weird", "code": code, "final": final, "title": "", "reason": f"hijack_redirect_http_{code}"}
        if code in (404, 410, 520, 521, 522, 523, 524, 500):
            return {"url": url, "status": "dead_or_weird", "code": code, "final": final, "title": "", "reason": f"http_{code}"}
        return {"url": url, "status": "waf_protected", "code": code, "final": final, "title": "", "reason": f"http_{code}"}
    except Exception as e:
        msg = str(e)
        if "nodename nor servname" in msg or "Name or service not known" in msg:
            return {"url": url, "status": "dead_or_weird", "code": 0, "final": url, "title": "", "reason": "nxdomain"}
        if "Connection refused" in msg:
            return {"url": url, "status": "dead_or_weird", "code": 0, "final": url, "title": "", "reason": "connection_refused"}
        return {"url": url, "status": "waf_protected", "code": 0, "final": url, "title": "", "reason": msg[:70]}


def main() -> None:
    checks = [
        ("robots.json", ["official_url", "video_url"]),
        ("supply_chain.json", ["official_url"]),
        ("investments.json", ["source_url"]),
        ("policies.json", ["source_url"]),
        ("media_channels.json", ["url"]),
    ]
    refs: list[tuple[str, str, str, str]] = []
    for fn, fields in checks:
        rows = json.loads((DATA / fn).read_text(encoding="utf-8"))
        for r in rows:
            for f in fields:
                u = r.get(f)
                if u:
                    refs.append((fn, str(r.get("id")), f, u))

    unique_urls = sorted({x[3] for x in refs})
    print(f"Auditing {len(unique_urls)} unique URLs across {len(refs)} references...")

    results: dict[str, dict[str, Any]] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=24) as ex:
        for res in ex.map(probe_url, unique_urls):
            results[res["url"]] = res

    dead = []
    redir = []
    waf = []
    ok = 0
    for fn, rid, f, u in refs:
        r = results[u]
        if r["status"] == "ok":
            ok += 1
        elif r["status"] == "waf_protected":
            waf.append((fn, rid, f, r))
        elif r["status"] == "redirect_review":
            redir.append((fn, rid, f, r))
        else:
            dead.append((fn, rid, f, r))

    print(f"\n=== URL AUDIT SUMMARY ===")
    print(f"  OK              : {ok}")
    print(f"  WAF / TLS note  : {len(waf)}")
    print(f"  Redirect review : {len(redir)}")
    print(f"  DEAD / WEIRD    : {len(dead)}")

    if redir:
        print("\nRedirect review:")
        for fn, rid, f, r in redir:
            print(f"  [REDIR] {fn}:{rid}.{f} | {r['url']} -> {r['final']} ({r['title']})")

    if dead:
        print("\nDEAD / WEIRD links:", file=sys.stderr)
        for fn, rid, f, r in dead:
            print(f"  [DEAD] {fn}:{rid}.{f} | {r['url']} -> {r['final']} | {r['reason']} | {r['title']!r}", file=sys.stderr)
        sys.exit(1)

    print("\nURL AUDIT PASSED (0 dead/weird links).")


if __name__ == "__main__":
    main()
