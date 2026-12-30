# 08. Diccionario de datos, consultas de recolección y matriz de 30 configuraciones regionales

> Fecha de corte (`as_of_date`): `2026-12-30` | Esquema JSON formal: `../data/schema/data-schema.json`

## 1. Sistema de coordenadas y convenciones de datos

- **JSON estándar (`data/*.json`)**: campos numéricos explícitos `lat` (`-90..90`) y `lng` (`-180..180`), datum WGS84
- **GeoJSON (`data/geo/*.geojson`)**: orden estricto RFC 7946: `geometry.coordinates` es siempre **`[lng, lat]`**
- **Códigos de país**: ISO 3166-1 alfa-2 en mayúsculas que cubren **92 países** en `countries.json` (0 advertencias de integridad referencial)
- **Citas y estimaciones**: cada registro de mercado, inversión y política incluye `source_url` o `sources[]`, con los objetivos condicionales y precios estimados etiquetados explícitamente

## 2. Diccionario de campos por colección

| Archivo | Clave / Campos obligatorios | Notas |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Agregado automáticamente por `build_research_datasets.py` a partir de conteos estrictos en 5 líneas de OpenAlex y otras colecciones (92 países) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Consulta por lotes desde la API `institutions` de OpenAlex (600 instituciones) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 trabajos en total |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Conteos anuales estrictos de OpenAlex de 2010-2026 en 5 líneas (humanoid, vla, locomotion, manipulation, robotics) más metadatos de consulta |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plataformas (`commercial`, `pilot`, `rd`, `historical`), 47 fotos de producto verificadas |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 proveedores globales de actuadores, semiconductores y sensores |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repositorios verificados con GraphQL de GitHub (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 operaciones; los montos no divulgados (p. ej., presentaciones de OPI) permanecen en `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 entradas entre `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artículos, 195 editoriales, 256 imágenes de artículos/robots verificadas (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` para conferencias) | 107 canales de YouTube, portales de laboratorios, revistas, pódcasts, boletines, comunidades y conferencias |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 términos que separan las normas ISO de los términos regionales/de linaje (`cheetaroid`) |

## 3. Flujos de recolección en OpenAlex, arXiv y GitHub

Scripts reproducibles:
- `scripts/refresh_papers.py` (tendencias anuales de OpenAlex, conteos por país/institución, 16 páginas de temas, más de 500 instituciones, además de 12 consultas `cs.RO` en arXiv)
- `scripts/harvest_github_repos.py` (16 consultas a la API de búsqueda de GitHub + enriquecimiento por lotes con GraphQL para estrellas, bifurcaciones y ubicaciones)
- `scripts/expand_curated_datasets.py` (expansión idempotente para países, robots, cadena de suministro, inversiones, políticas, medios y glosario)
- `scripts/build_research_datasets.py` (regenera todas las capas JSON y GeoJSON)

### IDs de temas en OpenAlex
- `T10879`: Locomoción y control robótico
- `T10653`: Manipulación y aprendizaje robótico
- `T10709`: Interacción social con robots e HRI

### Consultas clave a la API (separación estricta en 5 líneas)
- Agregación por conteo completo por país, institución y año (excluyendo menciones incidentales):
  - **Humanoide (estricto)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (estricto)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomoción**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulación**: `topics.id:T10653,publication_year:2020-2026`
  - **Robótica general (referencia)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Consultas de artículos más citados:
  - `"humanoid robot"` (2021-2026, top 50 por citas)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 por citas)
  - `"vision language action robot manipulation"` (2023-2026, top 40 por citas)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licencias y términos
- **OpenAlex**: https://help.openalex.org/ (metadatos CC0; los textos completos enlazados individualmente conservan las licencias de sus editores o autores).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (retardo mínimo de cortesía de 3 segundos; verificar la licencia de cada prepublicación).

## 4. Matriz de 30 configuraciones regionales (`i18n/locales.json`)

| # | Código | Nombre en inglés | Nombre nativo | Escritura | Dir | Respaldo |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | English | English | Latn | LTR | `en` |
| 2 | `ko` | Korean | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Chinese (Simplified) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Chinese (Traditional) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japanese | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | German | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | French | Français | Latn | LTR | `en` |
| 8 | `es` | Spanish | Español | Latn | LTR | `en` |
| 9 | `pt` | Portuguese | Português | Latn | LTR | `en` |
| 10 | `it` | Italian | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Dutch | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Swedish | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norwegian | Norsk | Latn | LTR | `en` |
| 14 | `da` | Danish | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finnish | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polish | Polski | Latn | LTR | `en` |
| 17 | `cs` | Czech | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russian | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukrainian | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Turkish | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabic | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebrew | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persian | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengali | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamese | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Thai | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonesian | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malay | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipino | Filipino | Latn | LTR | `en` |
