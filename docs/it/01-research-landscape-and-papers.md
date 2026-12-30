# 01. Panorama globale della ricerca e mappatura delle pubblicazioni

> Fonti: [OpenAlex API](https://help.openalex.org/) (CC0) e [arXiv API](https://info.arxiv.org/help/api/index.html). Data dello snapshot: `2026-12-30`.

![La ricerca su VLA e manipolazione ha guidato un incremento di 23x delle pubblicazioni dal 2010 al 2026](visuals/02_research_surge_small_multiples.png)
*Fonti: lavori annuali indicizzati dall'API OpenAlex (dal 2010 al 2026), aggregati in `data/trends.json`.*

## 1. Produzione scientifica per paese (OpenAlex, 2020-2026)

Cina (`CN`) e Stati Uniti (`US`) formano chiaramente i primi due poli globali, seguiti da Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Asia orientale (`JP`, `KR`, `HK`, `SG`), Canada, India e Australia.

| Posizione | Paese | Articoli sugli umanoidi | Locomozione (`T10879`) | Manipolazione (`T10653`) | VLA / AI | Istituzioni mappate |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Cina (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Stati Uniti (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Regno Unito (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Germania (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Giappone (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Corea del Sud (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologia di mappatura delle affiliazioni istituzionali

L'atlante mappa **600 università e laboratori di ricerca** utilizzando identificativi ROR OpenAlex verificati e coordinate WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Il catalogo complessivo degli articoli indicizzati contiene **2,959 lavori deduplicati** (`31` pietre miliari curate, `982` OpenAlex, `1,946` arXiv), con **1,991 articoli collegati direttamente** alle istituzioni mappate.

## 3. Evoluzione dei paradigmi (2018-2026)

1. **Controllo basato su modello (ZMP, MPC, WBC)**: ha stabilito i fondamenti per l'equilibrio dinamico e l'hardware bipede.
2. **RL sim-to-real**: ha reso possibile una locomozione agile quadrupede e bipede a basso costo (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Modelli fondazionali VLA (punto di svolta nel 2023)**: hanno trainato un **aumento di 22.9x delle pubblicazioni** (da `2,285` a `52,413` lavori/anno), unificando visione, linguaggio e azioni robotiche continue.
