# 01. Globalt forskningslandskab og kortlægning af artikler

> Kilder: [OpenAlex API](https://help.openalex.org/) (CC0) og [arXiv API](https://info.arxiv.org/help/api/index.html). Snapshot-dato: `2026-12-30`.

![VLA- og manipulationsforskning drev en 23x stigning i publikationer fra 2010 til 2026](visuals/02_research_surge_small_multiples.png)
*Kilder: Årligt indekserede værker i OpenAlex API (2010 til 2026), aggregeret i `data/trends.json`.*

## 1. Landenes forskningsoutput (OpenAlex, 2020 til 2026)

Kina (`CN`) og USA (`US`) udgør den klare globale top to, efterfulgt af Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Østasien (`JP`, `KR`, `HK`, `SG`), Canada, Indien og Australien.

| Placering | Land | Humanoide artikler | Lokomotion (`T10879`) | Manipulation (`T10653`) | VLA / AI | Kortlagte institutioner |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Kina (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | USA (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Storbritannien (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Tyskland (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Sydkorea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologi for kortlægning af institutionstilknytning

Atlasset kortlægger **600 universiteter og forskningslaboratorier** ved hjælp af verificerede OpenAlex ROR-identifikatorer og WGS84-koordinater (`data/institutions.json`, `data/geo/institutions.geojson`). Det samlede indekserede artikelkatalog indeholder **2,959 deduplikerede værker** (`31` kuraterede milepæle, `982` OpenAlex, `1,946` arXiv), hvoraf **1,991 artikler er direkte koblet** til kortlagte institutioner.

## 3. Paradigmeudvikling (2018 til 2026)

1. **Modelbaseret styring (ZMP, MPC, WBC)** etablerede grundlaget for dynamisk balance og tobenet hardware.
2. **Sim-to-real RL** muliggjorde adræt firbenet og tobenet lokomotion til lave omkostninger (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-fundamentmodeller (vendepunkt i 2023)** drev en **22.9x stigning i publikationer** (`2,285` til `52,413` værker/år), der forener syn, sprog og kontinuerte robothandlinger.
