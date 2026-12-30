# 01. Globalt forskningslandskap og artikkelkartlegging

> Kilder: [OpenAlex API](https://help.openalex.org/) (CC0) og [arXiv API](https://info.arxiv.org/help/api/index.html). Øyeblikksdato: `2026-12-30`.

![VLA- og manipulasjonsforskning drev en 23x økning i publikasjoner fra 2010 til 2026](visuals/02_research_surge_small_multiples.png)
*Kilder: Årlige OpenAlex API-indekserte arbeider (2010 til 2026), aggregert i `data/trends.json`.*

## 1. Forskningsproduksjon per land (OpenAlex, 2020 til 2026)

Kina (`CN`) og USA (`US`) utgjør den klare globale toppen på to, fulgt av Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Øst-Asia (`JP`, `KR`, `HK`, `SG`), Canada, India og Australia.

| Rangering | Land | Humanoid-artikler | Lokomosjon (`T10879`) | Manipulasjon (`T10653`) | VLA / AI | Kartlagte institusjoner |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Kina (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | USA (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Storbritannia (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Tyskland (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japan (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Sør-Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodikk for kartlegging av institusjonstilknytning

Atlaset kartlegger **600 universiteter og forskningslaboratorier** ved bruk av verifiserte OpenAlex ROR-identifikatorer og WGS84-koordinater (`data/institutions.json`, `data/geo/institutions.geojson`). Den totale indekserte artikkelkatalogen inneholder **2,959 dedupliserte arbeider** (`31` kuraterte landemerker, `982` OpenAlex, `1,946` arXiv) med **1,991 artikler koblet direkte** til kartlagte institusjoner.

## 3. Paradigmeutvikling (2018 til 2026)

1. **Modellbasert kontroll (ZMP, MPC, WBC)** etablerte dynamisk balanse og grunnlinjer for tobeint maskinvare.
2. **Sim-to-real RL** muliggjorde smidig firbeint og tobeint lokomosjon til lav kostnad (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-grunnmodeller (vendepunkt i 2023)** drev en **22.9x publikasjonsøkning** (`2,285` til `52,413` arbeider/år) som forener syn, språk og kontinuerlige robothandlinger.
