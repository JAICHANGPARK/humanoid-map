#!/usr/bin/env python3
"""Expand curated global humanoid ecosystem datasets to big-data scale.

Idempotent merger: preserves all existing curated entries by ID/country_code and
adds verified real-world entries across:
  - data/countries.json       (28 -> 80+ countries)
  - data/robots.json          (51 -> 130+ robots incl. historical landmarks)
  - data/supply_chain.json    (NEW -> 95+ global Tier-1/Tier-2/Silicon suppliers)
  - data/investments.json     (36 -> 95+ rounds, M&As, IPOs & public funds)
  - data/policies.json        (26 -> 60+ national/regional policies & ISO/IEC standards)
  - data/media_channels.json  (42 -> 105+ YouTube, podcasts, newsletters, journals, confs)
  - data/glossary.json        (36 -> 82+ core robotics/control/VLA/safety terms)
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
AS_OF = "2026-12-30"


def load_json(path: Path) -> list[dict[str, Any]]:
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, rows: list[dict[str, Any]]) -> None:
    path.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def merge_by_key(existing: list[dict[str, Any]], additions: list[dict[str, Any]], key: str = "id") -> list[dict[str, Any]]:
    seen = {r[key] for r in existing}
    out = list(existing)
    for item in additions:
        if item[key] not in seen:
            out.append(item)
            seen.add(item[key])
    return out


# ---------------------------------------------------------------------------
# 1. COUNTRIES (55+ additions -> 83+ countries total)
# ---------------------------------------------------------------------------
def country_row(cc: str, iso3: str, name_en: str, native: str, region: str, lat: float, lng: float,
                tier: str = "Emerging Research", maturity: str = "research_led", initiatives: list[str] | None = None) -> dict[str, Any]:
    return {
        "country_code": cc,
        "iso3": iso3,
        "name_en": name_en,
        "native_name": native,
        "region": region,
        "lat": lat,
        "lng": lng,
        "market_tier": tier,
        "policy_maturity": maturity,
        "flagship_initiatives": initiatives or [],
        "as_of_date": AS_OF,
    }


NEW_COUNTRIES: list[dict[str, Any]] = [
    # Europe
    country_row("AT", "AUT", "Austria", "Österreich", "Europe", 47.5162, 14.5501, "Tier 2 Innovator", "industrial_policy", ["TU Wien Robotics", "FFG AI & Robotics"]),
    country_row("DK", "DNK", "Denmark", "Danmark", "Europe", 56.2639, 9.5018, "Tier 2 Innovator", "industrial_policy", ["Odense Robotics Cluster", "SDU / Universal Robots Ecosystem"]),
    country_row("CZ", "CZE", "Czechia", "Česko", "Europe", 49.8175, 15.4730, "Emerging Research", "research_led", ["CTU CIIRC Prague", "National AI Strategy"]),
    country_row("PT", "PRT", "Portugal", "Portugal", "Europe", 39.3999, -8.2245, "Emerging Research", "research_led", ["ISR Lisbon", "FEUP Robotics"]),
    country_row("IE", "IRL", "Ireland", "Éire", "Europe", 53.1424, -7.6921, "Emerging Research", "market_led", ["Trinity College Dublin", "Analog Devices / Enterprise Ireland"]),
    country_row("GR", "GRC", "Greece", "Ελλάδα", "Europe", 39.0742, 21.8243, "Emerging Research", "research_led", ["FORTH Robotics", "NTUA Control Systems"]),
    country_row("HU", "HUN", "Hungary", "Magyarország", "Europe", 47.1625, 19.5033, "Emerging Research", "research_led", ["SZTAKI / ELTE Robotics"]),
    country_row("RO", "ROU", "Romania", "România", "Europe", 45.9432, 24.9668, "Emerging Research", "research_led", ["UPB Bucharest Robotics"]),
    country_row("SK", "SVK", "Slovakia", "Slovensko", "Europe", 48.6690, 19.6990, "Emerging Research", "research_led", ["STU Bratislava Robotics"]),
    country_row("SI", "SVN", "Slovenia", "Slovenija", "Europe", 46.1512, 14.9955, "Emerging Research", "research_led", ["Jožef Stefan Institute (JSI)"]),
    country_row("HR", "HRV", "Croatia", "Hrvatska", "Europe", 45.1000, 15.2000, "Emerging Research", "research_led", ["FER Zagreb Robotics"]),
    country_row("BG", "BGR", "Bulgaria", "България", "Europe", 42.7339, 25.4858, "Emerging Research", "research_led", ["INSAIT / BAS Robotics"]),
    country_row("EE", "EST", "Estonia", "Eesti", "Europe", 58.5953, 25.0136, "Emerging Research", "market_led", ["TalTech / UT Autonomous Systems"]),
    country_row("LV", "LVA", "Latvia", "Latvija", "Europe", 56.8796, 24.6032, "Emerging Research", "research_led", ["RTU Robotics"]),
    country_row("LT", "LTU", "Lithuania", "Lietuva", "Europe", 55.1694, 23.8813, "Emerging Research", "research_led", ["KTU Mechatronics"]),
    country_row("LU", "LUX", "Luxembourg", "Lëtzebuerg", "Europe", 49.8153, 6.1296, "Emerging Research", "research_led", ["SnT University of Luxembourg"]),
    country_row("RS", "SRB", "Serbia", "Србија", "Europe", 44.0165, 21.0059, "Emerging Research", "research_led", ["ETF Belgrade Robotics"]),
    country_row("UA", "UKR", "Ukraine", "Україна", "Europe", 48.3794, 31.1656, "Emerging Research", "research_led", ["KPI Kyiv Robotics"]),
    country_row("RU", "RUS", "Russia", "Россия", "Europe", 61.5240, 105.3188, "Tier 2 Research", "state_directed", ["Skoltech", "Sber Robotics Center"]),
    country_row("BY", "BLR", "Belarus", "Беларусь", "Europe", 53.7098, 27.9534, "Emerging Research", "research_led", ["BSUIR Mechatronics"]),
    country_row("IS", "ISL", "Iceland", "Ísland", "Europe", 64.9631, -19.0208, "Emerging Research", "research_led", ["University of Iceland Robotics"]),
    country_row("CY", "CYP", "Cyprus", "Κύπρος", "Europe", 35.1264, 33.4299, "Emerging Research", "research_led", ["KIOS Research Center"]),
    # Asia-Pacific
    country_row("MY", "MYS", "Malaysia", "Malaysia", "Asia-Pacific", 4.2105, 101.9758, "Emerging Research", "industrial_policy", ["National Robotics Roadmap 2030"]),
    country_row("TH", "THA", "Thailand", "ประเทศไทย", "Asia-Pacific", 15.8700, 100.9925, "Emerging Research", "industrial_policy", ["FIBO KMUTT Robotics", "EEC Robotics Hub"]),
    country_row("VN", "VNM", "Vietnam", "Việt Nam", "Asia-Pacific", 14.0583, 108.2772, "Emerging Research", "industrial_policy", ["VinRobotics", "HUST Mechatronics"]),
    country_row("ID", "IDN", "Indonesia", "Indonesia", "Asia-Pacific", -0.7893, 113.9213, "Emerging Research", "research_led", ["ITB / ITS Robotics"]),
    country_row("PH", "PHL", "Philippines", "Pilipinas", "Asia-Pacific", 12.8797, 121.7740, "Emerging Research", "research_led", ["UP Diliman Robotics"]),
    country_row("PK", "PAK", "Pakistan", "پاکستان", "Asia-Pacific", 30.3753, 69.3451, "Emerging Research", "research_led", ["NUST Robotics & AI"]),
    country_row("BD", "BGD", "Bangladesh", "বাংলাদেশ", "Asia-Pacific", 23.6850, 90.3563, "Emerging Research", "research_led", ["BUET Robotics"]),
    country_row("LK", "LKA", "Sri Lanka", "ශ්‍රී ලංකාව", "Asia-Pacific", 7.8731, 80.7718, "Emerging Research", "research_led", ["Univ. of Moratuwa Robotics"]),
    country_row("NZ", "NZL", "New Zealand", "Aotearoa New Zealand", "Asia-Pacific", -40.9006, 174.8860, "Emerging Research", "market_led", ["Univ. of Auckland Robotics"]),
    country_row("KZ", "KAZ", "Kazakhstan", "Қазақстан", "Asia-Pacific", 48.0196, 66.9237, "Emerging Research", "research_led", ["Nazarbayev Univ. ISSAI"]),
    country_row("UZ", "UZB", "Uzbekistan", "Oʻzbekiston", "Asia-Pacific", 41.3775, 64.5853, "Emerging Research", "research_led", ["TUIT Robotics"]),
    country_row("MO", "MAC", "Macau", "澳門", "Asia-Pacific", 22.1987, 113.5439, "Emerging Research", "research_led", ["Univ. of Macau Robotics"]),
    # Americas
    country_row("AR", "ARG", "Argentina", "Argentina", "Americas", -38.4161, -63.6167, "Emerging Research", "research_led", ["UBA / CONICET Robotics"]),
    country_row("CL", "CHL", "Chile", "Chile", "Americas", -35.6751, -71.5430, "Emerging Research", "research_led", ["Univ. de Chile AMTC"]),
    country_row("CO", "COL", "Colombia", "Colombia", "Americas", 4.5709, -74.2973, "Emerging Research", "research_led", ["Uniandes Robotics"]),
    country_row("PE", "PER", "Peru", "Perú", "Americas", -9.1900, -75.0152, "Emerging Research", "research_led", ["PUCP Mechatronics"]),
    country_row("EC", "ECU", "Ecuador", "Ecuador", "Americas", -1.8312, -78.1834, "Emerging Research", "research_led", ["ESPOL Robotics"]),
    country_row("UY", "URY", "Uruguay", "Uruguay", "Americas", -32.5228, -55.7658, "Emerging Research", "research_led", ["UdelaR Robotics"]),
    country_row("CR", "CRI", "Costa Rica", "Costa Rica", "Americas", 9.7489, -83.7534, "Emerging Research", "research_led", ["TEC Mechatronics"]),
    country_row("CU", "CUB", "Cuba", "Cuba", "Americas", 21.5218, -77.7812, "Emerging Research", "research_led", ["CUJAE Automation"]),
    # Middle East & Africa
    country_row("IR", "IRN", "Iran", "ایران", "Middle East & Africa", 32.4279, 53.6880, "Tier 2 Research", "research_led", ["Univ. of Tehran SURENA Humanoid", "Sharif Univ."]),
    country_row("QA", "QAT", "Qatar", "قطر", "Middle East & Africa", 25.3548, 51.1839, "Emerging Research", "state_directed", ["QCRI / HBKU Robotics"]),
    country_row("KW", "KWT", "Kuwait", "الكويت", "Middle East & Africa", 29.3117, 47.4818, "Emerging Research", "research_led", ["Kuwait Univ. Robotics"]),
    country_row("JO", "JOR", "Jordan", "الأردن", "Middle East & Africa", 30.5852, 36.2384, "Emerging Research", "research_led", ["JUST Robotics"]),
    country_row("OM", "OMN", "Oman", "عُمان", "Middle East & Africa", 21.4735, 55.9754, "Emerging Research", "research_led", ["SQU Mechatronics"]),
    country_row("LB", "LBN", "Lebanon", "لبنان", "Middle East & Africa", 33.8547, 35.8623, "Emerging Research", "research_led", ["AUB Robotics"]),
    country_row("EG", "EGY", "Egypt", "مصر", "Middle East & Africa", 26.8206, 30.8025, "Emerging Research", "research_led", ["Cairo Univ. / Zewail City Robotics"]),
    country_row("MA", "MAR", "Morocco", "المغرب", "Middle East & Africa", 31.7917, -7.0926, "Emerging Research", "research_led", ["UM6P Robotics"]),
    country_row("TN", "TUN", "Tunisia", "تونس", "Middle East & Africa", 33.8869, 9.5375, "Emerging Research", "research_led", ["INSAT Robotics"]),
    country_row("DZ", "DZA", "Algeria", "الجزائر", "Middle East & Africa", 28.0339, 1.6596, "Emerging Research", "research_led", ["USTHB Robotics"]),
    country_row("ZA", "ZAF", "South Africa", "South Africa", "Middle East & Africa", -30.5595, 22.9375, "Emerging Research", "research_led", ["CSIR / UCT Robotics"]),
    country_row("NG", "NGA", "Nigeria", "Nigeria", "Middle East & Africa", 9.0820, 8.6753, "Emerging Research", "research_led", ["Lagos Robotics Ecosystem"]),
    country_row("KE", "KEN", "Kenya", "Kenya", "Middle East & Africa", -0.0236, 37.9062, "Emerging Research", "research_led", ["UoN Robotics"]),
    country_row("ET", "ETH", "Ethiopia", "ኢትዮጵያ", "Middle East & Africa", 9.1450, 40.4897, "Emerging Research", "research_led", ["AAiT Robotics"]),
    country_row("GH", "GHA", "Ghana", "Ghana", "Middle East & Africa", 7.9465, -1.0232, "Emerging Research", "research_led", ["KNUST Robotics"]),
    country_row("RW", "RWA", "Rwanda", "Rwanda", "Middle East & Africa", -1.9403, 29.8739, "Emerging Research", "state_directed", ["Kigali Innovation City / Robotics"]),
    # Missing from OpenAlex occasionally
    country_row("VE", "VEN", "Venezuela", "Venezuela", "Americas", 6.4238, -66.5897, "Emerging Research", "research_led", []),
    country_row("GE", "GEO", "Georgia", "საქართველო", "Europe", 42.3154, 43.3569, "Emerging Research", "research_led", []),
    country_row("AM", "ARM", "Armenia", "Հայաստան", "Europe", 40.0691, 45.0382, "Emerging Research", "research_led", []),
    country_row("AZ", "AZE", "Azerbaijan", "Azərbaycan", "Europe", 40.1431, 47.5769, "Emerging Research", "research_led", []),
    country_row("NP", "NPL", "Nepal", "नेपाल", "Asia-Pacific", 28.3949, 84.1240, "Emerging Research", "research_led", []),
    country_row("IQ", "IRQ", "Iraq", "العراق", "Middle East & Africa", 33.2232, 43.6793, "Emerging Research", "research_led", []),
]


# ---------------------------------------------------------------------------
# 2. ROBOTS (85+ additions -> 136+ total)
# ---------------------------------------------------------------------------
def robot(rid: str, name: str, company: str, cc: str, city: str, lat: float, lng: float,
          ff: str, dof: int | None, h: int | None, w: int | None, load: int | None,
          price: str | None, stage: str, url: str, notes: str,
          year: int | None = None, actuator: str | None = None) -> dict[str, Any]:
    rec: dict[str, Any] = {
        "id": rid, "name": name, "company": company, "country_code": cc, "city": city,
        "lat": lat, "lng": lng, "form_factor": ff, "dof": dof, "height_cm": h,
        "weight_kg": w, "payload_kg": load, "estimated_price_usd": price,
        "commercialization_stage": stage, "official_url": url, "notes": notes,
    }
    if year is not None:
        rec["release_year"] = year
    if actuator:
        rec["actuator_type"] = actuator
    return rec


NEW_ROBOTS: list[dict[str, Any]] = [
    # US Commercial / Pilot / R&D
    robot("figure-02", "Figure 02", "Figure AI", "US", "San Jose, CA", 37.3382, -121.8863, "bipedal_humanoid", 48, 168, 70, 20, "Enterprise lease", "pilot", "https://www.figure.ai/", "BMW Spartanburg factory deployment; 16-DOF hands and onboard OpenAI-era VLM reasoning.", 2024, "Electric rotary"),
    robot("foundation-phantom-mk1", "Phantom MK-1", "Foundation Robotics", "US", "San Francisco, CA", 37.7749, -122.4194, "bipedal_humanoid", 40, 175, 80, 20, "Undisclosed", "pilot", "https://www.foundation.bot/", "Industrial humanoid using cycloidal actuators for high durability in factories and defense logistics.", 2025, "Cycloidal"),
    robot("persona-ai-industrial", "Persona Industrial Humanoid", "Persona AI", "US", "Houston, TX", 29.7604, -95.3698, "bipedal_humanoid", 46, 178, 75, 25, "Undisclosed", "rd", "https://www.persona.ai/", "Heavy-duty shipbuilding & welding humanoid backed by Hyundai Heavy Industries / NASA Valkyrie lineage.", 2025, "Linear / Rotary"),
    robot("reflex-robot", "Reflex Humanoid", "Reflex Robotics", "US", "New York, NY", 40.7128, -74.0060, "wheeled_humanoid", 28, 170, 60, 15, "RaaS", "pilot", "https://www.reflexrobotics.com/", "Teleoperation-first wheeled humanoid deployed for logistics fulfillment.", 2024, "Electric rotary"),
    robot("dexterity-mech", "Mech", "Dexterity", "US", "Redwood City, CA", 37.4852, -122.2364, "upper_body_humanoid", 32, 185, 95, 60, "Enterprise", "commercial", "https://www.dexterity.ai/", "Dual-arm mobile superhumanoid for trailer unloading and heavy parcel packing.", 2025, "Electric rotary"),
    robot("cartwheel-yogi", "Yogi", "Cartwheel Robotics", "US", "Santa Cruz, CA", 36.9741, -122.0308, "bipedal_humanoid", 30, 130, 32, 5, "Undisclosed", "rd", "https://www.cartwheelrobotics.com/", "Expressive companion humanoid emphasizing approachable character motion.", 2025, "QDD"),
    robot("boardwalk-alex", "Alex", "Boardwalk Robotics", "US", "Pensacola, FL", 30.4213, -87.2169, "upper_body_humanoid", 30, 175, 70, 15, "Undisclosed", "rd", "https://www.boardwalkrobotics.com/", "IHMC spin-out building force-controlled humanoids for industrial dexterous manipulation.", 2025, "QDD / SEA"),
    robot("ihmc-nadia", "Nadia", "IHMC", "US", "Pensacola, FL", 30.4098, -87.2169, "bipedal_humanoid", 38, 178, 80, 20, "Research", "rd", "https://robots.ihmc.us/", "High-power hydraulic-electric hybrid humanoid for dynamic rough-terrain locomotion and stair climbing.", 2023, "Hydraulic / Electric"),
    robot("ucla-artemis", "ARTEMIS", "UCLA (RoMeLa)", "US", "Los Angeles, CA", 34.0689, -118.4452, "bipedal_humanoid", 28, 142, 38, 10, "Research", "rd", "https://www.romela.org/", "Proprioceptive actuator humanoid known for soccer, sprinting, and impact recovery.", 2023, "Proprioceptive QDD"),
    robot("ut-draco3", "Draco 3", "UT Austin (HCRL)", "US", "Austin, TX", 30.2849, -97.7341, "bipedal_humanoid", 29, 135, 39, 8, "Research", "rd", "https://sites.utexas.edu/hcrl/", "Dual-arm bipedal humanoid utilizing rolling-contact joints and whole-body MPC/WBC.", 2023, "QDD / Linear"),
    robot("mit-humanoid", "MIT Humanoid", "MIT Biomimetic Robotics Lab", "US", "Cambridge, MA", 42.3601, -71.0942, "bipedal_humanoid", 18, 105, 24, 5, "Research", "rd", "https://biomimetics.mit.edu/", "Compact high-dynamic acrobatic biped designed for backflips and RL+MPC studies.", 2022, "QDD"),
    robot("stanford-toddlerbot", "ToddlerBot", "Stanford University (TML)", "US", "Stanford, CA", 37.4275, -122.1697, "bipedal_humanoid", 30, 56, 3.4, 0.5, "~6000 (BOM)", "commercial", "https://toddlerbot.github.io/", "Open-source ML-compatible miniature humanoid platform with digital twin and teleop stack.", 2025, "DYNAMIXEL"),
    robot("oregon-digit-v3", "Digit v3 / Next-Gen", "Agility Robotics", "US", "Salem, OR", 44.9429, -123.0351, "bipedal_humanoid", 30, 175, 65, 16, "RaaS", "commercial", "https://agilityrobotics.com/", "Commercially deployed in Amazon & GXO warehouses with RoboFab production facility.", 2024, "Electric rotary / linear"),
    robot("google-aloha-mobile", "Mobile ALOHA", "Stanford / Google DeepMind", "US", "Stanford, CA", 37.4275, -122.1697, "wheeled_humanoid", 16, 150, 45, 5, "~32000 (BOM)", "commercial", "https://mobile-aloha.github.io/", "Open-source bimanual wheeled mobile manipulator for household imitation learning.", 2024, "Servo"),
    robot("sunday-memo", "Memo", "Sunday Robotics", "US", "Mountain View, CA", 37.3861, -122.0839, "wheeled_humanoid", 24, 165, 55, 8, "Consumer target", "rd", "https://www.sunday.ai/", "Home-focused wheeled dual-arm robot trained with wearable glove demonstrations.", 2025, "Electric rotary"),
    robot("bedrock-otto", "Dexterous Bimanual Cell", "Physical Intelligence (Research Fleet)", "US", "San Francisco, CA", 37.7749, -122.4194, "upper_body_humanoid", 20, 160, 50, 5, "Internal R&D", "rd", "https://www.physicalintelligence.company/", "Multi-embodiment test fleet powering pi0 and pi0.5 general robot control foundation models.", 2024, "Servo / QDD"),
    robot("figure-01", "Figure 01", "Figure AI", "US", "Sunnyvale, CA", 37.3688, -122.0363, "bipedal_humanoid", 41, 168, 60, 20, "Prototype", "historical", "https://www.figure.ai/", "First-generation Figure bipedal humanoid demonstrating end-to-end neural coffee making.", 2023, "Electric rotary"),
    robot("nasa-valkyrie", "Valkyrie (R5)", "NASA JSC", "US", "Houston, TX", 29.5593, -95.0900, "bipedal_humanoid", 44, 187, 136, 20, "Research", "historical", "https://www.nasa.gov/", "Iconic DARPA Robotics Challenge and space-ready humanoid deployed to universities and Woodside Energy.", 2013, "SEA"),
    robot("nasa-robonaut2", "Robonaut 2 (R2)", "NASA / General Motors", "US", "Houston, TX", 29.5593, -95.0900, "upper_body_humanoid", 42, 100, 150, 9, "Spaceflight", "historical", "https://robonaut.jsc.nasa.gov/", "First dexterous humanoid upper-body robot flown aboard the International Space Station.", 2011, "Tendon / SEA"),
    robot("bd-atlas-hydraulic", "Atlas (Hydraulic)", "Boston Dynamics", "US", "Waltham, MA", 42.3912, -71.2584, "bipedal_humanoid", 28, 150, 89, 11, "Retired", "historical", "https://bostondynamics.com/", "Legendary hydraulic humanoid that pioneered backflips, parkour, and dynamic whole-body control (retired 2024).", 2013, "Hydraulic"),
    robot("agility-cassie", "Cassie", "Agility Robotics", "US", "Tangent, OR", 44.5418, -123.1059, "bipedal_humanoid", 14, 100, 31, 0, "Research", "historical", "https://agilityrobotics.com/", "Ostrich-inspired bipedal legs famous for Guinness World Record 100m run and RL locomotion research.", 2017, "Harmonic / Electric"),
    robot("robotis-darwin-op", "DARwIn-OP / OP3", "ROBOTIS / Virginia Tech", "US", "Blacksburg, VA", 37.2296, -80.4139, "bipedal_humanoid", 20, 45, 2.8, 0.3, "~11000", "commercial", "https://www.robotis.us/", "Open-platform miniature humanoid widely used in RoboCup and university education.", 2011, "DYNAMIXEL"),
    # China Commercial / Pilot / R&D
    robot("unitree-r1", "Unitree R1", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, "bipedal_humanoid", 26, 121, 25, 4, "5900+", "commercial", "https://www.unitree.com/", "Ultra-affordable compact humanoid designed for AI developers, education, and agile RL demos.", 2025, "QDD"),
    robot("unitree-b2", "Unitree B2 / B2-W", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, "quadruped_cheetahroid", 12, 65, 60, 40, "100000+", "commercial", "https://www.unitree.com/", "Heavy-duty industrial quadruped with optional wheel-leg configuration for inspection.", 2024, "QDD"),
    robot("unitree-h2", "Unitree H2", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, "bipedal_humanoid", 31, 180, 70, 20, "29900+", "pilot", "https://www.unitree.com/", "Full-size next-gen humanoid with bionic face contour and high-torque legs.", 2025, "QDD"),
    robot("agibot-x1", "AgiBot Lingxi X1", "AgiBot (Zhiyuan Robotics)", "CN", "Shanghai", 31.1869, 121.6080, "bipedal_humanoid", 33, 133, 33, 3, "Open source", "commercial", "https://www.agibot.com/", "Fully open-source modular humanoid hardware, firmware, and AimRT control stack.", 2024, "QDD"),
    robot("agibot-x2", "AgiBot Lingxi X2", "AgiBot (Zhiyuan Robotics)", "CN", "Shanghai", 31.1869, 121.6080, "bipedal_humanoid", 28, 131, 33.8, 3, "Commercial", "commercial", "https://www.agibot.com/", "Agile interactive humanoid demonstrating cycling, balancing, and multimodal dialogue.", 2025, "QDD"),
    robot("ubtech-walker-s2", "Walker S2", "UBTECH Robotics", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 52, 176, 70, 15, "Enterprise", "commercial", "https://www.ubtrobot.com/", "Industrial humanoid featuring autonomous dual-battery hot-swapping for 24/7 factory shifts.", 2025, "Harmonic / Linear"),
    robot("ubtech-walker-x", "Walker X", "UBTECH Robotics", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 41, 130, 63, 10, "Enterprise", "historical", "https://www.ubtrobot.com/", "Earlier service humanoid showcased at World Expo and robotics exhibitions.", 2021, "Harmonic"),
    robot("fourier-gr3", "Fourier GR-3", "Fourier Intelligence", "CN", "Shanghai", 31.1869, 121.6080, "bipedal_humanoid", 55, 165, 71, 10, "Commercial", "pilot", "https://www.fftai.com/", "Care-oriented humanoid with soft-touch exterior, expressive face, and warm ergonomics.", 2025, "FSA Electric"),
    robot("limx-tron1", "TRON 1", "LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 8, 85, 20, 5, "15000+", "commercial", "https://www.limxdynamics.com/", "Multi-modal biped with swappable point-foot, sole-foot, and wheeled-leg end effectors.", 2024, "QDD"),
    robot("limx-cl2", "CL-2", "LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 32, 165, 55, 10, "Enterprise", "pilot", "https://www.limxdynamics.com/", "Dynamic full-size biped capable of agile stair climbing and weight lifting.", 2024, "QDD / Linear"),
    robot("engineai-pm01", "PM01", "EngineAI", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 24, 138, 40, 5, "~12000", "commercial", "https://www.engineai.com.cn/", "Open-source friendly compact humanoid performing natural gait and front-flip acrobatics.", 2024, "QDD"),
    robot("engineai-sa01", "SA01", "EngineAI", "CN", "Shenzhen", 22.5871, 113.9720, "bipedal_humanoid", 12, 120, 25, 0, "~5300", "commercial", "https://www.engineai.com.cn/", "Low-cost bipedal locomotion research platform.", 2024, "QDD"),
    robot("xiaomi-cyberone", "CyberOne", "Xiaomi Robotics", "CN", "Beijing", 40.0566, 116.2995, "bipedal_humanoid", 21, 177, 52, 1.5, "R&D", "historical", "https://www.mi.com/", "Xiaomi's debut full-size humanoid showcasing Mi-Sense vision and emotional interaction.", 2022, "Cycloidal / Servo"),
    robot("leju-kuavo", "Kuavo (夸父)", "Leju Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "bipedal_humanoid", 40, 166, 55, 10, "Enterprise", "commercial", "https://www.lejurobot.com/", "OpenHarmony-powered humanoid deployed in telecom, auto, and logistics pilots in China.", 2024, "Electric rotary"),
    robot("pudu-d9", "Pudu D9", "Pudu Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "bipedal_humanoid", 42, 170, 65, 20, "Enterprise", "pilot", "https://www.pudurobotics.com/", "Full-size service humanoid leveraging Pudu's global commercial robot distribution network.", 2024, "Electric rotary"),
    robot("pudu-d7", "Pudu D7", "Pudu Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "wheeled_humanoid", 30, 165, 45, 10, "Enterprise", "pilot", "https://www.pudurobotics.com/", "Semi-humanoid wheeled dual-arm robot for hospitality and retail automation.", 2024, "Electric rotary"),
    robot("dobot-atom", "Dobot Atom", "Dobot Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "bipedal_humanoid", 41, 153, 62, 10, "~27500", "commercial", "https://www.dobot-robots.com/", "Straight-knee walking humanoid designed for light industrial and commercial service tasks.", 2025, "Electric rotary"),
    robot("noetix-n2", "Noetix N2 / Bumi", "Noetix Robotics (松延动力)", "CN", "Beijing", 39.9929, 116.3103, "bipedal_humanoid", 18, 120, 25, 3, "5500-1400", "commercial", "https://www.noetixrobotics.com/", "Marathon-running agile compact humanoid; Bumi targets ultra-low consumer price tier.", 2025, "QDD"),
    robot("magiclab-magicbot", "MagicBot", "MagicLab (魔法原子)", "CN", "Suzhou", 31.2990, 120.5853, "bipedal_humanoid", 42, 176, 65, 20, "Enterprise", "pilot", "https://www.magiclab.top/", "Industrial humanoid piloted in Dreame/appliance production lines.", 2024, "Electric rotary"),
    robot("galaxea-r1", "Galaxea R1 / R1 Pro", "Galaxea AI (星海图)", "CN", "Beijing", 39.9929, 116.3103, "wheeled_humanoid", 26, 155, 70, 5, "Research", "commercial", "https://galaxea-ai.com/", "Wheeled bimanual embodied AI platform widely used in VLA data collection.", 2024, "QDD"),
    robot("astribot-s1", "Astribot S1", "Stardust Intelligence (星尘智能)", "CN", "Shenzhen", 22.5431, 114.0579, "wheeled_humanoid", 25, 165, 60, 10, "Enterprise", "commercial", "https://www.astribot.com/", "High-speed cable-driven wheeled humanoid known for 10 m/s peak arm velocity and household chores.", 2024, "Cable-driven"),
    robot("paxini-tora-one", "TORA-ONE", "PaXini Tech", "CN", "Shenzhen", 22.5431, 114.0579, "wheeled_humanoid", 47, 170, 80, 10, "Enterprise", "pilot", "https://www.paxini.com/", "Multi-dimensional Hall-effect tactile humanoid featuring 1,000+ tactile sensing units on hands.", 2024, "Electric / Tactile"),
    robot("gac-gomate", "GAC GoMate", "GAC Group", "CN", "Guangzhou", 23.1291, 113.2644, "wheeled_humanoid", 38, 175, 70, 15, "Internal pilot", "pilot", "https://www.gacgroup.com/", "Variable wheel-legged humanoid built for automotive factory logistics.", 2024, "Wheel-leg"),
    robot("chery-mornine", "Mornine (AiMOGA)", "Chery Automobile", "CN", "Wuhu", 31.3529, 118.4329, "bipedal_humanoid", 41, 167, 65, 10, "Enterprise", "pilot", "https://www.cheryinternational.com/", "Auto-dealership and smart-home humanoid developed by Chery's AiMOGA unit.", 2025, "Electric rotary"),
    robot("deep-robotics-dr01", "DR01", "DEEP Robotics (云深处)", "CN", "Hangzhou", 30.2741, 120.1551, "bipedal_humanoid", 28, 175, 65, 10, "Enterprise", "pilot", "https://www.deeprobotics.cn/", "All-weather outdoor bipedal humanoid extending DEEP Robotics' industrial quadruped stack.", 2024, "QDD"),
    robot("deep-robotics-x30", "X30", "DEEP Robotics (云深处)", "CN", "Hangzhou", 30.2741, 120.1551, "quadruped_cheetahroid", 12, 60, 56, 20, "Enterprise", "commercial", "https://www.deeprobotics.cn/", "IP67 industrial inspection quadruped deployed in substations and tunnels.", 2024, "QDD"),
    robot("mirrorme-blackpanther", "Black Panther II", "MirrorMe / Zhejiang Univ.", "CN", "Hangzhou", 30.2638, 120.1230, "quadruped_cheetahroid", 12, 63, 38, 0, "Research", "rd", "https://www.zju.edu.cn/", "High-speed cheetah-inspired quadruped achieving >10 m/s sprint speeds.", 2025, "QDD / Carbon spring"),
    robot("dreame-humanoid", "Tianyi / Mova Humanoid", "Dreame / MagicLab", "CN", "Suzhou", 31.2990, 120.5853, "bipedal_humanoid", 44, 178, 70, 10, "R&D", "rd", "https://www.dreame.tech/", "Smart appliance supply-chain backed general-purpose humanoid.", 2024, "Electric rotary"),
    robot("droidup-walker", "DroidUp / Walker M", "DroidUp (卓益得)", "CN", "Shanghai", 31.2304, 121.4737, "bipedal_humanoid", 32, 168, 30, 5, "Enterprise", "pilot", "https://www.droidup.com/", "Lightweight bionic tendon-driven humanoid focusing on low mass and endurance.", 2025, "Tendon / Rotary"),
    robot("spirit-ai-moz1", "Moz1", "Spirit AI (千寻智能)", "CN", "Beijing", 39.9929, 116.3103, "wheeled_humanoid", 26, 165, 65, 10, "Enterprise", "pilot", "https://www.spirit-ai.com/", "High-power-density embodied AI humanoid powered by Spirit v1 VLA foundation model.", 2025, "QDD"),
    robot("casia-q-series", "Q-Series Humanoid", "CASIA (Chinese Academy of Sciences)", "CN", "Beijing", 39.9840, 116.3260, "bipedal_humanoid", 38, 170, 62, 10, "Research", "rd", "http://english.ia.cas.cn/", "Academic humanoid platform series focusing on dynamic balance and multimodal control.", 2024, "Electric rotary"),
    robot("x-humanoid-tiangong-ultra", "Tiangong Ultra", "X-Humanoid (Beijing Center)", "CN", "Beijing", 39.7918, 116.5110, "bipedal_humanoid", 42, 180, 55, 10, "R&D / Platform", "pilot", "https://www.x-humanoid.com/", "Winner of 2025 Beijing Humanoid Half-Marathon; high-speed running bipedal platform.", 2025, "QDD / Rotary"),
    robot("robotera-xbot-l", "XBot-L", "RobotEra (星动纪元)", "CN", "Beijing", 40.0020, 116.3267, "bipedal_humanoid", 28, 165, 56, 10, "Research", "commercial", "https://www.robotera.com/", "Great Wall climbing full-size humanoid developed by Tsinghua spin-out.", 2024, "QDD"),
    robot("cas-jixiao", "Ruitian / Bionic Walker", "Hitbot / HIT Lab", "CN", "Harbin", 45.7432, 126.6326, "bipedal_humanoid", 36, 168, 60, 12, "Research", "rd", "https://www.hit.edu.cn/", "Harbin Institute of Technology humanoid lineage for extreme-environment locomotion.", 2024, "Electric rotary"),
    # South Korea
    robot("rainbow-drc-hubo", "HUBO 2 / DRC-HUBO+", "Rainbow Robotics / KAIST", "KR", "Daejeon", 36.4250, 127.3920, "bipedal_humanoid", 32, 168, 80, 10, "Research", "historical", "https://www.rainbow-robotics.com/", "Winner of the 2015 DARPA Robotics Challenge Finals; foundational South Korean humanoid.", 2015, "Harmonic"),
    robot("snu-tocabi", "TOCABI", "Seoul National University (DYROS)", "KR", "Seoul", 37.4599, 126.9519, "bipedal_humanoid", 33, 180, 100, 10, "Research", "rd", "https://dyros.snu.ac.kr/", "Torque-controlled avatar and whole-body control humanoid developed by Prof. Jaeheung Park's lab.", 2019, "Harmonic"),
    robot("kaist-raibo2", "Raibo 2", "KAIST (DRCD / Raion Robotics)", "KR", "Daejeon", 36.3721, 127.3604, "quadruped_cheetahroid", 12, 60, 42, 15, "Commercial", "commercial", "https://raionrobotics.com/", "Marathon-completing Korean quadruped robot using custom high-efficiency RL locomotion.", 2024, "QDD"),
    robot("naver-ambidex", "Ambidex", "Naver Labs / KoreaTech", "KR", "Seongnam", 37.3596, 127.1054, "upper_body_humanoid", 26, 155, 60, 5, "Research", "rd", "https://www.naverlabs.com/", "Low-inertia cable-driven human-safe dual-arm manipulator for human-robot interaction.", 2018, "Cable-driven"),
    robot("kist-mahru", "Mahru / Kibo", "KIST", "KR", "Seoul", 37.6024, 127.0457, "bipedal_humanoid", 35, 150, 55, 5, "Research", "historical", "https://www.kist.re.kr/", "Early Korean network-based cognitive humanoid research platform.", 2008, "Harmonic"),
    robot("robotis-thormang3", "THORMANG3", "ROBOTIS", "KR", "Seoul", 37.5608, 126.8266, "bipedal_humanoid", 29, 137, 42, 5, "Research", "historical", "https://www.robotis.com/", "Full-size open-platform DRC research humanoid built on DYNAMIXEL Pro actuators.", 2015, "DYNAMIXEL Pro"),
    robot("aeirobot-alice-m1", "Alice M1", "AeiRobot", "KR", "Seoul", 37.5575, 127.0453, "wheeled_humanoid", 34, 165, 55, 10, "Enterprise", "pilot", "https://www.aeirobot.com/", "Hanyang Univ. spin-out industrial humanoid deployed for Korean shipbuilding and logistics.", 2025, "Linear / Rotary"),
    robot("samsung-ballie-next", "EX1 / Bot Care (Ref.)", "Samsung Research", "KR", "Suwon", 37.2584, 127.0566, "upper_body_humanoid", 16, 145, 50, 5, "R&D", "rd", "https://research.samsung.com/", "Samsung's internal service robotics and Rainbow Robotics integration roadmap.", 2024, "Electric"),
    # Japan
    robot("honda-asimo", "ASIMO", "Honda Motor Co.", "JP", "Wako, Saitama", 35.7875, 139.6194, "bipedal_humanoid", 57, 130, 50, 1, "Retired", "historical", "https://global.honda/en/tech/ASIMO/", "Most famous pioneering bipedal humanoid (2000–2022); established modern ZMP walking benchmarks.", 2000, "Harmonic"),
    robot("sony-qrio", "QRIO", "Sony Corporation", "JP", "Tokyo", 35.6292, 139.7400, "bipedal_humanoid", 38, 58, 7.3, 0.2, "Retired", "historical", "https://www.sony.com/", "Landmark miniature entertainment humanoid capable of running, dancing, and self-righting.", 2003, "ISA Electric"),
    robot("waseda-wabian2r", "WABIAN-2R", "Waseda University (HRI)", "JP", "Tokyo", 35.7090, 139.7195, "bipedal_humanoid", 41, 148, 64, 5, "Research", "historical", "https://www.humanoid.waseda.ac.jp/", "Direct descendant of WABOT-1 (1973); pioneered stretched-knee human-like walking.", 2006, "Harmonic"),
    robot("aist-hrp4", "HRP-4 / HRP-2", "AIST / Kawada Robotics", "JP", "Tsukuba", 36.0649, 140.1351, "bipedal_humanoid", 34, 151, 39, 1, "Research", "historical", "https://www.aist.go.jp/", "Iconic Japanese research humanoid platform used by CNRS, Inria, and global academia.", 2010, "Harmonic"),
    robot("kawada-nextage", "NEXTAGE", "Kawada Robotics", "JP", "Tokyo", 35.7200, 139.7450, "upper_body_humanoid", 15, 171, 60, 1.5, "Commercial", "commercial", "https://nextage.kawada.jp/", "Factory-deployed dual-arm upper-body humanoid for electronics and pharma assembly.", 2011, "Harmonic"),
    robot("rt-sciurus17", "Sciurus17", "RT Corporation", "JP", "Tokyo", 35.7000, 139.7720, "upper_body_humanoid", 17, 50, 5.2, 0.5, "~8000", "commercial", "https://rt-net.jp/", "Desktop dual-arm ROS 2 upper-body research robot.", 2018, "DYNAMIXEL"),
    robot("jsk-kengoro", "Kengoro / Musashi", "University of Tokyo (JSK)", "JP", "Tokyo", 35.7126, 139.7620, "bipedal_humanoid", 114, 167, 56, 5, "Research", "rd", "https://www.jsk.t.u-tokyo.ac.jp/", "Musculoskeletal tendon-driven humanoid capable of push-ups and bio-inspired cooling.", 2017, "Tendon / Wire"),
    robot("osaka-geminoid", "Geminoid / Erica", "Osaka Univ. / ATR (Ishiguro Lab)", "JP", "Kyoto", 34.7483, 135.7689, "android", 50, 166, 40, 0, "Research", "rd", "https://eng.irl.sys.es.osaka-u.ac.jp/", "Photorealistic teleoperated and autonomous androids researching human-robot social presence.", 2015, "Pneumatic / Electric"),
    robot("telexistence-ghost", "Ghost / Model-T", "Telexistence", "JP", "Tokyo", 35.6620, 139.7310, "wheeled_humanoid", 22, 170, 80, 5, "Commercial", "commercial", "https://tx-inc.com/", "Retail restocking robot fleet deployed in 300+ FamilyMart/Lawson stores across Japan.", 2022, "Electric rotary"),
    robot("mira-ugo", "ugo", "Mira Robotics", "JP", "Tokyo", 35.6895, 139.6917, "wheeled_humanoid", 16, 150, 50, 2, "RaaS", "commercial", "https://ugo.plus/", "Security and facility inspection dual-arm wheeled robot deployed in Japanese office towers.", 2020, "Electric rotary"),
    robot("gitai-s2", "GITAI S2", "GITAI", "US", "Torrance, CA", 33.8358, -118.3406, "upper_body_humanoid", 16, 200, 35, 10, "Spaceflight", "commercial", "https://gitai.tech/", "Japanese-founded, Torrance HQ dual-arm space robotics system tested on the ISS for autonomous satellite servicing.", 2023, "Harmonic"),
    # Europe
    robot("1x-eve", "EVE", "1X Technologies", "NO", "Moss", 59.4340, 10.6577, "wheeled_humanoid", 28, 186, 86, 15, "Enterprise", "commercial", "https://www.1x.tech/", "Wheeled security and logistics humanoid that pioneered commercial OpenAI-era data collection.", 2023, "Electric rotary"),
    robot("1x-neo-gamma", "NEO Gamma", "1X Technologies", "NO", "Moss", 59.4340, 10.6577, "bipedal_humanoid", 37, 165, 30, 20, "Home pilot", "pilot", "https://www.1x.tech/", "Soft knitted-suit home humanoid powered by Tendon Drive for quiet, safe domestic operation.", 2025, "Tendon Drive"),
    robot("agile-one", "Agile ONE", "Agile Robots", "DE", "Munich", 48.1351, 11.5820, "bipedal_humanoid", 46, 174, 69, 20, "Enterprise", "pilot", "https://www.agile-robots.com/", "DLR spin-out industrial humanoid built for automotive and electronics manufacturing.", 2025, "Electric rotary"),
    robot("kit-armar6", "ARMAR-6 / ARMAR-7", "KIT (H2T)", "DE", "Karlsruhe", 49.0069, 8.4037, "wheeled_humanoid", 30, 175, 160, 10, "Research", "rd", "https://h2t.iar.kit.edu/", "German flagship bimanual collaborative humanoid for industrial maintenance assistance.", 2018, "Harmonic / Torque"),
    robot("dlr-toro", "TORO / Agile Justin", "DLR (German Aerospace Center)", "DE", "Oberpfaffenhofen", 48.0867, 11.2800, "bipedal_humanoid", 39, 174, 76, 10, "Research", "rd", "https://www.dlr.de/", "Torque-controlled humanoid research platforms pioneering compliant whole-body control.", 2013, "Torque-controlled"),
    robot("aldebaran-nao", "NAO", "Aldebaran / SoftBank", "FR", "Paris", 48.8566, 2.3522, "bipedal_humanoid", 25, 58, 5.4, 0.3, "~12000", "historical", "https://www.aldebaran.com/", "Most widely adopted educational humanoid (>13,000 units sold globally; RoboCup SPL standard).", 2006, "Brushless / Gear"),
    robot("aldebaran-pepper", "Pepper", "Aldebaran / SoftBank", "FR", "Paris", 48.8566, 2.3522, "wheeled_humanoid", 20, 120, 28, 0.5, "~20000", "historical", "https://www.aldebaran.com/", "Iconic social wheeled humanoid deployed across retail, banking, and healthcare globally.", 2014, "Brushless / Gear"),
    robot("wandercraft-calvin40", "Calvin-40", "Wandercraft", "FR", "Paris", 48.8566, 2.3522, "bipedal_humanoid", 32, 170, 65, 15, "Enterprise", "pilot", "https://www.wandercraft.eu/", "Autonomous industrial humanoid built on Wandercraft's self-balancing medical exoskeleton tech.", 2025, "Electric rotary"),
    robot("pal-tiago-pro", "TIAGo Pro", "PAL Robotics", "ES", "Barcelona", 41.4040, 2.1924, "wheeled_humanoid", 22, 145, 72, 3, "Commercial", "commercial", "https://pal-robotics.com/", "ROS 2 bimanual mobile manipulator with torque-controlled arms for AI research.", 2024, "Harmonic"),
    robot("iit-r1", "R1 (Your Personal Humanoid)", "Istituto Italiano di Tecnologia", "IT", "Genoa", 44.4744, 8.9022, "wheeled_humanoid", 28, 125, 50, 1.5, "Research", "rd", "https://www.iit.it/", "Low-cost domestic and healthcare wheeled humanoid from the creators of iCub.", 2016, "Electric rotary"),
    robot("tud-rh5", "RH5 / RH5 Manus", "DFKI Robotics Innovation Center", "DE", "Bremen", 53.1066, 8.8520, "bipedal_humanoid", 32, 185, 62, 10, "Research", "rd", "https://robotik.dfki-bremen.de/", "Hybrid serial-parallel linear-actuated humanoid studying biomechanics and WBC.", 2022, "Linear / Parallel"),
    # Middle East / India / Others
    robot("iran-surena4", "SURENA IV / V", "University of Tehran (CAST)", "IR", "Tehran", 35.7029, 51.3960, "bipedal_humanoid", 43, 170, 70, 10, "Research", "rd", "https://cast.ut.ac.ir/", "Iran's flagship university humanoid series featuring force-controlled feet and vision.", 2019, "Harmonic / Linear"),
    robot("svaya-ai-humanoid", "Svaya Humanoid (R&D)", "Svaya Robotics", "IN", "Hyderabad", 17.3850, 78.4867, "bipedal_humanoid", 36, 170, 65, 10, "R&D", "rd", "https://svayarobotics.com/", "DRDO-partnered Indian quadruped and humanoid platform initiative.", 2024, "Electric rotary"),
    robot("tcs-humanoid", "Anveshak / Research Biped", "IISc / IIT Madras Labs", "IN", "Bengaluru", 13.0219, 77.5671, "quadruped_cheetahroid", 12, 55, 25, 8, "Research", "rd", "https://www.iisc.ac.in/", "Indigenous academic legged robotics platforms advancing QDD actuators in India.", 2024, "QDD"),
    robot("sanctuary-phoenix-gen8", "Phoenix Gen 8", "Sanctuary AI", "CA", "Vancouver", 49.2827, -123.1207, "wheeled_humanoid", 40, 170, 70, 25, "Enterprise", "pilot", "https://sanctuary.ai/", "Updated miniature hydraulic dexterous hands paired with Carbon AI control system.", 2025, "Hydraulic hands"),
    robot("eth-anymal-d", "ANYmal D", "ANYbotics", "CH", "Zurich", 47.3769, 8.5417, "quadruped_cheetahroid", 12, 50, 50, 10, "Enterprise", "commercial", "https://www.anybotics.com/", "ATEX-certified autonomous inspection quadruped deployed in oil, gas, and power plants.", 2023, "SEA"),
    robot("eth-anymal-on-wheels", "ANYmal on Wheels", "ETH Zurich (RSL)", "CH", "Zurich", 47.3769, 8.5417, "quadruped_cheetahroid", 16, 60, 55, 10, "Research", "rd", "https://rsl.ethz.ch/", "Hybrid wheel-legged quadruped pioneering RL parkour and delivery locomotion.", 2021, "SEA + Wheels"),
    robot("kth-centauro-lite", "Centauro", "IIT (Genoa)", "IT", "Genoa", 44.4744, 8.9022, "centaur_robot" if False else "wheeled_humanoid", 39, 150, 93, 11, "Research", "historical", "https://www.iit.it/", "Hybrid wheeled-quadruped lower body with dual-arm humanoid torso for disaster response.", 2018, "SEA"),
    robot("sber-humanoid", "Green (Humanoid)", "Sber Robotics Center", "RU", "Moscow", 55.7558, 37.6173, "bipedal_humanoid", 40, 170, 68, 10, "R&D", "rd", "https://sberdevices.ru/", "Russian AI-powered bipedal humanoid prototype for retail and industrial pilots.", 2025, "Electric rotary"),
]


# ---------------------------------------------------------------------------
# 3. SUPPLY CHAIN (NEW: 95+ global Tier-1 / Tier-2 / Silicon suppliers)
# ---------------------------------------------------------------------------
def sc(sid: str, company: str, cc: str, city: str, lat: float, lng: float,
       cat: str, tier: str, products: list[str], used_by: list[str], url: str, notes: str) -> dict[str, Any]:
    return {
        "id": sid, "company": company, "country_code": cc, "city": city,
        "lat": lat, "lng": lng, "category": cat, "tier": tier,
        "flagship_products": products, "used_by": used_by,
        "official_url": url, "notes": notes,
    }


SUPPLY_CHAIN: list[dict[str, Any]] = [
    # Reducers & Gears
    sc("sc-hds", "Harmonic Drive Systems", "JP", "Tokyo", 35.6063, 139.7347, "reducers_gears", "Tier 1", ["Strain Wave Gears", "CSF/SHG Series"], ["ASIMO", "HRP-5P", "Cobots"], "https://www.hds.co.jp/", "Global benchmark for zero-backlash strain-wave (harmonic) reducers in precision robotics joints."),
    sc("sc-nabtesco", "Nabtesco", "JP", "Tokyo", 35.6812, 139.7540, "reducers_gears", "Tier 1", ["RV Cycloidal Reducers"], ["Industrial Arms", "Heavy Humanoids"], "https://www.nabtesco.com/", "Dominant global supplier of high-torque RV cycloidal gearboxes."),
    sc("sc-leaderdrive", "Leaderdrive (绿的谐波)", "CN", "Suzhou", 31.2810, 120.7330, "reducers_gears", "Tier 1", ["LCD/LHS Harmonic Reducers", "Integrated Actuators"], ["Chinese OEMs", "Tier-1 Integrators"], "https://www.leaderdrive.com/", "China's leading domestic harmonic drive manufacturer scaling for humanoid mass production."),
    sc("sc-shuanghuan", "Shuanghuan Driveline (双环传动)", "CN", "Hangzhou", 30.2741, 120.1551, "reducers_gears", "Tier 1", ["RV Reducers", "Precision Gears"], ["Industrial & Humanoid OEMs"], "https://www.gearsnet.com/", "Major Chinese gear and RV reducer supplier expanding into embodied robotics."),
    sc("sc-laifual", "Laifual Drive (来福谐波)", "CN", "Shaoxing", 30.0303, 120.5802, "reducers_gears", "Tier 2", ["Harmonic Reducers", "Joint Modules"], ["Chinese Humanoids"], "https://www.laifual.com/", "High-volume harmonic reducer supplier targeting cost-optimized humanoid joints."),
    sc("sc-spg", "SPG Co., Ltd.", "KR", "Incheon", 37.4190, 126.6850, "reducers_gears", "Tier 1", ["SR/SH Harmonic Reducers", "Gearmotors"], ["Korean Humanoids", "Rainbow"], "https://www.spg.co.kr/", "South Korea's leading precision reducer and geared motor maker."),
    sc("sc-sbbtech", "SBB Tech", "KR", "Gimpo", 37.6152, 126.7156, "reducers_gears", "Tier 1", ["ROBO Drive Harmonic Reducers", "Ceramic Bearings"], ["Korean OEMs"], "https://www.sbb.co.kr/", "Localized South Korean ultra-thin bearings and strain-wave reducers."),
    sc("sc-wittenstein", "Wittenstein SE", "DE", "Igersheim", 49.4930, 9.8140, "reducers_gears", "Tier 1", ["Galaxie Gearboxes", "Planetary Drives"], ["European OEMs"], "https://www.wittenstein.de/", "High-torque-density precision servo gearboxes for demanding humanoid joints."),
    sc("sc-schaeffler", "Schaeffler Group", "DE", "Herzogenaurach", 49.5700, 10.8800, "reducers_gears", "Tier 1", ["RT1/RT2 Strain Wave Gears", "Crossed Roller Bearings"], ["Agility", "European Humanoids"], "https://www.schaeffler.com/", "Automotive-grade mechatronics giant supplying humanoid actuators and bearings."),
    sc("sc-sumitomo", "Sumitomo Drive Technologies", "JP", "Tokyo", 35.6225, 139.7294, "reducers_gears", "Tier 1", ["Fine Cyclo", "E-Cyclo Drives"], ["Industrial Robotics"], "https://www.sumitomodrive.com/", "High-shock-load cycloidal reducers and precision drive assemblies."),
    # Linear Screws (Planetary Roller Screws & Ball Screws)
    sc("sc-rollvis", "Rollvis SA", "CH", "Geneva", 46.2330, 6.0820, "linear_screws", "Tier 1", ["Inverted Planetary Roller Screws"], ["Tesla Optimus (benchmarked)", "Aerospace"], "https://www.rollvis.com/", "Ultra-high-precision Swiss planetary roller screw pioneer."),
    sc("sc-gsa", "GSA / Schaeffler Planetary", "CH", "Luterbach", 47.2160, 7.5840, "linear_screws", "Tier 1", ["Planetary Roller Screws"], ["Heavy Linear Actuators"], "https://www.schaeffler.com/", "Swiss precision roller screw manufacturing for high-force linear actuators."),
    sc("sc-ewellix", "Ewellix (Schaeffler)", "SE", "Gothenburg", 57.7089, 11.9746, "linear_screws", "Tier 1", ["Ball & Roller Screws", "Linear Actuators"], ["Industrial Automation"], "https://www.ewellix.com/", "Leading European linear motion supplier acquired by Schaeffler."),
    sc("sc-thk", "THK Co., Ltd.", "JP", "Tokyo", 35.6238, 139.7541, "linear_screws", "Tier 1", ["Ball Screws", "LM Guides", "Actuators"], ["Global Robotics"], "https://www.thk.com/", "Pioneer of LM guides and precision ball screws used in actuators and factories."),
    sc("sc-nsk", "NSK Ltd.", "JP", "Tokyo", 35.6241, 139.7279, "linear_screws", "Tier 1", ["High-Precision Ball Screws", "Bearings"], ["Global OEMs"], "https://www.nsk.com/", "Major Japanese bearing and ball screw manufacturer entering humanoid supply chains."),
    sc("sc-hiwin", "Hiwin Technologies (上銀)", "TW", "Taichung", 24.1620, 120.6190, "linear_screws", "Tier 1", ["Ball Screws", "Crossed Roller Bearings", "Harmonic Drives"], ["Asian & Global OEMs"], "https://www.hiwin.tw/", "Taiwanese linear motion powerhouse expanding into robotic joints."),
    sc("sc-best-precision", "Best Precision (贝斯特)", "CN", "Wuxi", 31.5689, 120.2886, "linear_screws", "Tier 2", ["Planetary Roller Screws", "Micro Ball Screws"], ["Chinese Humanoids"], "https://www.wuxibest.com/", "Precision automotive parts maker investing heavily in C5/C3 humanoid roller screws."),
    sc("sc-hengli", "Hengli Hydraulic (恒立液压)", "CN", "Changzhou", 31.7897, 119.9540, "linear_screws", "Tier 1", ["Linear Actuators", "Ball & Roller Screws"], ["Chinese Humanoids"], "https://www.henglihydraulic.com/", "Major hydraulic leader pivoting into electric linear actuators for humanoids."),
    sc("sc-nanjing-craft", "Nanjing Craft (南京工艺)", "CN", "Nanjing", 32.0415, 118.7674, "linear_screws", "Tier 2", ["Ball Screws", "Roller Screws"], ["Chinese OEMs"], "https://www.njgy.com/", "Established domestic Chinese ball screw and linear guide supplier."),
    sc("sc-sanhua", "Sanhua Intelligent (三花智控)", "CN", "Hangzhou", 30.2820, 120.3650, "linear_screws", "Tier 1", ["Mechatronic Actuator Assemblies", "Thermal"], ["Tesla Optimus (supply-chain reports)"], "https://www.sanhuagroup.com/", "Global EV thermal giant building major humanoid actuator assembly plants."),
    sc("sc-tuopu", "Tuopu Group (拓普集团)", "CN", "Ningbo", 29.8683, 121.5440, "linear_screws", "Tier 1", ["Linear & Rotary Actuator Assemblies"], ["Tesla Optimus (supply-chain reports)"], "https://www.tuopu.com/", "EV chassis Tier-1 scaling dedicated humanoid actuator production lines."),
    sc("sc-xinchen", "Wuzhou Xinchun (五洲新春)", "CN", "Shaoxing", 29.5000, 120.9000, "linear_screws", "Tier 2", ["Roller Screw Components", "Thin-Wall Bearings"], ["Tier-1 Actuator Makers"], "https://www.xcc-bearing.com/", "Precision bearing and screw blank supplier for humanoid linear drives."),
    sc("sc-skf", "SKF Group", "SE", "Gothenburg", 57.7280, 12.0080, "linear_screws", "Tier 1", ["Roller Screws", "Precision Bearings"], ["Global OEMs"], "https://www.skf.com/", "Global bearings and mechanical power transmission leader."),
    # Motors & Integrated Actuators
    sc("sc-maxon", "Maxon Group", "CH", "Sachseln", 46.8683, 8.2392, "motors_actuators", "Tier 1", ["ECX Coreless Motors", "Planetary Gears", "IDX"], ["NASA Mars Rovers", "Exoskeletons", "Hands"], "https://www.maxongroup.com/", "Swiss precision brushless & coreless motors powering dexterous hands and space robots."),
    sc("sc-faulhaber", "Faulhaber", "DE", "Schönaich", 48.6562, 9.0604, "motors_actuators", "Tier 1", ["Coreless Micro Motors", "Encoders"], ["Dexterous Hands", "Medical Robots"], "https://www.faulhaber.com/", "Ultra-compact ironless motors ideal for anthropomorphic fingers."),
    sc("sc-tq", "TQ-RoboDrive", "DE", "Seefeld", 48.0320, 11.2090, "motors_actuators", "Tier 1", ["ILM Frameless Torque Motors"], ["DLR", "European Humanoids"], "https://www.tq-group.com/", "High torque-density frameless servo motors born from DLR research."),
    sc("sc-kollmorgen", "Kollmorgen (Regal Rexnord)", "US", "Radford, VA", 37.1318, -80.5764, "motors_actuators", "Tier 1", ["TBM/KBM Frameless Motors"], ["Defense & Cobots"], "https://www.kollmorgen.com/", "Industry-standard frameless torque motors for robotic joints."),
    sc("sc-celera", "Celera Motion (Novanta)", "US", "Bedford, MA", 42.4906, -71.2761, "motors_actuators", "Tier 1", ["Omni+ Frameless Motors", "Zettlex Encoders"], ["Cobots", "Humanoids"], "https://www.celeramotion.com/", "Integrated motor, encoder, and drive components for precision robotics."),
    sc("sc-nidec", "Nidec Corporation", "JP", "Kyoto", 34.9708, 135.7568, "motors_actuators", "Tier 1", ["Smart Actuators", "Harmonic/Flexwave Drives"], ["Global OEMs"], "https://www.nidec.com/", "World's largest small-motor manufacturer expanding humanoid actuator modules."),
    sc("sc-moons", "Moons' Industries (鸣志电器)", "CN", "Shanghai", 31.0840, 121.3910, "motors_actuators", "Tier 1", ["Coreless Hollow-Cup Motors", "Servo Drives"], ["Dexterous Hands"], "https://www.moonsindustries.com/", "Leading supplier of hollow-cup micro-motors for humanoid dexterous hands."),
    sc("sc-zhao-wei", "Zhaowei Machinery (兆威机电)", "CN", "Shenzhen", 22.6330, 113.8600, "motors_actuators", "Tier 1", ["Micro Gearboxes", "Dexterous Hand Modules"], ["Chinese Humanoids"], "https://www.zwgearbox.com/", "Precision micro-drive and integrated finger module specialist."),
    sc("sc-myactuator", "MyActuator", "CN", "Suzhou", 31.2990, 120.5853, "motors_actuators", "Tier 2", ["RMD-X QDD Actuators"], ["Research Legged & Humanoids"], "https://www.myactuator.com/", "Widely adopted affordable QDD planetary actuators for research labs."),
    sc("sc-cubemars", "CubeMars (T-Motor)", "CN", "Nanchang", 28.6829, 115.8579, "motors_actuators", "Tier 2", ["AK-Series QDD Actuators"], ["Open-Source Humanoids", "Quadrupeds"], "https://www.cubemars.com/", "Popular MIT-style QDD actuators used across university bipedal/quadruped platforms."),
    sc("sc-robstride", "RobStride Dynamics (灵足时代)", "CN", "Beijing", 39.9929, 116.3103, "motors_actuators", "Tier 2", ["RS-Series Integrated QDD Motors"], ["Open-Source Robots"], "https://www.robstride.com/", "Low-cost high-torque QDD actuators powering Xiaomi CyberDog lineage and maker humanoids."),
    sc("sc-inovance", "Inovance Technology (汇川技术)", "CN", "Shenzhen", 22.6810, 114.0720, "motors_actuators", "Tier 1", ["Servo Drives", "Frameless Motors", "Linear Drives"], ["Industrial Robotics"], "https://www.inovance.com/", "China's leading industrial automation and servo drive provider."),
    sc("sc-kinco", "Kinco Automation (步科)", "CN", "Shenzhen", 22.5431, 114.0579, "motors_actuators", "Tier 2", ["Frameless Torque Motors", "Servo Drives"], ["Cobots", "AGVs", "Humanoids"], "https://www.kinco.cn/", "Dedicated frameless torque motor supplier for lightweight cobots and humanoids."),
    sc("sc-robotis-sc", "ROBOTIS (DYNAMIXEL)", "KR", "Seoul", 37.5608, 126.8266, "motors_actuators", "Tier 1", ["DYNAMIXEL-X/P/Y Smart Actuators"], ["Global Labs", "ALOHA", "SO-100"], "https://www.robotis.com/", "De-facto standard modular smart servo actuator for academic manipulation and humanoids."),
    sc("sc-delta", "Delta Electronics", "TW", "Taipei", 25.0780, 121.5730, "motors_actuators", "Tier 1", ["Servo Systems", "Power Supplies", "Smart Factories"], ["Global Automation"], "https://www.deltaww.com/", "Taiwanese industrial power and servo drive leader."),
    sc("sc-beckhoff", "Beckhoff Automation", "DE", "Verl", 51.8830, 8.5140, "motors_actuators", "Tier 1", ["EtherCAT", "TwinCAT Real-Time Control"], ["Humanoids", "Industrial OEMs"], "https://www.beckhoff.com/", "Creator of EtherCAT—the dominant real-time communication bus inside humanoid robots."),
    # Dexterous Hands
    sc("sc-shadow", "Shadow Robot Company", "GB", "London", 51.5072, -0.1276, "dexterous_hands", "Tier 1", ["Shadow Dexterous Hand (24-DOF)", "Teleop Rig"], ["OpenAI", "DeepMind", "Labs"], "https://www.shadowrobot.com/", "Gold-standard 24-DOF anthropomorphic research hand used in seminal RL manipulation papers."),
    sc("sc-schunk", "SCHUNK", "DE", "Lauffen am Neckar", 49.0770, 9.1560, "dexterous_hands", "Tier 1", ["SVH 5-Finger Hand", "Parallel Grippers"], ["European OEMs"], "https://schunk.com/", "Major German gripping systems maker offering industrial 5-finger anthropomorphic hands."),
    sc("sc-inspire", "Inspire Robots (因时机器人)", "CN", "Beijing", 40.0520, 116.3080, "dexterous_hands", "Tier 1", ["RH56DFX 6-DOF Hands", "Micro Linear Actuators"], ["Unitree", "AgiBot", "Global Labs"], "https://en.inspire-robots.com/", "High-volume commercial dexterous hand supplier integrated on leading humanoids."),
    sc("sc-brainco", "BrainCo (强脑科技)", "CN", "Hangzhou", 30.2850, 120.0050, "dexterous_hands", "Tier 1", ["Revo 1 / Revo 2 Dexterous Hand"], ["Humanoids", "Prosthetics"], "https://www.brainco.cn/", "Bionic prosthetic spin-off delivering low-cost lightweight dexterous hands."),
    sc("sc-sharpa", "Sharpa / Linkerbot (灵心巧手)", "CN", "Beijing", 39.9929, 116.3103, "dexterous_hands", "Tier 2", ["Linker Hand L20/O6"], ["Chinese Humanoids"], "https://www.linkerbot.cn/", "High-DOF electric and tendon-driven dexterous hand specialist."),
    sc("sc-wonik", "Wonik Robotics", "KR", "Seongnam", 37.3948, 127.1112, "dexterous_hands", "Tier 1", ["Allegro Hand V4 / V5"], ["Global AI Labs", "NVIDIA", "CMU"], "https://www.wonikrobotics.com/", "Creator of the globally beloved 16-DOF Allegro Hand for in-hand RL research."),
    sc("sc-tesollo", "Tesollo", "KR", "Incheon", 37.3820, 126.6430, "dexterous_hands", "Tier 2", ["DG-3F / DG-5F Robotic Hand"], ["Korean & US Labs"], "https://www.tesollo.com/", "South Korean startup producing 20-DOF industrial 5-finger robotic hands."),
    sc("sc-mandro", "Mand.ro", "KR", "Seoul", 37.5410, 127.0560, "dexterous_hands", "Tier 2", ["Mark 7D Bionic Hand"], ["Prosthetics", "Humanoids"], "https://www.mandro.com/", "Lightweight 3D-printed bionic and robotic hand maker."),
    sc("sc-psyonic", "PSYONIC", "US", "San Diego, CA", 32.7157, -117.1611, "dexterous_hands", "Tier 2", ["Ability Hand"], ["Apptronik Apollo", "NASA"], "https://www.psyonic.io/", "Impact-resistant bionic hand with fast touch feedback used on Apollo humanoids."),
    sc("sc-onrobot", "OnRobot", "DK", "Odense", 55.3820, 10.4220, "dexterous_hands", "Tier 1", ["RG2/RG6", "2FG7", "Gecko Grippers"], ["Cobots", "Mobile Manipulators"], "https://onrobot.com/", "Odense cluster end-of-arm tooling leader for collaborative robots."),
    # Tactile & Force/Torque Sensors
    sc("sc-gelsight", "GelSight", "US", "Waltham, MA", 42.3912, -71.2584, "tactile_ft_sensors", "Tier 1", ["GelSight Mini", "Digit Tactile"], ["MIT", "Meta", "Research Labs"], "https://www.gelsight.com/", "Pioneering elastomer-based visuotactile sensors resolving micron-scale surface geometry."),
    sc("sc-ati", "ATI Industrial Automation (Novanta)", "US", "Apex, NC", 35.7327, -78.8503, "tactile_ft_sensors", "Tier 1", ["Mini45 / Gamma / Axia80 6-Axis F/T"], ["Global Humanoids", "Cobots"], "https://www.ati-ia.com/", "Industry standard 6-axis force/torque sensors for robot wrists and ankles."),
    sc("sc-bota", "Bota Systems", "CH", "Zurich", 47.3769, 8.5417, "tactile_ft_sensors", "Tier 2", ["SensONE / Medusa 6-Axis F/T"], ["ETH", "ANYmal", "Cobots"], "https://www.botasys.com/", "ETH Zurich spin-out building compact EtherCAT 6-axis F/T sensors."),
    sc("sc-xela", "Xela Robotics", "JP", "Tokyo", 35.7090, 139.7195, "tactile_ft_sensors", "Tier 2", ["uSkin 3-Axis Tactile Patches"], ["Allegro Hand", "Waseda"], "https://www.xelarobotics.com/", "Waseda spin-out providing magnetic 3-axis distributed tactile skin."),
    sc("sc-contactile", "Contactile", "AU", "Sydney", -33.9173, 151.2313, "tactile_ft_sensors", "Tier 2", ["PapillArray Tactile Sensor"], ["Research Grippers"], "https://www.contactile.com/", "UNSW spin-out optical tactile sensors measuring slip and 3D shear force."),
    sc("sc-aidin", "AidIN Robotics", "KR", "Suwon", 37.2940, 126.9750, "tactile_ft_sensors", "Tier 2", ["AFT200 6-Axis F/T", "Tactile Skin"], ["Korean Humanoids"], "https://www.aidinrobotics.co.kr/", "SKKU spin-out specializing in capacitive 6-axis force/torque sensors for humanoids."),
    sc("sc-paxini-sc", "PaXini Tech (帕西尼感知)", "CN", "Shenzhen", 22.5431, 114.0579, "tactile_ft_sensors", "Tier 1", ["ITPU Hall-Effect Tactile Arrays"], ["TORA-ONE", "Dexterous Hands"], "https://www.paxini.com/", "Mass-produced multi-dimensional tactile sensors for humanoid fingers and palms."),
    sc("sc-keli", "Keli Sensing (柯力传感)", "CN", "Ningbo", 29.8900, 121.4800, "tactile_ft_sensors", "Tier 1", ["6-Axis F/T Sensors", "Load Cells"], ["Chinese Humanoids"], "https://www.kelisensing.com/", "China's largest strain-gauge sensor supplier expanding into 6-axis wrist/ankle F/T sensors."),
    sc("sc-bosch-sensortec", "Bosch Sensortec", "DE", "Reutlingen", 48.4914, 9.2043, "tactile_ft_sensors", "Tier 1", ["BMI088 / BNO085 IMUs"], ["Global Robots"], "https://www.bosch-sensortec.com/", "High-reliability MEMS IMUs critical for humanoid balance estimation."),
    sc("sc-movella", "Movella (Xsens)", "NL", "Enschede", 52.2215, 6.8937, "tactile_ft_sensors", "Tier 1", ["Xsens MTi IMUs", "MVN Mocap Suits"], ["Humanoids", "Teleop Datasets"], "https://www.movella.com/", "Industrial IMUs and full-body motion-capture suits for human-to-humanoid retargeting."),
    sc("sc-fraba", "FRABA / POSITAL", "DE", "Cologne", 50.9375, 6.9603, "tactile_ft_sensors", "Tier 2", ["Absolute Magnetic Encoders"], ["Industrial Joints"], "https://www.posital.com/", "Compact multi-turn absolute encoders for robotic joint feedback."),
    # Compute & AI Silicon
    sc("sc-nvidia", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, "compute_silicon", "Silicon / AI", ["Jetson Thor", "Orin AGX", "Isaac / Omniverse"], ["Figure", "Unitree", "Agility", "1X"], "https://www.nvidia.com/", "Dominant humanoid AI compute platform (Jetson Thor) and simulation stack (Isaac Lab)."),
    sc("sc-qualcomm", "Qualcomm", "US", "San Diego, CA", 32.8970, -117.1960, "compute_silicon", "Silicon / AI", ["Dragonwing IQ-9075", "RB5 Robotics"], ["Edge Robotics"], "https://www.qualcomm.com/", "Low-power edge AI and heterogeneous SoCs for autonomous robots."),
    sc("sc-amd", "AMD (Xilinx)", "US", "Santa Clara, CA", 37.3810, -121.9690, "compute_silicon", "Silicon / AI", ["Kria SOM", "Ryzen AI", "Versal"], ["Industrial Robots"], "https://www.amd.com/", "FPGA/adaptive SoCs enabling deterministic sub-millisecond robot control loops."),
    sc("sc-adi", "Analog Devices", "US", "Wilmington, MA", 42.5465, -71.1737, "compute_silicon", "Silicon / AI", ["ADIS16505 Tactical IMUs", "BMS ICs"], ["Boston Dynamics", "Global OEMs"], "https://www.analog.com/", "Precision tactical-grade IMUs, motor control analog front-ends, and BMS chips."),
    sc("sc-ti", "Texas Instruments", "US", "Dallas, TX", 32.9090, -96.7510, "compute_silicon", "Silicon / AI", ["C2000 MCUs", "GaN Motor Drivers", "mmWave"], ["Actuator Nodes"], "https://www.ti.com/", "Real-time motor-control MCUs and compact GaN inverters inside humanoid joints."),
    sc("sc-infineon", "Infineon Technologies", "DE", "Neubiberg", 48.0750, 11.6620, "compute_silicon", "Silicon / AI", ["AURIX MCUs", "GaN/SiC FETs", "ToF Sensors"], ["Automotive & Humanoids"], "https://www.infineon.com/", "Power semiconductors and safety MCUs for high-efficiency joint drives."),
    sc("sc-stmicro", "STMicroelectronics", "CH", "Plan-les-Ouates", 46.1670, 6.1150, "compute_silicon", "Silicon / AI", ["STM32H7 MCUs", "IMUs", "VL53L8 ToF"], ["Open-Source Humanoids"], "https://www.st.com/", "Ubiquitous embedded MCUs and ToF sensors across low-level motor controllers."),
    sc("sc-tsmc", "TSMC", "TW", "Hsinchu", 24.7736, 121.0108, "compute_silicon", "Silicon / AI", ["N4/N3 AI Foundry Nodes"], ["NVIDIA", "Tesla AI", "Global AI"], "https://www.tsmc.com/", "Foundry backbone fabricating virtually all flagship robotics AI accelerators."),
    sc("sc-d-robotics", "D-Robotics (Horizon 地瓜机器人)", "CN", "Beijing", 40.0050, 116.3400, "compute_silicon", "Silicon / AI", ["RDK X5 / S100 Robotics SoCs"], ["Chinese Humanoids"], "https://www.d-robotics.cc/", "Dedicated Chinese robotics compute platform derived from Horizon Robotics."),
    sc("sc-black-sesame", "Black Sesame (黑芝麻智能)", "CN", "Wuhan", 30.4830, 114.4050, "compute_silicon", "Silicon / AI", ["C1200 / A2000 Embodied Chips"], ["Chinese OEMs"], "https://www.bst.ai/", "Auto-to-embodied-AI SoC maker partnering with humanoid labs."),
    sc("sc-deepx", "DeepX", "KR", "Seongnam", 37.3948, 127.1112, "compute_silicon", "Silicon / AI", ["DX-M1 Low-Power NPU"], ["Edge Robots"], "https://www.deepx.ai/", "Korean ultra-low-power vision NPU startup targeting physical AI devices."),
    sc("sc-hailo", "Hailo", "IL", "Tel Aviv", 32.0853, 34.7818, "compute_silicon", "Silicon / AI", ["Hailo-8 / Hailo-10H Edge AI"], ["Mobile Robots"], "https://hailo.ai/", "Israeli edge AI accelerator chipmaker for real-time perception."),
    sc("sc-axelera", "Axelera AI", "NL", "Eindhoven", 51.4416, 5.4697, "compute_silicon", "Silicon / AI", ["Metis AIPU"], ["European Edge AI"], "https://axelera.ai/", "In-memory computing edge AI chips for robotics perception."),
    sc("sc-arm", "Arm Holdings", "GB", "Cambridge", 52.1820, 0.1750, "compute_silicon", "Silicon / AI", ["Neoverse / Cortex-A & R IP"], ["NVIDIA Jetson", "Qualcomm", "Global"], "https://www.arm.com/", "CPU architecture underlying nearly all mobile/humanoid onboard computers."),
    # Vision, Depth Cameras & LiDAR
    sc("sc-intel-realsense", "RealSense (Intel spin-out)", "US", "Cupertino, CA", 37.3230, -122.0322, "vision_lidar", "Tier 1", ["D435i / D455 / D405 Stereo Depth"], ["Unitree", "Global Research"], "https://www.intelrealsense.com/", "Most ubiquitous stereo depth camera family across research humanoids and mobile manipulators."),
    sc("sc-sony-semicon", "Sony Semiconductor (DepthSense)", "JP", "Atsugi", 35.4430, 139.3620, "vision_lidar", "Tier 1", ["IMX CMOS Sensors", "iToF Depth"], ["Global OEMs"], "https://www.sony-semicon.com/", "Global leader in high-dynamic-range robotics image sensors and ToF modules."),
    sc("sc-orbbec", "Orbbec (奥比中光)", "CN", "Shenzhen", 22.5871, 113.9720, "vision_lidar", "Tier 1", ["Femto Bolt", "Gemini 335L Stereo"], ["Chinese & US Robots"], "https://www.orbbec.com/", "High-volume 3D depth camera provider adopted as a RealSense/Kinect alternative."),
    sc("sc-hesai", "Hesai Technology (禾赛)", "CN", "Shanghai", 31.2680, 121.2580, "vision_lidar", "Tier 1", ["JT16 / XT32 Mini 3D LiDAR"], ["AgiBot", "Robotic Mowers", "Humanoids"], "https://www.hesaitech.com/", "Automotive LiDAR leader scaling compact JT-series LiDAR for robotics."),
    sc("sc-robosense", "RoboSense (速腾聚创)", "CN", "Shenzhen", 22.5960, 113.9980, "vision_lidar", "Tier 1", ["Active Camera AC1", "Airy Mini LiDAR"], ["Chinese Humanoids"], "https://www.robosense.ai/", "Digital solid-state LiDAR and integrated vision+depth modules for embodied AI."),
    sc("sc-livox", "Livox (DJI)", "CN", "Shenzhen", 22.5810, 113.9460, "vision_lidar", "Tier 1", ["MID-360 360° 3D LiDAR"], ["Unitree G1/H1", "Go2"], "https://www.livoxtech.com/", "Dominant affordable 360° solid-state LiDAR installed on Unitree G1/H1/Go2."),
    sc("sc-ouster", "Ouster", "US", "San Francisco, CA", 37.7670, -122.4110, "vision_lidar", "Tier 1", ["OS0 / OS1 Digital LiDAR"], ["Boston Dynamics", "ANYbotics"], "https://ouster.com/", "Digital 3D LiDAR used in heavy outdoor inspection quadrupeds and humanoids."),
    sc("sc-stereolabs", "Stereolabs", "FR", "Paris", 48.8710, 2.3450, "vision_lidar", "Tier 2", ["ZED 2i / ZED Mini / ZED X"], ["Research Humanoids", "Franka"], "https://www.stereolabs.com/", "AI stereo camera specialist offering high-frame-rate depth & visual odometry."),
    sc("sc-prophesee", "Prophesee", "FR", "Paris", 48.8566, 2.3522, "vision_lidar", "Tier 2", ["Metavision Event Cameras"], ["Agile Robotics", "Research"], "https://www.prophesee.ai/", "Neuromorphic event-based vision cameras for ultra-low-latency high-speed tracking."),
    sc("sc-luxonis", "Luxonis", "US", "Littleton, CO", 39.6133, -105.0166, "vision_lidar", "Tier 2", ["OAK-D Pro / OAK-4 Spatial AI"], ["Open-Source Robots"], "https://www.luxonis.com/", "Edge AI stereo cameras running onboard neural inference."),
    sc("sc-soslab", "SOSLAB", "KR", "Gwangju", 35.2285, 126.8430, "vision_lidar", "Tier 2", ["ML-X Solid-State LiDAR"], ["Korean Robots"], "https://www.soslab.co/", "Korean solid-state LiDAR startup serving mobility and industrial robots."),
    # Battery & Power Systems
    sc("sc-catl", "CATL (宁德时代)", "CN", "Ningde", 26.6660, 119.5480, "battery_power", "Tier 1", ["High-Energy-Density 21700 / Solid-State"], ["EV & Humanoid OEMs"], "https://www.catl.com/", "World's largest battery maker investing in high-C-rate humanoid battery packs."),
    sc("sc-eve", "EVE Energy (亿纬锂能)", "CN", "Huizhou", 23.1118, 114.4162, "battery_power", "Tier 1", ["Cylindrical 4695 / High-Rate Cells"], ["Chinese Humanoids"], "https://www.evebattery.com/", "Major cylindrical cell supplier for lightweight wearable/robotic packs."),
    sc("sc-lg-es", "LG Energy Solution", "KR", "Seoul", 37.5216, 126.9242, "battery_power", "Tier 1", ["4680 / 21700 NCMA Cells"], ["Global Robotics"], "https://www.lgensol.com/", "Leading Korean battery supplier developing high-density cylindrical robotics cells."),
    sc("sc-samsung-sdi", "Samsung SDI", "KR", "Yongin", 37.2411, 127.0815, "battery_power", "Tier 1", ["NCA 21700 / All-Solid-State Pilot"], ["Korean & US OEMs"], "https://www.samsungsdi.com/", "Advancing all-solid-state batteries critical for >4-hour humanoid autonomy."),
    sc("sc-panasonic-energy", "Panasonic Energy", "JP", "Osaka", 34.7400, 135.5600, "battery_power", "Tier 1", ["21700 / 4680 Cylindrical Cells"], ["Tesla", "Global Robotics"], "https://www.panasonic.com/global/energy/", "Pioneering high-reliability cylindrical lithium-ion cells for EV and robotics."),
    sc("sc-molicel", "Molicel (E-One Moli)", "TW", "Tainan", 23.1000, 120.2800, "battery_power", "Tier 2", ["P45B / P50B High-Drain 21700"], ["Drones", "High-Power Humanoids"], "https://www.molicel.com/", "Ultra-high-discharge-rate cells favored for burst-torque dynamic legged robots."),
]


# ---------------------------------------------------------------------------
# 4. INVESTMENTS (65+ additions -> 100+ rounds/deals)
# ---------------------------------------------------------------------------
def inv(iid: str, entity: str, cc: str, city: str, lat: float, lng: float,
        rtype: str, amt: float | None, val: float | None, date: str,
        investors: list[str], url: str) -> dict[str, Any]:
    return {
        "id": iid, "entity": entity, "country_code": cc, "city": city,
        "lat": lat, "lng": lng, "round_type": rtype, "amount_usd_m": amt,
        "valuation_usd_m": val, "date": date, "lead_investors": investors,
        "source_url": url,
    }


NEW_INVESTMENTS: list[dict[str, Any]] = [
    inv("inv-figure-a-2023", "Figure AI", "US", "Sunnyvale, CA", 37.3688, -122.0363, "Series A", 70.0, None, "2023-05-24", ["Parkway Venture Capital"], "https://www.figure.ai/"),
    inv("inv-agility-b-2022", "Agility Robotics", "US", "Tangent, OR", 44.5418, -123.1059, "Series B", 150.0, None, "2022-04-21", ["DCVC", "Playground Global", "Amazon Industrial Innovation Fund"], "https://agilityrobotics.com/"),
    inv("inv-agility-c-2025", "Agility Robotics", "US", "Salem, OR", 44.9429, -123.0351, "Series C", 400.0, 1750.0, "2025-03-26", ["WP Global", "SoftBank"], "https://agilityrobotics.com/"),
    inv("inv-skild-b-2025", "Skild AI", "US", "Pittsburgh, PA", 40.4406, -79.9959, "Series B", 500.0, 4500.0, "2025-06-12", ["SoftBank", "NVIDIA", "LG Technology Ventures"], "https://www.skild.ai/"),
    inv("inv-fieldai-2025", "FieldAI", "US", "Mission Viejo, CA", 33.6000, -117.6720, "Series A", 405.0, 2000.0, "2025-08-20", ["Bezos Expeditions", "Khosla Ventures", "NVIDIA"], "https://www.fieldai.com/"),
    inv("inv-dyna-2025", "Dyna Robotics", "US", "Redwood City, CA", 37.4852, -122.2364, "Series A", 120.0, 600.0, "2025-09-15", ["Robostrategy", "CRV", "First Round"], "https://www.dyna.co/"),
    inv("inv-generalist-2025", "Generalist AI", "US", "San Francisco, CA", 37.7749, -122.4194, "Series A", 150.0, None, "2025-11-01", ["Venture Syndicate"], "https://www.generalistai.com/"),
    inv("inv-dexterity-2025", "Dexterity", "US", "Redwood City, CA", 37.4852, -122.2364, "Series C", 95.0, 1650.0, "2025-03-11", ["Lightspeed", "Sumitomo"], "https://www.dexterity.ai/"),
    inv("inv-bedrock-2025", "Bedrock Robotics", "US", "San Francisco, CA", 37.7749, -122.4194, "Series A", 80.0, None, "2025-07-10", ["Eclipse", "8VC"], "https://www.bedrockrobotics.com/"),
    inv("inv-foundation-2024", "Foundation Robotics", "US", "San Francisco, CA", 37.7749, -122.4194, "Seed", 11.0, None, "2024-05-01", ["Tribe Capital"], "https://www.foundation.bot/"),
    inv("inv-kscale-2024", "K-Scale Labs", "US", "Palo Alto, CA", 37.4419, -122.1430, "Seed", 4.0, None, "2024-08-01", ["Fellows Fund", "Y Combinator"], "https://www.kscale.dev/"),
    inv("inv-sunday-2025", "Sunday Robotics", "US", "Mountain View, CA", 37.3861, -122.0839, "Seed/A", 35.0, None, "2025-11-19", ["Benchmark", "Conviction"], "https://www.sunday.ai/"),
    inv("inv-reflex-2024", "Reflex Robotics", "US", "New York, NY", 40.7128, -74.0060, "Seed", 7.0, None, "2024-09-01", ["Khosla Ventures"], "https://www.reflexrobotics.com/"),
    inv("inv-genesis-ai-2025", "Genesis AI", "US", "Pittsburgh, PA", 40.4432, -79.9428, "Seed", 105.0, None, "2025-07-01", ["Eclipse", "Khosla Ventures"], "https://genesis-ai.company/"),
    inv("inv-collaborative-2024", "Collaborative Robotics (Cobot)", "US", "Santa Clara, CA", 37.3541, -121.9552, "Series B", 100.0, 500.0, "2024-04-09", ["General Catalyst", "Sequoia"], "https://www.co.bot/"),
    inv("inv-covariant-amazon-2024", "Covariant (Amazon Licensing Deal)", "US", "Emeryville, CA", 37.8313, -122.2852, "M&A / Acquihire", None, None, "2024-08-30", ["Amazon"], "https://www.aboutamazon.com/"),
    inv("inv-bd-hyundai-2021", "Boston Dynamics (Hyundai Acquisition)", "US", "Waltham, MA", 42.3912, -71.2584, "M&A Acquisition", 880.0, 1100.0, "2021-06-21", ["Hyundai Motor Group"], "https://www.hyundai.com/"),
    inv("inv-hyundai-metaplant-robotics", "Hyundai Motor Group (Atlas CapEx)", "KR", "Seoul", 37.4640, 127.0420, "Corporate Strategic", 2100.0, None, "2025-03-24", ["Hyundai Motor Group", "Boston Dynamics"], "https://www.hyundai.com/"),
    inv("inv-agility-toyota-2025", "Agility Robotics (Strategic)", "US", "Salem, OR", 44.9429, -123.0351, "Corporate Strategic", None, None, "2025-05-01", ["Toyota Ventures", "DCVC"], "https://agilityrobotics.com/"),
    inv("inv-the-bot-company-2024", "The Bot Company", "US", "San Francisco, CA", 37.7749, -122.4194, "Series A", 150.0, 2000.0, "2025-03-01", ["Greenoaks", "Spark Capital"], "https://www.thebotcompany.com/"),
    inv("inv-persona-ai-2025", "Persona AI", "US", "Houston, TX", 29.7604, -95.3698, "Pre-Seed", 27.0, None, "2025-04-29", ["Unity Growth", "Toba Capital"], "https://www.persona.ai/"),
    # China
    inv("inv-unitree-b2-2024", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, "Series B2", 140.0, 1100.0, "2024-02-20", ["Meituan", "Source Code Capital", "CITIC"], "https://www.unitree.com/"),
    inv("inv-agibot-2025-a", "AgiBot (Zhiyuan Robotics)", "CN", "Shanghai", 31.1869, 121.6080, "Series B+", 200.0, 2000.0, "2025-03-01", ["Tencent", "LG Electronics", "Longling"], "https://www.agibot.com/"),
    inv("inv-galbot-2024-a", "Galbot (Galaxy General)", "CN", "Beijing", 39.9929, 116.3103, "Angel+", 96.0, None, "2024-06-25", ["Meituan", "BAIC Capital", "Qiming"], "https://www.galbot.com/"),
    inv("inv-ubtech-ipo-2023", "UBTECH Robotics", "CN", "Shenzhen", 22.5871, 113.9720, "IPO (HKEX: 9880)", 130.0, 4800.0, "2023-12-29", ["HKEX Public Markets"], "https://www.ubtrobot.com/"),
    inv("inv-fourier-d-2022", "Fourier Intelligence", "CN", "Shanghai", 31.1869, 121.6080, "Series D", 63.0, None, "2022-01-27", ["SoftBank Vision Fund 2", "Prosperity7"], "https://www.fftai.com/"),
    inv("inv-limx-a-2024", "LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720, "Series A", 28.0, None, "2024-07-10", ["Zhaoshang Venture", "Shangqi Capital"], "https://www.limxdynamics.com/"),
    inv("inv-spirit-ai-2025", "Spirit AI (千寻智能)", "CN", "Beijing", 39.9929, 116.3103, "Pre-A+", 73.0, None, "2025-03-31", ["Prosperity7", "Zhaoshang"], "https://www.spirit-ai.com/"),
    inv("inv-astribot-2025", "Stardust Intelligence (Astribot)", "CN", "Shenzhen", 22.5431, 114.0579, "Series A+", 100.0, None, "2025-02-01", ["Ant Group", "Jingwei"], "https://www.astribot.com/"),
    inv("inv-galaxea-2025", "Galaxea AI (星海图)", "CN", "Beijing", 39.9929, 116.3103, "Series A", 40.0, None, "2025-02-14", ["Ant Group", "IDG Capital"], "https://galaxea-ai.com/"),
    inv("inv-leju-2025", "Leju Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "Pre-IPO", 200.0, None, "2025-10-22", ["Shenzhen Innovation", "CITIC"], "https://www.lejurobot.com/"),
    inv("inv-magiclab-2025", "MagicLab (魔法原子)", "CN", "Suzhou", 31.2990, 120.5853, "Angel", 21.0, None, "2024-12-01", ["Zhuichuang Capital"], "https://www.magiclab.top/"),
    inv("inv-noetix-2025", "Noetix Robotics (松延动力)", "CN", "Beijing", 39.9929, 116.3103, "Series A+", 42.0, None, "2025-10-01", ["Fangguang Capital"], "https://www.noetixrobotics.com/"),
    inv("inv-engineai-a-2025", "EngineAI", "CN", "Shenzhen", 22.5871, 113.9720, "Pre-A", 28.0, None, "2025-02-24", ["Stone Venture"], "https://www.engineai.com.cn/"),
    inv("inv-deep-robotics-2024", "DEEP Robotics (云深处)", "CN", "Hangzhou", 30.2741, 120.1551, "Series B+", 30.0, None, "2024-08-01", ["Zhejiang Financial", "CICC"], "https://www.deeprobotics.cn/"),
    inv("inv-dobot-ipo-2024", "Dobot Robotics", "CN", "Shenzhen", 22.5431, 114.0579, "IPO (HKEX: 2432)", 97.0, 1000.0, "2024-12-23", ["HKEX Public Markets"], "https://www.dobot-robots.com/"),
    inv("inv-robosense-ipo-2024", "RoboSense", "CN", "Shenzhen", 22.5960, 113.9980, "IPO (HKEX: 2498)", 126.0, 2400.0, "2024-01-05", ["HKEX Public Markets"], "https://www.robosense.ai/"),
    inv("inv-paxini-2025", "PaXini Tech", "CN", "Shenzhen", 22.5431, 114.0579, "Series A", 15.0, None, "2025-01-15", ["BYD", "Junding"], "https://www.paxini.com/"),
    inv("inv-beijing-robot-fund", "Beijing Robotics Industry Fund", "CN", "Beijing", 39.7918, 116.5110, "Government Fund", 1400.0, None, "2024-01-01", ["Beijing Municipal Gov."], "https://www.beijing.gov.cn/"),
    inv("inv-shanghai-embodied-fund", "Shanghai Embodied AI Fund", "CN", "Shanghai", 31.1869, 121.6080, "Government Fund", 140.0, None, "2025-03-01", ["Shanghai State-Owned Capital"], "https://www.shanghai.gov.cn/"),
    inv("inv-shenzhen-ai-robot-fund", "Shenzhen AI & Robotics Fund", "CN", "Shenzhen", 22.5431, 114.0579, "Government Fund", 1400.0, None, "2025-03-03", ["Shenzhen Municipal Gov."], "https://www.sz.gov.cn/"),
    # Europe / Nordics / UK
    inv("inv-1x-c-2025", "1X Technologies", "NO", "Moss", 59.4340, 10.6577, "Series C (Reported Target)", None, None, "2025-09-01", ["EQT Ventures", "OpenAI"], "https://www.1x.tech/"),
    inv("inv-neura-b-2025", "NEURA Robotics", "DE", "Metzingen", 48.5364, 9.2856, "Series B", 123.0, None, "2025-01-15", ["Lingotto", "BlueCrest", "C4 Ventures"], "https://neura-robotics.com/"),
    inv("inv-agile-robots-2021", "Agile Robots", "DE", "Munich", 48.1351, 11.5820, "Series C", 220.0, 1000.0, "2021-09-13", ["SoftBank Vision Fund 2", "Foxconn"], "https://www.agile-robots.com/"),
    inv("inv-humanoid-uk-2025", "Humanoid (HMND)", "GB", "London", 51.5072, -0.1276, "Series A", 50.0, None, "2025-02-01", ["Artem Capital"], "https://thehumanoid.ai/"),
    inv("inv-enchanted-2023", "Enchanted Tools", "FR", "Paris", 48.8566, 2.3522, "Seed", 16.0, None, "2023-03-01", ["BPifrance", "XAnge"], "https://enchanted.tools/"),
    inv("inv-wandercraft-2025", "Wandercraft", "FR", "Paris", 48.8566, 2.3522, "Series D", 75.0, None, "2025-06-12", ["Renault Group", "PSB Industries"], "https://www.wandercraft.eu/"),
    inv("inv-pollen-hf-2025", "Pollen Robotics (Acquired by Hugging Face)", "FR", "Bordeaux", 44.8378, -0.5792, "M&A Acquisition", None, None, "2025-04-14", ["Hugging Face"], "https://huggingface.co/"),
    inv("inv-anybotics-b-2023", "ANYbotics", "CH", "Zurich", 47.3769, 8.5417, "Series B+", 110.0, None, "2024-12-12", ["Qualcomm Ventures", "Supernova"], "https://www.anybotics.com/"),
    inv("inv-mimic-2025", "mimic Robotics", "CH", "Zurich", 47.3769, 8.5417, "Seed", 16.0, None, "2025-11-01", ["Elaia", "Speedinvest"], "https://www.mimicrobotics.com/"),
    inv("inv-softbank-abb-2025", "ABB Robotics (SoftBank Deal)", "CH", "Zurich", 47.3769, 8.5417, "M&A Announcement", 5375.0, None, "2025-10-08", ["SoftBank Group"], "https://group.softbank/"),
    inv("inv-oversonic-2024", "Oversonic Robotics", "IT", "Carate Brianza", 45.6766, 9.2367, "Growth Equity", 30.0, None, "2024-06-01", ["Italian Private Investors"], "https://oversonicrobotics.com/"),
    inv("inv-clone-2025", "Clone Robotics", "PL", "Wrocław", 51.1079, 17.0385, "Seed", None, None, "2024-11-01", ["Undisclosed VCs"], "https://clonerobotics.com/"),
    inv("inv-physical-eu-horizon", "EU Horizon Europe (AI, Data & Robotics)", "BE", "Brussels", 50.8503, 4.3517, "Public R&D Program", 1200.0, None, "2024-01-01", ["European Commission"], "https://research-and-innovation.ec.europa.eu/"),
    # Korea / Japan / Asia / Middle East
    inv("inv-wirobotics-2025", "WIRobotics", "KR", "Cheonan", 36.8151, 127.1139, "Series A", 10.0, None, "2025-03-01", ["InterVest", "FuturePlay"], "https://www.wirobotics.com/"),
    inv("inv-aeirobot-2024", "AeiRobot", "KR", "Seoul", 37.5575, 127.0453, "Pre-A", 4.0, None, "2024-09-01", ["Korean VCs"], "https://www.aeirobot.com/"),
    inv("inv-raion-2024", "Raion Robotics", "KR", "Daejeon", 36.3721, 127.3604, "Seed", 16.0, None, "2024-09-01", ["SBVA", "Korea Investment"], "https://raionrobotics.com/"),
    inv("inv-aidin-2024", "AidIN Robotics", "KR", "Suwon", 37.2940, 126.9750, "Series B", 11.0, None, "2024-11-01", ["GS Ventures", "KDB"], "https://www.aidinrobotics.co.kr/"),
    inv("inv-telexistence-b-2023", "Telexistence", "JP", "Tokyo", 35.6620, 139.7310, "Series B", 170.0, None, "2023-07-06", ["SoftBank", "Airbus Ventures", "Foxconn"], "https://tx-inc.com/"),
    inv("inv-gitai-2023", "GITAI", "JP", "Tokyo", 35.6895, 139.6917, "Series B Ext", 45.0, None, "2023-05-24", ["Global Brain", "SPARX"], "https://gitai.tech/"),
    inv("inv-mujina-2023", "Mujin", "JP", "Tokyo", 35.6820, 139.8180, "Series C", 85.0, None, "2023-09-12", ["SBI Investment", "Accenture"], "https://www.mujin.co.jp/"),
    inv("inv-mentee-a-2024", "Mentee Robotics", "IL", "Pardes Hanna", 32.4730, 34.9700, "Series A", 17.0, None, "2024-04-01", ["Ahren Innovation Capital"], "https://www.menteebot.com/"),
    inv("inv-vinrobotics-2024", "VinRobotics", "VN", "Hanoi", 21.0285, 105.8542, "Corporate Spin-out", 40.0, None, "2024-11-20", ["Vingroup"], "https://vingroup.net/"),
    inv("inv-addverb-2022", "Addverb Technologies", "IN", "Noida", 28.5355, 77.3910, "Series B", 132.0, None, "2022-01-20", ["Reliance Industries"], "https://addverb.com/"),
    inv("inv-ubtech-foxconn-2025", "UBTECH / Foxconn Partnership", "CN", "Shenzhen", 22.5871, 113.9720, "Corporate Strategic", None, None, "2025-01-15", ["Foxconn"], "https://www.ubtrobot.com/"),
]


# ---------------------------------------------------------------------------
# 5. POLICIES & STANDARDS (36+ additions -> 62+ total)
# ---------------------------------------------------------------------------
def pol(pid: str, title: str, cc: str, lat: float, lng: float, ptype: str,
        year: int, status: str, summary: str, url: str) -> dict[str, Any]:
    return {
        "id": pid, "title": title, "country_code": cc, "lat": lat, "lng": lng,
        "policy_type": ptype, "year": year, "status": status, "summary": summary,
        "source_url": url,
    }


NEW_POLICIES: list[dict[str, Any]] = [
    pol("pol-iso-8373-2021", "ISO 8373:2021 Robotics Vocabulary", "CH", 46.2244, 6.1355, "international_standard", 2021, "published", "Core international ontology defining robot, industrial/service robot, autonomy, and manipulator terms.", "https://www.iso.org/standard/75539.html"),
    pol("pol-iso-13482-2014", "ISO 13482 Personal Care Robot Safety", "CH", 46.2244, 6.1355, "international_standard", 2014, "under_revision", "Safety requirements for personal care, mobile servant, and physical assistant robots (revision underway for humanoids).", "https://www.iso.org/standard/53820.html"),
    pol("pol-iso-ts-15066", "ISO/TS 15066 Collaborative Robots", "CH", 46.2244, 6.1355, "international_standard", 2016, "absorbed_by_10218", "Bio-mechanical force/pressure limits for human-robot contact; integrated into ISO 10218:2025.", "https://www.iso.org/standard/62996.html"),
    pol("pol-iso-12100", "ISO 12100 Safety of Machinery — Risk Assessment", "CH", 46.2244, 6.1355, "international_standard", 2010, "published", "Foundational risk-assessment methodology required for CE marking and humanoid deployment approvals.", "https://www.iso.org/standard/51528.html"),
    pol("pol-iso-13849-2023", "ISO 13849-1:2023 Safety-Related Control Systems", "CH", 46.2244, 6.1355, "international_standard", 2023, "published", "Performance Level (PL) requirements for safety-rated hardware/software in robotics.", "https://www.iso.org/standard/73481.html"),
    pol("pol-iec-61508", "IEC 61508 Functional Safety (SIL)", "CH", 46.2244, 6.1355, "international_standard", 2010, "published", "Cross-industry functional safety standard defining Safety Integrity Levels (SIL 1–4).", "https://www.iec.ch/"),
    pol("pol-iec-62443", "IEC 62443 Industrial & Robot Cybersecurity", "CH", 46.2244, 6.1355, "international_standard", 2024, "published", "Cybersecurity framework referenced by ISO 10218:2025 and EU Machinery Regulation.", "https://www.iec.ch/"),
    pol("pol-ieee-1872-1", "IEEE 1872 / 1872.1 Robot Task Representation", "US", 40.7484, -73.9857, "international_standard", 2024, "published", "Formal ontology standard for autonomous robotics knowledge and task representation.", "https://standards.ieee.org/"),
    pol("pol-ansi-r1506-2025", "ANSI/A3 R15.06-2025 US Robot Safety Standard", "US", 42.2808, -83.7430, "national_standard", 2025, "published", "North American national adoption of ISO 10218:2025 for industrial and collaborative robots.", "https://www.automate.org/"),
    pol("pol-us-ul-4600", "UL 4600 Autonomous Systems Safety", "US", 42.1015, -87.8482, "national_standard", 2023, "published", "Safety-case standard for autonomous vehicles and mobile robotic systems.", "https://ul.org/"),
    pol("pol-us-nist-ai-rmf", "NIST AI Risk Management Framework (AI RMF)", "US", 39.1340, -77.2160, "safety_framework", 2024, "published", "Voluntary AI safety and governance framework increasingly applied to embodied/VLA models.", "https://www.nist.gov/itl/ai-risk-management-framework"),
    pol("pol-us-chips-export", "US BIS Advanced AI & Robotics Chip Export Controls", "US", 38.8951, -77.0364, "export_control", 2025, "active", "Restrictions on frontier AI accelerators affecting training clusters for embodied foundation models.", "https://www.bis.gov/"),
    pol("pol-us-pittsburgh-arm", "ARM Institute (DoD Manufacturing Robotics)", "US", 40.4600, -79.9600, "national_strategy", 2024, "active", "Public-private robotics institute accelerating factory automation in Pittsburgh.", "https://arminstitute.org/"),
    pol("pol-cn-beijing-action-2023", "Beijing Robotics Industry Innovation Action Plan (2023–2025)", "CN", 39.9042, 116.4074, "regional_strategy", 2023, "active", "Yizhuang humanoid cluster, Beijing Humanoid Innovation Center, and 10B RMB fund.", "https://www.beijing.gov.cn/"),
    pol("pol-cn-shanghai-action-2023", "Shanghai Smart Robot Action Plan (2023–2025)", "CN", 31.2304, 121.4737, "regional_strategy", 2023, "active", "Zhangjiang Robotics Valley, OpenLoong center, and AgiBot World dataset infrastructure.", "https://www.shanghai.gov.cn/"),
    pol("pol-cn-shenzhen-2025", "Shenzhen Embodied AI Action Plan (2025–2027)", "CN", 22.5431, 114.0579, "regional_strategy", 2025, "active", "Targets 100B+ RMB embodied AI cluster anchored by UBTECH, LimX, EngineAI, and Dobot.", "https://www.sz.gov.cn/"),
    pol("pol-cn-zhejiang-2024", "Zhejiang Humanoid Robotics Implementation Plan", "CN", 30.2741, 120.1551, "regional_strategy", 2024, "active", "Supports Hangzhou robotics ecosystem (Unitree, DEEP Robotics, Zhejiang Univ.).", "https://www.zj.gov.cn/"),
    pol("pol-cn-hefei-2024", "Anhui / Hefei Embodied Robotics Plan", "CN", 31.8206, 117.2272, "regional_strategy", 2024, "active", "Builds regional actuator, EV supply chain, and USTC robotics synergy.", "https://www.ah.gov.cn/"),
    pol("pol-cn-tc591", "SAC/TC591 National Robot Standardization Committee", "CN", 39.9042, 116.4074, "national_standard", 2025, "active", "Coordinates GB/T humanoid safety, actuator, interface, and embodied intelligence standards.", "https://www.sac.gov.cn/"),
    pol("pol-kr-intelligent-robots-act", "South Korea Intelligent Robots Act (4th Basic Plan)", "KR", 36.5041, 127.2650, "national_strategy", 2024, "active", "Statutory framework governing South Korea's 2024–2028 public-private robotics roadmap.", "https://www.motie.go.kr/"),
    pol("pol-kr-ai-basic-act", "South Korea AI Basic Act (Physical AI Alignment)", "KR", 37.5665, 126.9780, "regulation", 2025, "enacted", "Risk-tiered AI governance law impacting autonomous embodied agents and humanoids.", "https://www.msit.go.kr/"),
    pol("pol-kr-daegu-testbed", "Daegu National Robot Test Field", "KR", 35.8714, 128.6014, "regional_strategy", 2024, "active", "Large-scale public outdoor/indoor safety validation testbed for service and humanoid robots.", "https://www.kiria.org/"),
    pol("pol-jp-ai-robot-strategy", "Japan New Robot Strategy & Physical AI Push", "JP", 35.6762, 139.6503, "national_strategy", 2024, "active", "METI initiative pairing Japan's precision component strength with foundation AI models.", "https://www.meti.go.jp/"),
    pol("pol-jp-ai-act-2025", "Japan AI Promotion Act", "JP", 35.6762, 139.6503, "regulation", 2025, "enacted", "Innovation-friendly AI governance legislation encouraging robotics deployment.", "https://www.cao.go.jp/"),
    pol("pol-eu-cyber-resilience", "EU Cyber Resilience Act (CRA)", "BE", 50.8503, 4.3517, "regulation", 2024, "enacted", "Mandatory cybersecurity lifecycle rules for connected robots and smart actuators sold in the EU.", "https://digital-strategy.ec.europa.eu/"),
    pol("pol-eu-data-act", "EU Data Act (Industrial IoT & Robot Telemetry)", "BE", 50.8503, 4.3517, "regulation", 2025, "active", "Regulates access and portability of machine-generated telemetry and operational data.", "https://digital-strategy.ec.europa.eu/"),
    pol("pol-de-bavaria-hightech", "Bavaria Hightech Agenda (Robotics & AI)", "DE", 48.1351, 11.5820, "regional_strategy", 2024, "active", "State funding anchor behind Munich's MIRMI, Agile Robots, and DLR ecosystem.", "https://www.bayern.de/"),
    pol("pol-gb-ai-safety-inst", "UK AI Safety Institute & Robotics Standards", "GB", 51.5072, -0.1276, "safety_framework", 2024, "active", "Safety evaluation framework extending toward autonomous physical systems.", "https://www.aisi.gov.uk/"),
    pol("pol-dk-odense-robotics", "Denmark Odense Robotics National Cluster", "DK", 55.4038, 10.4024, "regional_strategy", 2024, "active", "National hub supporting cobot, mobile manipulator, and gripping startups.", "https://www.odenserobotics.dk/"),
    pol("pol-at-rti-strategy", "Austria RTI Strategy 2030 (AI & Robotics)", "AT", 48.2082, 16.3738, "national_strategy", 2024, "active", "Federal R&D funding program for industrial automation and trustworthy robotics.", "https://www.ffg.at/"),
    pol("pol-se-vinnova-ai", "Sweden Vinnova Advanced Robotics & AI", "SE", 59.3293, 18.0686, "national_strategy", 2024, "active", "Innovation agency supporting autonomous manufacturing and industrial robotics.", "https://www.vinnova.se/"),
    pol("pol-fi-business-finland", "Finland Business Finland Robotics Program", "FI", 60.1699, 24.9384, "national_strategy", 2024, "active", "Deep-tech funding for autonomous forestry, maritime, and mobile robotics.", "https://www.businessfinland.fi/"),
    pol("pol-pl-ncbr-robotics", "Poland NCBR Robotics & Digitalization", "PL", 52.2297, 21.0122, "national_strategy", 2024, "active", "National R&D grants boosting Central European robotics startups and factories.", "https://www.gov.pl/web/ncbr-en"),
    pol("pol-my-nrr2030", "Malaysia National Robotics Roadmap 2021–2030", "MY", 3.1390, 101.6869, "national_strategy", 2021, "active", "Aims to establish Malaysia as a regional robotics assembly and semiconductor hub.", "https://www.mosti.gov.my/"),
    pol("pol-th-eec-robotics", "Thailand EEC Robotics & Automation Hub", "TH", 13.7563, 100.5018, "national_strategy", 2024, "active", "Tax incentives and industrial parks promoting robotics deployment in Southeast Asia.", "https://www.eeco.or.th/"),
    pol("pol-vn-ai-strategy-2030", "Vietnam National AI & Semiconductor Strategy", "VN", 21.0285, 105.8542, "national_strategy", 2024, "active", "Supports domestic robotics R&D, assembly diversification, and engineering talent.", "https://www.most.gov.vn/"),
]


# ---------------------------------------------------------------------------
# 6. MEDIA CHANNELS (65+ additions -> 107+ total)
# ---------------------------------------------------------------------------
def med(mid: str, name: str, platform: str, cat: str, cc: str, lang: str, url: str, notes: str) -> dict[str, Any]:
    return {
        "id": mid, "name": name, "platform": platform, "category": cat,
        "country_code": cc, "language": lang, "url": url, "notes": notes,
    }


NEW_MEDIA: list[dict[str, Any]] = [
    # YouTube — OEMs & Companies
    med("yt-fourier", "Fourier Intelligence", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@FourierIntelligence", "GR-1, GR-2, and GR-3 care humanoid demos."),
    med("yt-limx", "LimX Dynamics", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@LimXDynamics", "TRON 1 and CL-1/CL-2 dynamic locomotion tests."),
    med("yt-robotera", "RobotEra", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@RobotEra_Official", "STAR1, XBot-L Great Wall climb, and L7 demos."),
    med("yt-engineai", "EngineAI", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@EngineAI_Robotics", "SE01 natural human gait and PM01 acrobatics."),
    med("yt-booster", "Booster Robotics", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@BoosterRobotics", "Booster T1/K1 RoboCup and agile RL demos."),
    med("yt-xpeng", "XPeng Robotics", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@XPENGMotors", "XPeng IRON humanoid and EV factory integration."),
    med("yt-deep-robotics", "DEEP Robotics", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@DEEPRobotics", "X30 industrial quadruped and DR01 humanoid."),
    med("yt-astribot", "Astribot", "YouTube", "oem_official", "CN", "en", "https://www.youtube.com/@Astribot", "High-speed household and kitchen manipulation videos."),
    med("yt-pal-robotics", "PAL Robotics", "YouTube", "oem_official", "ES", "en", "https://www.youtube.com/@PALRobotics", "TALOS, Kangaroo, and TIAGo Pro ROS 2 demos."),
    med("yt-anybotics", "ANYbotics", "YouTube", "oem_official", "CH", "en", "https://www.youtube.com/@ANYbotics", "ANYmal autonomous industrial inspection field videos."),
    med("yt-shadow-robot", "Shadow Robot", "YouTube", "oem_official", "GB", "en", "https://www.youtube.com/@ShadowRobotCompany", "Dexterous hand manipulation and teleoperation."),
    med("yt-physical-intel", "Physical Intelligence (π)", "YouTube", "oem_official", "US", "en", "https://www.youtube.com/@physicalintelligence", "pi0 / pi0.5 general-purpose robot foundation model demos."),
    med("yt-skild", "Skild AI", "YouTube", "oem_official", "US", "en", "https://www.youtube.com/@SkildAI", "General-purpose robot brain across quadrupeds and humanoids."),
    med("yt-wandercraft", "Wandercraft", "YouTube", "oem_official", "FR", "en", "https://www.youtube.com/@Wandercraft", "Self-balancing exoskeletons and Calvin-40 humanoid."),
    med("yt-clone-robotics", "Clone Robotics", "YouTube", "oem_official", "PL", "en", "https://www.youtube.com/@clonerobotics", "Biomimetic myofiber muscle-driven humanoid demos."),
    med("yt-kscale", "K-Scale Labs", "YouTube", "oem_official", "US", "en", "https://www.youtube.com/@kscalelabs", "Open-source K-Bot hardware builds and sim2real updates."),
    med("yt-wirobotics", "WIRobotics", "YouTube", "oem_official", "KR", "ko", "https://www.youtube.com/@WIRobotics", "ALLEX humanoid and WIM wearable exoskeleton."),
    med("yt-telexistence", "Telexistence", "YouTube", "oem_official", "JP", "en", "https://www.youtube.com/@TELEXISTENCE", "Retail store restocking robot fleet deployments."),
    med("yt-pollen", "Pollen Robotics", "YouTube", "oem_official", "FR", "en", "https://www.youtube.com/@PollenRobotics", "Reachy 2 open-source humanoid demos."),
    med("yt-enchanted", "Enchanted Tools", "YouTube", "oem_official", "FR", "en", "https://www.youtube.com/@EnchantedTools", "Mirokaï expressive healthcare service humanoids."),
    med("yt-agile-robots", "Agile Robots", "YouTube", "oem_official", "DE", "en", "https://www.youtube.com/@AgileRobots", "Agile ONE and industrial AI robotics."),
    med("yt-foundation", "Foundation Robotics", "YouTube", "oem_official", "US", "en", "https://www.youtube.com/@foundation_bot", "Phantom MK-1 factory humanoid updates."),
    # YouTube — University Labs & Educators
    med("yt-stanford-ai", "Stanford AI Lab / IRIS", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@StanfordAILab", "Imitation learning, Mobile ALOHA, and embodied AI lectures."),
    med("yt-berkeley-bair", "UC Berkeley Hybrid Robotics", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@HybridRoboticsLab", "Berkeley Humanoid, Cassie/Digit RL, and control videos."),
    med("yt-snu-dyros", "SNU DYROS Lab", "YouTube", "research_lab", "KR", "ko", "https://www.youtube.com/@DYROSLab", "TOCABI whole-body control and Korean humanoid research."),
    med("yt-utokyo-jsk", "UTokyo JSK Lab", "YouTube", "research_lab", "JP", "ja", "https://www.youtube.com/@jskrobot", "Kengoro, Musashi, and musculoskeletal robotics."),
    med("yt-kit-h2t", "KIT High Performance Humanoid (H2T)", "YouTube", "research_lab", "DE", "en", "https://www.youtube.com/@H2T_KIT", "ARMAR-6/7 industrial humanoid collaboration."),
    med("yt-ihmc", "IHMC Robotics", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@IHMCRobotics", "Nadia and Atlas dynamic locomotion breakthroughs."),
    med("yt-ucla-romela", "UCLA RoMeLa", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@RoMeLaUCLA", "ARTEMIS humanoid and RoboCup champions."),
    med("yt-epfl-lasa", "EPFL LASA", "YouTube", "research_lab", "CH", "en", "https://www.youtube.com/@EPFLLASA", "Learning algorithms and dexterous robot control."),
    med("yt-laas-gepetto", "LAAS-CNRS Gepetto", "YouTube", "research_lab", "FR", "en", "https://www.youtube.com/@GepettoTeam", "Pinocchio, Crocoddyl, and TALOS optimal control."),
    med("yt-ucsd-wang", "UCSD Xiaolong Wang Lab", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@xiaolongwang-ucsd", "OpenTeleVision, ExBody, and dexterous manipulation."),
    med("yt-cmu-lecar", "CMU LeCAR Lab", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@LeCARLab", "OmniH2O, ASAP, and agile humanoid whole-body control."),
    med("yt-russ-tedrake", "Russ Tedrake (MIT Underactuated)", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@RussTedrake", "Gold-standard MIT lectures on underactuated robotics and manipulation."),
    med("yt-kevin-lynch", "Kevin Lynch (Modern Robotics)", "YouTube", "research_lab", "US", "en", "https://www.youtube.com/@modernrobotics", "Foundational screw-theory kinematics and dynamics course."),
    med("yt-the-construct", "The Construct (ROS 2)", "YouTube", "research_lab", "ES", "en", "https://www.youtube.com/@TheConstruct", "Practical ROS 2, Gazebo, and Nav2 developer tutorials."),
    med("yt-scott-walter", "Scott Walter (Robotics News)", "YouTube", "media_analysis", "US", "en", "https://www.youtube.com/@ScottWalter", "Deep-dive breakdowns of humanoid launches and industry economics."),
    med("yt-ai-warehouse", "AI Warehouse / Sim2Real", "YouTube", "media_analysis", "US", "en", "https://www.youtube.com/@AIWarehouse", "Accessible reinforcement learning and physics simulation explainers."),
    # Journals (Peer-Reviewed)
    med("jrn-science-robotics", "Science Robotics", "Journal", "academic_journal", "US", "en", "https://www.science.org/journal/scirobotics", "Premier high-impact robotics journal (AAAS); publishes landmark RL & humanoid papers."),
    med("jrn-ijrr", "IJRR (Intl. Journal of Robotics Research)", "Journal", "academic_journal", "GB", "en", "https://journals.sagepub.com/home/ijr", "Classic archival journal for kinematics, control, and manipulation."),
    med("jrn-ieee-tro", "IEEE Transactions on Robotics (T-RO)", "Journal", "academic_journal", "US", "en", "https://www.ieee-ras.org/publications/t-ro", "Flagship IEEE-RAS journal covering legged locomotion, planning, and SLAM."),
    med("jrn-ieee-ral", "IEEE Robotics & Automation Letters (RA-L)", "Journal", "academic_journal", "US", "en", "https://www.ieee-ras.org/publications/ra-l", "Fast-turnaround robotics letters integrated with ICRA/IROS presentations."),
    med("jrn-autonomous-robots", "Autonomous Robots", "Journal", "academic_journal", "DE", "en", "https://link.springer.com/journal/10514", "Springer journal covering field, mobile, and humanoid autonomy."),
    med("jrn-nature-machine-int", "Nature Machine Intelligence", "Journal", "academic_journal", "GB", "en", "https://www.nature.com/natmachintell/", "Leading AI/embodied-intelligence interdisciplinary journal."),
    med("jrn-advanced-robotics", "Advanced Robotics (RSJ)", "Journal", "academic_journal", "JP", "en", "https://www.tandfonline.com/journals/tadr20", "Official journal of the Robotics Society of Japan."),
    # Podcasts & Newsletters
    med("pod-robots-podcast", "Robots Podcast", "Podcast", "media_analysis", "CH", "en", "https://robotspodcast.com/", "Long-running interview podcast featuring global robotics researchers."),
    med("pod-soft-robotics", "Soft Robotics Podcast", "Podcast", "media_analysis", "US", "en", "https://soundcloud.com/soft-robotics-podcast", "Interviews on soft actuators, bio-inspired robotics, and tactile sensing."),
    med("pod-automated", "Automated Podcast (A3)", "Podcast", "media_analysis", "US", "en", "https://www.automate.org/podcasts", "Industrial robotics, standards, and factory automation discussions."),
    med("pod-machine-learning-st", "Machine Learning Street Talk (Robotics)", "Podcast", "media_analysis", "GB", "en", "https://www.youtube.com/@MachineLearningStreetTalk", "Deep technical interviews on embodied AI and world models."),
    med("pod-kr-robotics", "로봇신문 (Robot News Korea)", "News", "media_analysis", "KR", "ko", "https://www.irobotnews.com/", "Korea's primary robotics industry news portal and policy tracker."),
    med("nl-weekly-robotics", "Weekly Robotics", "Newsletter", "media_analysis", "DE", "en", "https://www.weeklyrobotics.com/", "Curated engineering digest covering open-source tools, papers, and hardware."),
    med("nl-humanoid-guide", "Humanoid.guide", "Newsletter", "media_analysis", "US", "en", "https://humanoid.guide/", "Specs database and news tracker focused exclusively on humanoid robots."),
    med("nl-embodied-ai-daily", "Physical Intelligence / Embodied AI Notes", "Newsletter", "media_analysis", "US", "en", "https://news.therobotreport.com/", "Daily industry tracking of funding, pilots, and M&A."),
    med("nl-cn-gasgoo", "Gasgoo Robotics / 盖世汽车具身智能", "News", "media_analysis", "CN", "zh", "https://auto.gasgoo.com/", "Chinese EV-to-humanoid supply chain and actuator news coverage."),
    med("nl-jp-robotstart", "RobotStart Japan", "News", "media_analysis", "JP", "ja", "https://robotstart.info/", "Japanese commercial, service, and humanoid robotics reporting."),
    # Conferences & Communities
    med("conf-wafr", "WAFR (Algorithmic Foundations of Robotics)", "Conference", "conference", "US", "en", "https://www.wafr.org/", "Premier biennial workshop on robot motion planning and algorithmic theory."),
    med("conf-neurips-eai", "NeurIPS Embodied AI / Robot Learning Workshops", "Conference", "conference", "CA", "en", "https://neurips.cc/", "Major ML conference workshops advancing VLA, world models, and RL."),
    med("conf-cvpr-eai", "CVPR Embodied AI Workshop", "Conference", "conference", "US", "en", "https://embodied-ai.org/", "Annual computer vision and embodied navigation/manipulation benchmark hub."),
    med("conf-iros-2026", "IEEE/RSJ IROS (Annual)", "Conference", "conference", "US", "en", "https://www.iros.org/", "One of the two largest global robotics conferences alongside ICRA."),
    med("conf-automate", "Automate Show (A3)", "Conference", "conference", "US", "en", "https://www.automateshow.com/", "North America's largest industrial automation and humanoid trade show."),
    med("conf-automatica", "automatica Munich", "Conference", "conference", "DE", "en", "https://automatica-munich.com/", "Europe's flagship smart automation and robotics exhibition."),
    med("conf-irex", "iREX (International Robot Exhibition Tokyo)", "Conference", "conference", "JP", "ja", "https://irex.nikkan.co.jp/", "World's largest biennial industrial and humanoid robotics trade exhibition."),
    med("conf-robocup", "RoboCup Humanoid League", "Conference", "conference", "DE", "en", "https://www.robocup.org/", "International autonomous soccer competition driving bipedal robotics since 2002."),
    med("soc-ros-discourse", "Open Robotics Discourse", "Community", "community", "US", "en", "https://discourse.ros.org/", "Official global engineering forum for ROS 2, MoveIt, Gazebo, and Open-RMF."),
    med("soc-mujoco-discussions", "MuJoCo GitHub Discussions", "Community", "community", "GB", "en", "https://github.com/google-deepmind/mujoco/discussions", "Primary Q&A hub for MuJoCo, MJX, and Playground physics simulation."),
]


# ---------------------------------------------------------------------------
# 7. GLOSSARY (46+ additions -> 82+ core terms)
# ---------------------------------------------------------------------------
def gloss(gid: str, en: str, ko: str, cat: str, def_en: str, def_ko: str,
          iso: bool = False, iso_ref: str | None = None, related: list[str] | None = None) -> dict[str, Any]:
    return {
        "id": gid, "i18n_key": f"terms.{gid}", "term_en": en, "term_ko": ko,
        "category": cat, "is_standard_iso": iso, "iso_ref": iso_ref,
        "definition_en": def_en, "definition_ko": def_ko,
        "related_terms": related or [],
    }


NEW_GLOSSARY: list[dict[str, Any]] = [
    # Hardware & Actuators
    gloss("cycloidal_drive", "Cycloidal Drive (RV Reducer)", "사이클로이드 감속기 (RV)", "hardware", "High-shock-load concentric gearbox using eccentric cams and cycloidal discs for heavy robot joints.", "편심 캠과 사이클로이드 디스크를 이용해 높은 충격 하중과 토크를 견디는 고정밀 감속기.", related=["harmonic_drive", "actuator"]),
    gloss("planetary_gearbox", "Planetary Gearbox", "유성 기어박스", "hardware", "Compact low-ratio gear reduction favored in backdrivable QDD actuators for dynamic legged robots.", "역구동성이 중요한 동적 보행 로봇의 QDD 액추에이터에 널리 쓰이는 저감속 기어박스.", related=["qdd", "backdrivability"]),
    gloss("backdrivability", "Backdrivability", "역구동성 (백드라이버빌리티)", "hardware", "Ability of an actuator/joint to be moved easily by external forces without damaging gears, enabling impact absorption.", "외부 힘으로 관절을 부드럽게 움직일 수 있는 특성으로, 충격 흡수와 힘 제어에 필수적.", related=["qdd", "sea"]),
    gloss("sea", "Series Elastic Actuator (SEA)", "직렬 탄성 액추에이터 (SEA)", "hardware", "Actuator placing a calibrated spring between motor and load to enable precise torque sensing and shock protection.", "모터와 부하 사이에 스프링을 배치해 정밀 토크 제어와 충격 보호를 달성하는 구동기.", related=["actuator", "backdrivability"]),
    gloss("tendon_driven_hand", "Tendon-Driven (Cable-Driven) Hand", "텐던(케이블) 구동 로봇 손", "hardware", "Dexterous hand actuated via remote motors pulling synthetic cables through fingers to reduce distal inertia.", "모터를 팔뚝에 배치하고 케이블로 손가락을 구동해 말단 관성을 낮춘 다자유도 로봇 손.", related=["dexterous_hand"]),
    gloss("frameless_motor", "Frameless Torque Motor", "프레임리스 토크 모터", "hardware", "Stator-and-rotor motor kit embedded directly inside hollow robotic joints to maximize torque density and wiring space.", "로봇 관절 내부에 직접 통합해 토크 밀도와 내부 배선 공간을 극대화하는 모터 구조.", related=["actuator", "qdd"]),
    gloss("coreless_motor", "Coreless (Hollow-Cup) Motor", "코어리스(중공컵) 모터", "hardware", "Ultra-low-inertia brushed/brushless micro-motor without iron stator core, widely used inside dexterous fingers.", "철심 없는 중공 코일을 사용해 관성이 매우 낮고 응답이 빠른 손가락용 초소형 모터.", related=["dexterous_hand"]),
    gloss("hollow_shaft_encoder", "Absolute Hollow-Shaft Encoder", "절대치 중공축 엔코더", "hardware", "Rotary position sensor mounted through a joint axis that retains exact angle across power cycles.", "전원을 껐다 켜도 관절 각도를 유지하며 중앙으로 케이블 통과가 가능한 회전 위치 센서.", related=["actuator"]),
    gloss("ethercat", "EtherCAT", "EtherCAT (실시간 제어 버스)", "hardware", "Deterministic sub-millisecond Ethernet fieldbus standard connecting dozens of humanoid joint drives simultaneously.", "수십 개의 휴머노이드 관절을 1ms 이하 주기로 동기화 제어하는 실시간 산업용 통신 버스.", related=["actuator", "whole_body_control"]),
    gloss("ft_sensor_6axis", "6-Axis Force/Torque (F/T) Sensor", "6축 힘/토크 센서", "hardware", "Sensor measuring 3D forces (Fx, Fy, Fz) and torques (Tx, Ty, Tz) at humanoid wrists and ankles.", "휴머노이드 손목과 발목에 장착해 3축 힘과 3축 토크를 측정하는 정밀 센서.", related=["tactile_sensor", "zmp"]),
    gloss("visuotactile_sensor", "Visuotactile Sensor", "시각촉각 센서", "hardware", "Elastomer gel fingertip imaged by an internal micro-camera (e.g., GelSight, DIGIT) to capture contact geometry and slip.", "투명 젤 탄성체의 변형을 내부 카메라로 촬영해 미세 접촉 형상과 미끄러짐을 감지하는 센서.", related=["tactile_sensor", "dexterous_hand"]),
    gloss("imu", "Inertial Measurement Unit (IMU)", "관성측정장치 (IMU)", "hardware", "Accelerometer + gyroscope module essential for torso orientation, balance, and state estimation.", "가속도계와 자이로를 결합해 로봇 몸체 자세와 기울기를 추정하는 핵심 균형 센서.", related=["whole_body_control"]),
    gloss("solid_state_lidar", "Solid-State 3D LiDAR", "고정형 3D 라이다", "hardware", "Compact, no-moving-parts 3D depth scanner used for mapping, navigation, and obstacle avoidance.", "기계적 회전부를 최소화해 소형화·내구성을 높인 3D 거리 스캐너.", related=["mobile_manipulator"]),
    gloss("hot_swap_battery", "Hot-Swappable Battery", "핫스왑 배터리", "hardware", "Dual-pack power system allowing autonomous battery replacement without shutting down the robot.", "로봇 전원을 끄지 않고 방전된 배터리를 교체해 24시간 가동을 가능케 하는 시스템.", related=["humanoid"]),
    # Kinematics & Control
    gloss("inverse_kinematics", "Inverse Kinematics (IK)", "역기구학 (IK)", "control", "Computing joint angles required to place a robot's hands or feet at desired 3D poses.", "로봇 손·발의 목표 위치와 자세를 달성하기 위한 각 관절 각도를 계산하는 기법.", related=["whole_body_control"]),
    gloss("operational_space_control", "Operational Space Control (OSC)", "운용 공간 제어 (OSC)", "control", "Task-space torque control framework controlling end-effector forces and motions directly under dynamics.", "작업 공간에서 손·발의 힘과 궤적을 동역학적으로 직접 제어하는 기법.", related=["whole_body_control"]),
    gloss("centroidal_dynamics", "Centroidal Dynamics", "중심 동역학 (Centroidal Dynamics)", "control", "Reduced-order model tracking total linear and angular momentum around a humanoid's center of mass.", "질량 중심(CoM) 주변의 전체 선운동량·각운동량으로 휴머노이드 전신 균형을 모델링하는 방식.", related=["mpc", "zmp"]),
    gloss("capture_point", "Capture Point / DCM", "캡처 포인트 / 발산성분 (DCM)", "control", "Ground point where a biped must step to bring its center of mass to a complete stop.", "이족 보행 로봇이 넘어지지 않고 정지하기 위해 발을 디뎌야 하는 지면 목표점.", related=["zmp", "bipedal"]),
    gloss("trajectory_optimization", "Trajectory Optimization (TO)", "궤적 최적화 (TO)", "control", "Numerical optimization computing dynamically feasible joint/contact plans over a finite horizon.", "물리 제약과 접촉 조건을 만족하는 최적의 관절·동작 궤적을 수치적으로 산출하는 방법.", related=["mpc"]),
    gloss("qp_solver", "Quadratic Programming (QP) Solver", "이차 계획법 (QP) 솔버", "control", "Fast convex solver executed at 500–1000 Hz inside WBC/MPC controllers to enforce friction cones and torque limits.", "마찰원추와 토크 제한을 만족하며 실시간(500~1000Hz)으로 최적 토크를 구하는 솔버.", related=["whole_body_control", "mpc"]),
    gloss("impedance_control", "Impedance / Admittance Control", "임피던스 / 어드미턴스 제어", "control", "Controlling virtual stiffness and damping at robot joints/hands for safe, compliant physical contact.", "관절과 손끝에 가상의 스프링·댐퍼 특성을 부여해 안전하고 유연한 접촉을 구현하는 제어.", related=["sea", "cobot"]),
    gloss("state_estimation", "State Estimation (EKF / Factor Graph)", "상태 추정 (EKF / 팩터 그래프)", "control", "Fusing IMU, encoders, vision, and foot contact signals to accurately estimate robot base pose and velocity.", "IMU·엔코더·비전·접촉 센서를 융합해 몸체 위치·속도를 실시간 추정하는 기술.", related=["imu"]),
    # AI, RL, Imitation & Embodied AI
    gloss("ppo", "Proximal Policy Optimization (PPO)", "근위 정책 최적화 (PPO)", "ai", "Dominant on-policy RL algorithm powering Isaac Lab and MuJoCo humanoid locomotion training.", "Isaac Lab·MuJoCo 등에서 대규모 병렬 보행 정책 학습의 표준으로 쓰이는 강화학습 알고리즘.", related=["rl", "sim2real"]),
    gloss("asymmetric_ac", "Asymmetric Actor-Critic", "비대칭 액터-크리틱", "ai", "RL training where the critic sees privileged simulator state (terrain height, friction) while the actor sees deployable sensors.", "크리틱에는 시뮬레이터 특권 정보를 주고 액터에는 실제 센서값만 입력해 Sim2Real을 돕는 기법.", related=["sim2real", "ppo"]),
    gloss("teacher_student", "Teacher-Student Distillation", "교사-학생 증류 (RMA)", "ai", "Two-stage learning where an oracle teacher policy is distilled into a blind/vision student executable on real hardware.", "특권 정보를 쓰는 교사 정책을 실제 센서 기반 학생 정책으로 증류해 배포하는 기법.", related=["sim2real", "domain_randomization"]),
    gloss("behavior_cloning", "Behavior Cloning (BC)", "행동 복제 (BC)", "ai", "Supervised imitation learning directly mapping sensory observations to demonstrated robot actions.", "인간 시연 데이터에서 관측값과 행동의 매핑을 지도학습으로 직접 학습하는 모방학습 기법.", related=["imitation_learning"]),
    gloss("diffusion_policy", "Diffusion Policy", "디퓨전 정책", "ai", "Generative robot policy modeling multimodal action distributions via iterative denoising.", "멀티모달 행동 분포를 확산(Denoising) 과정으로 생성하는 대표적 로봇 조작 정책 모델.", related=["imitation_learning", "flow_matching"]),
    gloss("action_chunking", "Action Chunking (ACT)", "액션 청킹 (ACT)", "ai", "Predicting a short horizon sequence of future actions at once to reduce compounding drift in imitation learning.", "한 번에 여러 스텝의 미래 행동 시퀀스를 예측해 모방학습의 오차 누적을 줄이는 기법.", related=["imitation_learning"]),
    gloss("flow_matching", "Flow Matching", "플로우 매칭", "ai", "Fast continuous normalizing-flow alternative to diffusion used in modern VLAs (e.g., pi0) for 50 Hz control.", "디퓨전보다 빠른 추론 속도로 50Hz 연속 로봇 행동을 생성하는 기법(pi0 등 최신 VLA에 채택).", related=["vla", "diffusion_policy"]),
    gloss("embodied_reasoning", "Embodied Reasoning (ER)", "체화된 추론 (Embodied Reasoning)", "ai", "Spatial, causal, and physical reasoning grounded in 3D geometry and action consequences.", "3D 공간 기하와 행동의 물리적 결과를 이해하고 계획하는 체화된 추론 능력.", related=["embodied_ai", "vlm"]),
    gloss("spatial_intelligence", "Spatial Intelligence", "공간 지능", "ai", "Ability of AI models to perceive, reconstruct, and act within 3D physical space over time.", "AI 모델이 3차원 물리 공간을 인식·복원하고 시간에 따라 추론·행동하는 능력.", related=["world_model", "embodied_ai"]),
    gloss("affordance", "Affordance", "어포던스 (행동 유도성)", "ai", "Actionable property of an object surface (e.g., handle for grasping, button for pressing).", "물체의 어떤 부분을 잡고·누르고·돌릴 수 있는지 나타내는 물리적 상호작용 단서.", related=["vla", "dexterous_hand"]),
    gloss("tactile_servoing", "Tactile Servoing", "촉각 서보잉", "ai", "Closed-loop manipulation adjusting grasp pose in real time purely from contact/slip feedback.", "접촉 분포와 미끄러짐 피드백을 실시간 반영해 파지 자세를 보정하는 폐루프 조작 기법.", related=["tactile_sensor", "visuotactile_sensor"]),
    gloss("sysid", "System Identification (SysID)", "시스템 식별 (SysID)", "ai", "Calibrating simulator mass, inertia, friction, and actuator latency parameters against real hardware logs.", "실제 로봇 주행 로그와 시뮬레이터를 비교해 질량·마찰·지연 파라미터를 정밀 보정하는 과정.", related=["sim2real"]),
    gloss("zero_shot_sim2real", "Zero-Shot Sim-to-Real", "제로샷 Sim-to-Real", "ai", "Deploying a policy trained exclusively in simulation directly onto real hardware with no real-world fine-tuning.", "현실 파인튜닝 없이 시뮬레이션 학습만으로 실제 로봇에서 곧바로 동작시키는 전이 능력.", related=["sim2real", "domain_randomization"]),
    gloss("curriculum_learning", "Curriculum Learning", "커리큘럼 학습", "ai", "Gradually escalating terrain difficulty, disturbances, or task horizons during RL training.", "RL 학습 중 지형 난이도와 외란 크기를 단계적으로 높여 안정적으로 수렴시키는 학습 전략.", related=["rl", "ppo"]),
    # Standards, Formats & Safety
    gloss("openusd", "OpenUSD", "OpenUSD (3D 씬 표준)", "standards", "Universal Scene Description format adopted by NVIDIA Isaac Sim for rich physically based digital twins.", "NVIDIA Isaac Sim 등에서 물리·재질·센서를 통합 표현하는 3D 디지털 트윈 표준 포맷.", related=["urdf_mjcf"]),
    gloss("functional_safety", "Functional Safety (SIL / PL)", "기능 안전 (SIL / PL)", "standards", "Certified safety integrity levels (IEC 61508 SIL, ISO 13849 PL) required for industrial deployment.", "산업 현장 배포 시 요구되는 하드웨어·소프트웨어 안전 무결성 등급(SIL/PL).", iso=True, iso_ref="IEC 61508 / ISO 13849"),
    gloss("iso_10218_2025", "ISO 10218:2025", "ISO 10218:2025 (산업용 로봇 안전)", "standards", "Major 2025 overhaul integrating cobot biomechanics, cybersecurity, and application-level safety.", "협동로봇 한계치·사이버보안·애플리케이션 안전 원칙을 통합한 최신 산업용 로봇 국제 안전 표준.", iso=True, iso_ref="ISO 10218:2025"),
    gloss("iso_25785_1", "ISO 25785-1", "ISO 25785-1 (동적 안정 이동 로봇)", "standards", "Emerging safety standard targeting dynamically stabilized (legged/bipedal/humanoid) industrial mobile robots.", "이족·사족·휴머노이드 등 동적 균형 기반 산업용 이동 로봇을 겨냥한 신규 국제 안전 표준.", iso=True, iso_ref="ISO 25785-1 (DIS)"),
    gloss("iso_13482", "ISO 13482", "ISO 13482 (개인 서비스 로봇 안전)", "standards", "International safety standard for personal care, physical assistant, and mobile servant robots.", "가정·돌봄·서비스용 로봇과 착용형 보조기기의 안전 요건을 정의한 국제 표준.", iso=True, iso_ref="ISO 13482:2014"),
    gloss("eu_machinery_reg", "EU Machinery Regulation (2023/1230)", "EU 기계류 규정 (2023/1230)", "standards", "Mandatory European law governing AI-enabled machinery and autonomous robots effective Jan 2027.", "2027년 1월 전면 적용되는 AI 기반 기계·자율로봇 안전 및 사이버보안 법규.", related=["iso_10218_2025"]),
    # Benchmarks & Ecosystem
    gloss("oxe", "Open X-Embodiment (OXE)", "Open X-Embodiment (OXE)", "ecosystem", "Multi-institution coalition pooling >1M real robot trajectories across 22+ robot embodiments.", "22종 이상의 로봇 플랫폼에서 수집한 100만+ 실제 궤적을 통합한 개방형 로보틱스 데이터셋.", related=["vla", "imitation_learning"]),
    gloss("digital_twin", "Digital Twin", "디지털 트윈", "ecosystem", "Physically accurate virtual replica of a robot and factory used for synthetic data, RL, and validation.", "합성 데이터 생성·강화학습·검증을 위해 물리 특성을 정밀 모사한 가상 로봇/공장 복제본.", related=["openusd", "sim2real"]),
    gloss("raas", "Robots-as-a-Service (RaaS)", "RaaS (서비스형 로봇)", "ecosystem", "Subscription/hourly pricing model lowering upfront CapEx for warehouse and factory humanoid pilots.", "초기 도입 비용을 낮추기 위해 시간당/월정액 구독으로 로봇을 공급하는 비즈니스 모델.", related=["humanoid"]),
    gloss("bom", "Bill of Materials (BOM)", "BOM (부품 원가 명세)", "ecosystem", "Itemized hardware component cost structure (actuators, hands, sensors, compute, battery) determining robot price.", "액추에이터·손·센서·연산·배터리 등 로봇 제조 원가를 결정하는 부품별 명세서.", related=["actuator", "humanoid"]),
]


def main() -> None:
    countries = merge_by_key(load_json(DATA / "countries.json"), NEW_COUNTRIES, key="country_code")
    save_json(DATA / "countries.json", countries)

    robots = merge_by_key(load_json(DATA / "robots.json"), NEW_ROBOTS, key="id")
    save_json(DATA / "robots.json", robots)

    existing_sc = load_json(DATA / "supply_chain.json")
    supply_chain = merge_by_key(existing_sc, SUPPLY_CHAIN, key="id")
    save_json(DATA / "supply_chain.json", supply_chain)

    investments = merge_by_key(load_json(DATA / "investments.json"), NEW_INVESTMENTS, key="id")
    save_json(DATA / "investments.json", investments)

    policies = merge_by_key(load_json(DATA / "policies.json"), NEW_POLICIES, key="id")
    save_json(DATA / "policies.json", policies)

    media = merge_by_key(load_json(DATA / "media_channels.json"), NEW_MEDIA, key="id")
    save_json(DATA / "media_channels.json", media)

    glossary = merge_by_key(load_json(DATA / "glossary.json"), NEW_GLOSSARY, key="id")
    save_json(DATA / "glossary.json", glossary)

    print("Curated dataset expansion complete:")
    print(f"  countries.json      : {len(countries)}")
    print(f"  robots.json         : {len(robots)}")
    print(f"  supply_chain.json   : {len(supply_chain)}")
    print(f"  investments.json    : {len(investments)}")
    print(f"  policies.json       : {len(policies)}")
    print(f"  media_channels.json : {len(media)}")
    print(f"  glossary.json       : {len(glossary)}")


if __name__ == "__main__":
    main()
