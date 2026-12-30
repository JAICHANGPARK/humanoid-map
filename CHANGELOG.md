# Changelog

All notable changes to **Global Humanoid Map** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses Calendar Versioning (`vYYYY.MM.DD`).

## [v2026.12.31] - 2026-12-31

Initial major release of the **Global Humanoid Map**: an open, verified, 30-language interactive atlas covering humanoid robots, companies, hardware/compute specs, factory deployments, supply chains, IEEE/Tier-1 academic papers, open-source software stacks, capital markets, global standards, history, and automated live data pipelines.

### Dataset Snapshot (`python3 scripts/validate_data.py`, 0 errors)

| Collection | Count | Notes |
| :--- | ---: | :--- |
| Structured records (total) | **6,737** | Across 14 core JSON datasets + yearly trends |
| GeoJSON map features | **1,631** | RFC 7946 `[lng, lat]` in `global_all_layers.geojson` |
| Countries | **92** | Strict 5-track OpenAlex metrics + policy & capital rollup |
| Humanoid & physical AI companies | **94** | Across 19 countries, funding/valuation & ticker cross-links |
| Robot platforms | **153** | 100% actuator & release-year; 51 USD priced; 93 compute-disclosed |
| Hardware supply-chain firms | **94** | Actuators, screws, reducers, hands, sensors, compute, batteries |
| Factory & warehouse deployments | **22** | Verified automotive, logistics, electronics, healthcare sites |
| Universities, companies & labs | **600** | OpenAlex ROR + WGS84 geocoded |
| Research papers | **3,946** | 1,128 IEEE (`264` Humanoids, `209` ICRA, `205` IROS, `178` RA-L, `138` T-RO, `134` other) |
| Open-source repositories | **315** | Live GitHub-verified, 8 software layers (`L0`–`L7`), 37 tech tags |
| OSS relationship graph | **110 nodes / 253 edges** | Bidirectional `Paper <-> GitHub` cross-links |
| Funding, M&A, IPO & public programs | **104** | Including Figure AI, Physical Intelligence, Skild AI, Field AI, Unitree SSE IPO |
| Public robotics stocks | **85** | Live Yahoo Finance snapshots across 10 countries |
| Policies & global standards | **72** | ISO, EU, US, KR, JP, and China MIIT/TC8 (`HEIS 2026`, `GB/T`, `SJ/T`) |
| Global news archive | **940** | 6 languages (`en`, `ko`, `zh`, `ja`, `de`, `fr`), 366 publishers, 291 images |
| World history timeline | **301 events** | 6 eras, 26 yearly snapshots (`1973–2026`) |
| Robotics glossary terms | **96** | Standardized bilingual + ISO taxonomy |
| UI localization | **30 locales / 391 keys** | Including 3 RTL locales (`ar`, `he`, `fa`) |

### Added

- **3-Way Interactive World Maps (`Atlas` | `3D Globe` | `Civ`)**:
  - MapLibre GL JS `Atlas` with multi-layer pins, country choropleth, country flags, and rich detail drawers.
  - GitHub-Globe-style `3D Globe` featuring live Fibonacci dot rendering (60/120fps), natural West-to-East idle rotation with smart pause/resume, and real supply-chain & OSS relationship arcs.
  - Civilization-style 4X hex `Civ` map integrating public stocks, factory deployments, companies, news, and historical milestones.
- **Robots, Pricing, Onboard Compute Specs & Factory Deployments**:
  - Cataloged **153** platforms with `100%` actuator and release-year coverage, multi-layer CAD fallback blueprints, and verified hero imagery.
  - Added USD pricing tiers & log-scaled comparison chart (**51** numeric USD priced models across `msrp`, `preorder`, `target`, `quote_est`, `raas`, `bom`).
  - Added onboard hardware/compute specs (`compute_cpu`, `compute_gpu_soc`, `ai_tops`, `compute_family`, `battery_spec`, `sensors`, `hand_dof`): **93** compute-disclosed models and **41** AI TOPS/TFLOPS entries with interactive silicon-family filters and leaderboard.
  - Added **94** humanoid & physical AI companies across 19 countries (`data/companies.json`) and **22** verified real-world factory/warehouse/hospital deployments (`data/deployments.json`: BMW Spartanburg & Leipzig, Mercedes-Benz, Hyundai HMGMA, Amazon, GXO, Schaeffler, BYD, NIO, Zeekr, Foxconn, Longcheer, Taichung VGH, Magna, ADT, Tesla, Samsung/Rainbow).
- **Academic Research: IEEE & Tier-1 Venues + Strict 5-Track OpenAlex**:
  - Harvested real peer-reviewed papers via OpenAlex API (`scripts/harvest_ieee_and_top_venues.py`), expanding `data/papers.json` from 2,959 to **3,946** records (`2,970` linked to mapped institutions) and IEEE coverage from 256 to **1,128** (**4.4x** increase, including **264** `IEEE-RAS Humanoids`).
  - Normalized verbose venue strings into clean `venue` + `venue_group` badges (`IEEE`, `Science Robotics`, `IJRR`, `CoRL`, `RSS`, `NeurIPS/ICLR/ICML`, `Nature Portfolio`, `arXiv Preprint`) and restored accepted venues from arXiv `comment` / `journal_ref` metadata.
  - Enforced strict 5-track OpenAlex metrics (`20,115` strict humanoid works) with `Verify on OpenAlex` query disclosure links and interactive venue filter pills.
- **Open-Source Ecosystem, 8-Layer Software Tech Stack & Paper Cross-Links**:
  - Expanded `data/opensource.json` to **315** live GitHub-verified repositories (adding `NVlabs/mimicgen`, `NVlabs/dexmimicgen`, `mujocolab/mjlab`, `NVlabs/GR00T-WholeBodyControl`, `mees/calvin`, `eclipse-zenoh/zenoh`, `ros2/rmw_zenoh`, `NVIDIA/warp`, `NVIDIA/TensorRT`, `microsoft/onnxruntime`).
  - Added **8-layer robotics software architecture** (`data/software_stack.json`: `L0` Open Hardware through `L7` Datasets/Benchmarks/Viz) with **37** deterministic technology tags and a dedicated **Tech Stack** view inside `OpenSourceView`.
  - Built interactive SVG relationship graph (`data/oss_graph.json`: **110** nodes, **253** typed edges) and bidirectional `Paper <-> GitHub` cross-linking.
- **Capital, Live Stocks & Global Standards/Policies**:
  - Added recent mega rounds & IPO milestones (`Field AI` $314M/$700M, `Sunday Robotics` $165M, `Unitree` SSE IPO $900M, `Figure AI`, `Physical Intelligence`, `Skild AI`, `Apptronik`, `NEURA Robotics`).
  - Added **85** live-verified public robotics stocks & ETFs grouped by country (`data/stocks.json`).
  - Added China shared standards (`MIIT/TC8 HEIS 2026`, `GB/T 48316–48317`, `SJ/T 12353–12357`), open reference platforms (`OpenLoong`, `Tiangong`, `Lingxi X1`), and international safety standards (`ISO 10218:2025`, `ISO/CD 25785-1`, `EU 2023/1230`, `EU AI Act`).
- **Playable World History Chronicle & Multi-Language News Hub**:
  - Built playable **History** tab (`data/timeline.json`: 6 eras, **301** bilingual events, 26 yearly snapshots, animated SVG world map, racing country leaderboard, and world history table).
  - Upgraded **News** pipeline with 10 direct robotics/tech RSS feeds + 6-language Google News RSS (`en`, `ko`, `zh`, `ja`, `de`, `fr`), rolling archive merge (up to 1,200 unique articles), and HTTP-verified images (**940** articles, **366** publishers, **291** images).
- **30-Language Localization, 12 Deep-Research Reports & OKF Knowledge Base**:
  - Completed **391** UI keys across **30** locales (including RTL support for `ar`, `he`, `fa`).
  - Authored reports `docs/00`–`12` (including China standards/platforms, global companies by country, and hardware/compute/deployments deep dive) with localized editions and interactive Mermaid diagrams.
  - Integrated Open Knowledge Folder (`okf/`) viewer and interactive `Roadmap` tab.
  - Updated multilingual READMEs (`en`, `ko`, `ja`, `zh-CN`) with live screenshots and hero demo GIF.
- **Automated Zero-Secret CI/CD Data Refresh Pipelines**:
  - Added `scripts/refresh_live_data.py` (Python 3.12 stdlib only, minimum-record floor guards, strict rebuild dependency ordering, `data/refresh_status.json` tracking, `validate_data.py` hard gate).
  - Activated `.github/workflows/refresh-news.yml` (every 6 hours: `03:15 / 09:15 / 15:15 / 21:15 KST`).
  - Activated `.github/workflows/refresh-daily.yml` (daily `10:30 KST`: news, stocks, GitHub stars/forks, latest arXiv `cs.RO`).
  - Activated `.github/workflows/refresh-weekly.yml` (Sundays `12:00 KST`: daily + OpenAlex 5-track stats + IEEE/Tier-1 venues + timeline rebuild).
  - Chained `.github/workflows/deploy-pages.yml` via `workflow_run` so GitHub Pages automatically redeploys after every successful data refresh.

### Changed & Fixed

- Split and unwrapped antimeridian-crossing polygons in `3D Globe` and `Civ` maps to eliminate Arctic band and horizontal ocean streak artifacts.
- Fixed idle auto-rotation direction and hover-card dismissal / detail-drawer z-index layering.
- Replaced literal/awkward i18n copy with authentic robotics engineering terminology across locales.
- Removed em dashes across all generated docs, data, schemas, scripts, and UI copy, and filtered blocked/low-trust source URLs during harvesting and validation.
- Ignored generated Remotion build/media outputs while keeping video pipeline scripts tracked.

### Links

- Live Web Atlas: https://jaichangpark.github.io/humanoid-map/
- Repository: https://github.com/JAICHANGPARK/humanoid-map
