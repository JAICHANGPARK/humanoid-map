# 01. Panorama Global de Pesquisa e Mapeamento de Artigos

> Fontes: [OpenAlex API](https://help.openalex.org/) (CC0) e [arXiv API](https://info.arxiv.org/help/api/index.html). Data do snapshot: `2026-12-30`.

![A pesquisa em VLA e manipulação impulsionou um aumento de 23x nas publicações de 2010 a 2026](visuals/02_research_surge_small_multiples.png)
*Fontes: trabalhos anuais indexados na OpenAlex API (2010 a 2026), agregados em `data/trends.json`.*

## 1. Produção científica por país (OpenAlex, 2020 a 2026)

A China (`CN`) e os Estados Unidos (`US`) formam claramente os dois líderes globais, seguidos pela Europa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Ásia Oriental (`JP`, `KR`, `HK`, `SG`), Canadá, Índia e Austrália.

| Posição | País | Artigos sobre humanoides | Locomoção (`T10879`) | Manipulação (`T10653`) | VLA / IA | Instituições mapeadas |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Estados Unidos (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Reino Unido (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Alemanha (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japão (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Coreia do Sul (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologia de mapeamento de afiliações institucionais

O atlas mapeia **600 universidades e laboratórios de pesquisa** usando identificadores ROR verificados do OpenAlex e coordenadas WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). O catálogo total de artigos indexados contém **2,959 trabalhos sem duplicatas** (`31` marcos selecionados, `982` do OpenAlex, `1,946` do arXiv), com **1,991 artigos vinculados diretamente** às instituições mapeadas.

## 3. Evolução dos paradigmas (2018 a 2026)

1. **Controle baseado em modelos (ZMP, MPC, WBC)** estabeleceu o equilíbrio dinâmico e as referências de hardware bípede.
2. **RL sim-to-real** viabilizou a locomoção ágil de quadrúpedes e bípedes a baixo custo (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Modelos de fundação VLA (inflexão de 2023)** impulsionaram um **aumento de 22.9x nas publicações** (`2,285` para `52,413` trabalhos/ano), unificando visão, linguagem e ações contínuas de robôs.
