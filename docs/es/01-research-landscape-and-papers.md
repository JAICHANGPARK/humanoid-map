# 01. Panorama global de investigación y mapeo de artículos

> Fuentes: [OpenAlex API](https://help.openalex.org/) (CC0) y [arXiv API](https://info.arxiv.org/help/api/index.html). Fecha de corte: `2026-12-30`.

![La investigación en VLA y manipulación impulsó un aumento de 23x en publicaciones de 2010 a 2026](visuals/02_research_surge_small_multiples.png)
*Fuentes: trabajos anuales indexados en la API de OpenAlex (2010 a 2026), agregados en `data/trends.json`.*

## 1. Producción científica por país (OpenAlex, 2020 a 2026)

China (`CN`) y Estados Unidos (`US`) conforman claramente los dos primeros lugares a nivel mundial, seguidos por Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Asia Oriental (`JP`, `KR`, `HK`, `SG`), Canadá, India y Australia.

| Rango | País | Artículos sobre humanoides | Locomoción (`T10879`) | Manipulación (`T10653`) | VLA / IA | Instituciones mapeadas |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Estados Unidos (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Reino Unido (`GB`) | 5,227 | 1,269 | 4,334 | n/d | 32 |
| 4 | Alemania (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japón (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Corea del Sur (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodología de mapeo de afiliaciones institucionales

El atlas mapea **600 universidades y laboratorios de investigación** utilizando identificadores ROR verificados de OpenAlex y coordenadas WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). El catálogo total de artículos indexados contiene **2,959 trabajos deduplicados** (`31` hitos seleccionados, `982` de OpenAlex, `1,946` de arXiv) con **1,991 artículos vinculados directamente** a instituciones mapeadas.

## 3. Evolución de paradigmas (2018 a 2026)

1. **Control basado en modelos (ZMP, MPC, WBC)** estableció las líneas base de equilibrio dinámico y hardware bípedo.
2. **RL sim-to-real** habilitó la locomoción ágil en cuadrúpedos y bípedos a bajo costo (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Modelos fundacionales VLA (punto de inflexión en 2023)** impulsaron un **aumento de 22.9x en publicaciones** (`2,285` a `52,413` trabajos/año) al unificar visión, lenguaje y acciones robóticas continuas.
