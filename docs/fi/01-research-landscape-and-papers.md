# 01. Globaali tutkimuskenttä ja tieteellisten julkaisujen kartoitus

> Lähteet: [OpenAlex API](https://help.openalex.org/) (CC0) ja [arXiv API](https://info.arxiv.org/help/api/index.html). Tilannekuvapäivä: `2026-12-30`.

![VLA- ja manipulaatiotutkimus ajoi julkaisujen 23x kasvuun vuosina 2010-2026](visuals/02_research_surge_small_multiples.png)
*Lähteet: OpenAlex API -rajapinnan vuosittain indeksoidut teokset (2010-2026), koottuna tiedostossa `data/trends.json`.*

## 1. Maakohtainen tutkimustuotanto (OpenAlex, 2020-2026)

Kiina (`CN`) ja Yhdysvallat (`US`) muodostavat selkeän globaalin kärkikaksikon, ja niitä seuraavat Eurooppa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Itä-Aasia (`JP`, `KR`, `HK`, `SG`), Kanada, Intia ja Australia.

| Sija | Maa | Humanoidiartikkelit | Liikkuminen (`T10879`) | Manipulaatio (`T10653`) | VLA / AI | Kartoitetut instituutiot |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Kiina (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Yhdysvallat (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Yhdistynyt kuningaskunta (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Saksa (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japani (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Etelä-Korea (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Instituutioiden affiliaatioiden kartoitusmenetelmä

Atlas kartoittaa **600 yliopistoa ja tutkimuslaboratoriota** käyttäen varmennettuja OpenAlex ROR -tunnisteita ja WGS84-koordinaatteja (`data/institutions.json`, `data/geo/institutions.geojson`). Indeksoitu artikkelikatalogi sisältää yhteensä **2,959 kaksoiskappaleetonta teosta** (`31` kuratoitua merkkipaalua, `982` OpenAlex, `1,946` arXiv), joista **1,991 artikkelia on linkitetty suoraan** kartoitettuihin instituutioihin.

## 3. Paradigman kehitys (2018-2026)

1. **Mallipohjainen säätö (ZMP, MPC, WBC)** loi dynaamisen tasapainon ja kaksijalkaisen laitteiston perustason.
2. **Sim-to-real RL** mahdollisti ketterän nelijalkaisen ja kaksijalkaisen liikkumisen alhaisin kustannuksin (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA-perustamallit (2023 käännekohta)** ajoivat **22.9x julkaisumäärän kasvuun** (tasolta `2,285` tasolle `52,413` teosta/vuosi) yhdistäen näön, kielen ja jatkuvat robottitoiminnot.
