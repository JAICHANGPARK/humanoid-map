# Global Humanoid Map: Onderzoeksindex (`docs/`)

> Live webapplicatie: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Peildatum (`as_of_date`): `2026-12-30`

Deze index omvat alle diepgaande onderzoeksrapporten, datadictionaires en visuele diagrammen die de Global Humanoid Atlas aandrijven.

## 1. Onderzoeksrapporten

| # | Document | Focus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visie, meerlaagse GeoJSON-architectuur, i18n-strategie voor 30 talen |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv-ranglijsten per land en instelling, toplabs, citaties |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Open hardware, simulatie/RL, WBC, VLA, datasets, teleoperatie |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Marktprognoses, BOM-kostencurve, regionale robotcatalogus |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarondes, M&A, IPO's, staatsfondsen, grensoverschrijdend kapitaal |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Nationale strategieën en ISO 10218:2025 / ISO 25785-1-normen |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-kanalen van OEM's en labs, podcasts, nieuwsbrieven, conferenties |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomie (humanoid, androïde, cheetaroïde) en woordenlijst in 30 talen |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-schema's, OpenAlex/arXiv-zoekopdrachten, licenties |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Diepgaande analyse van het Chinese ecosysteem: 4 clusters, top 15 universiteiten, 49 robots, 29 BOM-bedrijven |

## 2. Samenvatting van gevalideerde datasets (`data/`, `i18n/`)

| Laag | Aantal | Bronbestand |
| :--- | ---: | :--- |
| Landen (macro-indicatoren) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoïde & viervoetige platformen | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Bedrijven in de hardware-toeleveringsketen | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universiteiten & onderzoekslabs (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Onderzoekspapers (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Jaarlijkse publicatietrends (2010 tot 2026) | 17 | `data/trends.json` |
| Open-source repository's | 286 | `data/opensource.json` |
| Investeringen, M&A, IPO's, staatsfondsen | 101 | `data/investments.json` |
| Beleidsmaatregelen & ISO-normen | 62 | `data/policies.json` |
| Wereldwijde nieuwsartikelen (en/ko/ja/de) | 564 | `data/news.json` |
| Socialmedia-, YouTube- & conferentiehubs | 107 | `data/media_channels.json` |
| Terminologie in de robotica-woordenlijst | 82 | `data/glossary.json` |
| Ondersteunde UI-locales (incl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Gecombineerde GeoJSON-puntobjecten | 1,377 | `data/geo/global_all_layers.geojson` |

Totaal aantal gevalideerde gestructureerde records: **5,106** (`python3 scripts/validate_data.py`, 0 fouten).
