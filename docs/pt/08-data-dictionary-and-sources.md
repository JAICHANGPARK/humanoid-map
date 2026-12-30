# 08. Dicionário de Dados, Consultas de Coleta e Matriz de Localidades em 30 Idiomas

> Data de referência (`as_of_date`): `2026-12-30` | Esquema JSON formal: `../data/schema/data-schema.json`

## 1. Sistema de Coordenadas e Convenções de Dados

- **JSON padrão (`data/*.json`)**: campos numéricos explícitos `lat` (`-90..90`) e `lng` (`-180..180`), datum WGS84
- **GeoJSON (`data/geo/*.geojson`)**: ordenação estrita RFC 7946: `geometry.coordinates` é sempre **`[lng, lat]`**
- **Códigos de país**: ISO 3166-1 alfa-2 em maiúsculas cobrindo **92 países** em `countries.json` (0 avisos de integridade referencial)
- **Citações e estimativas**: todo registro de mercado, investimento e política inclui `source_url` ou `sources[]`, com metas condicionais e preços estimados explicitamente rotulados

## 2. Dicionário de Campos das Coleções

| Arquivo | Chave / Campos Obrigatórios | Notas |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Agregado automaticamente por `build_research_datasets.py` a partir das contagens estritas em 5 trilhas do OpenAlex e de outras coleções (92 países) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Consulta em lote via API `institutions` do OpenAlex (600 instituições) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 trabalhos no total |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Contagens anuais estritas do OpenAlex de 2010-2026 em 5 trilhas (humanoid, vla, locomotion, manipulation, robotics) mais metadados de consulta |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plataformas (`commercial`, `pilot`, `rd`, `historical`), 47 fotos de produto verificadas |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 fornecedores globais de atuadores, semicondutores e sensores |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repositórios verificados via GraphQL do GitHub (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 operações; valores não divulgados (ex.: registros de IPO) permanecem como `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 registros entre `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artigos, 195 veículos de imprensa, 256 imagens verificadas de artigos/robôs (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` para conferências) | 107 canais do YouTube, portais de laboratórios, periódicos, podcasts, newsletters, comunidades e conferências |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termos separando normas ISO de termos regionais/de linhagem (`cheetaroid`) |

## 3. Pipelines de Coleta OpenAlex, arXiv e GitHub

Scripts reproduzíveis:
- `scripts/refresh_papers.py` (tendências anuais do OpenAlex, contagens por país/instituição, 16 páginas de tópicos, 500+ instituições, além de 12 consultas arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 consultas à Search API do GitHub + enriquecimento em lote via GraphQL para estrelas, forks e localizações)
- `scripts/expand_curated_datasets.py` (expansão idempotente para países, robôs, cadeia de suprimentos, investimentos, políticas, mídia e glossário)
- `scripts/build_research_datasets.py` (regenera todas as camadas JSON e GeoJSON)

### IDs de Tópicos do OpenAlex
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### Principais Consultas de API (Separação Estrita em 5 Trilhas)
- Agregação por contagem completa por país, instituição e ano (excluindo menções passageiras):
  - **Humanoide (Estrito)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Estrito)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomoção**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulação**: `topics.id:T10653,publication_year:2020-2026`
  - **Robótica Geral (Referência)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Consultas dos artigos mais citados:
  - `"humanoid robot"` (2021-2026, top 50 por citações)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 por citações)
  - `"vision language action robot manipulation"` (2023-2026, top 40 por citações)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licenciamento e Termos
- **OpenAlex**: https://help.openalex.org/ (metadados CC0; textos completos vinculados individualmente mantêm as licenças dos editores/autores).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (atraso mínimo de cortesia de 3 segundos; verifique a licença de cada preprint).

## 4. Matriz de Localidades em 30 Idiomas (`i18n/locales.json`)

| # | Código | Nome em Inglês | Nome Nativo | Escrita | Dir | Fallback |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Inglês | English | Latn | LTR | `en` |
| 2 | `ko` | Coreano | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Chinês (Simplificado) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Chinês (Tradicional) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japonês | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Alemão | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Francês | Français | Latn | LTR | `en` |
| 8 | `es` | Espanhol | Español | Latn | LTR | `en` |
| 9 | `pt` | Português | Português | Latn | LTR | `en` |
| 10 | `it` | Italiano | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Holandês | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Sueco | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norueguês | Norsk | Latn | LTR | `en` |
| 14 | `da` | Dinamarquês | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finlandês | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polonês | Polski | Latn | LTR | `en` |
| 17 | `cs` | Tcheco | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russo | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ucraniano | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Turco | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Árabe | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebraico | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persa | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengali | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamita | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Tailandês | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonésio | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malaio | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipino | Filipino | Latn | LTR | `en` |
