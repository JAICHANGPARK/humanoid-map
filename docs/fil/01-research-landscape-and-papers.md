# 01. Pandaigdigang Tanawin ng Pananaliksik at Pagmamapa ng Papel

> Mga pinagmulan: [OpenAlex API](https://help.openalex.org/) (CC0) at [arXiv API](https://info.arxiv.org/help/api/index.html). Petsa ng snapshot: `2026-12-30`.

![Ang pananaliksik sa VLA at manipulasyon ay nagdulot ng 23x na pagtaas ng publikasyon mula 2010 hanggang 2026](visuals/02_research_surge_small_multiples.png)
*Mga pinagmulan: Mga taunang akdang na-index ng OpenAlex API (2010 hanggang 2026), pinagsama-sama sa `data/trends.json`.*

## 1. Output ng pananaliksik ayon sa bansa (OpenAlex, 2020 hanggang 2026)

Ang China (`CN`) at Estados Unidos (`US`) ang bumubuo sa malinaw na nangungunang dalawa sa mundo, na sinusundan ng Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Silangang Asya (`JP`, `KR`, `HK`, `SG`), Canada, India, at Australia.

| Ranggo | Bansa | Mga papel sa humanoid | Locomotion (`T10879`) | Manipulation (`T10653`) | VLA / AI | Mga namapang institusyon |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | United States (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | United Kingdom (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Germany (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | South Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodolohiya ng pagmamapa ng apilasyon ng institusyon

Nagmamapa ang atlas ng **600 unibersidad at laboratoryo ng pananaliksik** gamit ang mga napatunayang identifier ng OpenAlex ROR at mga coordinate ng WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Ang kabuuang na-index na katalogo ng papel ay naglalaman ng **2,959 na-deduplicate na akda** (`31` curated landmark, `982` OpenAlex, `1,946` arXiv) na may **1,991 papel na direktang nakaugnay** sa mga namapang institusyon.

## 3. Ebolusyon ng paradigma (2018 hanggang 2026)

1. Ang **model-based control (ZMP, MPC, WBC)** ay nagtatag ng mga baseline para sa dynamic na balanse at bipedal na hardware.
2. Ang **sim-to-real RL** ay nagbukas ng maliksi at murang quadruped at bipedal locomotion (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. Ang mga **VLA foundation model (pagbabago noong 2023)** ay nagdulot ng **22.9x na pagtaas ng publikasyon** (`2,285` hanggang `52,413` akda/taon) na pinag-iisa ang paningin, wika, at tuloy-tuloy na aksyon ng robot.
