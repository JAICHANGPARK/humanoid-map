# 09. Análisis profundo del ecosistema de robótica humanoide en China

> **Instantánea (`as_of_date`)**: `2026-12-30`  
> **Datos primarios**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Resumen ejecutivo: la tríada de investigación, BOM y producción en masa

Entre los 92 países rastreados en este atlas, **China (`CN`)** y **Estados Unidos (`US`)** conforman un claro duopolio global (`Tier 1 Leader`). China lidera a nivel mundial en **plataformas robóticas rastreadas (49), empresas nacionales de la cadena de suministro (29), instituciones mapeadas (107) y volumen de artículos sobre humanoides, locomoción y manipulación**. Estados Unidos lidera en **capital rastreado ($10.10B frente a $7.30B)**, **artículos de modelos fundacionales VLA (30,669 frente a 26,566)** y **repositorios de código abierto (114 frente a 88)**.

| Métrica principal (2020 a 2026) | China (CN) | EE. UU. (US) | Corea (KR) | Japón (JP) | Alemania (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Artículos sobre humanoides | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Artículos sobre locomoción | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Artículos sobre manipulación | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Artículos sobre VLA e IA encarnada | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Universidades y laboratorios mapeados | **107** | 103 | 13 | 31 | 21 |
| Plataformas robóticas rastreadas | **49** | 32 | 15 | 14 | 5 |
| OEM y desarrolladores rastreados | **33** | 26 | 13 | 14 | 5 |
| Empresas clave de la cadena BOM | **29** | 13 | 11 | 9 | 9 |
| Repositorios de código abierto | 88 | **114** | 5 | 4 | 7 |
| Políticas y normas | **9** | 7 | 5 | 3 | 2 |
| Rondas de financiación rastreadas | **34** | 29 | 8 | 4 | 4 |
| Financiación rastreada (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Cuatro clústeres regionales concentran el 88% de las 49 plataformas de China

![Cuatro clústeres regionales concentran el 88% de las 49 plataformas humanoides rastreadas en China](visuals/03_china_four_cluster_architecture.png)
*Fuentes: repositorio de Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), a fecha `2026-12-30`.*

| Clúster | Plataformas | Rol | Anclas e infraestructura pública | OEM y proveedores clave |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Producción en masa y valle de BOM | Fondo de IA y robótica de $1.4B, Plan de IA Encarnada de Shenzhen (2025 a 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pekín** (E-Town y Haidian) | 11 | Normas y spin-outs universitarios | X-Humanoid (Tiangong), Fondo de Robótica de Pekín de $1.4B, Medio Maratón y World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Disrupción de costos liderada por el mercado | Zhejiang University, Plan de Humanoides de Zhejiang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghái** (Zhangjiang) | 8 | Datos de entrenamiento heterogéneos y VLA | OpenLoong/Qinglong, campo de entrenamiento heterogéneo de 5,000 m² (~100 robots), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 a GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Polos emergentes** | 6 | Convergencia con EV y reductores | USTC (Hefei), HIT (Harbin), plan de EV de Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab y Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Las 15 principales universidades y laboratorios chinos (OpenAlex 2020 a 2026)

| Rango | Institución (OpenAlex ID) | Ciudad | Humanoide | Locomoción | Manipulación | VLA | Citas |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pekín | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghái | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pekín | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pekín | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pekín | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pekín | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghái | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pekín | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghái | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pekín | 264 | 129 | 864 | 869 | 983,676 |

## 4. Niveles de plataformas y cruces con OEM de vehículos eléctricos (49 plataformas chinas)

- **Distribución por etapa**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Factores de forma: 38 bípedos, 7 sobre ruedas, 4 cuadrúpedos.
- **Nivel 1: disruptores de volumen y precio**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, desplegado en NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Nivel 2: startups de IA encarnada**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Nivel 3: cruces desde OEM de vehículos eléctricos (EV)**: **XPeng IRON** (76 DOF, escisión de $900M con valoración de $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Nivel 4: plataformas estatales de referencia abierta**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghái, carga útil de 40 kg, código abierto).

## 5. Cadena de suministro vertical de BOM y desplome de costos (29 proveedores chinos)

![Los actuadores y las manos diestras representan el 73% de la BOM del hardware humanoide](visuals/01_humanoid_bom_cutaway.png)
*Fuentes: síntesis de la cadena de suministro de Global Humanoid Atlas (`data/supply_chain.json`, 29 proveedores chinos entre 91 a nivel mundial).*

China mantiene campeones nacionales Tier 1 y Tier 2 en cada capa de la BOM: reductores armónicos y RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), husillos de rodillos planetarios y actuadores lineales (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), motores sin núcleo y sin carcasa (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), manos diestras (**Inspire Robots**, **BrainCo**, **Linkerbot**), sensores táctiles y F/T (**PaXini**, **Keli**), LiDAR 3D y visión (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), silicio para robótica (**D-Robotics**, **Black Sesame**) y baterías (**CATL**, **EVE Energy**).

## 6. Principales repositorios chinos de IA encarnada de código abierto (88 rastreados)

Entre los repositorios clave vinculados directamente a hardware real y laboratorios destacan [`taichi`](https://github.com/taichi-dev/taichi) (28.5k estrellas), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) y [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Estructura de capital, normas nacionales de 2028 y geopolítica

- **Fondos de orientación estatal (~$2.94B, 40% de los $7.30B rastreados)**: Fondo de Robótica de Pekín ($1.4B), Fondo de IA y Robótica de Shenzhen ($1.4B), Fondo de IA Encarnada de Shanghái ($140M).
- **Megarrondas privadas y OPI (IPO)**: XPeng IRON ($900M / valoración de $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), además de OPI en HKEX para **UBTECH** (9880), **RoboSense** (2498) y **Dobot** (2432).
- **Normas y controles**: las Opiniones Rectoras del MIIT de 2023 dieron paso al **Sistema de Normas 2026 a 2028 (más de 100 normas nacionales bajo SAC/TC591)** que abarca modularidad, seguridad, divulgación de identidad de máquina e interruptores de desactivación del modo emocional, junto con controles de exportación específicos de 2026 sobre hardware de locomoción con patas.

## 8. Fuentes y licencias

Datos obtenidos de los archivos JSON del repositorio (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) y metadatos públicos de repositorios de GitHub. Consulta los avisos en `.licenses/` para conocer los términos de atribución.
