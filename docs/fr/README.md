# Global Humanoid Map : Index de recherche (`docs/`)

> Application web en ligne : **https://jaichangpark.github.io/humanoid-map/**  
> Dépôt : **https://github.com/JAICHANGPARK/humanoid-map**  
> Date de l'instantané (`as_of_date`) : `2026-12-30`

Cet index regroupe l'ensemble des rapports de recherche approfondie, des dictionnaires de données et des schémas visuels qui alimentent le Global Humanoid Atlas.

## 1. Rapports de recherche

| # | Document | Thématique |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vision, architecture GeoJSON multicouche, stratégie i18n en 30 langues |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Classements OpenAlex/arXiv par pays et institution, principaux laboratoires, citations |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Matériel ouvert, simulation/RL, WBC, VLA, jeux de données, téléopération |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Prévisions de marché, courbe de coûts BOM, catalogue régional de robots |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Méga-tours de table, M&A, IPO, fonds publics d'orientation, capitaux transfrontaliers |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Stratégies nationales et normes ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Chaînes YouTube OEM/laboratoires, podcasts, infolettres, conférences |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomie (humanoïde, androïde, cheetaroid) et glossaire en 30 langues |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Schémas JSON/GeoJSON, requêtes OpenAlex/arXiv, licences |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Analyse approfondie de l'écosystème chinois : 4 pôles, top 15 universités, 49 robots, 29 entreprises BOM |

## 2. Synthèse des jeux de données validés (`data/`, `i18n/`)

| Couche | Nombre | Fichier source |
| :--- | ---: | :--- |
| Pays (indicateurs macroéconomiques) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Plateformes humanoïdes et quadrupèdes | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Entreprises de la chaîne d'approvisionnement matérielle | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universités et laboratoires (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Articles de recherche (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Tendances annuelles de publication (2010 à 2026) | 17 | `data/trends.json` |
| Dépôts open-source | 286 | `data/opensource.json` |
| Investissements, M&A, IPO, fonds publics | 101 | `data/investments.json` |
| Politiques publiques et normes ISO | 62 | `data/policies.json` |
| Articles d'actualité mondiale (en/ko/ja/de) | 564 | `data/news.json` |
| Pôles sociaux, YouTube et conférences | 107 | `data/media_channels.json` |
| Termes du glossaire robotique | 82 | `data/glossary.json` |
| Langues d'interface prises en charge (dont 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Entités ponctuelles GeoJSON combinées | 1,377 | `data/geo/global_all_layers.geojson` |

Total des enregistrements structurés validés : **5,106** (`python3 scripts/validate_data.py`, 0 erreur).
