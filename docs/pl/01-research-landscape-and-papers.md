# 01. Globalny krajobraz badawczy i mapowanie publikacji

> Źródła: [OpenAlex API](https://help.openalex.org/) (CC0) oraz [arXiv API](https://info.arxiv.org/help/api/index.html). Data migawki: `2026-12-30`.

![Badania nad VLA i manipulacją napędziły 23x wzrost liczby publikacji w latach 2010-2026](visuals/02_research_surge_small_multiples.png)
*Źródła: roczne prace indeksowane w OpenAlex API (od 2010 do 2026), zagregowane w `data/trends.json`.*

## 1. Dorobek badawczy według krajów (OpenAlex, od 2020 do 2026)

Chiny (`CN`) i Stany Zjednoczone (`US`) tworzą wyraźną globalną czołówkę dwóch liderów, a za nimi plasują się Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Azja Wschodnia (`JP`, `KR`, `HK`, `SG`), Kanada, Indie i Australia.

| Pozycja | Kraj | Publikacje o humanoidach | Lokomocja (`T10879`) | Manipulacja (`T10653`) | VLA / AI | Zmapowane instytucje |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Chiny (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Stany Zjednoczone (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Wielka Brytania (`GB`) | 5,227 | 1,269 | 4,334 | b.d. | 32 |
| 4 | Niemcy (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japonia (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Korea Południowa (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologia mapowania afiliacji instytucjonalnych

Atlas mapuje **600 uniwersytetów i laboratoriów badawczych** z wykorzystaniem zweryfikowanych identyfikatorów OpenAlex ROR oraz współrzędnych WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Cały indeksowany katalog publikacji zawiera **2,959 zdeduplikowanych prac** (`31` wyselekcjonowanych prac przełomowych, `982` z OpenAlex, `1,946` z arXiv), przy czym **1,991 publikacji jest bezpośrednio powiązanych** ze zmapowanymi instytucjami.

## 3. Ewolucja paradygmatów (od 2018 do 2026)

1. **Sterowanie oparte na modelach (ZMP, MPC, WBC)** ustanowiło podstawy równowagi dynamicznej oraz dwunożnych platform sprzętowych.
2. **Uczenie przez wzmacnianie sim-to-real (RL)** odblokowało zwinną lokomocję czworonożną i dwunożną przy niskich kosztach (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Modele bazowe VLA (punkt zwrotny w 2023 roku)** napędziły **22.9x wzrost liczby publikacji** (z `2,285` do `52,413` prac/rok), ujednolicając wizję, język i ciągłe akcje robotów.
