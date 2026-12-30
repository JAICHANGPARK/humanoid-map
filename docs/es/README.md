# Global Humanoid Map: Índice de investigación (`docs/`)

> Aplicación web en vivo: **https://jaichangpark.github.io/humanoid-map/**  
> Repositorio: **https://github.com/JAICHANGPARK/humanoid-map**  
> Fecha de corte (`as_of_date`): `2026-12-30`

Este índice abarca todos los informes de investigación profunda, diccionarios de datos y diagramas visuales que impulsan el Atlas Global de Humanoides.

## 1. Informes de investigación

| # | Documento | Enfoque |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visión, arquitectura GeoJSON multicapa, estrategia i18n en 30 idiomas |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Rankings de países e instituciones en OpenAlex/arXiv, principales laboratorios, citas |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Hardware abierto, simulación/RL, WBC, VLA, conjuntos de datos, teleoperación |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Pronósticos de mercado, curva de costos de BOM, catálogo regional de robots |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarrondas, fusiones y adquisiciones (M&A), OPI (IPO), fondos estatales, capital transfronterizo |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Estrategias nacionales y normas ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Canales de YouTube de OEM/laboratorios, pódcasts, boletines, conferencias |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomía (humanoide, androide, cheetaroid) y glosario en 30 idiomas |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Esquemas JSON/GeoJSON, consultas OpenAlex/arXiv, licencias |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Análisis profundo del ecosistema de China: 4 clústeres, 15 principales universidades, 49 robots, 29 empresas de BOM |

## 2. Resumen de conjuntos de datos validados (`data/`, `i18n/`)

| Capa | Cantidad | Archivo fuente |
| :--- | ---: | :--- |
| Países (indicadores macro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Plataformas humanoides y cuadrúpedas | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Empresas de la cadena de suministro de hardware | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universidades y laboratorios (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Artículos de investigación (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Tendencias anuales de publicación (2010 a 2026) | 17 | `data/trends.json` |
| Repositorios de código abierto | 286 | `data/opensource.json` |
| Inversiones, M&A, OPI, fondos estatales | 101 | `data/investments.json` |
| Políticas y normas ISO | 62 | `data/policies.json` |
| Artículos de noticias globales (en/ko/ja/de) | 564 | `data/news.json` |
| Centros sociales, de YouTube y conferencias | 107 | `data/media_channels.json` |
| Términos del glosario de robótica | 82 | `data/glossary.json` |
| Configuraciones regionales de UI admitidas (incl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Entidades puntuales GeoJSON combinadas | 1,377 | `data/geo/global_all_layers.geojson` |

Total de registros estructurados validados: **5,106** (`python3 scripts/validate_data.py`, 0 errores).
