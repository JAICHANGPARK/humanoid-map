# Global Humanoid Map: Índice de Pesquisa (`docs/`)

> Aplicação web ao vivo: **https://jaichangpark.github.io/humanoid-map/**  
> Repositório: **https://github.com/JAICHANGPARK/humanoid-map**  
> Data do snapshot (`as_of_date`): `2026-12-30`

Este índice reúne todos os relatórios de pesquisa aprofundada, dicionários de dados e diagramas visuais que alimentam o Global Humanoid Atlas.

## 1. Relatórios de pesquisa

| # | Documento | Foco |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visão, arquitetura GeoJSON multicamadas, estratégia de i18n em 30 idiomas |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Rankings OpenAlex/arXiv por país e instituição, principais laboratórios, citações |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Hardware aberto, simulação/RL, WBC, VLA, conjuntos de dados, teleoperação |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Previsões de mercado, curva de custo da BOM, catálogo regional de robôs |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megarrodadas, M&A, IPOs, fundos estatais, capital transfronteiriço |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Estratégias nacionais e normas ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Canais de YouTube de OEMs/laboratórios, podcasts, newsletters, conferências |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taxonomia (humanoide, androide, cheetaroid) e glossário em 30 idiomas |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Esquemas JSON/GeoJSON, consultas OpenAlex/arXiv, licenças |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Análise aprofundada do ecossistema da China: 4 polos, 15 principais universidades, 49 robôs, 29 empresas de BOM |

## 2. Resumo dos conjuntos de dados validados (`data/`, `i18n/`)

| Camada | Quantidade | Arquivo de origem |
| :--- | ---: | :--- |
| Países (indicadores macro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Plataformas humanoides e quadrúpedes | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Empresas da cadeia de suprimentos de hardware | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universidades e laboratórios (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Artigos científicos (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Tendências anuais de publicação (2010 a 2026) | 17 | `data/trends.json` |
| Repositórios de código aberto | 286 | `data/opensource.json` |
| Investimentos, M&A, IPOs, fundos estatais | 101 | `data/investments.json` |
| Políticas e normas ISO | 62 | `data/policies.json` |
| Artigos de notícias globais (en/ko/ja/de) | 564 | `data/news.json` |
| Redes sociais, YouTube e polos de conferências | 107 | `data/media_channels.json` |
| Termos do glossário de robótica | 82 | `data/glossary.json` |
| Localidades de UI suportadas (incl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Feições pontuais GeoJSON combinadas | 1,377 | `data/geo/global_all_layers.geojson` |

Total de registros estruturados validados: **5,106** (`python3 scripts/validate_data.py`, 0 erros).
