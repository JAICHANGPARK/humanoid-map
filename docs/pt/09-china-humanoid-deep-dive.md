# 09. Análise Aprofundada do Ecossistema de Robótica Humanoide da China

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Dados primários**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Sumário executivo: a tríade pesquisa, BOM e produção em massa

Entre todos os 92 países monitorados neste atlas, a **China (`CN`)** e os **Estados Unidos (`US`)** formam um claro duopólio global (`Tier 1 Leader`). A China lidera mundialmente em **plataformas de robôs monitoradas (49), empresas domésticas da cadeia de suprimentos (29), instituições mapeadas (107) e volume de artigos sobre humanoides, locomoção e manipulação**. Os Estados Unidos lideram em **capital monitorado ($10.10B vs $7.30B)**, **artigos sobre modelos de fundação VLA (30,669 vs 26,566)** e **repositórios de código aberto (114 vs 88)**.

| Métrica principal (2020 a 2026) | China (CN) | EUA (US) | Coreia (KR) | Japão (JP) | Alemanha (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Artigos sobre humanoides | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Artigos sobre locomoção | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Artigos sobre manipulação | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Artigos sobre VLA e IA incorporada | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Universidades e laboratórios mapeados | **107** | 103 | 13 | 31 | 21 |
| Plataformas de robôs monitoradas | **49** | 32 | 15 | 14 | 5 |
| OEMs e desenvolvedores monitorados | **33** | 26 | 13 | 14 | 5 |
| Empresas centrais de cadeia de BOM | **29** | 13 | 11 | 9 | 9 |
| Repositórios de código aberto | 88 | **114** | 5 | 4 | 7 |
| Políticas e normas | **9** | 7 | 5 | 3 | 2 |
| Rodadas de financiamento monitoradas | **34** | 29 | 8 | 4 | 4 |
| Financiamento monitorado (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Quatro polos regionais concentram 88% das 49 plataformas da China

![Quatro polos regionais concentram 88% das 49 plataformas humanoides monitoradas da China](visuals/03_china_four_cluster_architecture.png)
*Fontes: repositório do Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), em 2026-12-30.*

| Polo | Plataformas | Papel | Âncoras e infraestrutura pública | Principais OEMs e fornecedores |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Produção em massa e vale da BOM | Fundo de IA e robótica de $1.4B, Plano de IA Incorporada de Shenzhen (2025 a 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pequim** (E-Town e Haidian) | 11 | Normas e spin-offs universitários | X-Humanoid (Tiangong), Fundo de Robótica de Pequim de $1.4B, Meia Maratona e World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Disrupção de custos orientada ao mercado | Zhejiang University, Plano de Humanoides de Zhejiang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Xangai** (Zhangjiang) | 8 | Dados de treinamento heterogêneos e VLA | OpenLoong/Qinglong, campo de treinamento heterogêneo de 5,000 m² (~100 robôs), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 a GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Polos emergentes** | 6 | Convergência com VEs e redutores | USTC (Hefei), HIT (Harbin), plano de VEs de Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab e Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. As 15 principais universidades e laboratórios chineses (OpenAlex 2020 a 2026)

| Posição | Instituição (OpenAlex ID) | Cidade | Humanoide | Locomoção | Manipulação | VLA | Citações |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pequim | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Xangai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pequim | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pequim | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pequim | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pequim | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Xangai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pequim | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Xangai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pequim | 264 | 129 | 864 | 869 | 983,676 |

## 4. Níveis de plataformas e convergência com montadoras de VEs (49 plataformas chinesas)

- **Distribuição por estágio**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Fatores de forma: 38 bípedes, 7 sobre rodas, 4 quadrúpedes.
- **Disruptores de volume e preço Tier 1**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, implantado na NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Startups de IA incorporada Tier 2**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Convergências com montadoras de VEs Tier 3**: **XPeng IRON** (76 DOF, spin-off de $900M com avaliação de $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Plataformas abertas estatais de referência Tier 4**: **Tiangong / Tiangong Ultra** (Pequim X-Humanoid), **Qinglong / OpenLoong** (Xangai, carga útil de 40 kg, código aberto).

## 5. Cadeia de suprimentos vertical de BOM e colapso de custos (29 fornecedores chineses)

![Atuadores e mãos hábeis representam 73% da BOM de hardware de um humanoide](visuals/01_humanoid_bom_cutaway.png)
*Fontes: síntese da cadeia de suprimentos do Global Humanoid Atlas (`data/supply_chain.json`, 29 fornecedores chineses entre 91 no mundo).*

A China mantém campeões domésticos Tier 1 e Tier 2 em todas as camadas da BOM: redutores harmônicos e RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), fusos de rolos planetários e atuadores lineares (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), motores coreless/frameless (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), mãos hábeis (**Inspire Robots**, **BrainCo**, **Linkerbot**), sensores táteis e F/T (**PaXini**, **Keli**), LiDAR 3D e visão (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), silício para robótica (**D-Robotics**, **Black Sesame**) e baterias (**CATL**, **EVE Energy**).

## 6. Principais repositórios chineses de código aberto em IA incorporada (88 monitorados)

Os principais repositórios vinculados diretamente a hardware real e laboratórios incluem [`taichi`](https://github.com/taichi-dev/taichi) (28.5k estrelas), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) e [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Estrutura de capital, normas nacionais de 2028 e geopolítica

- **Fundos estatais de fomento (~$2.94B, 40% dos $7.30B monitorados)**: Fundo de Robótica de Pequim ($1.4B), Fundo de IA e Robótica de Shenzhen ($1.4B), Fundo de IA Incorporada de Xangai ($140M).
- **Megarrodadas privadas e IPOs**: XPeng IRON ($900M / avaliação de $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), além de IPOs na HKEX para **UBTECH** (9880), **RoboSense** (2498) e **Dobot** (2432).
- **Normas e controles**: as Diretrizes Orientadoras do MIIT de 2023 evoluíram para o **Sistema de Normas de 2026 a 2028 (100+ normas nacionais sob o SAC/TC591)** abrangendo modularidade, segurança, divulgação de identidade de máquina e interruptores de desativação de modo emocional, juntamente com controles de exportação direcionados de 2026 sobre hardware de locomoção com pernas.

## 8. Fontes e licenças

Dados obtidos dos arquivos JSON do repositório (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) e metadados de repositórios públicos do GitHub. Consulte os avisos em `.licenses/` para os termos de atribuição.
