# Global Humanoid Map: Indeks ng Pananaliksik (`docs/`)

> Live na web app: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Petsa ng snapshot (`as_of_date`): `2026-12-30`

Saklaw ng indeks na ito ang lahat ng malalimang ulat sa pananaliksik, mga diksyunaryo ng datos, at mga biswal na dayagram na nagpapatakbo sa Global Humanoid Atlas.

## 1. Mga ulat sa pananaliksik

| # | Dokumento | Pokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Bisyon, multi-layer na arkitektura ng GeoJSON, estratehiyang i18n sa 30 wika |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Mga ranggo ng bansa at institusyon sa OpenAlex/arXiv, mga nangungunang lab, mga sitasyon |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Open hardware, simulation/RL, WBC, VLA, mga dataset, teleoperation |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Mga pagtataya sa merkado, kurba ng gastos ng BOM, katalogo ng mga robot ayon sa rehiyon |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Mga mega round, M&A, IPO, pondo ng estado, cross-border na kapital |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Mga pambansang estratehiya at mga pamantayang ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Mga channel sa YouTube ng OEM/lab, mga podcast, newsletter, mga kumperensya |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomiya (humanoid, android, cheetaroid) at glosaryo sa 30 wika |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Mga schema ng JSON/GeoJSON, mga query sa OpenAlex/arXiv, mga lisensya |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Malalimang pagsusuri sa ecosystem ng China: 4 cluster, nangungunang 15 unibersidad, 49 robot, 29 kumpanya ng BOM |

## 2. Buod ng napatunayang dataset (`data/`, `i18n/`)

| Layer | Bilang | Pinagmulang file |
| :--- | ---: | :--- |
| Mga bansa (mga macro indicator) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Mga platapormang humanoid at quadruped | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Mga kumpanya sa supply chain ng hardware | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Mga unibersidad at lab (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Mga papel ng pananaliksik (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Mga taunang trend ng publikasyon (2010 hanggang 2026) | 17 | `data/trends.json` |
| Mga open-source na repository | 286 | `data/opensource.json` |
| Mga pamumuhunan, M&A, IPO, pondo ng estado | 101 | `data/investments.json` |
| Mga patakaran at pamantayang ISO | 62 | `data/policies.json` |
| Mga pandaigdigang artikulo ng balita (en/ko/ja/de) | 564 | `data/news.json` |
| Mga social, YouTube at conference hub | 107 | `data/media_channels.json` |
| Mga termino sa glosaryo ng robotics | 82 | `data/glossary.json` |
| Mga sinusuportahang UI locale (kasama ang 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Pinagsamang mga feature ng punto ng GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

Kabuuang napatunayang nakabalangkas na tala: **5,106** (`python3 scripts/validate_data.py`, 0 mga error).
