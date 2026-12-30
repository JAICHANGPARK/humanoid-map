# Global Humanoid Map: Forskningsindeks (`docs/`)

> Direkte nettapp: **https://jaichangpark.github.io/humanoid-map/**  
> Kodelager: **https://github.com/JAICHANGPARK/humanoid-map**  
> Øyeblikksdato (`as_of_date`): `2026-12-30`

Denne indeksen dekker alle dybdeforskningsrapporter, datakataloger og visuelle diagrammer som driver Global Humanoid Atlas.

## 1. Forskningsrapporter

| # | Dokument | Fokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visjon, flerlags GeoJSON-arkitektur, i18n-strategi for 30 språk |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv land- og institusjonsrangeringer, ledende laboratorier, siteringer |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Åpen maskinvare, simulering/RL, WBC, VLA, datasett, teleoperasjon |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Markedsprognoser, BOM-kostnadskurve, regional robotkatalog |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarunder, M&A, børsnoteringer (IPO), statlige fond, grenseoverskridende kapital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Nasjonale strategier og standardene ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-kanaler for OEM-er/laboratorier, podkaster, nyhetsbrev, konferanser |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomi (humanoid, android, cheetaroid) og ordliste på 30 språk |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-skjemaer, OpenAlex/arXiv-spørringer, lisenser |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Dypdykk i Kinas økosystem: 4 klynger, topp 15 universiteter, 49 roboter, 29 BOM-selskaper |

## 2. Sammendrag av validerte datasett (`data/`, `i18n/`)

| Lag | Antall | Kildefil |
| :--- | ---: | :--- |
| Land (makroindikatorer) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoide og firbeinte plattformer | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Leverandørkjedeselskaper for maskinvare | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universiteter og laboratorier (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Forskningsartikler (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Årlige publiseringstrender (2010 til 2026) | 17 | `data/trends.json` |
| Åpen kildekode-repositorier | 286 | `data/opensource.json` |
| Investeringer, M&A, børsnoteringer, statlige fond | 101 | `data/investments.json` |
| Retningslinjer og ISO-standarder | 62 | `data/policies.json` |
| Globale nyhetsartikler (en/ko/ja/de) | 564 | `data/news.json` |
| Sosiale kanaler, YouTube og konferanseknutepunkter | 107 | `data/media_channels.json` |
| Robotikk-ordlistetermer | 82 | `data/glossary.json` |
| Støttede UI-språk (inkl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Kombinerte GeoJSON-punktobjekter | 1,377 | `data/geo/global_all_layers.geojson` |

Totalt antall validerte strukturerte oppføringer: **5,106** (`python3 scripts/validate_data.py`, 0 feil).
