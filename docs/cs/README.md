# Global Humanoid Map: Index výzkumu (`docs/`)

> Živá webová aplikace: **https://jaichangpark.github.io/humanoid-map/**  
> Repozitář: **https://github.com/JAICHANGPARK/humanoid-map**  
> Datum snímku (`as_of_date`): `2026-12-30`

Tento index zahrnuje všechny hloubkové výzkumné zprávy, datové slovníky a vizuální diagramy, které pohánějí Global Humanoid Atlas.

## 1. Výzkumné zprávy

| # | Dokument | Zaměření |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vize, vícevrstvá architektura GeoJSON, strategie i18n pro 30 jazyků |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Žebříčky zemí a institucí podle OpenAlex/arXiv, přední laboratoře, citace |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Otevřený hardware, simulace/RL, WBC, VLA, datové sady, teleoperace |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Tržní prognózy, křivka nákladů BOM, regionální katalog robotů |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megakola financování, M&A, IPO, státní fondy, přeshraniční kapitál |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Národní strategie a normy ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube kanály výrobců (OEM) a laboratoří, podcasty, newslettery, konference |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomie (humanoid, android, cheetaroid) a glosář ve 30 jazycích |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Schémata JSON/GeoJSON, dotazy OpenAlex/arXiv, licence |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Hloubková analýza čínského ekosystému: 4 klastry, 15 nejlepších univerzit, 49 robotů, 29 firem v BOM |

## 2. Souhrn validovaných datových sad (`data/`, `i18n/`)

| Vrstva | Počet | Zdrojový soubor |
| :--- | ---: | :--- |
| Země (makroekonomické ukazatele) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoidní a čtyřnohé platformy | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Firmy v hardwarovém dodavatelském řetězci | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Univerzity a laboratoře (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Výzkumné články (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Roční publikační trendy (2010 až 2026) | 17 | `data/trends.json` |
| Open-source repozitáře | 286 | `data/opensource.json` |
| Investice, M&A, IPO, státní fondy | 101 | `data/investments.json` |
| Politiky a normy ISO | 62 | `data/policies.json` |
| Globální zpravodajské články (en/ko/ja/de) | 564 | `data/news.json` |
| Sociální sítě, YouTube a konferenční centra | 107 | `data/media_channels.json` |
| Pojmy z glosáře robotiky | 82 | `data/glossary.json` |
| Podporované jazykové lokalizace UI (včetně 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Sloučené bodové prvky GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

Celkový počet validovaných strukturovaných záznamů: **5,106** (`python3 scripts/validate_data.py`, 0 chyb).
