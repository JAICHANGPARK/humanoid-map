# 01. Globální výzkumná scéna a mapování vědeckých článků

> Zdroje: [OpenAlex API](https://help.openalex.org/) (CC0) a [arXiv API](https://info.arxiv.org/help/api/index.html). Datum snímku: `2026-12-30`.

![Výzkum v oblasti VLA a manipulace způsobil 23x nárůst publikací v letech 2010 až 2026](visuals/02_research_surge_small_multiples.png)
*Zdroje: Roční díla indexovaná v OpenAlex API (2010 až 2026), agregovaná v `data/trends.json`.*

## 1. Výzkumný výstup podle zemí (OpenAlex, 2020 až 2026)

Čína (`CN`) a Spojené státy (`US`) tvoří jasnou globální první dvojici, následované Evropou (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), východní Asií (`JP`, `KR`, `HK`, `SG`), Kanadou, Indií a Austrálií.

| Pořadí | Země | Články o humanoidech | Lokomoce (`T10879`) | Manipulace (`T10653`) | VLA / AI | Mapované instituce |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Čína (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Spojené státy (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Spojené království (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Německo (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japonsko (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Jižní Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodika mapování institucionální příslušnosti

Atlas mapuje **600 univerzit a výzkumných laboratoří** pomocí ověřených identifikátorů OpenAlex ROR a souřadnic WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Celkový katalog indexovaných článků obsahuje **2,959 deduplikovaných prací** (`31` vybraných přelomových prací, `982` z OpenAlex, `1,946` z arXiv), přičemž **1,991 článků je přímo propojeno** s mapovanými institucemi.

## 3. Vývoj paradigmat (2018 až 2026)

1. **Řízení založené na modelech (ZMP, MPC, WBC)** položilo základy dynamické rovnováhy a bipedálního hardwaru.
2. **Sim-to-real RL** umožnilo agilní čtyřnohou i bipedální lokomoci s nízkými náklady (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Základové modely VLA (zlom v roce 2023)** podnítily **22.9x publikační nárůst** (z `2,285` na `52,413` prací/rok), který sjednotil vidění, jazyk a spojité akce robotů.
