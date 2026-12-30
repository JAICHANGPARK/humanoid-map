<div align="center">

# 🌐 Global Humanoid Map

**An open-source interactive atlas & verified dataset mapping the entire global humanoid robotics ecosystem:** research, open source, hardware & BOM, capital, stocks, global news, policies, history, and 30-language documentation.

**English** · [한국어](README.ko.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square&logo=githubpages&logoColor=white)](https://jaichangpark.github.io/humanoid-map/)
[![Deploy Pages](https://img.shields.io/github/actions/workflow/status/JAICHANGPARK/humanoid-map/deploy-pages.yml?branch=main&label=deploy&style=flat-square)](https://github.com/JAICHANGPARK/humanoid-map/actions/workflows/deploy-pages.yml)
[![Structured Records](https://img.shields.io/badge/records-5%2C374%20verified-2da44e?style=flat-square)](#dataset-at-a-glance)
[![Map Pins](https://img.shields.io/badge/GeoJSON%20pins-1%2C631%20%C2%B7%2010%20layers-1f6feb?style=flat-square)](#dataset-at-a-glance)
[![Languages](https://img.shields.io/badge/i18n-30%20languages%20%2B%20RTL-8250df?style=flat-square)](#key-highlights)
[![Tech Stack](https://img.shields.io/badge/stack-React%2019%20%C2%B7%20TS%20%C2%B7%20MapLibre%20GL-3178c6?style=flat-square)](#architecture--tech-stack)

[Live Demo](https://jaichangpark.github.io/humanoid-map/) ·
[Screen Showcase](#screen-showcase) ·
[Dataset at a Glance](#dataset-at-a-glance) ·
[Quick Start](#quick-start) ·
[Research Docs](#research-reports--okf-bundle) ·
[OKF Knowledge Graph](okf/index.md)

<br />

<a href="https://jaichangpark.github.io/humanoid-map/">
  <img src="assets/readme/hero-demo.gif" alt="Global Humanoid Map interactive demo trailer" width="100%" />
</a>

<sub>Click the preview above to launch the live interactive atlas: <b>92 nations · 1,631 map pins · 5,374 verified records · 30 languages</b> (data snapshot: <code>2026-12-30</code>).</sub>

</div>

---

## 📸 Screen Showcase

Click any title below to jump straight into that view on the live GitHub Pages deployment.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map">
        <img src="assets/readme/screens/01_atlas_globe_dark.png" alt="3D Globe and 2D Interactive Atlas" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map">1. 3D Globe & 2D Interactive Atlas</a></strong><br />
      <sub>Toggle 10 live GeoJSON layers (1,631 pins), country choropleth shading, active city hubs, and light/dark themes across 92 nations with MapLibre GL JS.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">
        <img src="assets/readme/screens/02_civ_hex_map.png" alt="4X Strategy Hex World Map (Civ Mode)" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">2. 4X Strategy Hex World Map (Civ Mode)</a></strong><br />
      <sub>Explore global robotics hubs as a Civilization-style hex strategy map comparing science, production, capital, policy, and regional supply chains at a glance.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">
        <img src="assets/readme/screens/03_robots_market.png" alt="Robots Catalog, Market Forecasts and BOM Anatomy" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">3. Robots Catalog, Market & BOM Anatomy</a></strong><br />
      <sub>Compare 153 humanoid &amp; cheetaroid platforms, 94 companies, 94 core suppliers, USD pricing tiers, onboard compute (CPU/GPU/TOPS), and the BOM cutaway.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=research">
        <img src="assets/readme/screens/04_research_papers.png" alt="Research Landscape and 2026 VLA Surge" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=research">4. Research Landscape & 2026 VLA Surge</a></strong><br />
      <sub>Inspect 2,959 indexed papers (OpenAlex, arXiv &amp; curated landmarks), 600 ROR-geocoded labs, 2010–2026 publication velocity, and leading countries by track.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">
        <img src="assets/readme/screens/05_opensource_graph.png" alt="Open Source Directory and Relationship Graph" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">5. Open Source & Relationship Graph</a></strong><br />
      <sub>Browse 315 live-star-verified GitHub repositories across simulation, control, VLA/AI, hardware, datasets, and teleop, with an interactive 110-node, 253-edge graph.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">
        <img src="assets/readme/screens/06_capital_stocks.png" alt="Capital, Public Stocks and ISO Policies" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">6. Capital, Public Stocks & ISO Policies</a></strong><br />
      <sub>Track 85 public robotics stocks by country and sector, 104 VC/M&amp;A/IPO rounds &amp; public programs, and 72 national policies and ISO/GB safety standards.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=news">
        <img src="assets/readme/screens/07_global_news.png" alt="Global Humanoid News Hub" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=news">7. Global Humanoid News Hub</a></strong><br />
      <sub>Aggregated feed of 564 articles from 195 publishers across English, Korean, Japanese, and German, with publisher attribution, category filters, and CSV/JSON export.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=history">
        <img src="assets/readme/screens/08_history_timeline.png" alt="Interactive History Timeline (1973–2026)" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=history">8. Interactive History Timeline (1973–2026)</a></strong><br />
      <sub>Play through 301 milestones across 6 eras from early bipedal walking to Physical AI, with an animated world map and yearly country race chart.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">
        <img src="assets/readme/screens/09_roadmap.png" alt="Humanoid Robotics Roadmap" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">9. Humanoid Robotics Roadmap</a></strong><br />
      <sub>Follow a structured 6-stage learning and engineering path wired directly to open-source repos, landmark papers, hardware platforms, BOM guides, and OKF concepts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">
        <img src="assets/readme/screens/10_docs_rtl.png" alt="30-Language Docs, RTL Reader and OKF Graph" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">10. 30-Language Docs, RTL & OKF Graph</a></strong><br />
      <sub>Built-in Markdown reader covering all 13 deep-research reports across 30 languages with full RTL mirroring (<code>ar</code>, <code>he</code>, <code>fa</code>) plus the interactive OKF v0.3 graph viewer.</sub>
    </td>
  </tr>
</table>

---

## 📊 Dataset at a Glance

All numbers below are validated automatically on every push by [`scripts/validate_data.py`](scripts/validate_data.py) (snapshot: `2026-12-30`).

| Category | Count | Source / File | Details |
| :--- | ---: | :--- | :--- |
| **Total Structured Records** | **5,374** | `data/*.json` | Cross-validated JSON schemas & coordinates |
| **GeoJSON Map Pins** | **1,631** | [`data/geo/global_all_layers.geojson`](data/geo/global_all_layers.geojson) | 10 layers: `600` labs · `315` OSS · `153` robots · `104` capital · `94` companies · `94` supply chain · `92` countries · `85` stocks · `72` policies · `22` deployments |
| **Research Papers** | **2,959** | [`data/papers.json`](data/papers.json) | `31` curated landmarks · `982` OpenAlex · `1,946` arXiv (`1,991` institution-linked) |
| **Annual Research Trends** | **17 yrs** | [`data/trends.json`](data/trends.json) | Multi-track publication velocity (`2010–2026`) |
| **Universities & Research Labs** | **600** | [`data/institutions.json`](data/institutions.json) | OpenAlex ROR IDs & WGS84 coordinates |
| **Open-Source Repositories** | **315** | [`data/opensource.json`](data/opensource.json) | Live GitHub stars/forks · `73` linked to research papers |
| **OSS Relationship Graph** | **110 / 253** | [`data/oss_graph.json`](data/oss_graph.json) | `110` nodes · `253` edges connecting repos & papers |
| **Software Stack Taxonomy** | **8 layers / 37 tags** | [`data/software_stack.json`](data/software_stack.json) | Tech stack tags across sim, control, VLA & middleware |
| **Humanoid & Cheetaroid Robots** | **153** | [`data/robots.json`](data/robots.json) | Specs, USD pricing tiers, compute/TOPS & hardware anatomy |
| **Humanoid & Physical AI Companies** | **94** | [`data/companies.json`](data/companies.json) | Global OEM & Physical AI directory across countries |
| **Core Hardware Supply Chain** | **94** | [`data/supply_chain.json`](data/supply_chain.json) | Actuators, reducers, hands, sensors, compute & batteries |
| **Verified Factory Deployments** | **22** | [`data/deployments.json`](data/deployments.json) | Real-world pilot & multi-shift production deployments |
| **Investments, M&A, IPO & Programs** | **104** | [`data/investments.json`](data/investments.json) | Sourced deals & national funding initiatives |
| **Public Robotics Stocks** | **85** | [`data/stocks.json`](data/stocks.json) | Yahoo Finance snapshots grouped by country & sector |
| **Policies, Regulations & ISO Standards** | **72** | [`data/policies.json`](data/policies.json) | National strategies, `ISO 10218:2025`, `ISO 25785-1`, `MIIT/TC8` |
| **Global Humanoid News** | **564** | [`data/news.json`](data/news.json) | `195` distinct publishers across EN / KO / JA / DE feeds |
| **History Timeline Milestones** | **301** | [`data/timeline.json`](data/timeline.json) | `6` eras · `26` yearly snapshots (`1973–2026`) |
| **Media, YouTube & Venues** | **107** | [`data/media_channels.json`](data/media_channels.json) | Official channels, podcasts, newsletters & Tier-1 conferences |
| **Robotics Glossary** | **96** | [`data/glossary.json`](data/glossary.json) | ISO 8373 taxonomy, BOM terms & cheetaroid lineage |
| **Localization (`i18n`)** | **30 langs** | [`i18n/`](i18n/) | `381` UI keys × `30` = `11,430` translations + RTL (`ar`/`he`/`fa`) + localized docs |

---

## ✨ Key Highlights

- **Single Source of Truth Architecture**: Canonical datasets in `data/`, translations in `i18n/`, and reports in `docs/` are automatically synced into the web app via [`scripts/sync_web_assets.py`](scripts/sync_web_assets.py) on every dev/build run.
- **Full 30-Language i18n + RTL Mirroring**: Native support for English, Korean, Chinese (Simplified/Traditional), Japanese, major European, South/Southeast Asian languages, and full right-to-left layout for Arabic (`ar`), Hebrew (`he`), and Persian (`fa`).
- **Source Transparency & URL Integrity Audits**: [`scripts/audit_urls.py`](scripts/audit_urls.py) checks links across datasets to flag broken/404/hijacked URLs, and records carry explicit `source_name` and domain attribution.
- **Open Knowledge Folder (`okf/`)**: Structured OKF v0.3 knowledge graph bundle bridging datasets, research reports, regional analyses, policies, metrics, and playbooks, viewable right inside the app (`Docs → OKF`).
- **Interactive Export Everywhere**: Search, multi-filter, sort, paginate, and export CSV/JSON directly from the browser across catalog, paper, repo, stock, policy, and news views.
- **Automated CI/CD Deployment**: Every push to `main` validates all 5,374 records, 1,631 GeoJSON pins, and 30-language i18n completeness before building and deploying to GitHub Pages.

---

## 🏗️ Architecture & Tech Stack

```text
humanoid-map/
├── .github/workflows/deploy-pages.yml  # Data validation + Vite build + GitHub Pages deploy
├── .licenses/                          # OpenAlex & arXiv API terms/license notices
├── assets/readme/                      # Hero GIF trailer & optimized README screenshots
├── data/                               # Canonical JSON datasets & RFC 7946 GeoJSON (data/geo/)
├── docs/                               # 13 deep-research reports + 30-language localized editions
├── i18n/                               # 30-language locale metadata, schema & UI/glossary dicts
├── okf/                                # OKF v0.3 structured knowledge bundle & graph visualizer
├── scripts/                            # Harvest, build, URL audit, validation & asset sync scripts
└── web/                                # Vite + React 19 + TypeScript + MapLibre GL JS app
```

- **Frontend**: React 19, TypeScript 5.7, Vite 6, MapLibre GL JS 5, Lucide Icons, `marked`, `topojson-client` + `world-atlas`
- **Data Pipeline**: Python 3.12, OpenAlex / arXiv harvesters, GitHub API / RSS / Yahoo Finance enrichers, schema & GeoJSON validator
- **Hosting & CI**: GitHub Actions → GitHub Pages (static SPA, zero backend required)

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/JAICHANGPARK/humanoid-map.git
cd humanoid-map

# 2. Validate all structured datasets, GeoJSON layers & 30-language i18n
python3 scripts/validate_data.py

# 3. Install dependencies and start the local dev server
#    (automatically syncs data/, i18n/, and docs/ into web/public/content/)
cd web
npm install
npm run dev

# 4. Build for production (GitHub Pages static bundle)
npm run build
```

### Refreshing Datasets

```bash
python3 scripts/refresh_papers.py           # Re-harvest OpenAlex / arXiv + rebuild + validate (requires uv)
python3 scripts/harvest_github_repos.py     # Refresh GitHub repository stars, forks & metadata
python3 scripts/harvest_news.py             # Pull latest RSS news feeds across 4 languages
python3 scripts/harvest_stocks.py           # Refresh public robotics stock snapshots
python3 scripts/build_oss_graph_and_links.py# Rebuild OSS graph & paper-repo cross-links
python3 scripts/build_research_datasets.py  # Rebuild derived JSON & GeoJSON artifacts
python3 scripts/audit_urls.py               # Audit external links across datasets
python3 scripts/validate_okf.py             # Validate the OKF v0.3 knowledge bundle
python3 scripts/validate_data.py            # Run full integrity check
```

---

## 📚 Research Reports & OKF Bundle

All 13 reports are browsable inside the live web app ([`Docs` tab](https://jaichangpark.github.io/humanoid-map/?tab=docs)) and indexed in [`docs/README.md`](docs/README.md).

| # | Report | Focus |
| :-: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](docs/00-executive-summary-and-architecture.md) | Vision, multi-layer GeoJSON architecture, 30-language i18n strategy |
| 01 | [01-research-landscape-and-papers.md](docs/01-research-landscape-and-papers.md) | OpenAlex/arXiv metrics, Top 20 labs with coordinates, landmark citations |
| 02 | [02-opensource-and-repositories.md](docs/02-opensource-and-repositories.md) | Open hardware, sim/RL, WBC, VLA models, datasets & teleop stacks |
| 03 | [03-global-market-size-and-robots.md](docs/03-global-market-size-and-robots.md) | Market forecasts, hardware BOM breakdown & humanoid robot directory |
| 04 | [04-global-investment-and-funding.md](docs/04-global-investment-and-funding.md) | Mega rounds, M&A, IPOs, sovereign funds & cross-border capital flows |
| 05 | [05-global-policies-and-regulations.md](docs/05-global-policies-and-regulations.md) | National policies & `ISO 10218:2025` / `ISO 25785-1` safety standards |
| 06 | [06-social-youtube-and-media-hub.md](docs/06-social-youtube-and-media-hub.md) | Official OEM/lab YouTube channels, podcasts, newsletters & Tier-1 venues |
| 07 | [07-robotics-taxonomy-and-glossary.md](docs/07-robotics-taxonomy-and-glossary.md) | ISO 8373 taxonomy, humanoid/android/cheetaroid classification & glossary |
| 08 | [08-data-dictionary-and-sources.md](docs/08-data-dictionary-and-sources.md) | Full JSON/GeoJSON data dictionary, query disclosures & 30-locale matrix |
| 09 | [09-china-humanoid-deep-dive.md](docs/09-china-humanoid-deep-dive.md) | China's 4 regional clusters, top universities, OEMs, suppliers & VLA ecosystem |
| 10 | [10-standards-and-core-technologies.md](docs/10-standards-and-core-technologies.md) | `MIIT/TC8 · HEIS 2026`, `GB/T` & `SJ/T` specs, open platforms & 7-layer stack |
| 11 | [11-global-humanoid-companies-by-country.md](docs/11-global-humanoid-companies-by-country.md) | 94 global humanoid & Physical AI companies grouped by country |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](docs/12-hardware-compute-and-deployments-deep-dive.md) | 2025–2026 onboard compute silicon, BOM & 22 verified factory deployments |

> Also explore the machine-readable **Open Knowledge Folder (`okf/`)** at [`okf/index.md`](okf/index.md) or interactively inside the app.

---

## 🤝 Contributing

Contributions are welcome! Whether you are adding a newly announced humanoid robot, correcting hardware specs/pricing, updating a GitHub repository link, improving one of the 30 translations, or fixing a map UI bug:

1. Fork this repository and create a feature branch (`git checkout -b data/add-robot`).
2. Update the canonical files in `data/`, `i18n/`, `docs/`, `okf/`, or `web/`.
3. Run `python3 scripts/validate_data.py` (and `cd web && npm run build` if you edited the web app).
4. Open a pull request citing official sources for any new records or numbers.

---

## 📄 Data Sources & License Notices

- **OpenAlex**: Collected via the `literature-search-openalex` CLI. See terms at https://help.openalex.org/ and verify individual paper licenses separately.
- **arXiv**: Collected via the `literature-search-arxiv` CLI. See API terms at https://info.arxiv.org/help/api/index.html and verify individual preprint licenses.
- Recorded license notices: [`.licenses/literature_search_openalex_LICENSE.txt`](.licenses/literature_search_openalex_LICENSE.txt) and [`.licenses/literature_search_arxiv_LICENSE.txt`](.licenses/literature_search_arxiv_LICENSE.txt).
- **Snapshot Disclaimer**: Market size projections, funding totals, stock snapshots, and policy records reflect publicly reported sources, analyst estimates, and official announcements as of `2026-12-30`. Conditional targets and estimates are labeled accordingly inside the dataset.
