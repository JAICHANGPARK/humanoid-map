# Global Humanoid Map: Indeks badawczy (`docs/`)

> Aplikacja webowa na żywo: **https://jaichangpark.github.io/humanoid-map/**  
> Repozytorium: **https://github.com/JAICHANGPARK/humanoid-map**  
> Data migawki (`as_of_date`): `2026-12-30`

Ten indeks obejmuje wszystkie pogłębione raporty badawcze, słowniki danych oraz diagramy wizualne zasilające Global Humanoid Atlas.

## 1. Raporty badawcze

| # | Dokument | Zakres |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Wizja, wielowarstwowa architektura GeoJSON, strategia i18n dla 30 języków |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Rankingi krajów i instytucji OpenAlex/arXiv, czołowe laboratoria, cytowania |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Otwarty sprzęt, symulacja/RL, WBC, VLA, zbiory danych, teleoperacja |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Prognozy rynkowe, krzywa kosztów BOM, regionalny katalog robotów |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarundy, M&A, IPO, fundusze państwowe, kapitał transgraniczny |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Strategie krajowe oraz normy ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Kanały YouTube OEM/laboratoriów, podcasty, newslettery, konferencje |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomia (humanoid, android, cheetaroid) i słownik w 30 językach |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Schematy JSON/GeoJSON, zapytania OpenAlex/arXiv, licencje |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Analiza ekosystemu Chin: 4 klastry, top 15 uniwersytetów, 49 robotów, 29 firm BOM |

## 2. Podsumowanie zwalidowanych zbiorów danych (`data/`, `i18n/`)

| Warstwa | Liczba | Plik źródłowy |
| :--- | ---: | :--- |
| Kraje (wskaźniki makro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Platformy humanoidalne i czworonożne | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Firmy łańcucha dostaw sprzętu | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Uniwersytety i laboratoria (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Publikacje badawcze (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Roczne trendy publikacji (2010 do 2026) | 17 | `data/trends.json` |
| Repozytoria open-source | 286 | `data/opensource.json` |
| Inwestycje, M&A, IPO, fundusze państwowe | 101 | `data/investments.json` |
| Polityki i normy ISO | 62 | `data/policies.json` |
| Globalne artykuły prasowe (en/ko/ja/de) | 564 | `data/news.json` |
| Huby społecznościowe, YouTube i konferencje | 107 | `data/media_channels.json` |
| Hasła słownika robotyki | 82 | `data/glossary.json` |
| Obsługiwane lokalizacje UI (w tym 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Połączone obiekty punktowe GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

Łączna liczba zwalidowanych rekordów strukturalnych: **5,106** (`python3 scripts/validate_data.py`, 0 błędów).
