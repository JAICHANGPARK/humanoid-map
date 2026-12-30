# Global Humanoid Map: Forschungsindex (`docs/`)

> Live-Web-App: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Stichtag (`as_of_date`): `2026-12-30`

Dieser Index umfasst alle Deep-Research-Berichte, Datenwörterbücher und visuellen Diagramme, auf denen der Global Humanoid Atlas basiert.

## 1. Forschungsberichte

| # | Dokument | Schwerpunkt |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vision, mehrschichtige GeoJSON-Architektur, i18n-Strategie für 30 Sprachen |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv-Länder- und Institutionsrankings, führende Labore, Zitationen |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Open Hardware, Simulation/RL, WBC, VLA, Datensätze, Teleoperation |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Marktprognosen, BOM-Kostenkurve, regionaler Roboterkatalog |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarunden, M&A, Börsengänge, Staatsfonds, grenzüberschreitendes Kapital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Nationale Strategien sowie Normen ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-Kanäle von OEMs/Laboren, Podcasts, Newsletter, Konferenzen |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomie (Humanoid, Android, Cheetaroid) und Glossar in 30 Sprachen |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-Schemas, OpenAlex/arXiv-Abfragen, Lizenzen |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | China-Ökosystem im Detail: 4 Cluster, Top 15 Universitäten, 49 Roboter, 29 BOM-Unternehmen |

## 2. Zusammenfassung des validierten Datensatzes (`data/`, `i18n/`)

| Ebene | Anzahl | Quelldatei |
| :--- | ---: | :--- |
| Länder (Makroindikatoren) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoide & vierbeinige Plattformen | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Hardware-Zulieferunternehmen | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universitäten & Labore (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Forschungsarbeiten (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Jährliche Publikationstrends (2010 bis 2026) | 17 | `data/trends.json` |
| Open-Source-Repositories | 286 | `data/opensource.json` |
| Investitionen, M&A, IPOs, Staatsfonds | 101 | `data/investments.json` |
| Richtlinien & ISO-Normen | 62 | `data/policies.json` |
| Globale Nachrichtenartikel (en/ko/ja/de) | 564 | `data/news.json` |
| Social-, YouTube- & Konferenz-Hubs | 107 | `data/media_channels.json` |
| Robotik-Glossarbegriffe | 82 | `data/glossary.json` |
| Unterstützte UI-Sprachen (inkl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Kombinierte GeoJSON-Punkt-Features | 1,377 | `data/geo/global_all_layers.geojson` |

Gesamtzahl validierter strukturierter Datensätze: **5,106** (`python3 scripts/validate_data.py`, 0 Fehler).
