#!/usr/bin/env python3
"""Backfill release_year on data/robots.json (152/152) and build canonical data/timeline.json:
  - 6 historical eras (1973-2026)
  - ~200+ chronologically sorted bilingual (EN/KO) world-history milestones
  - Precomputed yearly_snapshots (global + country-by-country cumulative metrics)

Uses only Python 3 standard library.
"""

from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: Any, compact: bool = False) -> None:
    if compact:
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    else:
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


ROBOT_RELEASE_YEARS: dict[str, int] = {
    "tesla-optimus": 2023,
    "figure-03": 2024,
    "bd-atlas-electric": 2024,
    "agility-digit": 2019,
    "apptronik-apollo": 2023,
    "kscale-kbot": 2024,
    "berkeley-humanoid-platform": 2024,
    "mit-cheetah": 2018,
    "bd-spot": 2019,
    "unitree-g1": 2024,
    "unitree-h1": 2023,
    "unitree-go2": 2023,
    "agibot-a2": 2024,
    "ubtech-walker-s1": 2024,
    "fourier-gr2": 2024,
    "galbot-g1": 2024,
    "robotera-l7": 2024,
    "limx-oli": 2024,
    "booster-t1": 2024,
    "engineai-se01": 2024,
    "xpeng-iron": 2024,
    "openloong-qinglong": 2024,
    "tiangong": 2024,
    "kepler-forerunner": 2024,
    "rainbow-rby1": 2024,
    "robotis-ai-worker": 2025,
    "wirobotics-allex": 2025,
    "holiday-friday": 2025,
    "aeirobot-alice": 2024,
    "kaist-hound": 2023,
    "sogang-cheetaroid": 2024,
    "kawasaki-kaleido": 2017,
    "toyota-punyo": 2024,
    "aist-hrp5p": 2018,
    "tokyo-robotics-torobo": 2018,
    "neura-4ne1": 2024,
    "1x-neo": 2024,
    "humanoid-hmnd01": 2025,
    "ea-ameca": 2021,
    "sanctuary-phoenix": 2023,
    "pal-talos": 2017,
    "iit-ergocub": 2022,
    "oversonic-rotiro": 2022,
    "enchanted-mirokai": 2023,
    "pollen-reachy2": 2024,
    "anybotics-anymal": 2016,
    "clone-alpha": 2024,
    "mentee-menteebot": 2024,
    "qss-sara-muhammad": 2023,
    "muks-spaceo": 2024,
    "addverb-humanoid": 2025,
    "generative-bionics-gene01": 2026,
    "devanthro-robody": 2024,
    "dyna-robotics-dyna21": 2025,
    "lg-cloid": 2026,
    "techman-tm-humanoid": 2025,
    "foxconn-nurabot": 2025,
    "tii-arrc-humanoid": 2026,
}

ERAS: list[dict[str, Any]] = [
    {
        "id": "era-dawn",
        "start_year": 1973,
        "end_year": 1999,
        "title_en": "Dawn of Bipedal Walking",
        "title_ko": "이족보행의 여명기",
        "summary_en": "From Waseda University's WABOT-1 to Honda's secret E-series and P2 prototypes, pioneers proved full-scale machines could walk on two legs.",
        "summary_ko": "와세다대 WABOT-1부터 혼다 E시리즈·P2까지, 풀사이즈 기계가 두 발로 걸을 수 있음을 처음 증명한 개척기.",
    },
    {
        "id": "era-zmp",
        "start_year": 2000,
        "end_year": 2012,
        "title_en": "ASIMO, HUBO & ZMP Humanoids",
        "title_ko": "ASIMO·HUBO와 ZMP 전성기",
        "summary_en": "Zero-Moment Point (ZMP) control powered iconic research platforms: Honda ASIMO, AIST HRP-2, KAIST HUBO, Aldebaran NAO, and IIT iCub.",
        "summary_ko": "ZMP 균형 제어가 전성기를 맞으며 ASIMO, HRP-2, KAIST HUBO, NAO, iCub 같은 상징적 연구 플랫폼이 탄생.",
    },
    {
        "id": "era-drc",
        "start_year": 2013,
        "end_year": 2017,
        "title_en": "DARPA Challenge & Dynamic Agility",
        "title_ko": "DARPA 챌린지와 동적 균형 전환",
        "summary_en": "Disaster-response trials pushed bipedal robustness into real-world tasks; KAIST DRC-HUBO won the DRC Finals while hydraulic Atlas and collaborative safety rules emerged.",
        "summary_ko": "재난 대응 챌린지를 통해 이족 로봇의 실전성이 검증되었고, KAIST DRC-HUBO 우승 및 유압 Atlas·협동 안전 기준이 등장.",
    },
    {
        "id": "era-qdd-rl",
        "start_year": 2018,
        "end_year": 2021,
        "title_en": "QDD Actuators & Sim-to-Real RL",
        "title_ko": "QDD 액추에이터와 강화학습 혁명",
        "summary_en": "MIT Cheetah 3 and ETH ANYmal replaced rigid hydraulics with quasi-direct-drive (QDD) electric actuation and massively parallel RL policies.",
        "summary_ko": "MIT Cheetah 3와 ETH ANYmal이 유압 대신 전기식 QDD 액추에이터와 대규모 병렬 강화학습으로 패러다임을 전환.",
    },
    {
        "id": "era-vla-boom",
        "start_year": 2022,
        "end_year": 2024,
        "title_en": "Foundation Models, VLA & Commercial Pilots",
        "title_ko": "파운데이션 모델·VLA와 상용 파일럿 개화",
        "summary_en": "RT-2, Diffusion Policy, OpenVLA, and π0 fused multimodal AI with robotics while Unitree G1, Figure 02, Electric Atlas, and AgiBot launched factory pilots.",
        "summary_ko": "RT-2·Diffusion Policy·OpenVLA·π0가 로봇 제어와 결합하고, Unitree G1·Figure 02·Electric Atlas·AgiBot이 공장 파일럿에 돌입.",
    },
    {
        "id": "era-scale-standards",
        "start_year": 2025,
        "end_year": 2026,
        "title_en": "Mass Production, Physical AI & Global Standards",
        "title_ko": "양산·피지컬 AI와 글로벌 표준화 시대",
        "summary_en": "Billions in capital converged with full-stack standards: ISO 10218:2025, ISO 25785-1 CD, China's MIIT/TC8 HEIS 2026 (GB/T 48316-48317, SJ/T 12353-12357), and open platforms.",
        "summary_ko": "대규모 자본과 함께 ISO 10218:2025, ISO 25785-1, 중국 MIIT/TC8 HEIS 2026 표준체계, 오픈소스 레퍼런스 플랫폼이 본격 정착.",
    },
]


def era_for_year(year: int) -> str:
    for e in ERAS:
        if e["start_year"] <= year <= e["end_year"]:
            return e["id"]
    return ERAS[-1]["id"] if year > ERAS[-1]["end_year"] else ERAS[0]["id"]


def ev(
    eid: str,
    year: int,
    category: str,
    impact: str,
    cc: str,
    city: str,
    lat: float,
    lng: float,
    entity: str,
    title_en: str,
    title_ko: str,
    summary_en: str,
    summary_ko: str,
    source_url: str,
) -> dict[str, Any]:
    return {
        "id": eid,
        "year": year,
        "era_id": era_for_year(year),
        "category": category,
        "impact": impact,
        "country_code": cc,
        "city": city,
        "lat": lat,
        "lng": lng,
        "entity_name": entity,
        "title_en": title_en,
        "title_ko": title_ko,
        "summary_en": summary_en,
        "summary_ko": summary_ko,
        "source_url": source_url,
    }


CURATED_EVENTS: list[dict[str, Any]] = [
    ev("tl-1973-wabot1", 1973, "robot", "landmark", "JP", "Tokyo", 35.7090, 139.7195, "Waseda University",
       "WABOT-1: First full-scale anthropomorphic robot",
       "WABOT-1: 세계 최초의 풀사이즈 인간형 이족 로봇",
       "Waseda University unveiled WABOT-1, capable of static bipedal walking, two-handed gripping, and basic Japanese speech.",
       "와세다대학교가 정적 이족보행·양손 파지·기본 음성 대화가 가능한 세계 최초의 풀사이즈 휴머노이드 WABOT-1을 공개.",
       "https://www.humanoid.waseda.ac.jp/"),
    ev("tl-1986-honda-e0", 1986, "robot", "landmark", "JP", "Wako", 35.7810, 139.6056, "Honda Motor Co.",
       "Honda launches secret E0 bipedal walking program",
       "혼다 E0: 비밀 이족보행 로봇 연구 착수",
       "Honda began its seminal bipedal locomotion project with the E0 leg prototype, eventually leading to P2 and ASIMO.",
       "혼다가 E0 다리 프로토타입으로 이족보행 연구를 시작하며 훗날 P2와 ASIMO의 토대를 마련.",
       "https://global.honda/en/tech/ASIMO/"),
    ev("tl-1996-honda-p2", 1996, "robot", "landmark", "JP", "Wako", 35.7810, 139.6056, "Honda Motor Co.",
       "Honda P2 shocks the world with self-contained walking",
       "혼다 P2: 세계 최초 자립형 동적 이족보행 공개",
       "P2 demonstrated untethered walking, stair climbing, and push recovery, sparking global humanoid R&D.",
       "배터리 내장 자립형으로 계단 보행과 외력 복원을 시연해 전 세계 휴머노이드 연구 붐을 촉발.",
       "https://global.honda/en/tech/ASIMO/"),
    ev("tl-2000-asimo", 2000, "robot", "landmark", "JP", "Tokyo", 35.6762, 139.6503, "Honda Motor Co.",
       "Honda unveils ASIMO",
       "혼다 ASIMO 공개",
       "Honda's ASIMO became the defining icon of early-2000s humanoid robotics with smooth predictive walking.",
       "예측 균형 제어를 구현한 혼다 ASIMO가 공개되며 2000년대 휴머노이드의 상징으로 자리매김.",
       "https://global.honda/en/tech/ASIMO/"),
    ev("tl-2002-hrp2", 2002, "robot", "landmark", "JP", "Tsukuba", 36.0833, 140.1167, "AIST / Kawada",
       "HRP-2 Promet debuts as open research platform",
       "HRP-2 Promet: 일본 국가 연구용 휴머노이드 플랫폼",
       "AIST and Kawada launched HRP-2, powering decades of bipedal control and disaster-response research across Asia and Europe.",
       "AIST와 카와다가 공동 개발한 HRP-2가 등장해 일본·유럽 보행 제어 연구의 표준 플랫폼이 됨.",
       "https://www.kawadarobot.co.jp/"),
    ev("tl-2003-zmp-preview", 2003, "research", "landmark", "JP", "Tsukuba", 36.0833, 140.1167, "AIST (Shuuji Kajita)",
       "ZMP Preview Control paper published",
       "ZMP Preview Control 핵심 논문 발표",
       "Kajita et al. formalized preview control of Zero-Moment Point, establishing the classic bipedal walking controller.",
       "가지타 슈지 박사팀이 ZMP 예측 제어 기법을 정립하며 15년간 이족보행 교과서 표준으로 활용.",
       "https://doi.org/10.1109/ROBOT.2003.1241826"),
    ev("tl-2004-hubo", 2004, "robot", "landmark", "KR", "Daejeon", 36.3721, 127.3604, "KAIST (HUBO Lab)",
       "KAIST debuts HUBO (KHR-3)",
       "KAIST HUBO (KHR-3) 국내 최초 이족 휴머노이드",
       "Prof. Jun-Ho Oh's team at KAIST developed HUBO, putting South Korea on the global humanoid map.",
       "오준호 교수 연구팀이 개발한 HUBO가 공개되며 한국 휴머노이드 연구의 출발점이 됨.",
       "https://www.rainbow-robotics.com/"),
    ev("tl-2004-pal", 2004, "company", "major", "ES", "Barcelona", 41.3874, 2.1686, "PAL Robotics",
       "PAL Robotics founded in Barcelona",
       "유럽 연구용 휴머노이드 선두 PAL Robotics 설립",
       "Barcelona's PAL Robotics launched Europe's long-running line of ROS-ready research humanoids (REEM, TALOS, Kangaroo).",
       "유럽 연구소의 대표 ROS 기반 휴머노이드 플랫폼(REEM·TALOS) 공급사인 PAL Robotics가 설립.",
       "https://pal-robotics.com/"),
    ev("tl-2006-nao", 2006, "robot", "landmark", "FR", "Paris", 48.8566, 2.3522, "Aldebaran Robotics",
       "NAO launches for global HRI & RoboCup",
       "알데바란 NAO 공개 (교육·RoboCup 표준)",
       "Affordable compact humanoid NAO became the standard platform for university HRI and RoboCup SPL leagues.",
       "합리적 가격의 소형 휴머노이드 NAO가 출시되어 전 세계 교육·HRI·로보컵 표준으로 확산.",
       "https://www.softbankrobotics.com/"),
    ev("tl-2006-capture-point", 2006, "research", "landmark", "US", "Pensacola", 30.4213, -87.2169, "IHMC (Jerry Pratt)",
       "Capture Point push-recovery framework published",
       "Capture Point 외력 균형 복원 이론 발표",
       "IHMC introduced the Capture Point concept, advancing dynamic step-recovery beyond rigid ZMP.",
       "IHMC가 정적 ZMP의 한계를 넘어 외력에 발을 내디뎌 버티는 Capture Point 이론을 제안.",
       "https://doi.org/10.1109/ICHR.2006.321385"),
    ev("tl-2009-icub", 2009, "robot", "landmark", "IT", "Genoa", 44.4056, 8.9463, "IIT (Istituto Italiano di Tecnologia)",
       "iCub open-source cognitive humanoid spreads across EU",
       "IIT iCub 오픈소스 인지 휴머노이드 확산",
       "Genoa's IIT championed open-hardware/software cognitive robotics with iCub, adopted by dozens of European labs.",
       "이탈리아 기술원(IIT)이 하드웨어·소프트웨어 오픈소스 iCub을 보급하며 유럽 인지 휴머노이드 생태계 구축.",
       "https://www.iit.it/"),
    ev("tl-2010-iso12100", 2010, "policy", "major", "CH", "Geneva", 46.2244, 6.1355, "ISO",
       "ISO 12100 & IEC 61508 baseline machinery safety",
       "ISO 12100 · IEC 61508 기계·기능안전 기준 확립",
       "Foundational risk-assessment and functional-safety (SIL) standards that underpin later robotics safety compliance.",
       "후속 로봇 안전 표준의 토대가 되는 위험성 평가(ISO 12100) 및 기능안전(IEC 61508) 기준이 정립.",
       "https://www.iso.org/"),
    ev("tl-2011-rainbow", 2011, "company", "major", "KR", "Daejeon", 36.3504, 127.3845, "Rainbow Robotics",
       "Rainbow Robotics spun out of KAIST HUBO Lab",
       "KAIST HUBO 팀, 레인보우로보틱스 창업",
       "Rainbow Robotics commercialized HUBO actuators and cobots, later becoming Samsung Electronics' robotics subsidiary.",
       "HUBO 핵심 인력이 레인보우로보틱스를 설립하며 훗날 삼성전자 자회사 및 RB-Y1 개발로 이어짐.",
       "https://www.rainbow-robotics.com/"),
    ev("tl-2012-ubtech", 2012, "company", "major", "CN", "Shenzhen", 22.5431, 114.0579, "UBTECH Robotics",
       "UBTECH founded in Shenzhen",
       "선전 UBTECH(유비텍) 설립",
       "UBTECH began developing servo actuators and education/service humanoids, becoming the first listed humanoid OEM in 2023.",
       "서보 액추에이터 기반 휴머노이드 기업 UBTECH가 설립되어 2023년 세계 최초 휴머노이드 상장사가 됨.",
       "https://www.ubtrobot.com/"),
    ev("tl-2013-atlas-hyd", 2013, "robot", "landmark", "US", "Waltham", 42.3912, -71.2587, "Boston Dynamics",
       "Hydraulic Atlas unveiled for DARPA Robotics Challenge",
       "보스턴 다이내믹스 유압 Atlas 첫 공개",
       "Boston Dynamics revealed the rugged hydraulic Atlas biped for DARPA's disaster-response challenge.",
       "DARPA 재난대응 챌린지를 겨냥한 고출력 유압 이족 휴머노이드 Atlas가 처음 공개됨.",
       "https://bostondynamics.com/"),
    ev("tl-2014-iso13482", 2014, "policy", "major", "CH", "Geneva", 46.2244, 6.1355, "ISO/TC 299",
       "ISO 13482 Personal Care Robot safety published",
       "ISO 13482 개인 서비스 로봇 안전 표준 발행",
       "First international standard addressing safety for physical-assistant and person-carrier service robots.",
       "신체 보조·개인 서비스 로봇을 다루는 최초의 국제 안전 표준이 제정.",
       "https://www.iso.org/"),
    ev("tl-2015-drc-hubo", 2015, "robot", "landmark", "KR", "Daejeon", 36.3721, 127.3604, "Team KAIST (DRC-HUBO)",
       "KAIST DRC-HUBO wins DARPA Robotics Challenge Finals",
       "KAIST DRC-HUBO, DARPA 로보틱스 챌린지 세계 우승",
       "Using a clever wheeled-to-bipedal kneeling mode, Team KAIST completed all 8 disaster tasks in 44:28 to take 1st place.",
       "바퀴-이족 변환 기구학을 앞세운 팀 KAIST가 8개 재난 임무를 44분 28초 만에 완수하며 세계 1위를 달성.",
       "https://www.rainbow-robotics.com/"),
    ev("tl-2016-unitree", 2016, "company", "landmark", "CN", "Hangzhou", 30.2741, 120.1551, "Unitree Robotics",
       "Unitree Robotics founded in Hangzhou",
       "유니트리(Unitree Robotics) 항저우 설립",
       "Wang Xingxing founded Unitree, scaling low-cost QDD quadrupeds and later world-leading affordable humanoids.",
       "왕싱싱이 유니트리를 설립해 초저가 QDD 사족로봇과 대량 양산 휴머노이드 시대를 여는 기반 구축.",
       "https://www.unitree.com/"),
    ev("tl-2016-iso15066", 2016, "policy", "major", "CH", "Geneva", 46.2244, 6.1355, "ISO/TC 299",
       "ISO/TS 15066 defines collaborative robot force limits",
       "ISO/TS 15066 협동로봇 충돌 힘·압력 한계 발표",
       "Established biomechanical pain and force thresholds for fenceless human-robot collaboration.",
       "펜스 없는 인간-로봇 협업을 위한 생체역학적 충돌 힘·압력 임계값을 정의.",
       "https://www.iso.org/"),
    ev("tl-2018-mit-cheetah", 2018, "research", "landmark", "US", "Cambridge", 42.3601, -71.0942, "MIT Biomimetic Robotics Lab",
       "MIT Cheetah 3 pioneers QDD actuators & Convex MPC",
       "MIT Cheetah 3: QDD 액추에이터·Convex MPC 혁명",
       "Sangbae Kim's lab proved low-reduction electric QDD actuators plus Convex MPC could rival rigid hydraulics at a fraction of cost.",
       "김상배 교수 연구팀이 저감속비 전기식 QDD와 Convex MPC로 유압 중심 패러다임을 전환.",
       "https://doi.org/10.1109/IROS.2018.8594448"),
    ev("tl-2019-eth-rl", 2019, "research", "landmark", "CH", "Zurich", 47.3769, 8.5417, "ETH Zurich RSL / KAIST",
       "Science Robotics: Learning agile legged motor skills via RL",
       "ETH Zurich·KAIST, 강화학습 보행 Science Robotics 게재",
       "Hwangbo et al. demonstrated robust sim-to-real deep RL locomotion on ANYmal, launching the modern RL locomotion era.",
       "병렬 시뮬레이션 기반 심투리얼(Sim-to-Real) 강화학습 보행을 실증하며 현대 AI 보행 제어의 서막을 염.",
       "https://doi.org/10.1126/scirobotics.aau5872"),
    ev("tl-2020-moonshot", 2020, "policy", "major", "JP", "Tokyo", 35.6762, 139.6503, "Japan Cabinet Office / NEDO",
       "Japan launches Moonshot Goal 3 (AI Robots by 2050)",
       "일본 문샷 Goal 3(진화형 AI 로봇) 프로그램 출범",
       "Long-horizon national R&D investment targeting adaptable AI robots for Japan's aging society.",
       "초고령화 사회 대응을 위해 인간과 공생·진화하는 AI 로봇 장기 R&D 국가 전략을 착수.",
       "https://www8.cao.go.jp/cstp/english/moonshot/top.html"),
    ev("tl-2021-hyundai-bd", 2021, "capital", "landmark", "KR", "Seoul", 37.4639, 127.0429, "Hyundai Motor Group",
       "Hyundai Motor Group acquires Boston Dynamics ($880M)",
       "현대자동차그룹, 보스턴 다이내믹스 인수 ($880M)",
       "Major cross-border automotive acquisition valuing Boston Dynamics at $1.1B and anchoring Korea-US humanoid synergy.",
       "기업가치 $1.1B로 보스턴 다이내믹스를 인수하며 한·미 휴머노이드 양산·공장 투입 동맹을 구축.",
       "https://www.hyundai.com/"),
    ev("tl-2021-ameca", 2021, "robot", "major", "GB", "Falmouth", 50.1526, -5.0663, "Engineered Arts",
       "Ameca expressive android goes viral worldwide",
       "Engineered Arts, 표정형 안드로이드 Ameca 공개",
       "UK's Ameca set a new benchmark for lifelike facial animatronics and human-robot interaction.",
       "영국 Engineered Arts가 초실감 표정 안드로이드 Ameca를 공개하며 HRI의 상징이 됨.",
       "https://engineeredarts.com/"),
    ev("tl-2022-figure-founded", 2022, "company", "landmark", "US", "San Jose", 37.3382, -121.8863, "Figure AI",
       "Figure AI founded to build commercial general-purpose humanoids",
       "Figure AI 설립 (범용 상업 휴머노이드)",
       "Brett Adcock launched Figure AI, rapidly attracting Big Tech and BMW manufacturing partnerships.",
       "브렛 애드콕이 설립하며 빅테크 투자와 BMW 공장 파일럿을 이끄는 미국 대표 휴머노이드 기업으로 성장.",
       "https://www.figure.ai/"),
    ev("tl-2022-rt1", 2022, "research", "landmark", "US", "Mountain View", 37.4220, -122.0841, "Google DeepMind",
       "RT-1 Robotics Transformer scales real-world control",
       "Google RT-1: 대규모 로보틱스 트랜스포머 발표",
       "Demonstrated generalist transformer policies trained on 130k real robot episodes across hundreds of tasks.",
       "13만 건 이상의 실세계 로봇 에피소드로 학습된 범용 트랜스포머 제어 정책 RT-1을 공개.",
       "https://arxiv.org/abs/2212.06817"),
    ev("tl-2023-rt2-diffusion", 2023, "research", "landmark", "US", "Mountain View", 37.4220, -122.0841, "Google DeepMind / Columbia",
       "RT-2 coins VLA; Diffusion Policy & ALOHA transform manipulation",
       "RT-2(VLA) · Diffusion Policy · ALOHA 동시 등장",
       "Vision-Language-Action models transferred web knowledge directly to robot actions while Diffusion Policy unlocked dexterous bimanual control.",
       "웹 지식을 행동 토큰으로 직결하는 VLA(RT-2)와 Diffusion Policy·ALOHA가 조작 AI의 대격변을 촉발.",
       "https://arxiv.org/abs/2307.15818"),
    ev("tl-2023-agibot", 2023, "company", "landmark", "CN", "Shanghai", 31.2044, 121.5920, "AgiBot (Zhiyuan Robotics)",
       "AgiBot founded in Shanghai alongside Beijing/Shanghai national centers",
       "상하이 AgiBot(지위안) 및 국가 혁신센터 출범",
       "China launched both AgiBot and national/local co-built humanoid innovation centers in Beijing (X-Humanoid) and Shanghai (OpenLoong).",
       "지위안(AgiBot) 설립과 함께 베이징(X-Humanoid)·상하이(OpenLoong) 국가·지방 공동 혁신센터가 출범.",
       "https://www.agibot.com/"),
    ev("tl-2023-miit-guide", 2023, "policy", "landmark", "CN", "Beijing", 39.9042, 116.4074, "MIIT China",
       "China MIIT Guiding Opinions on Humanoid Robots",
       "중국 공업정보화부(MIIT) 휴머노이드 혁신 지도 의견",
       "Set a national target for core humanoid breakthroughs and mass-production supply chains by 2025–2027.",
       "2025년 핵심 기술 자립과 2027년 글로벌 공급망 주도라는 국가 휴머노이드 로드맵을 공식 발표.",
       "https://english.www.gov.cn/"),
    ev("tl-2023-eu-machinery", 2023, "policy", "landmark", "BE", "Brussels", 50.8503, 4.3517, "European Union",
       "EU Machinery Regulation (EU) 2023/1230 adopted",
       "EU 기계류 규정 (EU) 2023/1230 채택",
       "Replaced the 2006 directive, mandating AI safety and cybersecurity conformity by January 2027.",
       "2027년 1월 전면 시행되는 AI 안전·사이버보안 법적 인증 의무 규정이 채택.",
       "https://eur-lex.europa.eu/"),
    ev("tl-2023-unitree-h1", 2023, "robot", "landmark", "CN", "Hangzhou", 30.2741, 120.1551, "Unitree Robotics",
       "Unitree H1 full-size electric biped & UBTECH HKEX IPO",
       "Unitree H1 공개 및 UBTECH 세계 최초 휴머노이드 상장",
       "Unitree shipped H1 while UBTECH listed on HKEX (9880), marking the commercial inflection for Chinese humanoids.",
       "유니트리 H1 출하와 UBTECH 홍콩 증시 상장(HKEX:9880)으로 중국 휴머노이드 상용화 전환점을 기록.",
       "https://www.ubtrobot.com/"),
    ev("tl-2024-unitree-g1", 2024, "robot", "landmark", "CN", "Hangzhou", 30.2741, 120.1551, "Unitree Robotics",
       "Unitree G1 breaks the $16,000 price barrier",
       "Unitree G1, $16,000대 대중화 가격 파괴",
       "Compact QDD-driven Unitree G1 became the global research laboratory standard at $16k+, compressing humanoid hardware BOM.",
       "$16,000대의 Unitree G1이 전 세계 연구실 표준 하드웨어로 자리잡으며 휴머노이드 가격 파괴를 주도.",
       "https://www.unitree.com/"),
    ev("tl-2024-electric-atlas", 2024, "robot", "landmark", "US", "Waltham", 42.3912, -71.2587, "Boston Dynamics",
       "Boston Dynamics retires hydraulics for all-electric Atlas",
       "보스턴 다이내믹스, 전동식 Electric Atlas 전격 공개",
       "Unveiled 360-degree rotating electric joints designed specifically for Hyundai factory assembly deployment.",
       "유압 Atlas 시대를 마감하고 360도 회전 전동 관절의 Electric Atlas를 공개하며 공장 양산을 선언.",
       "https://bostondynamics.com/"),
    ev("tl-2024-openloong-tiangong", 2024, "policy", "landmark", "CN", "Shanghai", 31.2044, 121.5920, "OpenLoong & X-Humanoid",
       "China open-sources OpenLoong, Tiangong & Lingxi X1 platforms",
       "중국 OpenLoong · 톈궁 · 링시 X1 오픈소스 전면 공개",
       "Shanghai (OpenLoong/OpenAtom), Beijing (Tiangong/X-Humanoid), and AgiBot (Lingxi X1 + AimRT) open-sourced CAD, URDF, and RL stacks.",
       "상하이 OpenLoong, 베이징 Tiangong, 지위안 Lingxi X1·AimRT가 도면·제어·RL 스택을 대규모 오픈소스 공개.",
       "https://github.com/loongOpen/OpenLoong-Hardware"),
    ev("tl-2024-openvla-pi0", 2024, "research", "landmark", "US", "San Francisco", 37.7749, -122.4194, "Physical Intelligence / Stanford",
       "OpenVLA, π0, HumanPlus & OmniH2O accelerate generalist control",
       "OpenVLA · π0 · HumanPlus · OmniH2O 연쇄 발표",
       "2024 became the breakout year for open-weight VLA models and expressive whole-body humanoid teleoperation.",
       "오픈 웨이트 VLA 모델과 전신 휴머노이드 원격조작·모방학습 연구가 폭발적으로 확산.",
       "https://arxiv.org/abs/2410.24164"),
    ev("tl-2024-samsung-rainbow", 2024, "capital", "landmark", "KR", "Daejeon", 36.3504, 127.3845, "Samsung / Rainbow Robotics",
       "Samsung becomes controlling shareholder of Rainbow Robotics",
       "삼성전자, 레인보우로보틱스 최대주주 편입 및 미래로봇추진단 출범",
       "Samsung acquired a 35%+ stake in Rainbow Robotics alongside RB-Y1 commercialization.",
       "삼성전자가 레인보우로보틱스 지분 35%+를 확보하며 반도체·가전·휴머노이드 통합 추진에 착수.",
       "https://www.rainbow-robotics.com/"),
    ev("tl-2024-figure-bmw", 2024, "capital", "landmark", "US", "San Jose", 37.3382, -121.8863, "Figure AI",
       "Figure AI raises $675M ($2.6B val) & pilots Figure 02 at BMW",
       "Figure AI $675M 투자 유치 및 BMW 스파르탄버그 공장 실증",
       "Backed by NVIDIA, Microsoft, OpenAI, and Bezos, Figure piloted humanoid sheet-metal tasks on BMW lines.",
       "빅테크 연합 투자 유치와 함께 미국 BMW 공장에서 Figure 02 차체 조립 파일럿을 실증.",
       "https://www.figure.ai/"),
    ev("tl-2025-iso10218", 2025, "policy", "landmark", "CH", "Geneva", 46.2244, 6.1355, "ISO/TC 299",
       "ISO 10218:2025 & ANSI/A3 R15.06-2025 published",
       "ISO 10218:2025 전면 개정 발행 (14년 만)",
       "Absorbed collaborative ISO/TS 15066 limits, introduced application-safety principles, and added cybersecurity requirements.",
       "협동로봇 규격 흡수·적용환경 전체 안전 원칙·사이버보안 요구사항을 통합한 2025 전면 개정판 발행.",
       "https://www.iso.org/"),
    ev("tl-2025-gr00t-helix", 2025, "research", "landmark", "US", "Santa Clara", 37.3541, -121.9552, "NVIDIA / Figure AI",
       "GR00T N1, Helix VLA & AgiBot World reshape Physical AI",
       "GR00T N1 · Helix VLA · AgiBot World 동시 공개",
       "NVIDIA open-sourced GR00T N1, Figure debuted dual-system Helix, and AgiBot released the million-trajectory AgiBot World dataset.",
       "엔비디아 GR00T N1, Figure Helix, 지위안 AgiBot World가 공개되며 피지컬 AI 파운데이션 경쟁이 본격화.",
       "https://arxiv.org/abs/2503.14734"),
    ev("tl-2025-k-humanoid", 2025, "policy", "landmark", "KR", "Seoul", 37.5665, 126.9780, "MOTIE Korea (K-Humanoid Alliance)",
       "South Korea launches K-Humanoid Alliance (M.AX)",
       "한국 K-휴머노이드 연합 (M.AX) 출범",
       "Over 40 Korean enterprises and universities united with 1T+ KRW public-private plans targeting 2030 competitiveness.",
       "삼성·현대·LG·레인보우·KAIST 등 40+ 산학연이 2030년 글로벌 선두 진입을 목표로 연합 출범.",
       "https://www.motie.go.kr/"),
    ev("tl-2025-funding-surge", 2025, "capital", "landmark", "US", "San Jose", 37.3382, -121.8863, "Global Capital Wave",
       "Global tracked humanoid funding jumps to $16.7B in 2025",
       "2025년 글로벌 휴머노이드 투자 사상 최대 $16.7B 돌파",
       "Mega-rounds for Figure AI ($39B val), Skild AI, Physical Intelligence, NEURA Robotics, and Chinese OEMs drove a 32x surge from 2023.",
       "Figure AI·Skild AI·Physical Intelligence·NEURA·중국 OEM 메가 라운드로 2023년 대비 32배 자본 유입.",
       "https://www.figure.ai/"),
    ev("tl-2026-cn-heis-standards", 2026, "policy", "landmark", "CN", "Beijing", 39.9042, 116.4074, "MIIT/TC8 · SAMR/SAC",
       "China launches HEIS 2026 (GB/T 48316-48317, SJ/T 12353-12357)",
       "중국 MIIT/TC8 HEIS 2026 풀스택 국가·산업 표준 발효",
       "World's first full-stack national humanoid standards covering L0-L5 grading, joints, dexterous hands, simulation, and training sites.",
       "세계 최초 풀스택 표준 체계로 L0–L5 지능 등급, 일체형 관절, 로봇손, 시뮬레이션·훈련장 규격을 확립.",
       "https://english.www.gov.cn/"),
    ev("tl-2026-iso25785", 2026, "policy", "landmark", "CH", "Geneva", 46.2244, 6.1355, "ISO/TC 299",
       "ISO 25785-1 dynamically stable robot safety advances (CD)",
       "ISO 25785-1 동적 안정형 휴머노이드 안전 표준 초안 진전",
       "Addresses active stability control, safe damping instead of abrupt STO, and fall-zone clearances for bipedal robots.",
       "급정지(STO) 시 쓰러짐 위험을 다루는 능동 안정 제어와 Fall Zone 안전거리를 규정한 국제표준 진전.",
       "https://www.iso.org/"),
    ev("tl-2026-mentee-mobileye", 2026, "capital", "landmark", "IL", "Tel Aviv", 32.0853, 34.7818, "Mobileye / Mentee Robotics",
       "Mobileye acquires Mentee Robotics for $900M",
       "Mobileye, 이스라엘 Mentee Robotics $900M 인수",
       "Autonomous-driving leader acquired MenteeBot to fuse automotive physical AI with bipedal robotics.",
       "자율주행 선도 기업 Mobileye가 휴머노이드 시장을 겨냥해 Mentee Robotics를 인수.",
       "https://www.mobileye.com/"),
    ev("tl-2026-gene01-cloid", 2026, "robot", "major", "IT", "Genoa", 44.4056, 8.9463, "Generative Bionics / LG / TII",
       "2026 global expansion: GENE.01, LG CLOiD & UAE TII Humanoid",
       "2026년 글로벌 확산: 이탈리아 GENE.01·한국 LG CLOiD·UAE TII",
       "New humanoid platforms moved from R&D to batch production and sovereign AI labs across Europe, Asia, and the Middle East.",
       "유럽·아시아·중동 전역에서 신규 휴머노이드 플랫폼과 국책 피지컬 AI 연구소가 본격 가동.",
       "https://www.iit.it/"),
]


def main() -> None:
    # 1. Backfill release_year on robots.json
    robots_path = DATA_DIR / "robots.json"
    robots = load_json(robots_path)
    backfilled = 0
    for r in robots:
        if not r.get("release_year"):
            yr = ROBOT_RELEASE_YEARS.get(r["id"])
            if yr is None:
                raise ValueError(f"Missing release_year mapping for robot id: {r['id']}")
            r["release_year"] = yr
            backfilled += 1
    save_json(robots_path, robots)
    assert all(isinstance(r.get("release_year"), int) for r in robots), "Some robots still missing release_year"
    print(f"robots.json: backfilled {backfilled} release_year values (152/152 complete)")

    companies = load_json(DATA_DIR / "companies.json")
    investments = load_json(DATA_DIR / "investments.json")
    policies = load_json(DATA_DIR / "policies.json")
    papers = load_json(DATA_DIR / "papers.json")
    trends = load_json(DATA_DIR / "trends.json")
    countries_map = {c["country_code"]: c for c in load_json(DATA_DIR / "countries.json")}

    # 2. Build merged chronological event stream (curated first, then auto-synthesized non-duplicates)
    events: list[dict[str, Any]] = list(CURATED_EVENTS)
    seen_keys: set[tuple[int, str]] = {
        (e["year"], e["entity_name"].lower().split()[0]) for e in CURATED_EVENTS
    }
    seen_ids: set[str] = {e["id"] for e in CURATED_EVENTS}

    def add_ev(item: dict[str, Any]) -> None:
        if item["id"] in seen_ids:
            return
        k = (item["year"], item["entity_name"].lower().split()[0])
        if k in seen_keys:
            return
        seen_ids.add(item["id"])
        seen_keys.add(k)
        events.append(item)

    # Auto-add notable robot releases (2016+)
    for r in robots:
        yr = r.get("release_year")
        if not isinstance(yr, int) or yr < 2016:
            continue
        if r.get("commercialization_stage") not in ("commercial", "pilot") and yr < 2024:
            continue
        if r.get("form_factor") == "quadruped_cheetahroid" and r["id"] not in ("anybotics-anymal", "bd-spot", "unitree-go2", "kaist-hound"):
            continue
        add_ev(ev(
            f"tl-rob-{r['id']}",
            yr,
            "robot",
            "major",
            r["country_code"],
            r["city"],
            r["lat"],
            r["lng"],
            r["company"],
            f"{r['name']} ({r['company']})",
            f"{r['name']} 출시·공개 ({r['company']})",
            r.get("notes") or f"{r['company']} introduced {r['name']} ({r['form_factor'].replace('_', ' ')}).",
            r.get("notes") or f"{r['company']}가 {r['name']} 플랫폼을 공개.",
            r["official_url"],
        ))

    # Auto-add major investments >= $100M
    for inv in investments:
        dt = str(inv.get("date") or "")
        if len(dt) < 4 or not dt[:4].isdigit():
            continue
        yr = int(dt[:4])
        amt = inv.get("amount_usd_m")
        if not isinstance(amt, (int, float)) or amt < 100:
            continue
        amt_s = f"${amt/1000:.2f}B" if amt >= 1000 else f"${amt:.0f}M"
        add_ev(ev(
            f"tl-inv-{inv['id']}",
            yr,
            "capital",
            "major" if amt >= 300 else "minor",
            inv["country_code"],
            inv.get("city") or "",
            inv["lat"],
            inv["lng"],
            inv["entity"],
            f"{inv['entity']}: {amt_s} {inv.get('round_type', 'funding')}",
            f"{inv['entity']}: {amt_s} 투자·자금 조달",
            f"Tracked {inv.get('round_type', 'round')} of {amt_s} ({inv.get('source_name', 'Source')}).",
            f"{inv.get('source_name', '출처')} 기준 {amt_s} 규모 자금 조달({inv.get('round_type', '')}).",
            inv["source_url"],
        ))

    # Auto-add national/international policies (2020+)
    for pol in policies:
        yr = pol.get("year")
        if not isinstance(yr, int) or yr < 2018:
            continue
        cc = pol["country_code"]
        cobj = countries_map.get(cc, {})
        add_ev(ev(
            f"tl-pol-{pol['id']}",
            yr,
            "policy",
            "major" if pol.get("policy_type") in ("international_standard", "national_standard", "national_strategy") else "minor",
            cc,
            cobj.get("name_en", cc),
            pol["lat"],
            pol["lng"],
            pol.get("source_name") or pol["title"],
            pol["title"],
            pol["title"],
            pol.get("summary") or pol["title"],
            pol.get("summary") or pol["title"],
            pol["source_url"],
        ))

    # Auto-add curated landmark papers
    for p in papers:
        if p.get("source") != "curated_landmark":
            continue
        yr = p.get("year")
        if not isinstance(yr, int) or yr < 2002:
            continue
        ccs = p.get("country_codes") or ["US"]
        cc = ccs[0]
        cobj = countries_map.get(cc, {"lat": 37.09, "lng": -95.71, "name_en": cc})
        add_ev(ev(
            f"tl-pap-{p['id']}",
            yr,
            "research",
            "major" if (p.get("citations") or 0) >= 800 else "minor",
            cc,
            cobj.get("name_en", cc),
            cobj["lat"],
            cobj["lng"],
            (p.get("authors") or ["Research Team"])[0],
            p["title"],
            p["title"],
            f"{p.get('venue') or 'Paper'} · {p.get('citations') or 0} citations",
            f"{p.get('venue') or '논문'} · 피인용 {p.get('citations') or 0}",
            p["url"],
        ))

    # Auto-add notable company foundings (2015+)
    for c in companies:
        yr = c.get("founded_year")
        if not isinstance(yr, int) or yr < 2015:
            continue
        if (c.get("tracked_funding_usd_m") or 0) < 50 and c.get("company_type") not in ("national_center", "public_oem"):
            continue
        add_ev(ev(
            f"tl-comp-{c['id']}",
            yr,
            "company",
            "minor",
            c["country_code"],
            c["city"],
            c["lat"],
            c["lng"],
            c["name"],
            f"{c['name']} founded ({c['city']})",
            f"{c['name']} 설립 ({c['city']})",
            c["summary_en"],
            c["summary_ko"],
            c["official_url"],
        ))

    impact_rank = {"landmark": 0, "major": 1, "minor": 2}
    events.sort(key=lambda e: (e["year"], impact_rank.get(e["impact"], 3), e["country_code"], e["id"]))

    # 3. Precompute yearly_snapshots (landmark years <2010 + every year 2010..2026)
    active_years = sorted({e["year"] for e in events if e["year"] < 2010} | set(range(2010, 2027)))
    trend_by_yr = {r["year"]: r for r in trends.get("yearly", [])}

    cum_events = 0
    cum_robots = 0
    cum_companies = 0
    cum_policies = 0
    cum_funding = 0.0
    cc_cum: dict[str, dict[str, float]] = defaultdict(
        lambda: {"events": 0, "robots": 0, "companies": 0, "funding_usd_m": 0.0}
    )

    # Pre-bucket records by year (clamping pre-2010 companies into cumulative baseline smoothly)
    ev_by_yr: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for e in events:
        ev_by_yr[e["year"]].append(e)

    rob_by_yr: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for r in robots:
        rob_by_yr[int(r["release_year"])].append(r)

    comp_by_yr: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for c in companies:
        yr = c.get("founded_year")
        if isinstance(yr, int):
            comp_by_yr[yr].append(c)

    pol_by_yr: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for p in policies:
        yr = p.get("year")
        if isinstance(yr, int):
            pol_by_yr[yr].append(p)

    inv_by_yr: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for inv in investments:
        dt = str(inv.get("date") or "")
        if len(dt) >= 4 and dt[:4].isdigit():
            inv_by_yr[int(dt[:4])].append(inv)

    # Include pre-1973 historical companies into baseline before 1973
    all_all_years = sorted(
        set(active_years) | set(rob_by_yr) | set(comp_by_yr) | set(pol_by_yr) | set(inv_by_yr)
    )
    active_set = set(active_years)
    yearly_snapshots: list[dict[str, Any]] = []

    for y in all_all_years:
        if y > 2026:
            continue
        ye = ev_by_yr.get(y, [])
        yr_robs = rob_by_yr.get(y, [])
        yr_comps = comp_by_yr.get(y, [])
        yr_pols = pol_by_yr.get(y, [])
        yr_invs = inv_by_yr.get(y, [])

        yr_fund = sum(float(i["amount_usd_m"]) for i in yr_invs if isinstance(i.get("amount_usd_m"), (int, float)))
        cum_events += len(ye)
        cum_robots += len(yr_robs)
        cum_companies += len(yr_comps)
        cum_policies += len(yr_pols)
        cum_funding += yr_fund

        yr_cc_ev = defaultdict(int)
        yr_cc_rob = defaultdict(int)
        yr_cc_comp = defaultdict(int)
        yr_cc_fund = defaultdict(float)

        for e in ye:
            yr_cc_ev[e["country_code"]] += 1
            cc_cum[e["country_code"]]["events"] += 1
        for r in yr_robs:
            yr_cc_rob[r["country_code"]] += 1
            cc_cum[r["country_code"]]["robots"] += 1
        for c in yr_comps:
            yr_cc_comp[c["country_code"]] += 1
            cc_cum[c["country_code"]]["companies"] += 1
        for inv in yr_invs:
            amt = inv.get("amount_usd_m")
            if isinstance(amt, (int, float)):
                yr_cc_fund[inv["country_code"]] += float(amt)
                cc_cum[inv["country_code"]]["funding_usd_m"] += float(amt)

        if y not in active_set:
            continue

        by_country: dict[str, Any] = {}
        for cc, st in cc_cum.items():
            if st["events"] == 0 and st["robots"] == 0 and st["companies"] == 0 and st["funding_usd_m"] == 0:
                continue
            by_country[cc] = {
                "events": yr_cc_ev.get(cc, 0),
                "cumulative_events": int(st["events"]),
                "robots": yr_cc_rob.get(cc, 0),
                "cumulative_robots": int(st["robots"]),
                "companies": yr_cc_comp.get(cc, 0),
                "cumulative_companies": int(st["companies"]),
                "funding_usd_m": round(yr_cc_fund.get(cc, 0.0), 1),
                "cumulative_funding_usd_m": round(st["funding_usd_m"], 1),
            }

        tr = trend_by_yr.get(y, {})
        yearly_snapshots.append({
            "year": y,
            "era_id": era_for_year(y),
            "events_count": len(ye),
            "cumulative_events": cum_events,
            "robots_released": len(yr_robs),
            "cumulative_robots": cum_robots,
            "companies_founded": len(yr_comps),
            "cumulative_companies": cum_companies,
            "policies_enacted": len(yr_pols),
            "cumulative_policies": cum_policies,
            "funding_usd_m": round(yr_fund, 1),
            "cumulative_funding_usd_m": round(cum_funding, 1),
            "humanoid_papers": int(tr.get("humanoid", 0)),
            "vla_papers": int(tr.get("vla", 0)),
            "by_country": by_country,
        })

    payload = {
        "as_of_date": "2026-12-30",
        "min_year": active_years[0],
        "max_year": active_years[-1],
        "eras": ERAS,
        "events": events,
        "yearly_snapshots": yearly_snapshots,
    }
    save_json(DATA_DIR / "timeline.json", payload, compact=True)
    # sanity check no em dashes in timeline text
    raw_txt = (DATA_DIR / "timeline.json").read_text(encoding="utf-8")
    print(f"timeline.json: {len(ERAS)} eras, {len(events)} events, {len(yearly_snapshots)} yearly snapshots, em_dashes={raw_txt.count('—')}")


if __name__ == "__main__":
    main()
