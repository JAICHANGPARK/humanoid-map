# 01. Global Research Landscape and Paper Mapping

> Sources: [OpenAlex API](https://help.openalex.org/) (CC0) and [arXiv API](https://info.arxiv.org/help/api/index.html). Snapshot date: `2026-12-30`.

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API yearly indexed works (2010 to 2026), aggregated in `data/trends.json`.*

## 1. Country research output (OpenAlex, 2020 to 2026)

China (`CN`) and the United States (`US`) form the clear global top two, followed by Europe (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), East Asia (`JP`, `KR`, `HK`, `SG`), Canada, India, and Australia.

| Rank | Country | Humanoid papers | Locomotion (`T10879`) | Manipulation (`T10653`) | VLA / AI | Mapped institutions |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | United States (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | United Kingdom (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Germany (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | South Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Institution affiliation mapping methodology

The atlas maps **600 universities and research labs** using verified OpenAlex ROR identifiers and WGS84 coordinates (`data/institutions.json`, `data/geo/institutions.geojson`). Total indexed paper catalog contains **2,959 deduplicated works** (`31` curated landmark, `982` OpenAlex, `1,946` arXiv) with **1,991 papers linked directly** to mapped institutions.

## 3. Paradigm evolution (2018 to 2026)

1. **Model-based control (ZMP, MPC, WBC)** established dynamic balance and bipedal hardware baselines.
2. **Sim-to-real RL** unlocked agile quadruped and bipedal locomotion at low cost (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA foundation models (2023 inflection)** drove a **22.9x publication surge** (`2,285` to `52,413` works/year) unifying vision, language, and continuous robot actions.
