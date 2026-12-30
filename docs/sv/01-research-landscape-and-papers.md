# 01. Globalt forskningslandskap och kartläggning av artiklar

> Källor: [OpenAlex API](https://help.openalex.org/) (CC0) och [arXiv API](https://info.arxiv.org/help/api/index.html). Datum för ögonblicksbild: `2026-12-30`.

![Forskning inom VLA och manipulation drev en 23x ökning av publikationer från 2010 till 2026](visuals/02_research_surge_small_multiples.png)
*Källor: Årligen indexerade verk i OpenAlex API (2010 till 2026), aggregerade i `data/trends.json`.*

## 1. Forskningsproduktion per land (OpenAlex, 2020 till 2026)

Kina (`CN`) och USA (`US`) utgör en tydlig global toppduo, följda av Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Östasien (`JP`, `KR`, `HK`, `SG`), Kanada, Indien och Australien.

| Rank | Land | Humanoid-artiklar | Lokomotion (`T10879`) | Manipulation (`T10653`) | VLA / AI | Kartlagda institutioner |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Kina (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | USA (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Storbritannien (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Tyskland (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Sydkorea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodik för kartläggning av institutionstillhörighet

Atlasen kartlägger **600 universitet och forskningslabb** med verifierade ROR-identifierare från OpenAlex och WGS84-koordinater (`data/institutions.json`, `data/geo/institutions.geojson`). Den totala indexerade artikelkatalogen innehåller **2,959 dubblettrensade verk** (`31` utvalda milstolpar, `982` OpenAlex, `1,946` arXiv) med **1,991 artiklar direkt länkade** till kartlagda institutioner.

## 3. Paradigmutveckling (2018 till 2026)

1. **Modellbaserad reglering (ZMP, MPC, WBC)** etablerade grunden för dynamisk balans och tvåbent hårdvara.
2. **Sim-to-real RL** möjliggjorde agil fyrbent och tvåbent lokomotion till låg kostnad (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-grundmodeller (brytpunkt 2023)** drev en **22.9x ökning av publikationer** (`2,285` till `52,413` verk/år) som förenar syn, språk och kontinuerliga robothandlingar.
