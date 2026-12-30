# 01. Globale Forschungslandschaft und Publikations-Mapping

> Quellen: [OpenAlex API](https://help.openalex.org/) (CC0) und [arXiv API](https://info.arxiv.org/help/api/index.html). Stichtag: `2026-12-30`.

![VLA- und Manipulationsforschung trieben von 2010 bis 2026 einen 23x Publikationsanstieg voran](visuals/02_research_surge_small_multiples.png)
*Quellen: Jährlich in der OpenAlex API indexierte Arbeiten (2010 bis 2026), aggregiert in `data/trends.json`.*

## 1. Länderbezogener Forschungsoutput (OpenAlex, 2020 bis 2026)

China (`CN`) und die Vereinigten Staaten (`US`) bilden die klare weltweite Spitze, gefolgt von Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Ostasien (`JP`, `KR`, `HK`, `SG`), Kanada, Indien und Australien.

| Rang | Land | Humanoid-Publikationen | Fortbewegung (`T10879`) | Manipulation (`T10653`) | VLA / KI | Kartierte Institutionen |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Vereinigte Staaten (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Vereinigtes Königreich (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Deutschland (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Südkorea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Methodik zum Mapping der Institutionszugehörigkeit

Der Atlas kartiert **600 Universitäten und Forschungslabore** mithilfe verifizierter OpenAlex-ROR-Kennungen und WGS84-Koordinaten (`data/institutions.json`, `data/geo/institutions.geojson`). Der gesamte indexierte Publikationskatalog umfasst **2,959 deduplizierte Arbeiten** (`31` kuratierte Meilensteine, `982` OpenAlex, `1,946` arXiv), wobei **1,991 Publikationen direkt** mit kartierten Institutionen verknüpft sind.

## 3. Paradigmenwechsel (2018 bis 2026)

1. **Modellbasierte Regelung (ZMP, MPC, WBC)** etablierte dynamische Balance und Hardware-Baselines für zweibeinige Roboter.
2. **Sim-to-Real-RL** ermöglichte agile vierbeinige und zweibeinige Fortbewegung zu geringen Kosten (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-Basismodelle (Wendepunkt 2023)** trieben einen **22.9x Publikationsanstieg** (`2,285` auf `52,413` Arbeiten/Jahr) voran und vereinten Bildverarbeitung, Sprache und kontinuierliche Roboteraktionen.
