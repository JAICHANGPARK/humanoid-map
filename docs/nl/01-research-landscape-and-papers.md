# 01. Wereldwijd onderzoekslandschap en paperkartering

> Bronnen: [OpenAlex API](https://help.openalex.org/) (CC0) en [arXiv API](https://info.arxiv.org/help/api/index.html). Peildatum: `2026-12-30`.

![VLA- en manipulatieonderzoek leidden tot een 23x stijging van publicaties van 2010 tot 2026](visuals/02_research_surge_small_multiples.png)
*Bronnen: Jaarlijks geïndexeerde werken uit de OpenAlex API (2010 tot 2026), geaggregeerd in `data/trends.json`.*

## 1. Onderzoeksoutput per land (OpenAlex, 2020 tot 2026)

China (`CN`) en de Verenigde Staten (`US`) vormen de duidelijke wereldwijde top twee, gevolgd door Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Oost-Azië (`JP`, `KR`, `HK`, `SG`), Canada, India en Australië.

| Rang | Land | Humanoïde papers | Locomotie (`T10879`) | Manipulatie (`T10653`) | VLA / AI | Gekarteerde instellingen |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Verenigde Staten (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Verenigd Koninkrijk (`GB`) | 5,227 | 1,269 | 4,334 | n.v.t. | 32 |
| 4 | Duitsland (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Zuid-Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Methodologie voor het koppelen van instellingen

De atlas brengt **600 universiteiten en onderzoekslabs** in kaart met geverifieerde OpenAlex ROR-identificatoren en WGS84-coördinaten (`data/institutions.json`, `data/geo/institutions.geojson`). De totale geïndexeerde papercatalogus bevat **2,959 ontdubbelde werken** (`31` geselecteerde mijlpalen, `982` OpenAlex, `1,946` arXiv), waarvan **1,991 papers rechtstreeks zijn gekoppeld** aan in kaart gebrachte instellingen.

## 3. Ontwikkeling van paradigma's (2018 tot 2026)

1. **Modelgebaseerde besturing (ZMP, MPC, WBC)** legde de basis voor dynamische balans en tweevoetige hardware.
2. **Sim-to-real RL** maakte wendbare viervoetige en tweevoetige locomotie tegen lage kosten mogelijk (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-fundamentmodellen (kantelpunt in 2023)** zorgden voor een **22.9x toename van het aantal publicaties** (`2,285` naar `52,413` werken/jaar) door visie, taal en continue robotacties te verenigen.
