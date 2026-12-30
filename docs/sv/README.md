# Global Humanoid Map: Forskningsindex (`docs/`)

> Live-webbapp: **https://jaichangpark.github.io/humanoid-map/**  
> Kodarkiv: **https://github.com/JAICHANGPARK/humanoid-map**  
> Ögonblicksbildsdatum (`as_of_date`): `2026-12-30`

Detta index omfattar alla fördjupade forskningsrapporter, dataordböcker och visuella diagram som driver Global Humanoid Atlas.

## 1. Forskningsrapporter

| # | Dokument | Fokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vision, GeoJSON-arkitektur i flera lager, i18n-strategi för 30 språk |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Länders och institutioners rankning i OpenAlex/arXiv, ledande labb, citeringar |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Öppen hårdvara, simulering/RL, WBC, VLA, dataset, teleoperation |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Marknadsprognoser, BOM-kostnadskurva, regional robotkatalog |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarundor, M&A, börsintroduktioner (IPO), statliga fonder, gränsöverskridande kapital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Nationella strategier och standarderna ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-kanaler från OEM/labb, poddar, nyhetsbrev, konferenser |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomi (humanoid, android, cheetaroid) och ordlista på 30 språk |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-scheman, OpenAlex/arXiv-frågor, licenser |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Fördjupning i Kinas ekosystem: 4 kluster, topp 15 universitet, 49 robotar, 29 BOM-företag |

## 2. Sammanfattning av validerade dataset (`data/`, `i18n/`)

| Lager | Antal | Källfil |
| :--- | ---: | :--- |
| Länder (makroindikatorer) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoida och fyrbenta plattformar | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Företag i hårdvaruförsörjningskedjan | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universitet och labb (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Forskningsartiklar (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Årliga publiceringstrender (2010 till 2026) | 17 | `data/trends.json` |
| Repositorier med öppen källkod | 286 | `data/opensource.json` |
| Investeringar, M&A, börsintroduktioner, statliga fonder | 101 | `data/investments.json` |
| Policyer och ISO-standarder | 62 | `data/policies.json` |
| Globala nyhetsartiklar (en/ko/ja/de) | 564 | `data/news.json` |
| Sociala medier, YouTube- och konferensnav | 107 | `data/media_channels.json` |
| Termer i robotikordlistan | 82 | `data/glossary.json` |
| Stödda UI-språk (inkl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Kombinerade GeoJSON-punktobjekt | 1,377 | `data/geo/global_all_layers.geojson` |

Totalt antal validerade strukturerade poster: **5,106** (`python3 scripts/validate_data.py`, 0 fel).
