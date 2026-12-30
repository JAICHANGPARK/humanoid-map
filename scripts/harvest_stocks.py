#!/usr/bin/env python3
"""Harvest live-verified public humanoid & robotics stock snapshots into data/stocks.json.

Sources live quotes and 1-year monthly close series directly from the Yahoo Finance
public chart endpoint (no fabricated prices). Skips any ticker that fails verification
and prints a full country & failure report.
"""

from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "data" / "stocks.json"

# (ticker, company, country_code, city, lat, lng, sector, humanoid_role)
STOCK_UNIVERSE: list[tuple[str, str, str, str, float, float, str, str]] = [
    # --- United States (US) ---
    ("TSLA", "Tesla", "US", "Austin", 30.2672, -97.7431, "humanoid_oem", "Optimus Gen 2 / Gen 3 bipedal humanoid and EV actuator vertical integration"),
    ("NVDA", "NVIDIA", "US", "Santa Clara", 37.3541, -121.9552, "ai_compute", "Isaac Lab, GR00T foundation models, Cosmos world models, and Jetson Thor compute"),
    ("AMD", "AMD", "US", "Santa Clara", 37.3541, -121.9552, "ai_compute", "Kria/Versal adaptive SoCs and embedded inference silicon for robot control"),
    ("QCOM", "Qualcomm", "US", "San Diego", 32.7157, -117.1611, "ai_compute", "Dragonwing / Robotics RB3 edge AI and wireless modules"),
    ("ADI", "Analog Devices", "US", "Wilmington", 42.5465, -71.1737, "sensors_lidar", "IMUs, precision motor-control ICs, and industrial Ethernet connectivity"),
    ("TXN", "Texas Instruments", "US", "Dallas", 32.7767, -96.7970, "ai_compute", "Real-time motor-drive MCUs, gate drivers, and power-management ICs"),
    ("ISRG", "Intuitive Surgical", "US", "Sunnyvale", 37.3688, -122.0363, "industrial_robotics", "Surgical teleoperation robotics leader (da Vinci ecosystem)"),
    ("SYM", "Symbotic", "US", "Wilmington", 42.5465, -71.1737, "industrial_robotics", "AI-powered autonomous warehouse mobile robotics systems"),
    ("TER", "Teradyne", "US", "North Reading", 42.5751, -71.0789, "industrial_robotics", "Owner of Universal Robots (cobots) and MiR (AMRs)"),
    ("ROK", "Rockwell Automation", "US", "Milwaukee", 43.0389, -87.9065, "industrial_robotics", "Industrial automation, PLC safety, and factory cell orchestration"),
    ("NOVT", "Novanta", "US", "Bedford", 42.4906, -71.2761, "actuators_bom", "Parent of Celera Motion frameless motors and ATI F/T sensors"),
    ("RRX", "Regal Rexnord", "US", "Milwaukee", 43.0389, -87.9065, "actuators_bom", "Parent of Kollmorgen frameless servo motors and precision motion drives"),
    ("OUST", "Ouster", "US", "San Francisco", 37.7749, -122.4194, "sensors_lidar", "Digital 3D LiDAR sensors for mobile and legged robot perception"),
    ("APH", "Amphenol", "US", "Wallingford", 41.4570, -72.8231, "actuators_bom", "High-reliability interconnects, harnesses, and sensor assemblies"),
    ("TEL", "TE Connectivity", "US", "Berwyn", 40.0446, -75.4396, "actuators_bom", "High-flex robotic cabling, encoders, and industrial connectors"),
    ("BOTZ", "Global X Robotics & AI ETF", "US", "New York", 40.7128, -74.0060, "robotics_etf", "Global robotics, industrial automation, and embodied AI equity ETF"),
    ("ROBO", "ROBO Global Robotics & Automation ETF", "US", "New York", 40.7128, -74.0060, "robotics_etf", "Equal-weighted global robotics and automation index ETF"),
    ("ROBT", "First Trust Nasdaq AI & Robotics ETF", "US", "Wheaton", 41.8661, -88.1070, "robotics_etf", "Nasdaq CTA Artificial Intelligence and Robotics Index ETF"),
    ("KOID", "KraneShares Global Humanoid & Embodied Intel ETF", "US", "New York", 40.7128, -74.0060, "robotics_etf", "Pure-play global humanoid robotics and embodied intelligence ETF"),

    # --- China (CN) ---
    ("9880.HK", "UBTECH Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "humanoid_oem", "Walker S1 / S2 industrial humanoids deployed across EV assembly lines"),
    ("2432.HK", "Dobot", "CN", "Shenzhen", 22.5431, 114.0579, "humanoid_oem", "Collaborative robots and Atom full-size embodied humanoid"),
    ("XPEV", "XPeng", "CN", "Guangzhou", 23.1291, 113.2644, "humanoid_oem", "XPeng IRON 76-DOF humanoid program and autonomous EV silicon"),
    ("1810.HK", "Xiaomi", "CN", "Beijing", 39.9042, 116.4074, "humanoid_oem", "CyberOne humanoid, CyberDog quadruped, and smart-factory robotics"),
    ("1211.HK", "BYD", "CN", "Shenzhen", 22.5431, 114.0579, "humanoid_oem", "EV giant investing in humanoid pilots and factory automation"),
    ("2238.HK", "GAC Group", "CN", "Guangzhou", 23.1291, 113.2644, "humanoid_oem", "GoMate wheeled-bipedal industrial humanoid developer"),
    ("688017.SS", "Leaderdrive", "CN", "Suzhou", 31.2990, 120.5853, "actuators_bom", "Harmonic reducers and integrated rotary joint modules"),
    ("002472.SZ", "Shuanghuan Driveline", "CN", "Hangzhou", 30.2741, 120.1551, "actuators_bom", "High-precision RV reducers and EV gears"),
    ("002050.SZ", "Sanhua Intelligent Controls", "CN", "Hangzhou", 30.2741, 120.1551, "actuators_bom", "Mechatronic linear and rotary actuator assemblies for humanoids"),
    ("601689.SS", "Tuopu Group", "CN", "Ningbo", 29.8683, 121.5440, "actuators_bom", "Linear actuators, rotary joints, and dexterous hand subsystems"),
    ("601100.SS", "Hengli Hydraulic", "CN", "Changzhou", 31.8112, 119.9741, "actuators_bom", "Planetary roller screws and precision linear drive components"),
    ("300580.SZ", "Best Precision", "CN", "Wuxi", 31.4912, 120.3119, "actuators_bom", "Precision ball screws and planetary roller-screw components"),
    ("603667.SS", "Wuzhou Xinchun", "CN", "Xinchang", 29.5000, 120.9036, "actuators_bom", "Bearings and planetary roller-screw forging components"),
    ("603728.SS", "Moons' Industries", "CN", "Shanghai", 31.2304, 121.4737, "actuators_bom", "Coreless/hollow-cup motors for dexterous humanoid hands"),
    ("003021.SZ", "Zhaowei Machinery", "CN", "Shenzhen", 22.5431, 114.0579, "actuators_bom", "Micro gearbox modules and multi-finger dexterous hand drives"),
    ("300124.SZ", "Inovance Technology", "CN", "Shenzhen", 22.5431, 114.0579, "actuators_bom", "Servo drives, frameless torque motors, and industrial controllers"),
    ("688160.SS", "Kinco Automation", "CN", "Shanghai", 31.2304, 121.4737, "actuators_bom", "Frameless torque motors and mobile/humanoid servo drives"),
    ("688322.SS", "Orbbec", "CN", "Shenzhen", 22.5431, 114.0579, "sensors_lidar", "3D depth cameras and stereo vision sensors for embodied AI"),
    ("HSAI", "Hesai Group", "CN", "Shanghai", 31.2304, 121.4737, "sensors_lidar", "Compact 3D LiDAR sensors for navigation and humanoids"),
    ("2498.HK", "RoboSense", "CN", "Shenzhen", 22.5431, 114.0579, "sensors_lidar", "Solid-state 3D LiDAR and robotic perception modules"),
    ("603662.SS", "Keli Sensing", "CN", "Ningbo", 29.8683, 121.5440, "sensors_lidar", "Six-axis force/torque sensors for wrists, ankles, and joints"),
    ("2533.HK", "Black Sesame Technologies", "CN", "Wuhan", 30.5928, 114.3055, "ai_compute", "Automotive and embodied-AI edge compute SoCs"),
    ("9660.HK", "Horizon Robotics", "CN", "Beijing", 39.9042, 116.4074, "ai_compute", "Parent of D-Robotics embodied-AI compute platform (RDK)"),
    ("300750.SZ", "CATL", "CN", "Ningde", 26.6656, 119.5479, "battery_power", "High-energy-density cylindrical and pouch cells for robotics"),
    ("300014.SZ", "EVE Energy", "CN", "Huizhou", 23.1118, 114.4162, "battery_power", "High-discharge-rate lithium battery cells for mobile robots"),

    # --- South Korea (KR) ---
    ("277810.KQ", "Rainbow Robotics", "KR", "Daejeon", 36.3504, 127.3845, "humanoid_oem", "HUBO bipedal humanoid, RB-Y1 wheeled humanoid, Samsung subsidiary"),
    ("454910.KS", "Doosan Robotics", "KR", "Seongnam", 37.4200, 127.1267, "industrial_robotics", "Collaborative robot arms and AI industrial manipulation"),
    ("108490.KQ", "ROBOTIS", "KR", "Seoul", 37.5665, 126.9780, "actuators_bom", "DYNAMIXEL smart actuators and AI Worker humanoid platform"),
    ("005380.KS", "Hyundai Motor", "KR", "Seoul", 37.5665, 126.9780, "humanoid_oem", "Owner of Boston Dynamics (Electric Atlas, Spot, Stretch)"),
    ("005930.KS", "Samsung Electronics", "KR", "Suwon", 37.2636, 127.0286, "humanoid_oem", "Largest shareholder of Rainbow Robotics and AI semiconductor leader"),
    ("066570.KS", "LG Electronics", "KR", "Seoul", 37.5665, 126.9780, "humanoid_oem", "CLOi service robots, Bear Robotics investor, K-Humanoid Alliance"),
    ("058610.KQ", "SPG", "KR", "Incheon", 37.4563, 126.7052, "actuators_bom", "Precision harmonic/SH reducers and industrial geared motors"),
    ("389500.KQ", "SBB Tech", "KR", "Gimpo", 37.6152, 126.7156, "actuators_bom", "Domestic precision harmonic reducers (ROBO-DRIVE)"),
    ("464080.KQ", "SOSLAB", "KR", "Gwangju", 35.1595, 126.8526, "sensors_lidar", "Solid-state 3D LiDAR sensors for robots and mobility"),
    ("056080.KQ", "Yujin Robot", "KR", "Incheon", 37.4563, 126.7052, "industrial_robotics", "Autonomous mobile robots (AMR) and LiDAR navigation"),
    ("373220.KS", "LG Energy Solution", "KR", "Seoul", 37.5665, 126.9780, "battery_power", "2170/4680 cylindrical battery cells for humanoids and EVs"),
    ("006400.KS", "Samsung SDI", "KR", "Yongin", 37.2411, 127.1776, "battery_power", "High-rate cylindrical cells for industrial and humanoid robots"),

    # --- Japan (JP) ---
    ("6324.T", "Harmonic Drive Systems", "JP", "Tokyo", 35.6762, 139.6503, "actuators_bom", "Global market leader in strain-wave (harmonic) gear reducers"),
    ("6268.T", "Nabtesco", "JP", "Tokyo", 35.6762, 139.6503, "actuators_bom", "Global leader in precision cycloidal (RV) gear reducers"),
    ("6481.T", "THK", "JP", "Tokyo", 35.6762, 139.6503, "actuators_bom", "LM guides, ball screws, and precision linear motion units"),
    ("6471.T", "NSK", "JP", "Tokyo", 35.6762, 139.6503, "actuators_bom", "Precision bearings and ball screws for robot joints"),
    ("6594.T", "Nidec", "JP", "Kyoto", 35.0116, 135.7681, "actuators_bom", "Brushless motors, reducers, and integrated actuator modules"),
    ("6302.T", "Sumitomo Heavy Industries", "JP", "Tokyo", 35.6762, 139.6503, "actuators_bom", "Precision gearboxes and motion-control drives"),
    ("6954.T", "Fanuc", "JP", "Oshino", 35.4586, 138.8364, "industrial_robotics", "CNC controllers and global industrial robot arms"),
    ("6506.T", "Yaskawa Electric", "JP", "Kitakyushu", 33.8835, 130.8752, "industrial_robotics", "MOTOMAN industrial robots and AC servo motors"),
    ("7012.T", "Kawasaki Heavy Industries", "JP", "Kobe", 34.6901, 135.1955, "humanoid_oem", "Kaleido 8 / Kaleido 9 full-size bipedal humanoid R&D"),
    ("6861.T", "Keyence", "JP", "Osaka", 34.6937, 135.5023, "sensors_lidar", "Industrial machine vision, 3D cameras, and laser sensors"),
    ("6758.T", "Sony Group", "JP", "Tokyo", 35.6762, 139.6503, "sensors_lidar", "DepthSense ToF sensors, CMOS vision, and legacy QRIO R&D"),
    ("7267.T", "Honda Motor", "JP", "Tokyo", 35.6762, 139.6503, "humanoid_oem", "ASIMO legacy and ongoing Avatar/humanoid robotics research"),
    ("7203.T", "Toyota Motor", "JP", "Toyota", 35.0825, 137.1562, "humanoid_oem", "Toyota Research Institute (TRI) Punyo / T-HR3 and LBMs"),
    ("6752.T", "Panasonic Holdings", "JP", "Kadoma", 34.7392, 135.5861, "battery_power", "High-energy cylindrical lithium-ion cells for mobility/robots"),

    # --- Taiwan (TW) ---
    ("2330.TW", "TSMC", "TW", "Hsinchu", 24.8138, 120.9675, "ai_compute", "Leading-edge foundry fabricating AI robotics accelerators"),
    ("2308.TW", "Delta Electronics", "TW", "Taipei", 25.0330, 121.5654, "actuators_bom", "Servo motors, power electronics, and robot joint modules"),
    ("2049.TW", "HIWIN Technologies", "TW", "Taichung", 24.1477, 120.6736, "actuators_bom", "Ball screws, linear guideways, and harmonic reducers"),
    ("2317.TW", "Hon Hai (Foxconn)", "TW", "New Taipei", 25.0120, 121.4657, "industrial_robotics", "AI server/robotics contract manufacturing and smart-factory pilots"),

    # --- Germany (DE) ---
    ("SIE.DE", "Siemens", "DE", "Munich", 48.1351, 11.5820, "industrial_robotics", "Industrial digital twins, PLCs, and factory automation"),
    ("IFX.DE", "Infineon Technologies", "DE", "Neubiberg", 48.0764, 11.6746, "ai_compute", "Power semiconductors, MCUs, and motor-control chips"),
    ("SHA0.DE", "Schaeffler", "DE", "Herzogenaurach", 49.5700, 10.8800, "actuators_bom", "Precision bearings, planetary roller screws, and actuators"),

    # --- Switzerland (CH) ---
    ("ABBN.SW", "ABB", "CH", "Zurich", 47.3769, 8.5417, "industrial_robotics", "Global industrial robotics, cobots, and motion-control drives"),
    ("STM", "STMicroelectronics", "CH", "Geneva", 46.2044, 6.1432, "ai_compute", "IMUs, MEMS sensors, motor-driver ICs, and STM32 MCUs"),

    # --- Sweden (SE) ---
    ("SKF-B.ST", "SKF Group", "SE", "Gothenburg", 57.7089, 11.9746, "actuators_bom", "Precision bearings and roller-screw manufacturing heritage"),
    ("HEXA-B.ST", "Hexagon AB", "SE", "Stockholm", 59.3293, 18.0686, "sensors_lidar", "3D metrology, reality capture, and AEON humanoid program"),

    # --- United Kingdom (GB) ---
    ("ARM", "Arm Holdings", "GB", "Cambridge", 52.2053, 0.1218, "ai_compute", "CPU architectures powering embedded robotics and edge AI"),
    ("RSW.L", "Renishaw", "GB", "Wotton-under-Edge", 51.6373, -2.3504, "sensors_lidar", "High-precision optical/magnetic position encoders for robot joints"),

    # --- France (FR) ---
    ("SU.PA", "Schneider Electric", "FR", "Rueil-Malmaison", 48.8765, 2.1816, "industrial_robotics", "Industrial automation, drives, and smart-factory control"),

    # --- Canada (CA) ---
    ("ATS.TO", "ATS Corporation", "CA", "Cambridge", 43.3616, -80.3144, "industrial_robotics", "Custom robotic automation lines and manufacturing integration"),
]


def slug_id(ticker: str) -> str:
    return "stk-" + ticker.lower().replace(".", "-").replace("_", "-")


def fetch_ticker(item: tuple[str, str, str, str, float, float, str, str]) -> dict[str, Any] | None:
    ticker, company, cc, city, lat, lng, sector, role = item
    encoded = urllib.parse.quote(ticker)
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{encoded}?range=1y&interval=1mo"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    last_err = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                if resp.status != 200:
                    raise RuntimeError(f"HTTP {resp.status}")
                payload = json.loads(resp.read().decode("utf-8"))
            results = (payload.get("chart") or {}).get("result") or []
            if not results:
                raise RuntimeError("Empty chart result")
            res = results[0]
            meta = res.get("meta") or {}
            price = meta.get("regularMarketPrice")
            if price is None or float(price) <= 0:
                raise RuntimeError(f"Invalid price: {price}")
            price = round(float(price), 2)
            quotes = ((res.get("indicators") or {}).get("quote") or [{}])[0]
            raw_closes = [c for c in (quotes.get("close") or []) if c is not None and float(c) > 0]
            spark = [round(float(c), 2) for c in raw_closes]
            if spark:
                first_close = spark[0]
                return_1y_pct = round(((price - first_close) / first_close) * 100.0, 2) if first_close > 0 else None
            else:
                prev_close = meta.get("chartPreviousClose")
                return_1y_pct = (
                    round(((price - float(prev_close)) / float(prev_close)) * 100.0, 2)
                    if prev_close and float(prev_close) > 0
                    else None
                )
            mkt_ts = meta.get("regularMarketTime")
            if mkt_ts:
                price_as_of = datetime.fromtimestamp(int(mkt_ts), tz=timezone.utc).strftime("%Y-%m-%d")
            else:
                price_as_of = datetime.now(tz=timezone.utc).strftime("%Y-%m-%d")

            high_52w = meta.get("fiftyTwoWeekHigh")
            low_52w = meta.get("fiftyTwoWeekLow")
            exchange = meta.get("exchangeName") or meta.get("fullExchangeName") or ""
            currency = meta.get("currency") or "USD"

            return {
                "id": slug_id(ticker),
                "ticker": ticker,
                "company": company,
                "country_code": cc,
                "city": city,
                "lat": lat,
                "lng": lng,
                "exchange": str(exchange),
                "currency": str(currency),
                "sector": sector,
                "humanoid_role": role,
                "price": price,
                "return_1y_pct": return_1y_pct,
                "high_52w": round(float(high_52w), 2) if high_52w is not None else None,
                "low_52w": round(float(low_52w), 2) if low_52w is not None else None,
                "sparkline_1y": spark,
                "price_as_of": price_as_of,
                "yahoo_url": f"https://finance.yahoo.com/quote/{encoded}/",
                "source_name": "Yahoo Finance",
            }
        except Exception as exc:
            last_err = str(exc)
            time.sleep(0.5 * (attempt + 1))
    print(f"  [SKIP] {ticker} ({company}): {last_err}")
    return None


def main() -> None:
    print(f"Fetching {len(STOCK_UNIVERSE)} global humanoid & robotics tickers from Yahoo Finance...")
    records: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(fetch_ticker, item): item[0] for item in STOCK_UNIVERSE}
        for fut in as_completed(futs):
            rec = fut.result()
            if rec is not None:
                records.append(rec)

    # Sort deterministically by country_code, sector, ticker
    records.sort(key=lambda r: (r["country_code"], r["sector"], r["ticker"]))

    # Verify zero em dashes
    raw_json = json.dumps(records, ensure_ascii=False, indent=2) + "\n"
    if "\u2014" in raw_json:
        raise ValueError("Unexpected em dash in stocks.json output")

    OUT_PATH.write_text(raw_json, encoding="utf-8")
    by_cc = Counter(r["country_code"] for r in records)
    by_sec = Counter(r["sector"] for r in records)
    print(f"Saved {len(records)} / {len(STOCK_UNIVERSE)} live-verified stocks to {OUT_PATH}")
    print("  by country:", dict(sorted(by_cc.items())))
    print("  by sector :", dict(sorted(by_sec.items())))


if __name__ == "__main__":
    main()
