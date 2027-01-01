#!/usr/bin/env python3
"""Build W3C-standard Ontology (OWL/RDFS/SKOS Turtle + JSON-LD) and compact web Knowledge Graph.

Inputs (canonical datasets under data/):
  - countries.json, companies.json, robots.json, supply_chain.json
  - institutions.json, papers.json, opensource.json, oss_graph.json
  - software_stack.json, investments.json, stocks.json, policies.json
  - deployments.json, glossary.json

Outputs:
  - ontology/schema.ttl                (OWL 2 / RDFS / SKOS TBox schema, bilingual EN/KO)
  - data/ontology/humanoid-kg.ttl      (Full W3C RDF/Turtle Knowledge Graph, TBox + ABox)
  - data/ontology/humanoid-kg.jsonld   (W3C JSON-LD 1.1 Knowledge Graph export)
  - data/ontology.json                 (Compact JSON graph + schema + presets for the web app)

Uses only Python 3 standard library.
"""

from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
ONT_SCHEMA_DIR = ROOT / "ontology"
ONT_DATA_DIR = DATA_DIR / "ontology"

NS_HM = "https://jaichangpark.github.io/humanoid-map/ontology#"
NS_HMR = "https://jaichangpark.github.io/humanoid-map/resource/"
ONT_VERSION = "1.0.0"

# ---------------------------------------------------------------------------
# Formal Ontology Schema (TBox): 14 Classes + 4 Abstract Superclasses
# ---------------------------------------------------------------------------

ABSTRACT_CLASSES: list[dict[str, str]] = [
    {"id": "Agent", "parent": "", "label_en": "Agent", "label_ko": "행위자"},
    {"id": "Organization", "parent": "Agent", "label_en": "Organization", "label_ko": "조직"},
    {"id": "HardwareAsset", "parent": "", "label_en": "Hardware Asset", "label_ko": "하드웨어 자산"},
    {"id": "KnowledgeAsset", "parent": "", "label_en": "Knowledge Asset", "label_ko": "지식 자산"},
    {"id": "MarketAndEvent", "parent": "", "label_en": "Market & Event", "label_ko": "시장 및 사건"},
    {"id": "GeographicEntity", "parent": "", "label_en": "Geographic Entity", "label_ko": "지리 개체"},
]

CLASSES: list[dict[str, Any]] = [
    {
        "id": "Robot",
        "parent": "HardwareAsset",
        "label_en": "Robot",
        "label_ko": "로봇",
        "description_en": "Humanoid, bipedal, wheeled, android, or quadruped robotic platform.",
        "description_ko": "휴머노이드·이족·휠형·안드로이드·사족(치타로이드) 로봇 플랫폼.",
        "color": "#C2410C",
        "uri": f"{NS_HM}Robot",
        "schema_mapping": "schema:Product",
        "cora_mapping": "cora:Robot",
    },
    {
        "id": "Company",
        "parent": "Organization",
        "label_en": "Company",
        "label_ko": "기업 (OEM)",
        "description_en": "Robot manufacturer (OEM) or physical AI company.",
        "description_ko": "로봇 완성품 제조사(OEM) 및 피지컬 AI 기업.",
        "color": "#0284C7",
        "uri": f"{NS_HM}Company",
        "schema_mapping": "schema:Organization",
    },
    {
        "id": "SupplyChainVendor",
        "parent": "Organization",
        "label_en": "Supply Chain Vendor",
        "label_ko": "공급망 부품사",
        "description_en": "Supplier of reducers, actuators, screws, hands, sensors, batteries, or AI compute chips.",
        "description_ko": "감속기·액추에이터·스크류·로봇손·센서·배터리·AI 칩 공급사.",
        "color": "#15803D",
        "uri": f"{NS_HM}SupplyChainVendor",
        "schema_mapping": "schema:Organization",
        "cora_mapping": "cora:RobotPart",
    },
    {
        "id": "ResearchInstitution",
        "parent": "Organization",
        "label_en": "Research Institution",
        "label_ko": "대학·연구소",
        "description_en": "University or national research lab mapped via OpenAlex and ROR.",
        "description_ko": "OpenAlex 및 ROR 식별자가 매핑된 대학·국책 연구기관.",
        "color": "#0F766E",
        "uri": f"{NS_HM}ResearchInstitution",
        "schema_mapping": "schema:CollegeOrUniversity",
    },
    {
        "id": "Investor",
        "parent": "Agent",
        "label_en": "Investor",
        "label_ko": "투자자",
        "description_en": "Venture capital firm, corporate investor, or sovereign fund leading robotics rounds.",
        "description_ko": "로보틱스 투자 라운드를 리드한 VC·전략적 투자자·국부펀드.",
        "color": "#E11D48",
        "uri": f"{NS_HM}Investor",
        "schema_mapping": "schema:Organization",
    },
    {
        "id": "OpenSourceRepo",
        "parent": "KnowledgeAsset",
        "label_en": "Open-Source Repo",
        "label_ko": "오픈소스 저장소",
        "description_en": "GitHub repository for simulation, RL, WBC, VLA models, datasets, or teleoperation.",
        "description_ko": "시뮬레이션·RL·전신제어·VLA·데이터셋·텔레옵 오픈소스 저장소.",
        "color": "#B45309",
        "uri": f"{NS_HM}OpenSourceRepo",
        "schema_mapping": "schema:SoftwareSourceCode",
    },
    {
        "id": "SoftwareLayer",
        "parent": "KnowledgeAsset",
        "label_en": "Software Layer",
        "label_ko": "소프트웨어 계층",
        "description_en": "8-layer humanoid software architecture tier (L0 Open Hardware to L7 Data & Viz).",
        "description_ko": "휴머노이드 8계층 소프트웨어 아키텍처(L0 오픈 하드웨어 ~ L7 데이터/시각화).",
        "color": "#7C3AED",
        "uri": f"{NS_HM}SoftwareLayer",
        "schema_mapping": "skos:Concept",
    },
    {
        "id": "Paper",
        "parent": "KnowledgeAsset",
        "label_en": "Research Paper",
        "label_ko": "학술 논문",
        "description_en": "Landmark, OpenAlex, or arXiv paper connected to repositories and research labs.",
        "description_ko": "오픈소스 구현체 및 연구기관과 연결된 핵심 논문 (OpenAlex / arXiv / 큐레이션).",
        "color": "#2563EB",
        "uri": f"{NS_HM}Paper",
        "schema_mapping": "schema:ScholarlyArticle",
    },
    {
        "id": "Deployment",
        "parent": "MarketAndEvent",
        "label_en": "Deployment",
        "label_ko": "실증·상용 배치",
        "description_en": "Verified factory, logistics, healthcare, or training deployment site.",
        "description_ko": "공장·물류·병원·훈련센터 등에 로봇이 실제 투입된 검증 현장.",
        "color": "#9333EA",
        "uri": f"{NS_HM}Deployment",
        "schema_mapping": "schema:Event",
        "cora_mapping": "cora:RobotSystem",
    },
    {
        "id": "FundingRound",
        "parent": "MarketAndEvent",
        "label_en": "Funding Round",
        "label_ko": "투자 라운드",
        "description_en": "VC financing round, M&A deal, IPO, or public R&D grant program.",
        "description_ko": "VC 투자 유치·M&A·IPO 및 공공 R&D 프로그램.",
        "color": "#BE123C",
        "uri": f"{NS_HM}FundingRound",
        "schema_mapping": "schema:MonetaryGrant",
    },
    {
        "id": "PublicStock",
        "parent": "MarketAndEvent",
        "label_en": "Public Stock",
        "label_ko": "상장주식",
        "description_en": "Publicly listed robotics OEM or supply-chain equity tracked by ticker.",
        "description_ko": "증시에 상장된 로보틱스 완성품·핵심 부품 종목 (티커 기준).",
        "color": "#059669",
        "uri": f"{NS_HM}PublicStock",
        "schema_mapping": "schema:FinancialProduct",
    },
    {
        "id": "PolicyOrStandard",
        "parent": "MarketAndEvent",
        "label_en": "Policy & Standard",
        "label_ko": "정책·국제표준",
        "description_en": "National robotics strategy, safety regulation, export control, or ISO/GB standard.",
        "description_ko": "국가 전략·안전 규제·수출통제 및 ISO/GB 국제표준.",
        "color": "#4338CA",
        "uri": f"{NS_HM}PolicyOrStandard",
        "schema_mapping": "schema:Legislation",
    },
    {
        "id": "Country",
        "parent": "GeographicEntity",
        "label_en": "Country",
        "label_ko": "국가",
        "description_en": "ISO 3166-1 country node aggregating ecosystem metrics.",
        "description_ko": "ISO 3166-1 기준 국가 노드 (92개국).",
        "color": "#1D4ED8",
        "uri": f"{NS_HM}Country",
        "schema_mapping": "schema:Country",
    },
    {
        "id": "Concept",
        "parent": "KnowledgeAsset",
        "label_en": "Concept (ISO 8373)",
        "label_ko": "개념·용어 (ISO 8373)",
        "description_en": "Standardized robotics taxonomy term, hardware principle, or AI method.",
        "description_ko": "ISO 8373 표준 용어, 액추에이터 원리 및 피지컬 AI 핵심 개념.",
        "color": "#475569",
        "uri": f"{NS_HM}Concept",
        "schema_mapping": "skos:Concept",
    },
]

# 16 Object Properties (Predicates)
PREDICATES: list[dict[str, Any]] = [
    {
        "id": "developedBy",
        "inverse_id": "develops",
        "domain": ["Robot"],
        "range": ["Company", "ResearchInstitution"],
        "label_en": "developed by",
        "label_ko": "개발사/기관",
        "inverse_en": "develops",
        "inverse_ko": "개발 로봇",
        "description_en": "Organization or research institution that designed and built the robot.",
        "description_ko": "로봇을 설계·제작한 기업(OEM) 또는 연구기관.",
        "color": "#C2410C",
        "geo": False,
    },
    {
        "id": "deployedAt",
        "inverse_id": "deploysRobot",
        "domain": ["Robot"],
        "range": ["Deployment"],
        "label_en": "deployed at",
        "label_ko": "실증 현장",
        "inverse_en": "deploys robot",
        "inverse_ko": "투입 로봇",
        "description_en": "Real-world factory, logistics, or training site where the robot is deployed.",
        "description_ko": "로봇이 투입되어 작동 중인 실제 공장·물류·훈련 현장.",
        "color": "#9333EA",
        "geo": False,
    },
    {
        "id": "operatedBy",
        "inverse_id": "operatesDeployment",
        "domain": ["Deployment"],
        "range": ["Company"],
        "label_en": "operated by",
        "label_ko": "운영/고객사",
        "inverse_en": "operates deployment",
        "inverse_ko": "실증 운영",
        "description_en": "OEM or enterprise customer operating the deployment site.",
        "description_ko": "실증 현장을 운영하는 OEM 또는 고객 기업.",
        "color": "#7E22CE",
        "geo": False,
    },
    {
        "id": "suppliesTo",
        "inverse_id": "suppliedBy",
        "domain": ["SupplyChainVendor"],
        "range": ["Company", "Robot"],
        "label_en": "supplies to",
        "label_ko": "공급 대상",
        "inverse_en": "supplied by",
        "inverse_ko": "공급사",
        "description_en": "Vendor supplying core components, sensors, actuators, or chips to an OEM or robot.",
        "description_ko": "핵심 부품·센서·액추에이터·칩을 기업 또는 로봇에 공급하는 관계.",
        "color": "#15803D",
        "geo": False,
    },
    {
        "id": "usesComputePlatform",
        "inverse_id": "powersRobot",
        "domain": ["Robot"],
        "range": ["SupplyChainVendor"],
        "label_en": "uses compute",
        "label_ko": "연산 칩 채택",
        "inverse_en": "powers robot",
        "inverse_ko": "탑재 로봇",
        "description_en": "Onboard AI SoC or compute platform used by the robot.",
        "description_ko": "로봇이 온보드 AI 추론·제어에 채택한 연산 칩/플랫폼.",
        "color": "#0D9488",
        "geo": False,
    },
    {
        "id": "listedAs",
        "inverse_id": "stockOf",
        "domain": ["Company", "SupplyChainVendor"],
        "range": ["PublicStock"],
        "label_en": "listed as",
        "label_ko": "상장 종목",
        "inverse_en": "stock of",
        "inverse_ko": "소속 기업",
        "description_en": "Public equity ticker representing the company or supply-chain vendor.",
        "description_ko": "기업 또는 부품사가 증시에 상장된 종목(티커).",
        "color": "#059669",
        "geo": False,
    },
    {
        "id": "raisedFunding",
        "inverse_id": "fundedEntity",
        "domain": ["Company"],
        "range": ["FundingRound"],
        "label_en": "raised funding",
        "label_ko": "투자 유치",
        "inverse_en": "funded entity",
        "inverse_ko": "피투자 기업",
        "description_en": "Financing round, M&A, or public program raised by the company.",
        "description_ko": "기업이 유치한 VC 투자·M&A·공공 지원 라운드.",
        "color": "#BE123C",
        "geo": False,
    },
    {
        "id": "ledByInvestor",
        "inverse_id": "ledRound",
        "domain": ["FundingRound"],
        "range": ["Investor"],
        "label_en": "led by",
        "label_ko": "리드 투자자",
        "inverse_en": "led round",
        "inverse_ko": "리드 라운드",
        "description_en": "Investor leading or anchoring the financing round.",
        "description_ko": "투자 라운드를 리드하거나 참여한 주요 투자자.",
        "color": "#E11D48",
        "geo": False,
    },
    {
        "id": "maintainedBy",
        "inverse_id": "maintainsRepo",
        "domain": ["OpenSourceRepo"],
        "range": ["Company", "ResearchInstitution"],
        "label_en": "maintained by",
        "label_ko": "개발·관리 조직",
        "inverse_en": "maintains repo",
        "inverse_ko": "공개 오픈소스",
        "description_en": "Company or lab that develops and maintains the open-source repository.",
        "description_ko": "오픈소스 저장소를 공개하고 관리하는 기업 또는 대학·연구소.",
        "color": "#B45309",
        "geo": False,
    },
    {
        "id": "belongsToLayer",
        "inverse_id": "containsRepo",
        "domain": ["OpenSourceRepo"],
        "range": ["SoftwareLayer"],
        "label_en": "in stack layer",
        "label_ko": "소프트웨어 계층",
        "inverse_en": "contains repo",
        "inverse_ko": "포함 저장소",
        "description_en": "Architectural layer (L0–L7) of the humanoid software stack.",
        "description_ko": "휴머노이드 8계층 소프트웨어 스택(L0–L7) 중 소속 계층.",
        "color": "#7C3AED",
        "geo": False,
    },
    {
        "id": "buildsOn",
        "inverse_id": "dependedOnBy",
        "domain": ["OpenSourceRepo"],
        "range": ["OpenSourceRepo"],
        "label_en": "builds on",
        "label_ko": "기반 프레임워크",
        "inverse_en": "depended on by",
        "inverse_ko": "활용 저장소",
        "description_en": "Software dependency or upstream framework referenced by the repository.",
        "description_ko": "상위 오픈소스가 의존·활용하는 기반 시뮬레이터/프레임워크.",
        "color": "#D97706",
        "geo": False,
    },
    {
        "id": "implementsPaper",
        "inverse_id": "implementedByRepo",
        "domain": ["OpenSourceRepo"],
        "range": ["Paper"],
        "label_en": "implements paper",
        "label_ko": "구현 논문",
        "inverse_en": "implemented by",
        "inverse_ko": "구현 오픈소스",
        "description_en": "Research paper implemented or referenced by the open-source repository.",
        "description_ko": "오픈소스 저장소가 공식 구현하거나 참조한 학술 논문.",
        "color": "#2563EB",
        "geo": False,
    },
    {
        "id": "affiliatedWith",
        "inverse_id": "publishedPaper",
        "domain": ["Paper"],
        "range": ["ResearchInstitution"],
        "label_en": "affiliated with",
        "label_ko": "저자 소속 기관",
        "inverse_en": "published paper",
        "inverse_ko": "발표 논문",
        "description_en": "University or research lab affiliated with the paper authors.",
        "description_ko": "논문 저자들이 소속된 대학 또는 연구기관.",
        "color": "#0F766E",
        "geo": False,
    },
    {
        "id": "locatedIn",
        "inverse_id": "hostsEntity",
        "domain": [
            "Company",
            "Robot",
            "SupplyChainVendor",
            "ResearchInstitution",
            "OpenSourceRepo",
            "Deployment",
            "PublicStock",
            "FundingRound",
        ],
        "range": ["Country"],
        "label_en": "located in",
        "label_ko": "소속 국가",
        "inverse_en": "hosts",
        "inverse_ko": "보유 개체",
        "description_en": "ISO 3166-1 country where the entity is headquartered, built, or operated.",
        "description_ko": "본사·개발·설치·상장 기준 ISO 3166-1 국가.",
        "color": "#64748B",
        "geo": True,
    },
    {
        "id": "appliesToCountry",
        "inverse_id": "governedByPolicy",
        "domain": ["PolicyOrStandard"],
        "range": ["Country"],
        "label_en": "applies to",
        "label_ko": "적용 국가",
        "inverse_en": "governed by",
        "inverse_ko": "적용 정책·표준",
        "description_en": "Country or jurisdiction governed by the policy, regulation, or standard.",
        "description_ko": "정책·규제·국제표준이 적용되는 국가 또는 권역.",
        "color": "#4338CA",
        "geo": True,
    },
    {
        "id": "relatedConcept",
        "inverse_id": "referencedBy",
        "domain": ["Robot", "SupplyChainVendor", "OpenSourceRepo", "Concept"],
        "range": ["Concept"],
        "label_en": "related concept",
        "label_ko": "관련 개념",
        "inverse_en": "referenced by",
        "inverse_ko": "참조 개체",
        "description_en": "Link to ISO 8373 taxonomy term or core robotics/AI concept.",
        "description_ko": "ISO 8373 분류 용어 및 로보틱스·AI 핵심 개념과의 연결.",
        "color": "#475569",
        "geo": False,
    },
]

# ---------------------------------------------------------------------------
# Normalization & Helpers
# ---------------------------------------------------------------------------

LEGAL_SUFFIX_RE = re.compile(
    r"\b(inc|incorporated|corp|corporation|co|ltd|limited|llc|gmbh|ag|sa|se|nv|plc|"
    r"group|holdings|holding|robotics|robot|technologies|technology|tech|automation|"
    r"industries|industry|intelligent|systems|motor|motors|electronics|labs|lab|ai)\b",
    re.IGNORECASE,
)


def strip_parens(text: str) -> str:
    return re.sub(r"\([^)]*\)", " ", text or "").strip()


def norm_strict(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (text or "").lower()).strip()


def norm_core(text: str) -> str:
    s = strip_parens(text or "").lower()
    s = re.sub(r"[^a-z0-9]+", " ", s).strip()
    s = LEGAL_SUFFIX_RE.sub(" ", s)
    return re.sub(r"\s+", " ", s).strip()


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", (text or "").lower()).strip("-")
    return s or "unknown"


def iri_local(node_id: str) -> str:
    """Convert internal node ID (e.g. 'company:comp-tesla') to safe Turtle local name."""
    s = node_id.replace(":", "_")
    s = re.sub(r"[^A-Za-z0-9._-]", "_", s)
    return s


def ttl_escape(value: Any) -> str:
    s = str(value if value is not None else "")
    s = s.replace("\\", "\\\\").replace('"', '\\"').replace("\r", " ").replace("\n", "\\n")
    s = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", s)
    return s


def ttl_lit(value: Any, lang: str | None = None, datatype: str | None = None) -> str:
    if isinstance(value, bool):
        return f'"{str(value).lower()}"^^xsd:boolean'
    if isinstance(value, int):
        return f'"{value}"^^xsd:integer'
    if isinstance(value, float):
        return f'"{value:.6g}"^^xsd:double'
    esc = ttl_escape(value)
    if lang:
        return f'"{esc}"@{lang}'
    if datatype:
        return f'"{esc}"^^{datatype}'
    return f'"{esc}"'


def base_ticker(ticker: str | None) -> str:
    if not ticker:
        return ""
    t = ticker.upper().strip()
    if ":" in t:
        t = t.split(":", 1)[1]
    if "." in t:
        t = t.split(".", 1)[0]
    stripped = t.lstrip("0")
    return stripped or t


def normalize_investor(name: str) -> str:
    s = re.sub(r"\s+", " ", (name or "").strip())
    aliases = {
        "softbank group": "SoftBank",
        "softbank vision fund": "SoftBank",
        "softbank": "SoftBank",
        "nvidia corp": "NVIDIA",
        "nvidia ventures": "NVIDIA",
        "nventures": "NVIDIA",
        "openai startup fund": "OpenAI",
        "openai": "OpenAI",
        "bezos expeditions": "Bezos Expeditions",
        "microsoft": "Microsoft",
        "amazon industrial innovation fund": "Amazon",
        "amazon": "Amazon",
        "hongshan (sequoia china)": "HongShan (Sequoia China)",
        "sequoia china": "HongShan (Sequoia China)",
        "sequoia capital": "Sequoia Capital",
        "intel capital": "Intel Capital",
        "samsung next": "Samsung",
        "samsung electronics": "Samsung",
        "hyundai motor group": "Hyundai Motor Group",
        "hyundai motor": "Hyundai Motor Group",
        "tencent": "Tencent",
        "alibaba": "Alibaba",
        "bytedance": "ByteDance",
        "meituan": "Meituan",
        "foxconn": "Foxconn",
        "hon hai": "Foxconn",
        "hkex public markets": "HKEX Public Markets",
    }
    return aliases.get(s.lower(), s)


# Manual high-confidence aliases for Company matching
COMPANY_ALIASES: dict[str, list[str]] = {
    "comp-tesla": ["tesla", "tesla optimus", "optimus", "tesla ai", "tesla inc"],
    "comp-figure-ai": ["figure", "figure ai"],
    "comp-boston-dynamics": ["boston dynamics", "bd"],
    "comp-hyundai": ["hyundai", "hyundai motor", "hyundai motor group", "hmgma"],
    "comp-agility": ["agility", "agility robotics"],
    "comp-apptronik": ["apptronik"],
    "comp-1x": ["1x", "1x technologies", "halodi"],
    "comp-sanctuary": ["sanctuary", "sanctuary ai"],
    "comp-unitree": ["unitree", "unitree robotics", "unitreerobotics"],
    "comp-ubtech": ["ubtech", "ubtech robotics"],
    "comp-agibot": ["agibot", "zhiyuan", "zhiyuan robotics", "agibot zhiyuan"],
    "comp-fourier": ["fourier", "fourier intelligence"],
    "comp-xpeng": ["xpeng", "xpeng robotics", "xpeng iron"],
    "comp-xiaomi": ["xiaomi", "xiaomi robotics"],
    "comp-rainbow": ["rainbow", "rainbow robotics"],
    "comp-robotis": ["robotis"],
    "comp-honda": ["honda", "honda motor"],
    "comp-toyota": ["toyota", "toyota tri", "toyota research institute"],
    "comp-sony": ["sony", "sony group"],
    "comp-kawasaki": ["kawasaki", "kawasaki heavy industries"],
    "comp-nvidia-gear": ["nvidia", "nvidia gear", "nvidia isaac", "nvidia research", "nvidia robotics"],
    "comp-google-deepmind": ["google deepmind", "deepmind", "google robotics", "google research"],
    "comp-foxconn": ["foxconn", "hon hai", "hon hai foxconn"],
    "comp-dobot": ["dobot", "dobot robotics"],
    "comp-samsung": ["samsung", "samsung research", "samsung electronics"],
    "comp-lg": ["lg", "lg electronics"],
    "comp-kepler": ["kepler", "kepler robotics"],
    "comp-leju": ["leju", "leju robotics"],
    "comp-limx": ["limx", "limx dynamics"],
    "comp-robotera": ["robotera", "xingdong era"],
    "comp-galbot": ["galbot", "galaxy general", "galaxy general robot"],
    "comp-engineai": ["engineai", "zhongqing"],
    "comp-booster": ["booster", "booster robotics"],
    "comp-deep-robotics": ["deep robotics"],
    "comp-neura": ["neura", "neura robotics"],
    "comp-mentee": ["mentee", "mentee robotics"],
    "comp-clone": ["clone", "clone robotics"],
    "comp-hexagon": ["hexagon", "hexagon robotics"],
    "comp-kscale": ["k-scale", "kscale", "k-scale labs"],
    "comp-physical-intelligence": ["physical intelligence", "pi"],
    "comp-skild": ["skild", "skild ai"],
    "comp-generalist": ["generalist", "generalist ai"],
    "comp-sunday": ["sunday", "sunday robotics"],
    "comp-fauna": ["fauna", "fauna robotics"],
    "comp-persona": ["persona", "persona ai"],
    "comp-dyna": ["dyna", "dyna robotics"],
    "comp-dexmate": ["dexmate"],
    "comp-astribot": ["astribot"],
    "comp-magiclab": ["magiclab", "magic lab"],
    "comp-dobot": ["dobot", "dobot robotics"],
    "comp-noetix": ["noetix", "noetix robotics"],
    "comp-pudu": ["pudu", "pudu robotics"],
    "comp-softbank": ["softbank", "softbank robotics", "aldebaran softbank", "aldebaran"],
    "comp-holiday": ["holiday robotics"],
    "comp-aeirobot": ["aeirobot"],
    "comp-tuid": ["tuid"],
    "comp-open-x-humanoid": ["open-x-humanoid", "x-humanoid", "beijing humanoid", "tiangong", "tienkung"],
    "comp-openloong": ["openloong", "shanghai humanoid", "openatom"],
    "comp-huggingface": ["hugging face", "huggingface"],
    "comp-meta": ["meta", "meta fair"],
}

# Exact research institution keyword hints -> substring to search in institutions.json
INST_ALIASES: list[tuple[str, str]] = [
    ("eth zurich", "eth zurich"),
    ("kaist", "korea advanced institute of science and technology"),
    ("kist", "korea institute of science and technology"),
    ("mit ", "massachusetts institute of technology"),
    ("massachusetts institute", "massachusetts institute of technology"),
    ("stanford", "stanford university"),
    ("uc berkeley", "university of california, berkeley"),
    ("berkeley", "university of california, berkeley"),
    ("cmu", "carnegie mellon university"),
    ("carnegie mellon", "carnegie mellon university"),
    ("uc san diego", "university of california, san diego"),
    ("ucsd", "university of california, san diego"),
    ("ut austin", "university of texas at austin"),
    ("tsinghua", "tsinghua university"),
    ("peking university", "peking university"),
    ("shanghai ai lab", "shanghai ai laboratory"),
    ("hku", "university of hong kong"),
    ("hkust", "hong kong university of science and technology"),
    ("cuhk", "chinese university of hong kong"),
    ("casia", "institute of automation"),
    ("dlr", "german aerospace center"),
    ("dfki", "german research center for artificial intelligence"),
    ("kit ", "karlsruhe institute of technology"),
    ("karlsruhe", "karlsruhe institute of technology"),
    ("istituto italiano di tecnologia", "istituto italiano di tecnologia"),
    ("iit (genoa)", "istituto italiano di tecnologia"),
    ("inria", "inria"),
    ("laas-cnrs", "cnrs"),
    ("cnrs", "cnrs"),
    ("aist", "national institute of advanced industrial science and technology"),
    ("university of tokyo", "university of tokyo"),
    ("waseda", "waseda university"),
    ("university of freiburg", "university of freiburg"),
    ("tu munich", "technical university of munich"),
    ("tum", "technical university of munich"),
    ("university of toronto", "university of toronto"),
    ("harvard", "harvard university"),
    ("caltech", "california institute of technology"),
    ("nasa", "nasa"),
    ("ihmc", "institute for human and machine cognition"),
    ("epfl", "epfl"),
    ("imperial college", "imperial college london"),
    ("oxford", "university of oxford"),
    ("cambridge", "university of cambridge"),
    ("nus", "national university of singapore"),
    ("ntu", "nanyang technological university"),
    ("snu", "seoul national university"),
    ("seoul national", "seoul national university"),
    ("yonsei", "yonsei university"),
    ("korea university", "korea university"),
    ("zhejiang", "zhejiang university"),
    ("shanghai jiao tong", "shanghai jiao tong university"),
    ("sjtu", "shanghai jiao tong university"),
    ("ustc", "university of science and technology of china"),
    ("hit lab", "harbin institute of technology"),
    ("harbin", "harbin institute of technology"),
    ("beihang", "beihang university"),
    ("sustech", "southern university of science and technology"),
    ("ucla", "university of california, los angeles"),
    ("osaka univ", "university of osaka"),
    ("iisc", "indian institute of science"),
    ("iit madras", "indian institute of technology madras"),
]

# Audited overrides for README-parsed repo <-> paper links where automatic matching picked a cited/downstream paper
REPO_PAPER_OVERRIDES: dict[str, list[str]] = {
    "gh-improbable-ai-walk-these-ways": ["openalex-W4310886200"],  # Walk These Ways (CoRL 2022, MIT)
    "gh-nvlabs-hover": ["openalex-W4413918871"],                   # HOVER (ICRA 2025, NVIDIA/CMU)
    "gh-starvla-starvla": [],                                      # Avoid linking downstream λ_0 paper
}

# Stock-to-SupplyChain / Company manual exact matches (by normalized key)
GENERIC_USED_BY_SKIP = {
    "cobots", "industrial arms", "heavy humanoids", "chinese oems", "chinese humanoids",
    "tier 1 integrators", "industrial humanoid oems", "korean humanoids", "korean oems",
    "european oems", "european humanoids", "industrial robotics", "aerospace",
    "heavy linear actuators", "industrial automation", "global robotics", "global oems",
    "asian global oems", "humanoids", "all oems", "us oems", "japanese oems",
    "quadrupeds", "defense", "medical", "automotive", "factory automation",
    "humanoid hands", "dexterous hands", "research labs", "universities",
    "robotics startups", "multiple oems", "global humanoids", "chinese startups",
    "ev oems", "auto oems", "mobile robots", "amrs", "agvs", "logistics robots",
}

# Cross-listed ADR / HKEX pairs where country_code can differ legitimately
CROSS_LIST_PAIRS = {
    ("US", "CN"), ("CN", "US"), ("HK", "CN"), ("CN", "HK"),
    ("US", "HK"), ("HK", "US"), ("US", "TW"), ("TW", "US"),
    ("US", "JP"), ("JP", "US"), ("US", "KR"), ("KR", "US"),
    ("US", "DE"), ("DE", "US"), ("US", "NL"), ("NL", "US"),
    ("US", "CH"), ("CH", "US"), ("US", "FR"), ("FR", "US"),
    ("US", "GB"), ("GB", "US"), ("US", "IT"), ("IT", "US"),
}


def load_json(name: str) -> Any:
    return json.loads((DATA_DIR / name).read_text(encoding="utf-8"))


def build_schema_ttl() -> str:
    lines = [
        "@prefix hm: <https://jaichangpark.github.io/humanoid-map/ontology#> .",
        "@prefix hmr: <https://jaichangpark.github.io/humanoid-map/resource/> .",
        "@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .",
        "@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .",
        "@prefix owl: <http://www.w3.org/2002/07/owl#> .",
        "@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .",
        "@prefix skos: <http://www.w3.org/2004/02/skos/core#> .",
        "@prefix schema: <https://schema.org/> .",
        "@prefix dct: <http://purl.org/dc/terms/> .",
        "@prefix geo: <http://www.w3.org/2003/01/geo/wgs84_pos#> .",
        "@prefix cora: <http://purl.org/ieee1872-owl/cora-bare#> .",
        "",
        "<https://jaichangpark.github.io/humanoid-map/ontology> a owl:Ontology ;",
        f'    dct:title "Global Humanoid Map Ontology"@en , "글로벌 휴머노이드 맵 온톨로지"@ko ;',
        f'    owl:versionInfo "{ONT_VERSION}" ;',
        '    dct:conformsTo <https://standards.ieee.org/ieee/1872/5794/> ;',
        '    dct:description "Bilingual (EN/KO) OWL 2 ontology connecting humanoid robots, OEMs, supply chain vendors, AI compute chips, research institutions, papers, open-source software stacks, funding rounds, investors, public stocks, deployments, policies, countries, and ISO 8373 concepts."@en ;',
        '    dct:license <https://opensource.org/licenses/MIT> .',
        "",
        "# ===========================================================================",
        "# Abstract Superclasses",
        "# ===========================================================================",
        "",
    ]
    for ac in ABSTRACT_CLASSES:
        lines.append(f"hm:{ac['id']} a owl:Class ;")
        if ac["parent"]:
            lines.append(f"    rdfs:subClassOf hm:{ac['parent']} ;")
        lines.append(f"    rdfs:label {ttl_lit(ac['label_en'], 'en')} , {ttl_lit(ac['label_ko'], 'ko')} .")
        lines.append("")

    lines.append("# ===========================================================================")
    lines.append("# Domain Classes (14)")
    lines.append("# ===========================================================================")
    lines.append("")
    for cls in CLASSES:
        lines.append(f"hm:{cls['id']} a owl:Class ;")
        lines.append(f"    rdfs:subClassOf hm:{cls['parent']} ;")
        lines.append(f"    skos:closeMatch {cls['schema_mapping']} ;")
        if cls.get("cora_mapping"):
            lines.append(f"    skos:relatedMatch {cls['cora_mapping']} ;")
        lines.append(f"    rdfs:label {ttl_lit(cls['label_en'], 'en')} , {ttl_lit(cls['label_ko'], 'ko')} ;")
        lines.append(f"    rdfs:comment {ttl_lit(cls['description_en'], 'en')} , {ttl_lit(cls['description_ko'], 'ko')} .")
        lines.append("")

    lines.append("# ===========================================================================")
    lines.append("# Object Properties (16)")
    lines.append("# ===========================================================================")
    lines.append("")
    for pred in PREDICATES:
        lines.append(f"hm:{pred['id']} a owl:ObjectProperty ;")
        doms = pred["domain"]
        if len(doms) == 1:
            lines.append(f"    rdfs:domain hm:{doms[0]} ;")
        else:
            union_str = " ".join(f"hm:{d}" for d in doms)
            lines.append(f"    rdfs:domain [ a owl:Class ; owl:unionOf ( {union_str} ) ] ;")
        rngs = pred["range"]
        if len(rngs) == 1:
            lines.append(f"    rdfs:range hm:{rngs[0]} ;")
        else:
            union_str = " ".join(f"hm:{r}" for r in rngs)
            lines.append(f"    rdfs:range [ a owl:Class ; owl:unionOf ( {union_str} ) ] ;")
        lines.append(f"    rdfs:label {ttl_lit(pred['label_en'], 'en')} , {ttl_lit(pred['label_ko'], 'ko')} ;")
        lines.append(f"    owl:inverseOf hm:{pred['inverse_id']} ;")
        lines.append(f"    rdfs:comment {ttl_lit(pred['description_en'], 'en')} , {ttl_lit(pred['description_ko'], 'ko')} .")
        lines.append("")
        lines.append(f"hm:{pred['inverse_id']} a owl:ObjectProperty ;")
        lines.append(f"    owl:inverseOf hm:{pred['id']} ;")
        lines.append(f"    rdfs:label {ttl_lit(pred['inverse_en'], 'en')} , {ttl_lit(pred['inverse_ko'], 'ko')} .")
        lines.append("")

    lines.append("# ===========================================================================")
    lines.append("# Datatype Properties")
    lines.append("# ===========================================================================")
    lines.append("")
    data_props = [
        ("countryCode", "ISO 3166-1 alpha-2 country code", "ISO 3166-1 국가 코드", "xsd:string"),
        ("ticker", "Stock exchange ticker symbol", "주식 종목 티커", "xsd:string"),
        ("stars", "GitHub repository stars", "GitHub 스타 수", "xsd:integer"),
        ("citations", "Academic citation count", "학술 피인용 수", "xsd:integer"),
        ("fundingUsdM", "Funding amount in USD millions", "투자 금액 (백만 달러)", "xsd:double"),
        ("valuationUsdM", "Valuation in USD millions", "기업 가치 (백만 달러)", "xsd:double"),
        ("dof", "Degrees of freedom", "자유도 (DoF)", "xsd:integer"),
        ("releaseYear", "Release or publication year", "출시/발표 연도", "xsd:integer"),
        ("externalId", "External canonical identifier (OpenAlex, ROR, DOI, arXiv)", "외부 표준 식별자", "xsd:string"),
        ("sourceUrl", "Primary source or official URL", "공식 출처 URL", "xsd:anyURI"),
    ]
    for dp_id, en, ko, dt in data_props:
        lines.append(f"hm:{dp_id} a owl:DatatypeProperty ;")
        lines.append(f"    rdfs:label {ttl_lit(en, 'en')} , {ttl_lit(ko, 'ko')} ;")
        lines.append(f"    rdfs:range {dt} .")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def validate_ttl_basic(path: Path) -> list[str]:
    """Lightweight syntax sanity check for generated Turtle files."""
    errs: list[str] = []
    text = path.read_text(encoding="utf-8")
    if "@prefix hm:" not in text:
        errs.append(f"{path.name}: missing hm: prefix")
    if text.count("<http") < 5:
        errs.append(f"{path.name}: unexpectedly few IRIs")
    for idx, line in enumerate(text.splitlines(), 1):
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("@prefix"):
            continue
        # Count unescaped double quotes on each line (all our literals are single-line)
        cleaned = s.replace('\\"', "")
        if cleaned.count('"') % 2 != 0:
            errs.append(f"{path.name}:{idx}: unbalanced quotes -> {s[:80]}")
            if len(errs) >= 5:
                break
    return errs


def main() -> None:
    print("Loading canonical datasets from data/ ...")
    countries = load_json("countries.json")
    companies = load_json("companies.json")
    robots = load_json("robots.json")
    supply_chain = load_json("supply_chain.json")
    institutions = load_json("institutions.json")
    papers = load_json("papers.json")
    opensource = load_json("opensource.json")
    oss_graph = load_json("oss_graph.json")
    software_stack = load_json("software_stack.json")
    investments = load_json("investments.json")
    stocks = load_json("stocks.json")
    policies = load_json("policies.json")
    deployments = load_json("deployments.json")
    glossary = load_json("glossary.json")

    as_of_date = oss_graph.get("as_of_date") or software_stack.get("as_of_date") or "2026-12-30"

    # -----------------------------------------------------------------------
    # Build lookup indices for Entity Resolution
    # -----------------------------------------------------------------------
    country_codes = {c["country_code"] for c in countries}
    comp_by_id = {c["id"]: c for c in companies}
    comp_by_robot: dict[str, str] = {}
    comp_name_index: dict[str, str] = {}
    comp_core_index: dict[str, str] = {}
    comp_ticker_index: dict[str, list[tuple[str, str]]] = defaultdict(list)

    for c in companies:
        cid = c["id"]
        for rid in c.get("robot_ids", []) or []:
            comp_by_robot[rid] = cid
        for cand in [c["name"], strip_parens(c["name"])]:
            ns = norm_strict(cand)
            if len(ns) >= 2:
                comp_name_index[ns] = cid
            nc = norm_core(cand)
            if len(nc) >= 3:
                comp_core_index[nc] = cid
        bt = base_ticker(c.get("ticker"))
        if bt:
            comp_ticker_index[bt].append((cid, c["country_code"]))

    for cid, alias_list in COMPANY_ALIASES.items():
        if cid not in comp_by_id:
            continue
        for al in alias_list:
            comp_name_index[norm_strict(al)] = cid
            nc = norm_core(al)
            if len(nc) >= 2:
                comp_core_index[nc] = cid

    sc_by_id = {s["id"]: s for s in supply_chain}
    sc_name_index: dict[str, str] = {}
    sc_core_index: dict[str, str] = {}
    for s in supply_chain:
        sid = s["id"]
        for cand in [s["company"], strip_parens(s["company"])]:
            ns = norm_strict(cand)
            if len(ns) >= 2:
                sc_name_index[ns] = sid
            nc = norm_core(cand)
            if len(nc) >= 3:
                sc_core_index[nc] = sid

    inst_by_id = {i["openalex_id"]: i for i in institutions}
    inst_name_lower = [(i["openalex_id"], i["name"].lower()) for i in institutions]
    inst_alias_cache: dict[str, str | None] = {}

    def match_company(text: str) -> str | None:
        if not text:
            return None
        for part in [text, strip_parens(text)]:
            ns = norm_strict(part)
            if ns in comp_name_index:
                return comp_name_index[ns]
        nc = norm_core(text)
        if nc in comp_core_index:
            return comp_core_index[nc]
        # Substring fallback for distinctive company names (>= 4 chars)
        ns_full = f" {norm_strict(text)} "
        for alias, cid in sorted(comp_name_index.items(), key=lambda x: -len(x[0])):
            if len(alias) >= 5 and f" {alias} " in ns_full:
                return cid
        return None

    def match_institution(text: str) -> str | None:
        if not text:
            return None
        tl = text.lower().strip()
        if tl in inst_alias_cache:
            return inst_alias_cache[tl]
        # Try alias table first
        for key, target_sub in INST_ALIASES:
            if key in tl:
                # Exact match first, then substring
                for oid, iname in inst_name_lower:
                    if iname == target_sub:
                        inst_alias_cache[tl] = oid
                        return oid
                for oid, iname in inst_name_lower:
                    if target_sub in iname:
                        inst_alias_cache[tl] = oid
                        return oid
        # Direct normalized check
        ns = norm_strict(strip_parens(text))
        if len(ns) >= 6:
            for oid, iname in inst_name_lower:
                ins = norm_strict(strip_parens(iname))
                if ins and (ns == ins or (len(ins) >= 8 and ins in ns)):
                    inst_alias_cache[tl] = oid
                    return oid
        inst_alias_cache[tl] = None
        return None

    def match_supply_chain(text: str) -> str | None:
        if not text:
            return None
        for part in [text, strip_parens(text)]:
            ns = norm_strict(part)
            if ns in sc_name_index:
                return sc_name_index[ns]
        nc = norm_core(text)
        if nc in sc_core_index:
            return sc_core_index[nc]
        # Distinct prefix/substring check
        sn = norm_strict(strip_parens(text))
        if len(sn) >= 4:
            for sc_n, sid in sorted(sc_name_index.items(), key=lambda x: -len(x[0])):
                if len(sc_n) >= 4 and (sn == sc_n or sc_n.startswith(sn + " ") or sn.startswith(sc_n + " ")):
                    return sid
        return None

    robot_by_id = {r["id"]: r for r in robots}
    # Robot distinctive name tokens for supply_chain.used_by matching
    robot_name_map: dict[str, str] = {}
    for r in robots:
        for cand in [r["name"], strip_parens(r["name"])]:
            ns = norm_strict(cand)
            if len(ns) >= 4:
                robot_name_map[ns] = r["id"]
    for short, rid in [
        ("optimus", "tesla-optimus"),
        ("asimo", "honda-asimo"),
        ("hrp-5p", "aist-hrp5p"),
        ("hrp5p", "aist-hrp5p"),
        ("atlas", "bd-atlas-electric"),
        ("digit", "agility-digit"),
        ("apollo", "apptronik-apollo"),
        ("figure 02", "figure-03"),
        ("figure 03", "figure-03"),
        ("walker s1", "ubtech-walker-s1"),
        ("unitree g1", "unitree-g1"),
        ("unitree h1", "unitree-h1"),
        ("unitree go2", "unitree-go2"),
        ("rb-y1", "rainbow-rby1"),
    ]:
        if rid in robot_by_id:
            robot_name_map[norm_strict(short)] = rid

    glossary_by_id = {g["id"]: g for g in glossary}
    glossary_term_index: dict[str, str] = {}
    for g in glossary:
        gid = g["id"]
        glossary_term_index[gid.lower()] = gid
        glossary_term_index[norm_strict(g["term_en"])] = gid
        glossary_term_index[norm_strict(strip_parens(g["term_en"]))] = gid
        # Short acronym in parens if present
        m = re.search(r"\(([A-Za-z0-9/_-]{2,10})\)", g["term_en"])
        if m:
            glossary_term_index[norm_strict(m.group(1))] = gid

    layer_ids = {l["id"] for l in software_stack["layers"]}
    paper_by_id = {p["id"]: p for p in papers}
    repo_by_id = {r["id"]: r for r in opensource}

    # -----------------------------------------------------------------------
    # Determine which institutions & papers go into the compact web graph
    # (Full TTL still includes ALL 600 institutions + connected/top papers!)
    # -----------------------------------------------------------------------
    connected_paper_ids: set[str] = set()
    for p in papers:
        if p.get("source") == "curated_landmark":
            connected_paper_ids.add(p["id"])
    for r in opensource:
        eff_pids = REPO_PAPER_OVERRIDES.get(r["id"], r.get("linked_paper_ids", []) or [])
        for pid in eff_pids:
            if pid in paper_by_id:
                connected_paper_ids.add(pid)
    # Cap web papers to ~180: all curated + repo-linked (prioritized by citations) + top-cited
    curated_pids = [p["id"] for p in papers if p.get("source") == "curated_landmark"]
    forced_override_pids = [
        pid
        for pids in REPO_PAPER_OVERRIDES.values()
        for pid in pids
        if pid in paper_by_id
    ]
    repo_linked_sorted = sorted(
        [pid for pid in connected_paper_ids if pid not in curated_pids and pid not in forced_override_pids],
        key=lambda pid: -(paper_by_id[pid].get("citations") or 0),
    )
    top_cited_extra = sorted(
        [p["id"] for p in papers if p["id"] not in connected_paper_ids],
        key=lambda pid: -(paper_by_id[pid].get("citations") or 0),
    )
    web_paper_ids: set[str] = set(curated_pids) | set(forced_override_pids)
    for pid in repo_linked_sorted:
        if len(web_paper_ids) >= 165:
            break
        web_paper_ids.add(pid)
    for pid in top_cited_extra:
        if len(web_paper_ids) >= 180:
            break
        web_paper_ids.add(pid)

    # Full TTL papers: all curated + all repo-linked + top 250 cited
    ttl_paper_ids: set[str] = set(connected_paper_ids)
    for pid in top_cited_extra[:250]:
        ttl_paper_ids.add(pid)

    # Pre-resolve robot & repo institutions to make sure those insts are included in web graph
    robot_resolved_org: dict[str, str] = {}
    res_robots_company = 0
    res_robots_inst = 0
    for r in robots:
        rid = r["id"]
        cid = comp_by_robot.get(rid) or match_company(r.get("company", ""))
        if cid:
            robot_resolved_org[rid] = f"company:{cid}"
            res_robots_company += 1
        else:
            oid = match_institution(r.get("company", ""))
            if oid:
                robot_resolved_org[rid] = f"inst:{oid}"
                res_robots_inst += 1

    repo_resolved_org: dict[str, str] = {}
    res_repos_company = 0
    res_repos_inst = 0
    for r in opensource:
        org_raw = r.get("org", "")
        # Try slash-separated parts if composite like "Stanford / Columbia"
        found: str | None = None
        parts = [org_raw] + [p.strip() for p in re.split(r"[/,;&]", org_raw) if p.strip()]
        for part in parts:
            cid = match_company(part)
            if cid:
                found = f"company:{cid}"
                res_repos_company += 1
                break
        if not found:
            for part in parts:
                oid = match_institution(part)
                if oid:
                    found = f"inst:{oid}"
                    res_repos_inst += 1
                    break
        if found:
            repo_resolved_org[r["id"]] = found

    connected_inst_ids: set[str] = set()
    for target in list(robot_resolved_org.values()) + list(repo_resolved_org.values()):
        if target.startswith("inst:"):
            connected_inst_ids.add(target.split(":", 1)[1])
    for pid in web_paper_ids:
        for oid in paper_by_id[pid].get("institution_ids", []) or []:
            if oid in inst_by_id:
                connected_inst_ids.add(oid)
    # Add top institutions by humanoid_works_2020_2026 until ~100 extra or union
    top_insts = sorted(
        institutions,
        key=lambda i: -(i.get("humanoid_works_2020_2026") or 0),
    )
    web_inst_ids: set[str] = set(connected_inst_ids)
    for inst in top_insts:
        if len(web_inst_ids) >= max(len(connected_inst_ids), 110):
            break
        web_inst_ids.add(inst["openalex_id"])
    # Cap web_inst_ids only if huge (keep all directly robot/repo-linked first)
    if len(web_inst_ids) > 170:
        priority = {
            t.split(":", 1)[1]
            for t in list(robot_resolved_org.values()) + list(repo_resolved_org.values())
            if t.startswith("inst:")
        }
        rest = sorted(
            [oid for oid in web_inst_ids if oid not in priority],
            key=lambda oid: -(inst_by_id[oid].get("humanoid_works_2020_2026") or 0),
        )
        web_inst_ids = priority | set(rest[: max(0, 170 - len(priority))])

    # -----------------------------------------------------------------------
    # Determine Investor nodes (normalize & keep investors with >= 2 rounds or major anchors)
    # -----------------------------------------------------------------------
    inv_counts: Counter[str] = Counter()
    inv_rounds_map: list[tuple[str, list[str]]] = []
    for iv in investments:
        norm_list = []
        for raw_inv in iv.get("lead_investors", []) or []:
            ni = normalize_investor(raw_inv)
            if ni and ni.lower() not in {"undisclosed", "public market", "various", "n/a"}:
                inv_counts[ni] += 1
                norm_list.append(ni)
        inv_rounds_map.append((iv["id"], norm_list))

    major_anchor_investors = {
        "NVIDIA", "SoftBank", "OpenAI", "Microsoft", "Amazon", "Google", "Intel Capital",
        "Bezos Expeditions", "Khosla Ventures", "Lux Capital", "Thrive Capital", "Lightspeed",
        "Coatue", "IDG Capital", "HongShan (Sequoia China)", "Sequoia Capital", "Foxconn",
        "Tencent", "Alibaba", "ByteDance", "Meituan", "Samsung", "Hyundai Motor Group",
    }
    kept_investors = {
        name for name, cnt in inv_counts.items()
        if cnt >= 2 or name in major_anchor_investors
    }

    # -----------------------------------------------------------------------
    # Create All Nodes & Edges (full_nodes/full_edges for TTL; subset for web)
    # -----------------------------------------------------------------------
    all_nodes: dict[str, dict[str, Any]] = {}
    all_edges_set: set[tuple[str, str, str]] = set()
    edge_notes: dict[tuple[str, str, str], str] = {}

    def add_node(
        node_id: str,
        cls: str,
        label: str,
        *,
        label_ko: str | None = None,
        subtitle: str | None = None,
        country_code: str | None = None,
        lat: float | None = None,
        lng: float | None = None,
        url: str | None = None,
        metrics: dict[str, Any] | None = None,
        map_layer: str | None = None,
        raw_id: str | None = None,
        external_id: str | None = None,
    ) -> None:
        node: dict[str, Any] = {
            "id": node_id,
            "cls": cls,
            "label": label,
            "uri": f"{NS_HMR}{iri_local(node_id)}",
        }
        if label_ko and label_ko != label:
            node["label_ko"] = label_ko
        if subtitle:
            node["subtitle"] = subtitle
        if country_code and country_code in country_codes:
            node["country_code"] = country_code
        if isinstance(lat, (int, float)) and isinstance(lng, (int, float)):
            node["lat"] = round(float(lat), 4)
            node["lng"] = round(float(lng), 4)
        if url:
            node["url"] = url
        if metrics:
            clean_m = {k: v for k, v in metrics.items() if v is not None and v != ""}
            if clean_m:
                node["metrics"] = clean_m
        if map_layer:
            node["map_layer"] = map_layer
        if raw_id:
            node["raw_id"] = raw_id
        if external_id:
            node["external_id"] = external_id
        all_nodes[node_id] = node

    def add_edge(s: str, p: str, t: str, note: str | None = None) -> None:
        if s == t:
            return
        if s not in all_nodes or t not in all_nodes:
            return
        key = (s, p, t)
        all_edges_set.add(key)
        if note and key not in edge_notes:
            edge_notes[key] = note

    # 1. Countries
    for c in countries:
        cc = c["country_code"]
        add_node(
            f"country:{cc}",
            "Country",
            c["name_en"],
            label_ko=c.get("native_name"),
            subtitle=f"{c.get('region', '')} · {c.get('market_tier', '')}".strip(" ·"),
            country_code=cc,
            lat=c.get("lat"),
            lng=c.get("lng"),
            metrics={
                "humanoid_papers": c.get("humanoid_works_2020_2026"),
                "robots": c.get("tracked_robots_count"),
                "funding_usd_m": c.get("tracked_funding_usd_m"),
            },
            map_layer="country",
            raw_id=cc,
            external_id=c.get("iso3"),
        )

    # 2. Software Layers (8)
    for l in software_stack["layers"]:
        add_node(
            f"layer:{l['id']}",
            "SoftwareLayer",
            f"{l['code']} · {l['name_en']}",
            label_ko=f"{l['code']} · {l['name_ko']}",
            subtitle=l.get("purpose_en", "")[:90],
            metrics={"repos": l.get("repo_count"), "stars": l.get("total_stars")},
            raw_id=l["id"],
        )

    # 3. Concepts / Glossary (96)
    for g in glossary:
        add_node(
            f"concept:{g['id']}",
            "Concept",
            g["term_en"],
            label_ko=g.get("term_ko"),
            subtitle=f"{g.get('category', '')}{' · ' + g['iso_ref'] if g.get('iso_ref') else ''}".strip(" ·"),
            metrics={"iso_standard": "Yes" if g.get("is_standard_iso") else "No"},
            raw_id=g["id"],
            external_id=g.get("iso_ref"),
        )

    # 4. Companies (94)
    for c in companies:
        add_node(
            f"company:{c['id']}",
            "Company",
            c["name"],
            subtitle=f"{c.get('company_type', '')} · {c.get('city', '')}".strip(" ·"),
            country_code=c.get("country_code"),
            lat=c.get("lat"),
            lng=c.get("lng"),
            url=c.get("official_url"),
            metrics={
                "founded": c.get("founded_year"),
                "funding_usd_m": c.get("tracked_funding_usd_m"),
                "valuation_usd_m": c.get("latest_valuation_usd_m"),
                "ticker": c.get("ticker"),
            },
            map_layer="company",
            raw_id=c["id"],
        )

    # 5. Supply Chain Vendors (94)
    for s in supply_chain:
        add_node(
            f"supply:{s['id']}",
            "SupplyChainVendor",
            s["company"],
            subtitle=f"{s.get('category', '').replace('_', ' ')} · {s.get('tier', '')}".strip(" ·"),
            country_code=s.get("country_code"),
            lat=s.get("lat"),
            lng=s.get("lng"),
            url=s.get("official_url"),
            metrics={"tier": s.get("tier"), "category": s.get("category")},
            map_layer="supply_chain",
            raw_id=s["id"],
        )

    # 6. Research Institutions (all 600 for TTL)
    for i in institutions:
        oid = i["openalex_id"]
        add_node(
            f"inst:{oid}",
            "ResearchInstitution",
            i["name"],
            subtitle=f"{i.get('type', 'research')} · {i.get('city', '')}".strip(" ·"),
            country_code=i.get("country_code"),
            lat=i.get("lat"),
            lng=i.get("lng"),
            url=i.get("homepage_url"),
            metrics={
                "humanoid_papers": i.get("humanoid_works_2020_2026"),
                "citations": i.get("total_cited_by_count"),
            },
            map_layer="institution",
            raw_id=oid,
            external_id=i.get("ror") or oid,
        )

    # 7. Robots (153)
    for r in robots:
        add_node(
            f"robot:{r['id']}",
            "Robot",
            r["name"],
            subtitle=f"{r.get('company', '')} · {r.get('form_factor', '').replace('_', ' ')}".strip(" ·"),
            country_code=r.get("country_code"),
            lat=r.get("lat"),
            lng=r.get("lng"),
            url=r.get("official_url"),
            metrics={
                "dof": r.get("dof"),
                "release_year": r.get("release_year"),
                "stage": r.get("commercialization_stage"),
                "price_usd": r.get("estimated_price_usd"),
                "ai_tops": r.get("ai_tops"),
            },
            map_layer="robot_oem",
            raw_id=r["id"],
        )

    # 8. Open Source Repos (315)
    for o in opensource:
        add_node(
            f"repo:{o['id']}",
            "OpenSourceRepo",
            o["name"],
            subtitle=f"{o.get('org', '')} · {o.get('category', '').replace('_', ' ')}".strip(" ·"),
            country_code=o.get("country_code"),
            lat=o.get("lat"),
            lng=o.get("lng"),
            url=o.get("repo_url"),
            metrics={
                "stars": o.get("stars"),
                "forks": o.get("forks"),
                "license": o.get("license"),
                "layer": o.get("sw_layer"),
            },
            map_layer="opensource",
            raw_id=o["id"],
        )

    # 9. Papers (TTL set; web uses web_paper_ids subset)
    for p in papers:
        if p["id"] not in ttl_paper_ids:
            continue
        add_node(
            f"paper:{p['id']}",
            "Paper",
            p["title"],
            subtitle=f"{p.get('year') or ''} · {p.get('venue') or p.get('source', '')}".strip(" ·"),
            url=p.get("url"),
            metrics={
                "year": p.get("year"),
                "citations": p.get("citations"),
                "category": p.get("category"),
            },
            raw_id=p["id"],
            external_id=p.get("doi") or p.get("arxiv_id"),
        )

    # 10. Deployments (22)
    for d in deployments:
        add_node(
            f"deploy:{d['id']}",
            "Deployment",
            f"{d['customer']} · {d.get('site_name', d.get('city', ''))}",
            subtitle=f"{d.get('robot_name', '')} ({d.get('status', '').replace('_', ' ')})",
            country_code=d.get("country_code"),
            lat=d.get("lat"),
            lng=d.get("lng"),
            url=d.get("source_url"),
            metrics={
                "sector": d.get("sector"),
                "status": d.get("status"),
                "start_year": d.get("start_year"),
            },
            map_layer="deployment",
            raw_id=d["id"],
        )

    # 11. Funding Rounds (104)
    for iv in investments:
        amt = iv.get("amount_usd_m")
        amt_label = f" (${amt:,.0f}M)" if isinstance(amt, (int, float)) else ""
        add_node(
            f"funding:{iv['id']}",
            "FundingRound",
            f"{iv['entity']} · {iv.get('round_type', '')}{amt_label}",
            subtitle=f"{iv.get('date', '')} · {iv.get('city', '')}".strip(" ·"),
            country_code=iv.get("country_code"),
            lat=iv.get("lat"),
            lng=iv.get("lng"),
            url=iv.get("source_url"),
            metrics={
                "round_type": iv.get("round_type"),
                "amount_usd_m": iv.get("amount_usd_m"),
                "valuation_usd_m": iv.get("valuation_usd_m"),
                "date": iv.get("date"),
            },
            map_layer="investment",
            raw_id=iv["id"],
        )

    # 12. Investors
    investor_id_map: dict[str, str] = {}
    for inv_name in sorted(kept_investors):
        inv_id = f"investor:{slugify(inv_name)}"
        investor_id_map[inv_name] = inv_id
        add_node(
            inv_id,
            "Investor",
            inv_name,
            subtitle=f"Lead investor · {inv_counts[inv_name]} rounds",
            metrics={"rounds_led": inv_counts[inv_name]},
        )

    # 13. Public Stocks (85)
    for st in stocks:
        add_node(
            f"stock:{st['id']}",
            "PublicStock",
            f"{st['ticker']} · {st['company']}",
            subtitle=f"{st.get('exchange', '')} · {st.get('sector', '').replace('_', ' ')}".strip(" ·"),
            country_code=st.get("country_code"),
            lat=st.get("lat"),
            lng=st.get("lng"),
            url=st.get("source_url"),
            metrics={
                "ticker": st.get("ticker"),
                "exchange": st.get("exchange"),
                "price": st.get("price"),
                "currency": st.get("currency"),
            },
            map_layer="stock",
            raw_id=st["id"],
            external_id=st.get("ticker"),
        )

    # 14. Policies & Standards (72)
    for po in policies:
        add_node(
            f"policy:{po['id']}",
            "PolicyOrStandard",
            po["title"],
            subtitle=f"{po.get('policy_type', '').replace('_', ' ')} · {po.get('year', '')}".strip(" ·"),
            country_code=po.get("country_code"),
            lat=po.get("lat"),
            lng=po.get("lng"),
            url=po.get("source_url"),
            metrics={
                "policy_type": po.get("policy_type"),
                "year": po.get("year"),
                "status": po.get("status"),
            },
            map_layer="policy",
            raw_id=po["id"],
        )

    # -----------------------------------------------------------------------
    # Build Semantic Edges (16 Predicates)
    # -----------------------------------------------------------------------

    # A. Geographic locatedIn & appliesToCountry
    for nid, node in list(all_nodes.items()):
        cc = node.get("country_code")
        if not cc or cc not in country_codes:
            continue
        if node["cls"] == "Country":
            continue
        if node["cls"] == "PolicyOrStandard":
            add_edge(nid, "appliesToCountry", f"country:{cc}")
        else:
            add_edge(nid, "locatedIn", f"country:{cc}")

    # B. Robot -> developedBy -> Company | ResearchInstitution
    for rid, target in robot_resolved_org.items():
        add_edge(f"robot:{rid}", "developedBy", target)

    # C. Deployment -> deployedAt (from Robot) & operatedBy (to Company)
    for d in deployments:
        did = f"deploy:{d['id']}"
        rid = d.get("robot_id")
        if rid and f"robot:{rid}" in all_nodes:
            add_edge(f"robot:{rid}", "deployedAt", did, note=d.get("status"))
        oem_c = match_company(d.get("oem", ""))
        if oem_c:
            add_edge(did, "operatedBy", f"company:{oem_c}", note="OEM")
        cust_c = match_company(d.get("customer", ""))
        if cust_c:
            add_edge(did, "operatedBy", f"company:{cust_c}", note="Customer")

    # D. PublicStock <-> Company | SupplyChainVendor (listedAs)
    matched_stock_ids: set[str] = set()
    stock_by_base_tk: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for st in stocks:
        bt = base_ticker(st.get("ticker"))
        if bt:
            stock_by_base_tk[bt].append(st)

    # Match companies -> stocks
    matched_companies_stock = 0
    for c in companies:
        cid = c["id"]
        c_bt = base_ticker(c.get("ticker"))
        found_st = None
        if c_bt and c_bt in stock_by_base_tk:
            for st in stock_by_base_tk[c_bt]:
                if st["country_code"] == c["country_code"] or (c["country_code"], st["country_code"]) in CROSS_LIST_PAIRS:
                    found_st = st
                    break
        if not found_st:
            cn = norm_core(c["name"])
            if len(cn) >= 4:
                for st in stocks:
                    sn = norm_core(st["company"])
                    if sn and (cn == sn or (len(sn) >= 5 and sn == cn)):
                        found_st = st
                        break
        if found_st:
            add_edge(f"company:{cid}", "listedAs", f"stock:{found_st['id']}")
            matched_stock_ids.add(found_st["id"])
            matched_companies_stock += 1

    # Match supply_chain -> stocks
    matched_sc_stock = 0
    for s in supply_chain:
        sid = s["id"]
        sc_n = norm_strict(strip_parens(s["company"]))
        sc_c = norm_core(s["company"])
        found_st = None
        for st in stocks:
            st_n = norm_strict(strip_parens(st["company"]))
            st_c = norm_core(st["company"])
            if sc_n and st_n and sc_n == st_n:
                found_st = st
                break
            if len(sc_c) >= 4 and len(st_c) >= 4 and (sc_c == st_c):
                found_st = st
                break
            # Distinctive prefix match within same country/ADR pair
            if (
                s["country_code"] == st["country_code"]
                or (s["country_code"], st["country_code"]) in CROSS_LIST_PAIRS
            ) and len(min(sc_n, st_n, key=len)) >= 5:
                if sc_n.startswith(st_n + " ") or st_n.startswith(sc_n + " "):
                    found_st = st
                    break
        if found_st:
            add_edge(f"supply:{sid}", "listedAs", f"stock:{found_st['id']}")
            matched_stock_ids.add(found_st["id"])
            matched_sc_stock += 1

    # Extra explicit supply_chain <-> stock links for high-profile robotics tickers
    explicit_sc_stock_hints = {
        "sc-nvidia": "NVDA",
        "sc-qualcomm": "QCOM",
        "sc-amd": "AMD",
        "sc-tsmc": "TSM",
        "sc-arm": "ARM",
        "sc-sony-semicon": "6758.T",
        "sc-hesai": "HSAI",
        "sc-lg-es": "373220.KS",
        "sc-ti": "TXN",
        "sc-adi": "ADI",
        "sc-infineon": "IFX.DE",
        "sc-stmicro": "STM",
        "sc-harmonic": "6324.T",
        "sc-hds": "6324.T",
        "sc-nabtesco": "6268.T",
        "sc-thk": "6481.T",
        "sc-nsk": "6471.T",
        "sc-nidec": "6594.T",
        "sc-schaeffler": "SHA0.DE",
        "sc-yaskawa": "6506.T",
        "sc-robotis-sc": "108490.KQ",
        "sc-d-robotics": "9660.HK",
        "sc-black-sesame": "2533.HK",
        "sc-rockchip": "603893.SS",
        "sc-byd-electronics": "0285.HK",
    }
    stocks_by_exact_tk = {st["ticker"].upper(): st for st in stocks}
    for sid, tk in explicit_sc_stock_hints.items():
        if sid in sc_by_id and tk.upper() in stocks_by_exact_tk:
            st = stocks_by_exact_tk[tk.upper()]
            add_edge(f"supply:{sid}", "listedAs", f"stock:{st['id']}")
            matched_stock_ids.add(st["id"])

    # Also bridge NVIDIA GEAR company <-> NVIDIA supply chain node
    if "sc-nvidia" in sc_by_id and "comp-nvidia-gear" in comp_by_id:
        add_edge("supply:sc-nvidia", "suppliesTo", "company:comp-nvidia-gear", note="Same parent / silicon")

    # E. SupplyChainVendor -> suppliesTo -> Company | Robot
    supply_edges_count = 0
    for s in supply_chain:
        sid_node = f"supply:{s['id']}"
        for raw_u in s.get("used_by", []) or []:
            nu = norm_strict(strip_parens(raw_u))
            if not nu or nu in GENERIC_USED_BY_SKIP:
                continue
            # Check robot match first if exact robot model name
            if nu in robot_name_map:
                add_edge(sid_node, "suppliesTo", f"robot:{robot_name_map[nu]}", note=s.get("category"))
                supply_edges_count += 1
                continue
            # Check company match
            cid = match_company(raw_u)
            if cid:
                add_edge(sid_node, "suppliesTo", f"company:{cid}", note=s.get("category"))
                supply_edges_count += 1
                continue
            # Partial robot model mention (e.g. "Tesla Optimus (benchmarked)")
            if "optimus" in nu and "tesla-optimus" in robot_by_id:
                add_edge(sid_node, "suppliesTo", "robot:tesla-optimus", note=s.get("category"))
                supply_edges_count += 1
            elif "atlas" in nu and "bd-atlas-electric" in robot_by_id:
                add_edge(sid_node, "suppliesTo", "robot:bd-atlas-electric", note=s.get("category"))
                supply_edges_count += 1
            elif "walker" in nu and "ubtech-walker-s1" in robot_by_id:
                add_edge(sid_node, "suppliesTo", "robot:ubtech-walker-s1", note=s.get("category"))
                supply_edges_count += 1

    # F. Robot -> usesComputePlatform -> SupplyChainVendor
    compute_edges = 0
    for r in robots:
        rid_node = f"robot:{r['id']}"
        cf = (r.get("compute_family") or "").lower()
        gpu = (r.get("compute_gpu_soc") or "").lower()
        cpu = (r.get("compute_cpu") or "").lower()
        combined = f"{cf} {gpu} {cpu}"
        if any(k in combined for k in ("nvidia", "jetson", "orin", "thor", "igx", "rtx", "agx")):
            if "sc-nvidia" in sc_by_id:
                add_edge(rid_node, "usesComputePlatform", "supply:sc-nvidia", note=r.get("compute_gpu_soc") or cf)
                compute_edges += 1
        if "qualcomm" in combined and "sc-qualcomm" in sc_by_id:
            q_note = r.get("compute_cpu") if "qualcomm" in cpu else (r.get("compute_gpu_soc") if "qualcomm" in gpu else "Qualcomm")
            add_edge(rid_node, "usesComputePlatform", "supply:sc-qualcomm", note=q_note or "Qualcomm")
            compute_edges += 1
        if any(k in combined for k in ("horizon", "rdk", "d-robotics", "journey")) and "sc-d-robotics" in sc_by_id:
            add_edge(rid_node, "usesComputePlatform", "supply:sc-d-robotics", note=r.get("compute_gpu_soc") or "D-Robotics")
            compute_edges += 1
        if "black sesame" in combined and "sc-black-sesame" in sc_by_id:
            add_edge(rid_node, "usesComputePlatform", "supply:sc-black-sesame", note="Black Sesame")
            compute_edges += 1
        if ("ascend" in combined or "huawei" in combined) and "sc-huawei-ascend" in sc_by_id:
            add_edge(rid_node, "usesComputePlatform", "supply:sc-huawei-ascend", note="Huawei Ascend")
            compute_edges += 1
        if "rockchip" in combined and "sc-rockchip" in sc_by_id:
            add_edge(rid_node, "usesComputePlatform", "supply:sc-rockchip", note="Rockchip")
            compute_edges += 1
        if any(k in combined for k in ("xilinx", "amd", "ryzen", "versal")) and "sc-amd" in sc_by_id:
            add_edge(rid_node, "usesComputePlatform", "supply:sc-amd", note="AMD / Xilinx")
            compute_edges += 1

    # G. Company -> raisedFunding -> FundingRound -> ledByInvestor -> Investor
    matched_inv_rounds = 0
    for iv, norm_invs in zip(investments, inv_rounds_map):
        iv_id = f"funding:{iv['id']}"
        cid = match_company(iv.get("entity", ""))
        if cid:
            add_edge(f"company:{cid}", "raisedFunding", iv_id, note=iv.get("round_type"))
            matched_inv_rounds += 1
        for ni in norm_invs[1]:
            if ni in investor_id_map:
                add_edge(iv_id, "ledByInvestor", investor_id_map[ni])

    # H. OpenSourceRepo -> maintainedBy, belongsToLayer, buildsOn, implementsPaper
    for o in opensource:
        oid_node = f"repo:{o['id']}"
        if o["id"] in repo_resolved_org:
            add_edge(oid_node, "maintainedBy", repo_resolved_org[o["id"]])
        swl = o.get("sw_layer")
        if swl and swl in layer_ids:
            add_edge(oid_node, "belongsToLayer", f"layer:{swl}")
        eff_pids = REPO_PAPER_OVERRIDES.get(o["id"], o.get("linked_paper_ids", []) or [])
        for pid in eff_pids:
            if pid in ttl_paper_ids:
                add_edge(oid_node, "implementsPaper", f"paper:{pid}")

    for e in oss_graph.get("edges", []) or []:
        if e.get("relation") == "builds_on":
            src = f"repo:{e['source']}"
            tgt = f"repo:{e['target']}"
            add_edge(src, "buildsOn", tgt, note=e.get("label"))

    # I. Paper -> affiliatedWith -> ResearchInstitution
    for pid in ttl_paper_ids:
        p = paper_by_id[pid]
        for oid in p.get("institution_ids", []) or []:
            if oid in inst_by_id:
                add_edge(f"paper:{pid}", "affiliatedWith", f"inst:{oid}")

    # J. Concept links (glossary <-> glossary, robots, supply chain, repos)
    def match_concept(term: str) -> str | None:
        tl = (term or "").lower().strip()
        if tl in glossary_term_index:
            return glossary_term_index[tl]
        ns = norm_strict(term)
        if ns in glossary_term_index:
            return glossary_term_index[ns]
        return None

    for g in glossary:
        src = f"concept:{g['id']}"
        for rel in g.get("related_terms", []) or []:
            tid = match_concept(rel)
            if tid and tid != g["id"]:
                add_edge(src, "relatedConcept", f"concept:{tid}")

    ff_to_concept = {
        "bipedal_humanoid": "bipedal",
        "wheeled_humanoid": "wheeled_humanoid",
        "upper_body_humanoid": "humanoid",
        "android": "android",
        "quadruped_cheetahroid": "cheetaroid",
    }
    for r in robots:
        rn = f"robot:{r['id']}"
        ff_c = ff_to_concept.get(r.get("form_factor", ""))
        if ff_c and ff_c in glossary_by_id:
            add_edge(rn, "relatedConcept", f"concept:{ff_c}")
        act = (r.get("actuator_type") or "").lower()
        if "qdd" in act or "quasi" in act:
            add_edge(rn, "relatedConcept", "concept:qdd")
        if "harmonic" in act or "strain wave" in act:
            add_edge(rn, "relatedConcept", "concept:harmonic_drive")
        if "roller screw" in act or "planetary roller" in act:
            add_edge(rn, "relatedConcept", "concept:planetary_roller_screw")
        if "cycloid" in act:
            add_edge(rn, "relatedConcept", "concept:cycloidal_drive")

    sc_cat_to_concept = {
        "reducers_gears": ["harmonic_drive", "cycloidal_drive"],
        "linear_screws": ["planetary_roller_screw"],
        "motors_actuators": ["frameless_motor", "actuator"],
        "dexterous_hands": ["dexterous_hand"],
        "tactile_ft_sensors": ["tactile_sensor", "ft_sensor_6axis"],
        "vision_lidar": ["solid_state_lidar", "imu"],
        "battery_power": ["hot_swap_battery"],
    }
    for s in supply_chain:
        sn = f"supply:{s['id']}"
        for cid in sc_cat_to_concept.get(s.get("category", ""), []):
            if cid in glossary_by_id:
                add_edge(sn, "relatedConcept", f"concept:{cid}")

    oss_cat_to_concept = {
        "vla_models": ["vla", "imitation_learning"],
        "wbc_control": ["whole_body_control", "mpc"],
        "simulation_rl": ["sim2real", "rl"],
        "teleoperation": ["teleoperation", "motion_retargeting"],
        "datasets": ["oxe"],
    }
    for o in opensource:
        on = f"repo:{o['id']}"
        for cid in oss_cat_to_concept.get(o.get("category", ""), []):
            if cid in glossary_by_id:
                add_edge(on, "relatedConcept", f"concept:{cid}")
        tags = {t.lower() for t in (o.get("tech_stack") or [])}
        if "openusd" in tags and "openusd" in glossary_by_id:
            add_edge(on, "relatedConcept", "concept:openusd")
        if "lerobot" in tags and "lerobot-format" in glossary_by_id:
            add_edge(on, "relatedConcept", "concept:lerobot-format")
        if "dds" in tags and "dds-middleware" in glossary_by_id:
            add_edge(on, "relatedConcept", "concept:dds-middleware")

    # -----------------------------------------------------------------------
    # Write 1: ontology/schema.ttl
    # -----------------------------------------------------------------------
    ONT_SCHEMA_DIR.mkdir(parents=True, exist_ok=True)
    schema_ttl = build_schema_ttl()
    schema_ttl_path = ONT_SCHEMA_DIR / "schema.ttl"
    schema_ttl_path.write_text(schema_ttl, encoding="utf-8")

    # -----------------------------------------------------------------------
    # Write 2: data/ontology/humanoid-kg.ttl (Full ABox + TBox reference)
    # -----------------------------------------------------------------------
    ONT_DATA_DIR.mkdir(parents=True, exist_ok=True)
    ttl_lines = [
        "@prefix hm: <https://jaichangpark.github.io/humanoid-map/ontology#> .",
        "@prefix hmr: <https://jaichangpark.github.io/humanoid-map/resource/> .",
        "@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .",
        "@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .",
        "@prefix owl: <http://www.w3.org/2002/07/owl#> .",
        "@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .",
        "@prefix skos: <http://www.w3.org/2004/02/skos/core#> .",
        "@prefix geo: <http://www.w3.org/2003/01/geo/wgs84_pos#> .",
        "@prefix dct: <http://purl.org/dc/terms/> .",
        "",
        f"# Global Humanoid Map Knowledge Graph (v{ONT_VERSION}, as_of={as_of_date})",
        "# Schema: ../../ontology/schema.ttl",
        "",
    ]

    outgoing_all: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for s, p, t in sorted(all_edges_set):
        outgoing_all[s].append((p, t))

    full_ttl_triples = 0
    for nid in sorted(all_nodes.keys()):
        node = all_nodes[nid]
        subj = f"hmr:{iri_local(nid)}"
        stmts: list[str] = [f"a hm:{node['cls']}"]
        full_ttl_triples += 1
        stmts.append(f"rdfs:label {ttl_lit(node['label'], 'en')}")
        full_ttl_triples += 1
        if node.get("label_ko"):
            stmts.append(f"rdfs:label {ttl_lit(node['label_ko'], 'ko')}")
            full_ttl_triples += 1
        if node.get("country_code"):
            stmts.append(f"hm:countryCode {ttl_lit(node['country_code'])}")
            full_ttl_triples += 1
        if "lat" in node and "lng" in node:
            stmts.append(f"geo:lat {ttl_lit(node['lat'])}")
            stmts.append(f"geo:long {ttl_lit(node['lng'])}")
            full_ttl_triples += 2
        if node.get("url") and str(node["url"]).startswith(("http://", "https://")):
            stmts.append(f"hm:sourceUrl {ttl_lit(node['url'], datatype='xsd:anyURI')}")
            full_ttl_triples += 1
        if node.get("external_id"):
            stmts.append(f"hm:externalId {ttl_lit(str(node['external_id']))}")
            full_ttl_triples += 1
        for mk, mv in (node.get("metrics") or {}).items():
            if mk == "ticker" and isinstance(mv, str):
                stmts.append(f"hm:ticker {ttl_lit(mv)}")
                full_ttl_triples += 1
            elif mk == "stars" and isinstance(mv, int):
                stmts.append(f"hm:stars {ttl_lit(mv)}")
                full_ttl_triples += 1
            elif mk == "citations" and isinstance(mv, int):
                stmts.append(f"hm:citations {ttl_lit(mv)}")
                full_ttl_triples += 1
            elif mk == "funding_usd_m" and isinstance(mv, (int, float)):
                stmts.append(f"hm:fundingUsdM {ttl_lit(float(mv))}")
                full_ttl_triples += 1
            elif mk == "valuation_usd_m" and isinstance(mv, (int, float)):
                stmts.append(f"hm:valuationUsdM {ttl_lit(float(mv))}")
                full_ttl_triples += 1
            elif mk == "dof" and isinstance(mv, int):
                stmts.append(f"hm:dof {ttl_lit(mv)}")
                full_ttl_triples += 1
            elif mk in ("release_year", "year") and isinstance(mv, int):
                stmts.append(f"hm:releaseYear {ttl_lit(mv)}")
                full_ttl_triples += 1
        for p, t in outgoing_all.get(nid, []):
            stmts.append(f"hm:{p} hmr:{iri_local(t)}")
            full_ttl_triples += 1

        ttl_lines.append(f"{subj} " + " ;\n    ".join(stmts) + " .")
        ttl_lines.append("")

    full_ttl_path = ONT_DATA_DIR / "humanoid-kg.ttl"
    full_ttl_path.write_text("\n".join(ttl_lines), encoding="utf-8")

    # -----------------------------------------------------------------------
    # Build Compact Web Graph Subset (keep all core entities + capped inst/paper)
    # -----------------------------------------------------------------------
    web_node_ids: set[str] = set()
    for nid, node in all_nodes.items():
        if node["cls"] == "ResearchInstitution":
            if nid.split(":", 1)[1] in web_inst_ids:
                web_node_ids.add(nid)
        elif node["cls"] == "Paper":
            if nid.split(":", 1)[1] in web_paper_ids:
                web_node_ids.add(nid)
        else:
            web_node_ids.add(nid)

    web_edges: list[dict[str, Any]] = []
    web_degree: Counter[str] = Counter()
    pred_counts: Counter[str] = Counter()
    cross_dataset_edges = 0
    for s, p, t in sorted(all_edges_set):
        if s not in web_node_ids or t not in web_node_ids:
            continue
        edge_obj: dict[str, Any] = {"s": s, "p": p, "t": t}
        note = edge_notes.get((s, p, t))
        if note:
            edge_obj["note"] = str(note)[:48]
        web_edges.append(edge_obj)
        web_degree[s] += 1
        web_degree[t] += 1
        pred_counts[p] += 1
        if all_nodes[s]["cls"] != all_nodes[t]["cls"]:
            cross_dataset_edges += 1

    # Enrich web nodes with degree and serialize compactly
    web_nodes: list[dict[str, Any]] = []
    cls_counts: Counter[str] = Counter()
    cls_samples: dict[str, list[str]] = defaultdict(list)

    for nid in sorted(web_node_ids):
        n = dict(all_nodes[nid])
        n["degree"] = web_degree[nid]
        web_nodes.append(n)
        cls_counts[n["cls"]] += 1

    for c_def in CLASSES:
        cid = c_def["id"]
        c_nodes = sorted(
            [n for n in web_nodes if n["cls"] == cid],
            key=lambda x: (-x["degree"], x["label"]),
        )
        cls_samples[cid] = [n["id"] for n in c_nodes[:5]]

    schema_classes_out = []
    for c_def in CLASSES:
        item = dict(c_def)
        item["count"] = cls_counts[c_def["id"]]
        item["sample_ids"] = cls_samples[c_def["id"]]
        schema_classes_out.append(item)

    schema_preds_out = []
    for p_def in PREDICATES:
        item = dict(p_def)
        item["count"] = pred_counts[p_def["id"]]
        schema_preds_out.append(item)

    # Guided beginner-friendly multi-hop presets
    candidate_presets = [
        {
            "id": "tesla-optimus",
            "focus_id": "robot:tesla-optimus",
            "label_en": "Tesla Optimus",
            "label_ko": "Tesla Optimus 생태계",
            "description_en": "Follow a flagship humanoid to its manufacturer, stock ticker, suppliers, and concepts.",
            "description_ko": "대표 휴머노이드에서 제조사(Tesla), 상장주식(TSLA), 공급망 부품사, 핵심 개념까지 따라가 봅니다.",
        },
        {
            "id": "unitree-g1",
            "focus_id": "robot:unitree-g1",
            "label_en": "Unitree G1",
            "label_ko": "Unitree G1 계보",
            "description_en": "See how a commercial humanoid connects to open-source repos, simulators, and compute chips.",
            "description_ko": "상용 로봇이 제조사·AI 연산칩·오픈소스 스택·시뮬레이터와 어떻게 이어지는지 확인합니다.",
        },
        {
            "id": "nvidia-stack",
            "focus_id": "supply:sc-nvidia",
            "label_en": "NVIDIA Physical AI",
            "label_ko": "NVIDIA 피지컬 AI",
            "description_en": "Explore how NVIDIA silicon powers robots, links to Isaac/GR00T, and maps to NVDA stock.",
            "description_ko": "NVIDIA 칩이 어떤 로봇에 탑재되고, 오픈소스·기업·상장주(NVDA)와 연결되는지 봅니다.",
        },
        {
            "id": "figure-capital",
            "focus_id": "company:comp-figure-ai",
            "label_en": "Figure AI Capital",
            "label_ko": "Figure AI 자본·실증",
            "description_en": "Trace funding rounds, lead investors, robots, and real-world BMW factory deployment.",
            "description_ko": "투자 라운드 → 리드 투자자 → 로봇(Figure 02/03) → BMW 공장 실증 흐름을 한눈에 봅니다.",
        },
        {
            "id": "harmonic-supply",
            "focus_id": "supply:sc-hds",
            "label_en": "Harmonic Drive",
            "label_ko": "Harmonic Drive 공급망",
            "description_en": "Inspect a Tier-1 reducer supplier, its Tokyo stock ticker, concepts, and linked OEMs.",
            "description_ko": "핵심 감속기 공급사가 어느 로봇/OEM에 부품을 대고, 어떤 개념·주식과 연결되는지 확인합니다.",
        },
        {
            "id": "korea-hub",
            "focus_id": "country:KR",
            "label_en": "South Korea (KR)",
            "label_ko": "한국 (KR) 생태계",
            "description_en": "Explore Korea's humanoid companies, research labs, policies, and listed equities.",
            "description_ko": "현대·레인보우·로보티즈·KAIST·국가정책·상장종목이 묶인 한국 허브를 탐색합니다.",
        },
    ]
    presets = [p for p in candidate_presets if p["focus_id"] in web_node_ids]

    ontology_json = {
        "as_of_date": as_of_date,
        "version": ONT_VERSION,
        "namespaces": {
            "hm": NS_HM,
            "hmr": NS_HMR,
            "schema": "https://schema.org/",
            "skos": "http://www.w3.org/2004/02/skos/core#",
            "owl": "http://www.w3.org/2002/07/owl#",
        },
        "schema": {
            "abstract_classes": ABSTRACT_CLASSES,
            "classes": schema_classes_out,
            "predicates": schema_preds_out,
        },
        "stats": {
            "total_classes": len(CLASSES),
            "total_predicates": len(PREDICATES),
            "total_nodes": len(web_nodes),
            "total_edges": len(web_edges),
            "cross_dataset_edges": cross_dataset_edges,
            "full_ttl_nodes": len(all_nodes),
            "full_ttl_edges": len(all_edges_set),
            "full_ttl_triples": full_ttl_triples,
            "resolution_metrics": {
                "robots_to_org": f"{res_robots_company + res_robots_inst}/{len(robots)}",
                "robots_to_company": res_robots_company,
                "robots_to_inst": res_robots_inst,
                "stocks_linked": f"{len(matched_stock_ids)}/{len(stocks)}",
                "companies_with_stock": matched_companies_stock,
                "supply_with_stock": matched_sc_stock,
                "supply_to_oem_edges": supply_edges_count,
                "compute_chip_edges": compute_edges,
                "investments_to_company": f"{matched_inv_rounds}/{len(investments)}",
                "repos_to_org": f"{res_repos_company + res_repos_inst}/{len(opensource)}",
                "investors_tracked": len(investor_id_map),
            },
        },
        "presets": presets,
        "nodes": web_nodes,
        "edges": web_edges,
    }

    ont_json_path = DATA_DIR / "ontology.json"
    ont_json_path.write_text(
        json.dumps(ontology_json, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    # -----------------------------------------------------------------------
    # Write 3: data/ontology/humanoid-kg.jsonld (W3C JSON-LD 1.1)
    # -----------------------------------------------------------------------
    outgoing_web: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for e in web_edges:
        outgoing_web[e["s"]].append((e["p"], e["t"]))

    jsonld_context: dict[str, Any] = {
        "hm": NS_HM,
        "hmr": NS_HMR,
        "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
        "schema": "https://schema.org/",
        "skos": "http://www.w3.org/2004/02/skos/core#",
        "xsd": "http://www.w3.org/2001/XMLSchema#",
        "label": "rdfs:label",
        "url": {"@id": "hm:sourceUrl", "@type": "@id"},
        "countryCode": "hm:countryCode",
    }
    for p_def in PREDICATES:
        jsonld_context[p_def["id"]] = {"@id": f"hm:{p_def['id']}", "@type": "@id"}

    jsonld_graph: list[dict[str, Any]] = []
    for n in web_nodes:
        item: dict[str, Any] = {
            "@id": n["uri"],
            "@type": f"hm:{n['cls']}",
            "label": n["label"],
        }
        if n.get("country_code"):
            item["countryCode"] = n["country_code"]
        if n.get("url"):
            item["url"] = n["url"]
        rel_map: dict[str, list[str]] = defaultdict(list)
        for p, t in outgoing_web.get(n["id"], []):
            rel_map[p].append(all_nodes[t]["uri"])
        for p, uris in rel_map.items():
            item[p] = uris[0] if len(uris) == 1 else uris
        jsonld_graph.append(item)

    jsonld_doc = {
        "@context": jsonld_context,
        "@graph": jsonld_graph,
    }
    jsonld_path = ONT_DATA_DIR / "humanoid-kg.jsonld"
    jsonld_path.write_text(
        json.dumps(jsonld_doc, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    # -----------------------------------------------------------------------
    # Validate generated artifacts & print report
    # -----------------------------------------------------------------------
    ttl_errors = validate_ttl_basic(schema_ttl_path) + validate_ttl_basic(full_ttl_path)
    if ttl_errors:
        print("TURTLE VALIDATION ERRORS:", file=sys.stderr)
        for err in ttl_errors:
            print("  X", err, file=sys.stderr)
        sys.exit(1)

    print("\n=== ONTOLOGY BUILD SUMMARY ===")
    print(f"  Classes             : {len(CLASSES)} (+ {len(ABSTRACT_CLASSES)} abstract superclasses)")
    print(f"  Predicates          : {len(PREDICATES)}")
    print(f"  Web graph nodes     : {len(web_nodes)}")
    print(f"  Web graph edges     : {len(web_edges)} (cross-dataset: {cross_dataset_edges})")
    print(f"  Full TTL nodes      : {len(all_nodes)}")
    print(f"  Full TTL edges      : {len(all_edges_set)}")
    print(f"  Full TTL triples    : {full_ttl_triples}")
    print(f"  Presets verified    : {len(presets)}/{len(candidate_presets)}")
    print("\n  Entity Resolution Metrics:")
    for k, v in ontology_json["stats"]["resolution_metrics"].items():
        print(f"    {k:<25}: {v}")
    print("\n  Nodes by Class (Web Graph):")
    for c_def in schema_classes_out:
        print(f"    {c_def['id']:<22}: {c_def['count']:>4}")
    print("\n  Edges by Predicate (Web Graph):")
    for p_def in schema_preds_out:
        print(f"    {p_def['id']:<22}: {p_def['count']:>4}")
    print("\n  Output Files:")
    for fp in [schema_ttl_path, full_ttl_path, jsonld_path, ont_json_path]:
        kb = fp.stat().st_size / 1024.0
        print(f"    {fp.relative_to(ROOT)!s:<38} {kb:7.1f} KB")
    print("\nONTOLOGY BUILD SUCCEEDED.")


if __name__ == "__main__":
    main()
