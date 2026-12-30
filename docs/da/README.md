# Global Humanoid Map: Forskningsindeks (`docs/`)

> Live webapp: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Snapshot-dato (`as_of_date`): `2026-12-30`

Dette indeks dækker alle dybdegående forskningsrapporter, dataordbøger og visuelle diagrammer, der driver Global Humanoid Atlas.

## 1. Forskningsrapporter

| # | Dokument | Fokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vision, flerlaget GeoJSON-arkitektur, i18n-strategi for 30 sprog |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv-ranglister over lande og institutioner, førende laboratorier, citationer |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Open hardware, simulering/RL, WBC, VLA, datasæt, teleoperation |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Markedsprognoser, BOM-omkostningskurve, regionalt robotkatalog |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarunder, M&A, IPO'er, statsfonde, grænseoverskridende kapital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Nationale strategier og standarderne ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-kanaler fra OEM'er/laboratorier, podcasts, nyhedsbreve, konferencer |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomi (humanoid, android, cheetaroid) og ordliste på 30 sprog |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-skemaer, OpenAlex/arXiv-forespørgsler, licenser |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Dybdeanalyse af Kinas økosystem: 4 klynger, top 15 universiteter, 49 robotter, 29 BOM-virksomheder |

## 2. Oversigt over validerede datasæt (`data/`, `i18n/`)

| Lag | Antal | Kildefil |
| :--- | ---: | :--- |
| Lande (makroindikatorer) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoide og firbenede platforme | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Virksomheder i hardware-forsyningskæden | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universiteter og laboratorier (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Forskningsartikler (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Årlige publikationstendenser (2010 til 2026) | 17 | `data/trends.json` |
| Open source-repositories | 286 | `data/opensource.json` |
| Investeringer, M&A, IPO'er, statsfonde | 101 | `data/investments.json` |
| Politikker og ISO-standarder | 62 | `data/policies.json` |
| Globale nyhedsartikler (en/ko/ja/de) | 564 | `data/news.json` |
| Sociale medier, YouTube- og konferencehubs | 107 | `data/media_channels.json` |
| Robotteknologiske ordlistetermer | 82 | `data/glossary.json` |
| Understøttede UI-sprog (inkl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Kombinerede GeoJSON-punktfeatures | 1,377 | `data/geo/global_all_layers.geojson` |

Samlet antal validerede strukturerede poster: **5,106** (`python3 scripts/validate_data.py`, 0 fejl).
