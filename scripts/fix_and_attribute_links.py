#!/usr/bin/env python3
"""Deterministic link cleanup & explicit source_name attribution across curated datasets.

Fixes:
  - Hijacked spam / domain-for-sale / bare-IP redirects / NXDOMAIN / HTTP 404 / HTTP 520 links
  - Redirected corporate domains updated to canonical URLs
  - 19 dead YouTube @handles (upgraded to verified YouTube handles or verified official lab portals)
  - Removes dead 404 `video_url` entries from robots.json
  - Populates explicit `source_name` on every investments.json & policies.json record
  - Replaces matching broken URLs in scripts/expand_curated_datasets.py and docs/*.md
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DOCS = ROOT / "docs"

# Exact URL replacements applied across JSON, expand_curated_datasets.py, and docs/*.md
GLOBAL_URL_MAP: dict[str, str] = {
    # Hijacked / Domain-for-sale / Bare-IP / Dead-DNS / 404 / 520
    "https://www.kelisensing.com/": "https://www.kelichina.com/",
    "https://www.boardwalkrobotics.com/": "https://www.foundation.bot/",
    "https://www.aldebaran.com/": "https://www.softbankrobotics.com/",
    "https://www.iros.org/": "https://www.ieee-ras.org/conferences-workshops/financially-co-sponsored/iros",
    "https://www.menteebotics.com/": "https://www.menteebot.com/",
    "https://www.aeirobot.com/": "https://www.arobot4all.com/",
    "https://drcd.kaist.ac.kr/": "https://arxiv.org/abs/2312.16368",
    "https://global.honda/en/tech/ASIMO/": "https://global.honda/en/ASIMO/",
    "https://robonaut.jsc.nasa.gov/": "https://www.nasa.gov/",
    "https://nextage.kawada.jp/": "http://nextage.kawada.jp/en/",
    "https://cast.ut.ac.ir/": "https://ut.ac.ir/en",
    "https://www.intelrealsense.com/": "https://www.realsenseai.com/",
    "https://www.xcc-bearing.com/": "https://www.xcc-zxz.com/",
    "https://www.njgy.com/": "http://www.njyigong.cn/",
    "https://www.wuxibest.com/": "http://www.wuxibest.com/",
    "https://www.kscale.dev/": "https://github.com/kscalelabs",
    "https://www.humanoidroboticstechnology.com/": "https://www.robotera.com/",
    "https://news.therobotreport.com/": "https://www.therobotreport.com/",
    "https://soundcloud.com/soft-robotics-podcast": "https://softroboticstoolkit.com/",
    # Questionable aggregator roots -> official company sites
    "https://www.newmarketpitch.com/": "https://www.unitree.com/",
    "https://aifundingtracker.com/": "https://www.therobotreport.com/",
    "https://www.humanoidsdaily.com/": "https://www.therobotreport.com/",
    # Canonical corporate/org redirect updates
    "https://www.boosterobotics.com/": "https://www.booster.tech/",
    "https://www.engineeredarts.co.uk/": "https://engineeredarts.com/",
    "https://muksrobotics.com/": "https://moox.bot/",
    "https://www.movella.com/": "https://www.xsens.com/",
    "https://nlaic.com/": "https://aic4nl.nl/",
    "https://discourse.ros.org/": "https://discourse.openrobotics.org/",
    "https://www.henglihydraulic.com/": "https://www.henglihydraulics.com/",
    "https://www.celeramotion.com/": "https://www.novanta.com/robotics-automation/",
    "https://www.sanhuagroup.com/": "https://www.zjshc.com/",
    "https://www.brainco.cn/": "https://www.brainco.tech/",
    "https://www.ewellix.com/": "https://www.schaeffler.com/",
}

# Exact YouTube 404 channel fixes: id -> (new_url, new_platform, new_notes_suffix_or_None)
MEDIA_OVERRIDES: dict[str, tuple[str, str, str | None]] = {
    "yt-agibot": ("https://www.agibot.com/", "Official Site", "Official AgiBot portal (A2/G1/X1/X2 product & media updates)."),
    "yt-nvidia-robotics": ("https://www.youtube.com/@NVIDIAOmniverse", "YouTube", "NVIDIA Omniverse, Isaac Lab, GR00T & Physical AI demos."),
    "yt-mit-biomimetic": ("https://biomimetics.mit.edu/", "Lab Portal", "MIT Biomimetic Robotics Lab official site & publications."),
    "yt-eth-rsl": ("https://www.youtube.com/@leggedrobotics", "YouTube", "ETH Zurich Robotic Systems Lab (ANYmal & legged RL)."),
    "yt-cmu-ri": ("https://www.ri.cmu.edu/", "Lab Portal", "CMU Robotics Institute official portal & lab videos."),
    "yt-fourier": ("https://www.youtube.com/@FourierIntelligence-Robotics", "YouTube", "Fourier GR-1, GR-2, and GR-3 care humanoid demos."),
    "yt-robotera": ("https://www.robotera.com/", "Official Site", "RobotEra official site (STAR1, XBot-L, L7)."),
    "yt-engineai": ("https://www.engineai.com.cn/", "Official Site", "EngineAI official site (SE01, PM01, SA01, T800)."),
    "yt-shadow-robot": ("https://www.youtube.com/@ShadowRobot", "YouTube", "Shadow Robot dexterous hand manipulation & teleoperation."),
    "yt-stanford-ai": ("https://ai.stanford.edu/", "Lab Portal", "Stanford AI Lab official research & embodied AI portal."),
    "yt-berkeley-bair": ("https://hybrid-robotics.berkeley.edu/", "Lab Portal", "UC Berkeley Hybrid Robotics Lab official site."),
    "yt-snu-dyros": ("https://dyros.snu.ac.kr/", "Lab Portal", "Seoul National University DYROS Lab (TOCABI WBC)."),
    "yt-utokyo-jsk": ("https://www.jsk.t.u-tokyo.ac.jp/", "Lab Portal", "University of Tokyo JSK Lab (Kengoro, Musashi)."),
    "yt-kit-h2t": ("https://h2t.iar.kit.edu/", "Lab Portal", "KIT High Performance Humanoid Technologies (ARMAR-6/7)."),
    "yt-ucla-romela": ("https://www.romela.org/", "Lab Portal", "UCLA RoMeLa official lab portal (ARTEMIS)."),
    "yt-epfl-lasa": ("https://www.epfl.ch/labs/lasa/", "Lab Portal", "EPFL Learning Algorithms & Systems Laboratory (LASA)."),
    "yt-laas-gepetto": ("https://www.laas.fr/en/teams/gepetto/", "Lab Portal", "LAAS-CNRS Gepetto team (Pinocchio, Crocoddyl, TALOS)."),
    "yt-ucsd-wang": ("https://xiaolonw.github.io/", "Lab Portal", "UCSD Xiaolong Wang Lab (OpenTeleVision, ExBody)."),
    "yt-russ-tedrake": ("https://underactuated.csail.mit.edu/", "Lab Portal", "MIT Underactuated Robotics course & lectures by Russ Tedrake."),
    "pod-soft-robotics": ("https://softroboticstoolkit.com/", "Community", "Open-source soft robotics toolkit, tutorials, and resources."),
    "nl-embodied-ai-daily": ("https://www.therobotreport.com/", "News", "Daily industry tracking of humanoid funding, pilots, and M&A."),
}

# Dead 404 video_url entries to remove from robots.json
DEAD_VIDEO_URLS = {
    "https://www.youtube.com/@MITBiomimeticRoboticsLab",
    "https://www.youtube.com/@AgiBot_Official",
    "https://www.youtube.com/@ETHRoboticSystemsLab",
}

# Domain -> Human-readable publisher/source name
DOMAIN_SOURCE_NAMES: dict[str, str] = {
    "figure.ai": "Figure AI Official",
    "therobotreport.com": "The Robot Report",
    "skild.ai": "Skild AI Official",
    "apptronik.com": "Apptronik Official",
    "xpeng.com": "XPeng Official",
    "galbot.com": "Galbot Official",
    "robotera.com": "RobotEra Official",
    "limxdynamics.com": "LimX Dynamics Official",
    "engineai.com.cn": "EngineAI Official",
    "booster.tech": "Booster Robotics Official",
    "unitree.com": "Unitree Robotics Official",
    "fftai.com": "Fourier Intelligence Official",
    "agibot.com": "AgiBot Official",
    "neura-robotics.com": "NEURA Robotics Official",
    "1x.tech": "1X Technologies Official",
    "menteebot.com": "Mentee Robotics Official",
    "news.samsung.com": "Samsung Newsroom",
    "rainbow-robotics.com": "Rainbow Robotics Official",
    "sanctuary.ai": "Sanctuary AI Official",
    "physicalintelligence.company": "Physical Intelligence Official",
    "agilityrobotics.com": "Agility Robotics Official",
    "fieldai.com": "FieldAI Official",
    "dyna.co": "Dyna Robotics Official",
    "generalistai.com": "Generalist AI Official",
    "dexterity.ai": "Dexterity Official",
    "bedrockrobotics.com": "Bedrock Robotics Official",
    "foundation.bot": "Foundation Robotics Official",
    "github.com": "GitHub",
    "sunday.ai": "Sunday Robotics Official",
    "reflexrobotics.com": "Reflex Robotics Official",
    "genesis-ai.company": "Genesis AI Official",
    "co.bot": "Collaborative Robotics Official",
    "aboutamazon.com": "Amazon News",
    "hyundai.com": "Hyundai Motor Group",
    "thebotcompany.com": "The Bot Company Official",
    "persona.ai": "Persona AI Official",
    "ubtrobot.com": "UBTECH Robotics Official",
    "spirit-ai.com": "Spirit AI Official",
    "astribot.com": "Astribot Official",
    "galaxea-ai.com": "Galaxea AI Official",
    "lejurobot.com": "Leju Robotics Official",
    "magiclab.top": "MagicLab Official",
    "noetixrobotics.com": "Noetix Robotics Official",
    "deeprobotics.cn": "DEEP Robotics Official",
    "dobot-robots.com": "Dobot Robotics Official",
    "robosense.ai": "RoboSense Official",
    "paxini.com": "PaXini Tech Official",
    "beijing.gov.cn": "Beijing Municipal Gov.",
    "shanghai.gov.cn": "Shanghai Municipal Gov.",
    "sz.gov.cn": "Shenzhen Municipal Gov.",
    "zj.gov.cn": "Zhejiang Provincial Gov.",
    "ah.gov.cn": "Anhui Provincial Gov.",
    "sac.gov.cn": "SAC China Standards",
    "gov.cn": "Gov.cn (State Council China)",
    "miit.gov.cn": "MIIT China",
    "mofcom.gov.cn": "MOFCOM China",
    "agile-robots.com": "Agile Robots Official",
    "thehumanoid.ai": "Humanoid (HMND) Official",
    "enchanted.tools": "Enchanted Tools Official",
    "wandercraft.eu": "Wandercraft Official",
    "huggingface.co": "Hugging Face",
    "anybotics.com": "ANYbotics Official",
    "mimicrobotics.com": "mimic Robotics Official",
    "group.softbank": "SoftBank Group",
    "oversonicrobotics.com": "Oversonic Robotics Official",
    "clonerobotics.com": "Clone Robotics Official",
    "research-and-innovation.ec.europa.eu": "European Commission",
    "digital-strategy.ec.europa.eu": "European Commission",
    "eur-lex.europa.eu": "EUR-Lex (EU Law)",
    "ec.europa.eu": "European Commission",
    "wirobotics.com": "WIRobotics Official",
    "arobot4all.com": "AeiRobot Official",
    "raionrobotics.com": "Raion Robotics Official",
    "aidinrobotics.co.kr": "AidIN Robotics Official",
    "tx-inc.com": "Telexistence Official",
    "gitai.tech": "GITAI Official",
    "mujin.co.jp": "Mujin Official",
    "vingroup.net": "Vingroup Official",
    "addverb.com": "Addverb Technologies Official",
    "iso.org": "ISO Standards",
    "iec.ch": "IEC Standards",
    "standards.ieee.org": "IEEE Standards",
    "automate.org": "A3 (Assoc. for Advancing Automation)",
    "ul.org": "UL Standards & Engagement",
    "nist.gov": "NIST (U.S.)",
    "bis.gov": "U.S. BIS",
    "arminstitute.org": "ARM Institute",
    "motie.go.kr": "MOTIE Korea",
    "msit.go.kr": "MSIT Korea",
    "kiria.org": "KIRIA Korea",
    "meti.go.jp": "METI Japan",
    "cao.go.jp": "Cabinet Office Japan",
    "bayern.de": "Bavaria State Gov.",
    "aisi.gov.uk": "UK AI Safety Institute",
    "aria.org.uk": "UK ARIA",
    "odenserobotics.dk": "Odense Robotics",
    "ffg.at": "FFG Austria",
    "vinnova.se": "Vinnova Sweden",
    "businessfinland.fi": "Business Finland",
    "gov.pl": "Gov.pl / NCBR Poland",
    "mosti.gov.my": "MOSTI Malaysia",
    "eeco.or.th": "Thailand EEC",
    "most.gov.vn": "MOST Vietnam",
    "meity.gov.in": "MeitY India",
    "nrp.gov.sg": "Singapore NRP",
    "robotics-institute-germany.de": "Robotics Institute Germany",
    "bmbf.de": "BMBF Germany",
    "anr.fr": "ANR France 2030",
    "jst.go.jp": "JST Japan (Moonshot)",
    "vision2030.gov.sa": "Saudi Vision 2030",
    "ai.gov.ae": "UAE AI Office",
    "industry.gov.au": "Australia DISR",
    "moea.gov.tw": "MOEA Taiwan",
    "aic4nl.nl": "AIC4NL Netherlands",
    "innovationisrael.org.il": "Israel Innovation Authority",
    "eurobotics.net": "euRobotics",
    "ai.ethz.ch": "ETH AI Center",
    "ised-isde.canada.ca": "ISED Canada",
    "iit.it": "IIT (Italy)",
    "pif.gov.sa": "Prosperity7 / PIF",
}


def host_of(url: str) -> str:
    m = re.match(r"https?://(?:www\.)?([^/:?#]+)", url or "", re.IGNORECASE)
    return m.group(1).lower() if m else ""


def infer_source_name(url: str, fallback_entity: str = "") -> str:
    h = host_of(url)
    if h in DOMAIN_SOURCE_NAMES:
        return DOMAIN_SOURCE_NAMES[h]
    # suffix match
    for dom, name in DOMAIN_SOURCE_NAMES.items():
        if h.endswith("." + dom):
            return name
    if fallback_entity:
        return f"{fallback_entity} ({h})" if h else fallback_entity
    return h or "Official Source"


def remap_url(u: str | None) -> str | None:
    if not u:
        return u
    return GLOBAL_URL_MAP.get(u, u)


def main() -> None:
    # 1. robots.json
    robots = json.loads((DATA / "robots.json").read_text(encoding="utf-8"))
    r_fixed = 0
    for r in robots:
        old = r.get("official_url")
        new = remap_url(old)
        if new != old:
            r["official_url"] = new
            r_fixed += 1
        if r.get("id") == "boardwalk-alex" and "Acquired by Foundation" not in (r.get("notes") or ""):
            r["notes"] = (r.get("notes") or "").strip() + " (Acquired by Foundation Robotics.)"
        if r.get("video_url") in DEAD_VIDEO_URLS:
            del r["video_url"]
            r_fixed += 1
        elif r.get("video_url"):
            old_v = r.get("video_url")
            new_v = remap_url(old_v)
            if new_v != old_v:
                r["video_url"] = new_v
                r_fixed += 1
    (DATA / "robots.json").write_text(json.dumps(robots, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 2. supply_chain.json
    sc = json.loads((DATA / "supply_chain.json").read_text(encoding="utf-8"))
    sc_fixed = 0
    for s in sc:
        old = s.get("official_url")
        new = remap_url(old)
        if new != old:
            s["official_url"] = new
            sc_fixed += 1
    (DATA / "supply_chain.json").write_text(json.dumps(sc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 3. investments.json (fix URLs + add source_name)
    invs = json.loads((DATA / "investments.json").read_text(encoding="utf-8"))
    inv_fixed = 0
    for inv in invs:
        old = inv.get("source_url")
        # Special per-entity overrides when aggregator was removed
        if inv.get("id") == "inv-skild-c":
            new = "https://www.skild.ai/"
        elif inv.get("id") == "inv-apptronik-a-ext":
            new = "https://apptronik.com/"
        elif inv.get("id") == "inv-xpeng-iron":
            new = "https://www.xpeng.com/"
        elif inv.get("id") == "inv-engineai-b":
            new = "https://www.engineai.com.cn/"
        elif inv.get("id") == "inv-figure-c":
            new = "https://www.figure.ai/"
        else:
            new = remap_url(old)
        if new != old:
            inv["source_url"] = new
            inv_fixed += 1
        inv["source_name"] = infer_source_name(inv.get("source_url") or "", inv.get("entity") or "")
    (DATA / "investments.json").write_text(json.dumps(invs, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 4. policies.json (fix URLs + add source_name)
    pols = json.loads((DATA / "policies.json").read_text(encoding="utf-8"))
    pol_fixed = 0
    for p in pols:
        old = p.get("source_url")
        new = remap_url(old)
        if new != old:
            p["source_url"] = new
            pol_fixed += 1
        p["source_name"] = infer_source_name(p.get("source_url") or "", p.get("title") or "")
    (DATA / "policies.json").write_text(json.dumps(pols, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 5. media_channels.json
    media = json.loads((DATA / "media_channels.json").read_text(encoding="utf-8"))
    m_fixed = 0
    for m in media:
        mid = m.get("id")
        if mid in MEDIA_OVERRIDES:
            url, plat, notes = MEDIA_OVERRIDES[mid]
            m["url"] = url
            m["platform"] = plat
            if notes:
                m["notes"] = notes
            m_fixed += 1
        else:
            old = m.get("url")
            new = remap_url(old)
            if new != old:
                m["url"] = new
                m_fixed += 1
    (DATA / "media_channels.json").write_text(json.dumps(media, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 6. Sync replacements in scripts/expand_curated_datasets.py & docs/*.md
    targets = [ROOT / "scripts" / "expand_curated_datasets.py"] + sorted(DOCS.glob("*.md"))
    files_updated = 0
    for path in targets:
        txt = path.read_text(encoding="utf-8")
        new_txt = txt
        for old_u, new_u in GLOBAL_URL_MAP.items():
            if old_u in new_txt:
                new_txt = new_txt.replace(old_u, new_u)
        # Replace broken YouTube URLs in docs
        for mid, (new_u, _, _) in MEDIA_OVERRIDES.items():
            pass
        yt_map = {
            "https://www.youtube.com/@MITBiomimeticRoboticsLab": "https://biomimetics.mit.edu/",
            "https://www.youtube.com/@AgiBot_Official": "https://www.agibot.com/",
            "https://www.youtube.com/@ETHRoboticSystemsLab": "https://www.youtube.com/@leggedrobotics",
            "https://www.youtube.com/@NVIDIARobotics": "https://www.youtube.com/@NVIDIAOmniverse",
            "https://www.youtube.com/@CMURoboticsInstitute": "https://www.ri.cmu.edu/",
            "https://www.youtube.com/@FourierIntelligence": "https://www.youtube.com/@FourierIntelligence-Robotics",
            "https://www.youtube.com/@RobotEra_Official": "https://www.robotera.com/",
            "https://www.youtube.com/@EngineAI_Robotics": "https://www.engineai.com.cn/",
            "https://www.youtube.com/@ShadowRobotCompany": "https://www.youtube.com/@ShadowRobot",
            "https://www.youtube.com/@StanfordAILab": "https://ai.stanford.edu/",
            "https://www.youtube.com/@HybridRoboticsLab": "https://hybrid-robotics.berkeley.edu/",
            "https://www.youtube.com/@DYROSLab": "https://dyros.snu.ac.kr/",
            "https://www.youtube.com/@jskrobot": "https://www.jsk.t.u-tokyo.ac.jp/",
            "https://www.youtube.com/@H2T_KIT": "https://h2t.iar.kit.edu/",
            "https://www.youtube.com/@RoMeLaUCLA": "https://www.romela.org/",
            "https://www.youtube.com/@EPFLLASA": "https://www.epfl.ch/labs/lasa/",
            "https://www.youtube.com/@GepettoTeam": "https://www.laas.fr/en/teams/gepetto/",
            "https://www.youtube.com/@xiaolongwang-ucsd": "https://xiaolonw.github.io/",
            "https://www.youtube.com/@RussTedrake": "https://underactuated.csail.mit.edu/",
        }
        for old_u, new_u in yt_map.items():
            if old_u in new_txt:
                new_txt = new_txt.replace(old_u, new_u)
        if new_txt != txt:
            path.write_text(new_txt, encoding="utf-8")
            files_updated += 1

    print(f"Link cleanup complete:")
    print(f"  robots.json fixed       : {r_fixed}")
    print(f"  supply_chain.json fixed : {sc_fixed}")
    print(f"  investments.json fixed  : {inv_fixed} (source_name added to all {len(invs)})")
    print(f"  policies.json fixed     : {pol_fixed} (source_name added to all {len(pols)})")
    print(f"  media_channels fixed    : {m_fixed}")
    print(f"  scripts/docs updated    : {files_updated}")


if __name__ == "__main__":
    main()
