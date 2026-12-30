# 01. Paysage mondial de la recherche et cartographie des publications

> Sources : [OpenAlex API](https://help.openalex.org/) (CC0) et [arXiv API](https://info.arxiv.org/help/api/index.html). Date de l'instantané : `2026-12-30`.

![La recherche sur les modèles VLA et la manipulation a entraîné une multiplication par 23x des publications entre 2010 et 2026](visuals/02_research_surge_small_multiples.png)
*Sources : travaux annuels indexés par l'API OpenAlex (2010 à 2026), agrégés dans `data/trends.json`.*

## 1. Production scientifique par pays (OpenAlex, 2020 à 2026)

La Chine (`CN`) et les États-Unis (`US`) forment nettement les deux premiers acteurs mondiaux, suivis par l'Europe (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), l'Asie de l'Est (`JP`, `KR`, `HK`, `SG`), le Canada, l'Inde et l'Australie.

| Rang | Pays | Articles humanoïdes | Locomotion (`T10879`) | Manipulation (`T10653`) | VLA / IA | Institutions cartographiées |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Chine (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | États-Unis (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Royaume-Uni (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Allemagne (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japon (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Corée du Sud (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Méthodologie de cartographie des affiliations institutionnelles

L'atlas cartographie **600 universités et laboratoires de recherche** à l'aide d'identifiants OpenAlex ROR vérifiés et de coordonnées WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Le catalogue total d'articles indexés contient **2,959 travaux dédupliqués** (`31` articles phares sélectionnés, `982` OpenAlex, `1,946` arXiv) dont **1,991 articles directement reliés** aux institutions cartographiées.

## 3. Évolution des paradigmes (2018 à 2026)

1. **Contrôle basé sur modèle (ZMP, MPC, WBC)** : a établi les bases de l'équilibre dynamique et des plateformes matérielles bipèdes.
2. **RL sim-to-real** : a permis une locomotion quadrupède et bipède agile à faible coût (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Modèles de fondation VLA (point d'inflexion de 2023)** : ont entraîné une **multiplication par 22.9x des publications** (`2,285` à `52,413` travaux/an) unifiant vision, langage et actions robotiques continues.
