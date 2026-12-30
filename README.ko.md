<div align="center">

# 🌐 Global Humanoid Map

**전 세계 휴머노이드 로봇 생태계 전체를 하나의 지도 위에 통합하는 오픈소스 인터랙티브 아틀라스 & 검증 데이터셋**: 연구/논문 · 오픈소스 · 하드웨어/BOM · 투자 · 상장주식 · 글로벌 뉴스 · 정책/표준 · 역사 · 30개 언어 리서치 문서

[English](README.md) · **한국어** · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square&logo=githubpages&logoColor=white)](https://jaichangpark.github.io/humanoid-map/)
[![Deploy Pages](https://img.shields.io/github/actions/workflow/status/JAICHANGPARK/humanoid-map/deploy-pages.yml?branch=main&label=deploy&style=flat-square)](https://github.com/JAICHANGPARK/humanoid-map/actions/workflows/deploy-pages.yml)
[![Structured Records](https://img.shields.io/badge/records-5%2C374%20verified-2da44e?style=flat-square)](#데이터셋-규모-한눈에-보기)
[![Map Pins](https://img.shields.io/badge/GeoJSON%20pins-1%2C631%20%C2%B7%2010%20layers-1f6feb?style=flat-square)](#데이터셋-규모-한눈에-보기)
[![Languages](https://img.shields.io/badge/i18n-30%20languages%20%2B%20RTL-8250df?style=flat-square)](#주요-특징)
[![Tech Stack](https://img.shields.io/badge/stack-React%2019%20%C2%B7%20TS%20%C2%B7%20MapLibre%20GL-3178c6?style=flat-square)](#아키텍처-및-기술-스택)

[라이브 데모](https://jaichangpark.github.io/humanoid-map/) ·
[화면 미리보기](#화면-미리보기) ·
[데이터셋 규모](#데이터셋-규모-한눈에-보기) ·
[로컬 실행](#로컬-실행-방법) ·
[리서치 문서](#리서치-보고서--okf-번들) ·
[OKF 지식 그래프](okf/index.md)

<br />

<a href="https://jaichangpark.github.io/humanoid-map/">
  <img src="assets/readme/hero-demo.gif" alt="Global Humanoid Map 데모 미리보기" width="100%" />
</a>

<sub>위 미리보기를 클릭하면 라이브 웹 서비스로 이동합니다. <b>92개국 · 지도 핀 1,631개 · 검증 레코드 5,374건 · 30개 언어</b> (데이터 기준일: <code>2026-12-30</code>).</sub>

</div>

---

## 📸 화면 미리보기

각 제목을 클릭하면 라이브 GitHub Pages의 해당 탭으로 바로 이동합니다.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map">
        <img src="assets/readme/screens/01_atlas_globe_dark.png" alt="3D 글로브 및 2D 인터랙티브 아틀라스" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map">1. 3D 글로브 & 2D 인터랙티브 아틀라스</a></strong><br />
      <sub>MapLibre GL JS 기반 92개국 세계지도 위에서 10개 GeoJSON 레이어(1,631핀), 코로플레스 음영, 활성 도시 허브, 라이트/다크 테마를 실시간 전환합니다.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">
        <img src="assets/readme/screens/02_civ_hex_map.png" alt="4X 전략 헥스 월드맵 (Civ 모드)" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">2. 4X 전략 헥스 월드맵 (Civ 모드)</a></strong><br />
      <sub>전 세계 로보틱스 허브를 문명(Civilization) 스타일의 헥스 전략 지도로 시각화해 과학·생산·자본·정책·공급망 역량을 한눈에 비교합니다.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">
        <img src="assets/readme/screens/03_robots_market.png" alt="로봇 카탈로그, 시장 전망 및 BOM 해부도" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">3. 로봇 카탈로그 · 시장 전망 & BOM 해부도</a></strong><br />
      <sub>휴머노이드·치타로이드 153종, 기업 94개사, 핵심 공급망 94개사, 가격대(USD), 온보드 연산(CPU/GPU/TOPS)과 BOM 원가 구조를 비교합니다.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=research">
        <img src="assets/readme/screens/04_research_papers.png" alt="연구 지형 및 2026 VLA 급증 차트" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=research">4. 연구 지형 & 2026 VLA 급증 분석</a></strong><br />
      <sub>OpenAlex·arXiv·큐레이션 논문 2,959편, ROR 좌표 매핑 대학/연구소 600곳, 2010–2026 연도별 추이 및 트랙별 국가 순위를 확인합니다.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">
        <img src="assets/readme/screens/05_opensource_graph.png" alt="오픈소스 디렉토리 및 관계 그래프" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">5. 오픈소스 & 관계 그래프</a></strong><br />
      <sub>시뮬레이션·제어·VLA/AI·하드웨어·데이터셋·텔레옵 6대 분야 GitHub 라이브 스타 검증 저장소 315개와 110노드/253엣지 관계 그래프를 제공합니다.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">
        <img src="assets/readme/screens/06_capital_stocks.png" alt="자본 흐름, 상장주식 및 ISO 정책" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">6. 자본 · 상장주식 & ISO 정책/표준</a></strong><br />
      <sub>국가·섹터별 상장 로보틱스 기업 85종목, VC/M&amp;A/IPO 및 공공 프로그램 104건, 각국 정책 및 ISO/GB 안전 표준 72건을 통합 추적합니다.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=news">
        <img src="assets/readme/screens/07_global_news.png" alt="글로벌 휴머노이드 뉴스 허브" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=news">7. 글로벌 휴머노이드 뉴스 허브</a></strong><br />
      <sub>한/영/일/독 RSS 기반 195개 언론사 564건의 뉴스를 출처명·도메인 배지, 카테고리 필터, CSV/JSON 내보내기와 함께 모아봅니다.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=history">
        <img src="assets/readme/screens/08_history_timeline.png" alt="인터랙티브 역사 타임라인 (1973–2026)" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=history">8. 인터랙티브 역사 타임라인 (1973–2026)</a></strong><br />
      <sub>초기 이족보행부터 피지컬 AI 시대까지 6개 시대 301개 마일스톤을 애니메이션 세계지도와 연도별 국가 레이스 차트로 재생합니다.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">
        <img src="assets/readme/screens/09_roadmap.png" alt="휴머노이드 로보틱스 로드맵" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">9. 휴머노이드 로보틱스 로드맵</a></strong><br />
      <sub>오픈소스 저장소, 핵심 논문, 로봇 플랫폼, BOM 가이드, OKF 개념에 직접 연결되는 6단계 학습·개발 로드맵을 제공합니다.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">
        <img src="assets/readme/screens/10_docs_rtl.png" alt="30개 언어 문서, RTL 리더 및 OKF 그래프" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">10. 30개 언어 문서 · RTL & OKF 그래프</a></strong><br />
      <sub>13편의 딥리서치 보고서를 30개 언어(<code>ar</code>, <code>he</code>, <code>fa</code> RTL 완전 미러링 포함)와 OKF v0.3 지식 그래프 뷰어로 내장 열람합니다.</sub>
    </td>
  </tr>
</table>

---

## 📊 데이터셋 규모 한눈에 보기

아래 모든 수치는 매 푸시마다 [`scripts/validate_data.py`](scripts/validate_data.py)로 자동 검증됩니다 (기준일: `2026-12-30`).

| 항목 | 규모 | 원본 파일 | 세부 구성 |
| :--- | ---: | :--- | :--- |
| **총 구조화 레코드** | **5,374** | `data/*.json` | 스키마·좌표 교차 검증 완료 |
| **GeoJSON 지도 핀** | **1,631** | [`data/geo/global_all_layers.geojson`](data/geo/global_all_layers.geojson) | 10개 레이어: 연구소 `600` · 오픈소스 `315` · 로봇 `153` · 투자 `104` · 기업 `94` · 공급망 `94` · 국가 `92` · 상장주식 `85` · 정책 `72` · 공장실증 `22` |
| **연구 논문** | **2,959** | [`data/papers.json`](data/papers.json) | 랜드마크 `31` · OpenAlex `982` · arXiv `1,946` (`1,991`편 기관 좌표 연결) |
| **연도별 연구 추이** | **17년** | [`data/trends.json`](data/trends.json) | 다중 트랙 논문 추이 (`2010–2026`) |
| **대학 및 연구소** | **600** | [`data/institutions.json`](data/institutions.json) | OpenAlex ROR ID 및 WGS84 좌표 |
| **오픈소스 리포지토리** | **315** | [`data/opensource.json`](data/opensource.json) | GitHub 라이브 스타/포크 검증 · 논문 연결 `73`개 |
| **오픈소스 관계 그래프** | **110 / 253** | [`data/oss_graph.json`](data/oss_graph.json) | 노드 `110`개 · 엣지 `253`개 (논문-저장소 교차 링크) |
| **소프트웨어 스택 분류** | **8계층 / 37태그** | [`data/software_stack.json`](data/software_stack.json) | 시뮬·제어·VLA·미들웨어 등 핵심 기술 태그 체계 |
| **휴머노이드·치타로이드 로봇** | **153** | [`data/robots.json`](data/robots.json) | 스펙, USD 가격대, 온보드 연산/TOPS 및 하드웨어 구조 |
| **휴머노이드·피지컬 AI 기업** | **94** | [`data/companies.json`](data/companies.json) | 국가별 OEM 및 피지컬 AI 기업 디렉토리 |
| **핵심 부품 공급망** | **94** | [`data/supply_chain.json`](data/supply_chain.json) | 액추에이터·감속기·핸드·센서·반도체·배터리 |
| **검증된 공장 실증·도입** | **22** | [`data/deployments.json`](data/deployments.json) | 실제 파일럿 및 다교대 생산라인 배치 사례 |
| **투자 · M&A · IPO · 공공사업** | **104** | [`data/investments.json`](data/investments.json) | 출처가 명시된 라운드 및 국가 프로그램 |
| **상장 로보틱스 주식** | **85** | [`data/stocks.json`](data/stocks.json) | Yahoo Finance 기반 국가·섹터별 스냅샷 |
| **정책 · 규제 · ISO 표준** | **72** | [`data/policies.json`](data/policies.json) | 국가 전략, `ISO 10218:2025`, `ISO 25785-1`, `MIIT/TC8` |
| **글로벌 뉴스** | **564** | [`data/news.json`](data/news.json) | `195`개 언론사 (한/영/일/독 RSS 수집) |
| **역사 타임라인** | **301** | [`data/timeline.json`](data/timeline.json) | `6`개 시대 · `26`개 연도별 스냅샷 (`1973–2026`) |
| **미디어 · YouTube · 학회** | **107** | [`data/media_channels.json`](data/media_channels.json) | 공식 채널, 팟캐스트, 뉴스레터 및 Tier-1 학회 |
| **로보틱스 용어사전** | **96** | [`data/glossary.json`](data/glossary.json) | ISO 8373 분류, BOM 용어 및 치타로이드 계보 |
| **다국어 현지화 (`i18n`)** | **30개 언어** | [`i18n/`](i18n/) | `381` UI 키 × `30` = `11,430` 번역 + RTL(`ar`/`he`/`fa`) + 다국어 문서 |

---

## ✨ 주요 특징

- **단일 진실 공급원(Single Source of Truth)**: `data/`, `i18n/`, `docs/`의 정본 파일을 빌드·개발 서버 실행 시 [`scripts/sync_web_assets.py`](scripts/sync_web_assets.py)가 웹 앱으로 자동 동기화합니다.
- **30개 언어 i18n + RTL 자동 전환**: 영어·한국어·중국어(간/번)·일본어·유럽어·동남아어·인도어는 물론, 아랍어(`ar`)·히브리어(`he`)·페르시아어(`fa`) RTL 레이아웃을 완전 지원합니다.
- **출처 투명성 & 링크 전수 감사**: [`scripts/audit_urls.py`](scripts/audit_urls.py)로 404/만료/하이재킹 링크를 감사하고 모든 주요 레코드에 출처명(`source_name`)과 도메인을 명시합니다.
- **Open Knowledge Folder (`okf/`) 내장**: 데이터셋·보고서·지역 분석·정책·지표·플레이북을 OKF v0.3 지식 그래프로 구조화하여 웹 앱 내 `Docs → OKF`에서 바로 탐색할 수 있습니다.
- **전 뷰 필터링 & 내보내기**: 카탈로그·논문·저장소·주식·정책·뉴스 전 화면에서 검색·다중 필터·정렬·CSV/JSON 내보내기를 지원합니다.
- **자동 검증 & GitHub Pages CI/CD**: `main` 푸시마다 전체 데이터셋·GeoJSON·30개 언어 무결성을 검증한 뒤 정적 번들을 자동 배포합니다.

---

## 🏗️ 아키텍처 및 기술 스택

```text
humanoid-map/
├── .github/workflows/deploy-pages.yml  # 데이터 검증 + Vite 빌드 + GitHub Pages 자동 배포
├── .licenses/                          # OpenAlex & arXiv API 이용약관 고지 기록
├── assets/readme/                      # README 히어로 GIF 및 최적화 스크린샷
├── data/                               # 정본 JSON 데이터셋 & RFC 7946 GeoJSON (data/geo/)
├── docs/                               # 13편 딥리서치 보고서 + 30개 언어 번역본
├── i18n/                               # 30개 언어 로케일 메타데이터/스키마/번역 사전
├── okf/                                # OKF v0.3 지식 번들 및 시각화 뷰어
├── scripts/                            # 수집 · 빌드 · 링크 감사 · 검증 · 자산 동기화 스크립트
└── web/                                # Vite + React 19 + TypeScript + MapLibre GL JS 웹 앱
```

- **Frontend**: React 19, TypeScript 5.7, Vite 6, MapLibre GL JS 5, Lucide Icons, `marked`, `topojson-client` + `world-atlas`
- **Data Pipeline**: Python 3.12, OpenAlex / arXiv 수집기, GitHub API / RSS / Yahoo Finance 보강 스크립트, 스키마 및 GeoJSON 검증기
- **Hosting & CI**: GitHub Actions → GitHub Pages (백엔드 없는 순수 정적 SPA)

---

## 🚀 로컬 실행 방법

```bash
# 1. 저장소 클론
git clone https://github.com/JAICHANGPARK/humanoid-map.git
cd humanoid-map

# 2. 데이터셋, GeoJSON 레이어, 30개 언어 완전성 검증
python3 scripts/validate_data.py

# 3. 의존성 설치 및 개발 서버 실행
#    (실행 시 data/, i18n/, docs/가 web/public/content/로 자동 동기화됩니다)
cd web
npm install
npm run dev

# 4. GitHub Pages 배포용 정적 빌드
npm run build
```

### 데이터 재수집 & 갱신

```bash
python3 scripts/refresh_papers.py           # OpenAlex / arXiv 재수집 + 빌드 + 검증 (uv 필요)
python3 scripts/harvest_github_repos.py     # GitHub 저장소 스타/포크/메타데이터 갱신
python3 scripts/harvest_news.py             # 4개 언어 RSS 최신 뉴스 수집
python3 scripts/harvest_stocks.py           # 상장 로보틱스 종목 스냅샷 갱신
python3 scripts/build_oss_graph_and_links.py# 오픈소스 관계 그래프 & 논문 교차 링크 재빌드
python3 scripts/build_research_datasets.py  # 파생 JSON/GeoJSON 산출물 재빌드
python3 scripts/audit_urls.py               # 외부 링크 무결성 감사
python3 scripts/validate_okf.py             # OKF v0.3 지식 번들 검증
python3 scripts/validate_data.py            # 전체 정합성 최종 검증
```

---

## 📚 리서치 보고서 & OKF 번들

13편의 전체 보고서는 웹 앱 내 [`Docs` 탭](https://jaichangpark.github.io/humanoid-map/?tab=docs)과 [`docs/README.md`](docs/README.md)에서 바로 열람할 수 있습니다.

| # | 문서 | 핵심 내용 |
| :-: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](docs/00-executive-summary-and-architecture.md) | 총괄 요약, 다층 GeoJSON 아키텍처, 30개 언어 i18n 전략 |
| 01 | [01-research-landscape-and-papers.md](docs/01-research-landscape-and-papers.md) | OpenAlex/arXiv 실측 통계, Top 20 대학·연구소 좌표, 인용 논문 |
| 02 | [02-opensource-and-repositories.md](docs/02-opensource-and-repositories.md) | 오픈 하드웨어, 시뮬/RL, WBC, VLA, 데이터셋, 텔레옵 스택 |
| 03 | [03-global-market-size-and-robots.md](docs/03-global-market-size-and-robots.md) | 시장 전망, 하드웨어 BOM 구조, 휴머노이드 로봇 디렉토리 |
| 04 | [04-global-investment-and-funding.md](docs/04-global-investment-and-funding.md) | 메가 라운드·M&A·IPO·국부펀드 및 크로스보더 자본 흐름 |
| 05 | [05-global-policies-and-regulations.md](docs/05-global-policies-and-regulations.md) | 각국 정책 및 `ISO 10218:2025` / `ISO 25785-1` 안전 표준 |
| 06 | [06-social-youtube-and-media-hub.md](docs/06-social-youtube-and-media-hub.md) | 공식 OEM/연구소 YouTube, 팟캐스트, 뉴스레터, Tier-1 학회 |
| 07 | [07-robotics-taxonomy-and-glossary.md](docs/07-robotics-taxonomy-and-glossary.md) | ISO 8373 분류 체계, 휴머노이드·안드로이드·치타로이드 용어사전 |
| 08 | [08-data-dictionary-and-sources.md](docs/08-data-dictionary-and-sources.md) | JSON/GeoJSON 데이터 사전, 쿼리 공개, 30개 언어 로케일 매트릭스 |
| 09 | [09-china-humanoid-deep-dive.md](docs/09-china-humanoid-deep-dive.md) | 중국 4대 클러스터, Top 대학, 로봇·공급망·VLA 생태계 심층 분석 |
| 10 | [10-standards-and-core-technologies.md](docs/10-standards-and-core-technologies.md) | `MIIT/TC8 · HEIS 2026`, `GB/T`·`SJ/T` 규격, 오픈 플랫폼 및 7계층 스택 |
| 11 | [11-global-humanoid-companies-by-country.md](docs/11-global-humanoid-companies-by-country.md) | 국가별 글로벌 휴머노이드·피지컬 AI 기업 94개사 디렉토리 |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](docs/12-hardware-compute-and-deployments-deep-dive.md) | 2025–2026 온보드 컴퓨팅 실리콘, BOM, 검증된 공장 실증 22건 심층 분석 |

> 구조화된 지식 번들 **Open Knowledge Folder (`okf/`)**는 [`okf/index.md`](okf/index.md)에서 확인할 수 있습니다.

---

## 🤝 기여하기 (Contributing)

신규 휴머노이드 로봇 추가, 스펙·가격 수정, 오픈소스 저장소 업데이트, 30개 언어 번역 개선, 지도 UI 버그 수정 등 모든 기여를 환영합니다.

1. 저장소를 포크하고 작업 브랜치를 만듭니다 (`git checkout -b data/add-robot`).
2. `data/`, `i18n/`, `docs/`, `okf/`, 또는 `web/` 내 정본 파일을 수정합니다.
3. `python3 scripts/validate_data.py`(웹 코드 변경 시 `cd web && npm run build` 포함)를 실행해 통과를 확인합니다.
4. 신규 데이터/수치의 공식 출처 URL을 포함해 Pull Request를 열어주세요.

---

## 📄 데이터 출처 및 라이선스 고지

- **OpenAlex**: `literature-search-openalex` CLI를 통해 수집되었습니다. 이용약관은 https://help.openalex.org/ 에서 확인하며, 링크된 개별 논문의 라이선스를 별도로 확인하세요.
- **arXiv**: `literature-search-arxiv` CLI를 통해 수집되었습니다. API 이용약관은 https://info.arxiv.org/help/api/index.html 에서 확인하며, 각 프리프린트의 라이선스 조건을 확인하세요.
- 고지 기록 파일: [`.licenses/literature_search_openalex_LICENSE.txt`](.licenses/literature_search_openalex_LICENSE.txt), [`.licenses/literature_search_arxiv_LICENSE.txt`](.licenses/literature_search_arxiv_LICENSE.txt).
- **스냅샷 안내**: 시장 규모 전망, 투자 수치, 상장주식 스냅샷 및 정책 기록은 `2026-12-30` 기준 공개 보도·증권사 전망·정부 발표를 집계한 것이며, 조건부 목표액/추정치는 별도 표기되어 있습니다.
