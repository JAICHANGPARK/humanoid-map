# Global Humanoid Map: Research Index (`docs/`)

> Live web app: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Snapshot date (`as_of_date`): `2026-12-30`

This index covers all deep-research reports, data dictionaries, and visual diagrams powering the Global Humanoid Atlas.

## 1. Research reports

| # | Document | Focus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vision, multi-layer GeoJSON architecture, 30-language i18n strategy |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv country and institution rankings, top labs, citations |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Open hardware, simulation/RL, WBC, VLA, datasets, teleoperation |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Market forecasts, BOM cost curve, regional robot catalog |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Mega rounds, M&A, IPOs, state funds, cross-border capital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | National strategies and ISO 10218:2025 / ISO 25785-1 standards |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM/lab YouTube channels, podcasts, newsletters, conferences |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomy (humanoid, android, cheetaroid) and 30-lang glossary |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON schemas, OpenAlex/arXiv queries, licenses |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | China ecosystem deep dive: 4 clusters, top 15 universities, 49 robots, 29 BOM firms |
| 10 | [10-standards-and-core-technologies.md](./10-standards-and-core-technologies.md) | China shared standards (HEIS, GB/T, SJ/T), open platforms, international standards, 7-layer tech stack |
| 11 | [11-global-humanoid-companies-by-country.md](./11-global-humanoid-companies-by-country.md) | Global directory of 94 humanoid and physical AI companies across 19 countries |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](./12-hardware-compute-and-deployments-deep-dive.md) | Onboard compute (CPU/GPU/SoC/TOPS), BOM, pricing, 22 factory deployments, benchmarks, 2025–2027 standards |

## 2. Validated dataset summary (`data/`, `i18n/`)

| Layer | Count | Source file |
| :--- | ---: | :--- |
| Countries (macro indicators) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoid & quadruped platforms | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Hardware supply-chain firms | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universities & labs (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Research papers (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Yearly publication trends (2010 to 2026) | 17 | `data/trends.json` |
| Open-source repositories | 286 | `data/opensource.json` |
| Investments, M&A, IPOs, state funds | 101 | `data/investments.json` |
| Policies & ISO standards | 62 | `data/policies.json` |
| Global news articles (en/ko/ja/de) | 564 | `data/news.json` |
| Social, YouTube & conference hubs | 107 | `data/media_channels.json` |
| Robotics glossary terms | 82 | `data/glossary.json` |
| Supported UI locales (incl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Combined GeoJSON point features | 1,377 | `data/geo/global_all_layers.geojson` |

Total validated structured records: **5,106** (`python3 scripts/validate_data.py`, 0 errors).
