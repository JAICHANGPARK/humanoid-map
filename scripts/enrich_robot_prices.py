#!/usr/bin/env python3
"""Standardize and enrich 2025-2026 USD pricing metadata in data/robots.json.

Adds/updates:
  - estimated_price_usd : human-readable USD label (formatted with '$' and en-dash ranges)
  - price_usd_min       : integer USD lower bound (or None if undisclosed/R&D/RaaS-only)
  - price_usd_max       : integer USD upper bound (or None if undisclosed/R&D/RaaS-only)
  - price_type          : msrp | preorder | target | quote_est | raas | bom | enterprise_undisclosed | rd_not_for_sale

Never fabricates prices for undisclosed commercial pilots or R&D prototypes.
Uses only Python 3 standard library.
"""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
ROBOTS_PATH = ROOT / "data" / "robots.json"

# (estimated_price_usd, price_usd_min, price_usd_max, price_type)
PRICE_MAP: dict[str, tuple[str, int | None, int | None, str]] = {
    # Budget / Entry (< $10k)
    "noetix-n2": ("$1,400 (Bumi) – $5,700+ (N2)", 1400, 5700, "msrp"),
    "unitree-go2": ("$1,600 – $3,500", 1600, 3500, "msrp"),
    "unitree-r1": ("$4,900 – $5,900", 4900, 5900, "msrp"),
    "engineai-sa01": ("~$5,300", 5300, 5300, "msrp"),
    "berkeley-humanoid-platform": ("$5,000 – $15,000 (BOM)", 5000, 15000, "bom"),
    "stanford-toddlerbot": ("~$6,000 (BOM)", 6000, 6000, "bom"),
    "rt-sciurus17": ("~$8,000", 8000, 8000, "msrp"),
    "kscale-kbot": ("$8,999 – $15,000", 8999, 15000, "preorder"),
    # Mid / Developer ($10k - $50k)
    "robotis-darwin-op": ("~$11,000", 11000, 11000, "msrp"),
    "aldebaran-nao": ("~$12,000", 12000, 12000, "msrp"),
    "engineai-pm01": ("$12,000 – $13,200", 12000, 13200, "msrp"),
    "unitree-g1": ("$13,500 – $21,500 (EDU $43,800+)", 13500, 43800, "msrp"),
    "limx-tron1": ("$15,000 – $25,000", 15000, 25000, "msrp"),
    "limx-oli": ("$15,000 (TRON 1) / ~$22,000 (Oli)", 15000, 24000, "msrp"),
    "1x-neo": ("$20,000 ($499/mo sub)", 20000, 20000, "preorder"),
    "1x-neo-gamma": ("$20,000 (pre-order target)", 20000, 20000, "preorder"),
    "aldebaran-pepper": ("~$20,000", 20000, 20000, "msrp"),
    "tesla-optimus": ("$20,000 – $30,000 (target)", 20000, 30000, "target"),
    "booster-t1": ("$4,999 (K1) / $22,000 – $51,000 (T1)", 22000, 51000, "msrp"),
    "agibot-x2": ("$24,240 – $29,999", 24240, 29999, "msrp"),
    "engineai-se01": ("$12,000 (PM01) / $25,000 – $40,500 (SE01)", 25000, 40500, "msrp"),
    "dobot-atom": ("$27,500 – $100,000+", 27500, 100000, "msrp"),
    "unitree-h2": ("$29,900 – $40,800+", 29900, 40800, "msrp"),
    "enchanted-mirokai": ("$30,000 – $44,000", 30000, 44000, "quote_est"),
    "google-aloha-mobile": ("~$32,000 (BOM)", 32000, 32000, "bom"),
    "kepler-forerunner": ("$34,000 – $35,000 (CN MSRP)", 34000, 86000, "msrp"),
    "ubtech-walker-s1": ("$37,500 – $246,600 (enterprise)", 37500, 246600, "quote_est"),
    "ubtech-walker-s2": ("$50,000 – $246,600 (enterprise)", 50000, 246600, "quote_est"),
    "tiangong": ("$41,000 – $43,000 (Walker)", 41000, 43000, "msrp"),
    "agibot-a2": ("$44,560+", 44560, 90000, "quote_est"),
    "galaxea-r1": ("$44,500 – $69,999", 44500, 69999, "quote_est"),
    "apptronik-apollo": ("~$50,000 (target)", 50000, 50000, "target"),
    # Industrial / Enterprise ($50k+)
    "leju-kuavo": ("$50,000 – $150,000", 50000, 150000, "quote_est"),
    "robotis-ai-worker": ("$55,000 – $60,000 (79.2M KRW)", 55000, 60000, "msrp"),
    "robotera-l7": ("$63,000 – $120,000", 63000, 120000, "quote_est"),
    "neura-4ne1": ("$65,000 – $105,000+ (Mini ~$22k)", 65000, 105000, "quote_est"),
    "pollen-reachy2": ("~$70,000", 70000, 70000, "msrp"),
    "bd-spot": ("$74,500+", 74500, 150000, "msrp"),
    "rainbow-rby1": ("$80,000 – $120,000", 80000, 120000, "quote_est"),
    "unitree-h1": ("$90,000+", 90000, 90000, "msrp"),
    "oversonic-rotiro": ("$90,000 – $150,000+", 90000, 150000, "quote_est"),
    "galbot-g1": ("$91,000 – $96,000", 91000, 96000, "quote_est"),
    "astribot-s1": ("$96,000 – $150,000", 96000, 150000, "quote_est"),
    "fourier-gr2": ("$100,000 – $150,000+", 100000, 150000, "quote_est"),
    "fourier-gr3": ("$100,000+ (est.)", 100000, 150000, "quote_est"),
    "pudu-d9": ("$100,000+ (est.)", 100000, 150000, "quote_est"),
    "unitree-b2": ("$100,000+", 100000, 120000, "msrp"),
    "anybotics-anymal": ("$100,000 – $150,000+", 100000, 150000, "quote_est"),
    "pal-talos": ("$100,000+ (quote)", 100000, 250000, "quote_est"),
    "agility-digit": ("$100,000 – $250,000 (RaaS est.)", 100000, 250000, "raas"),
    "oregon-digit-v3": ("RaaS (Enterprise lease)", None, None, "raas"),
    "ea-ameca": ("$250,000 – $500,000 (quote)", 250000, 500000, "quote_est"),
    # Explicit non-priced categories
    "openloong-qinglong": ("Open Source (BOM)", None, None, "bom"),
    "agibot-x1": ("Open Source (BOM)", None, None, "bom"),
    "iit-ergocub": ("Open Source (BOM)", None, None, "bom"),
    "reflex-robot": ("RaaS (Subscription)", None, None, "raas"),
    "mira-ugo": ("RaaS (Subscription)", None, None, "raas"),
    "figure-02": ("Enterprise / Lease", None, None, "enterprise_undisclosed"),
    "figure-03": ("Enterprise / Quote", None, None, "enterprise_undisclosed"),
    "bd-atlas-electric": ("Enterprise / Internal pilot", None, None, "enterprise_undisclosed"),
    "sanctuary-phoenix": ("Enterprise / Quote", None, None, "enterprise_undisclosed"),
    "humanoid-hmnd01": ("Enterprise / Pilot quote", None, None, "enterprise_undisclosed"),
    "mentee-menteebot": ("Enterprise / Quote", None, None, "enterprise_undisclosed"),
    "xpeng-iron": ("Enterprise / Internal pilot", None, None, "enterprise_undisclosed"),
    "sunday-memo": ("Consumer target (TBD)", None, None, "target"),
}


def main() -> None:
    robots: list[dict[str, Any]] = json.loads(ROBOTS_PATH.read_text(encoding="utf-8"))
    for r in robots:
        rid = r["id"]
        if rid in PRICE_MAP:
            label, pmin, pmax, ptype = PRICE_MAP[rid]
            r["estimated_price_usd"] = label
            r["price_usd_min"] = pmin
            r["price_usd_max"] = pmax
            r["price_type"] = ptype
        else:
            raw = str(r.get("estimated_price_usd") or "").strip()
            low = raw.lower()
            stage = r.get("commercialization_stage", "rd")
            r["price_usd_min"] = None
            r["price_usd_max"] = None
            if "open source" in low:
                r["price_type"] = "bom"
                r["estimated_price_usd"] = "Open Source (BOM)"
            elif "raas" in low:
                r["price_type"] = "raas"
                r["estimated_price_usd"] = "RaaS (Subscription)"
            elif stage in ("commercial", "pilot") or "enterprise" in low or "commercial" in low:
                r["price_type"] = "enterprise_undisclosed"
                if not raw or low in ("none", "undisclosed"):
                    r["estimated_price_usd"] = "Enterprise / Quote"
            else:
                r["price_type"] = "rd_not_for_sale"
                if not raw or low in ("none", "undisclosed"):
                    r["estimated_price_usd"] = "Research / Not for sale"

    ROBOTS_PATH.write_text(json.dumps(robots, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    priced = [r for r in robots if isinstance(r.get("price_usd_min"), int)]
    types = Counter(r.get("price_type") for r in robots)
    print(f"robots.json: {len(robots)} total | {len(priced)} with numeric USD price")
    print("  by price_type:", dict(types))
    for r in priced:
        assert r["price_usd_min"] <= r["price_usd_max"], f"Reversed range on {r['id']}"
    print("  range sanity check: OK (0 reversed ranges)")


if __name__ == "__main__":
    main()
