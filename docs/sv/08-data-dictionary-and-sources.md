# 08. Dataordbok, insamlingsfrågor och språkmatris för 30 språk

> Statusdatum (`as_of_date`): `2026-12-30` | Formellt JSON-schema: `../data/schema/data-schema.json`

## 1. Koordinatsystem och datakonventioner

- **Standard-JSON (`data/*.json`)**: Explicita numeriska fält `lat` (`-90..90`) och `lng` (`-180..180`), datumet WGS84
- **GeoJSON (`data/geo/*.geojson`)**: Strikt ordning enligt RFC 7946: `geometry.coordinates` är alltid **`[lng, lat]`**
- **Landskoder**: Versal ISO 3166-1 alpha-2 som täcker **92 länder** i `countries.json` (0 varningar för referentiell integritet)
- **Källhänvisningar och uppskattningar**: Varje marknads-, investerings- och policypost innehåller `source_url` eller `sources[]`, med villkorade mål och uppskattade priser explicit märkta

## 2. Fältordbok för datamängder

| Fil | Nyckel / Obligatoriska fält | Anmärkningar |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automatiskt aggregerad av `build_research_datasets.py` från strikta 5-spårs OpenAlex-antal och andra samlingar (92 länder) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batchuppslagning från OpenAlex `institutions`-API (600 institutioner) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 verk totalt |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Strikta årliga OpenAlex-antal för 2010-2026 över 5 spår (humanoid, vla, locomotion, manipulation, robotics) samt frågemetadata |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plattformar (`commercial`, `pilot`, `rd`, `historical`), 47 verifierade produktfoton |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globala leverantörer av aktuatorer, halvledare och sensorer |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repositorier verifierade via GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 affärer; ej offentliggjorda belopp (t.ex. börsintroduktionsansökningar) förblir `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 poster inom `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artiklar, 195 utgivare, 256 verifierade artikel-/robotbilder (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` för konferenser) | 107 YouTube-kanaler, labbportaler, tidskrifter, poddar, nyhetsbrev, gemenskaper och konferenser |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termer som skiljer ISO-standarder från regionala/linjebaserade termer (`cheetaroid`) |

## 3. Insamlingsflöden för OpenAlex, arXiv och GitHub

Reproducerbara skript:
- `scripts/refresh_papers.py` (årliga trender från OpenAlex, antal per land/institution, 16 ämnessidor, 500+ institutioner samt 12 arXiv `cs.RO`-frågor)
- `scripts/harvest_github_repos.py` (16 frågor mot GitHub Search API + batchberikning via GraphQL för stjärnor, förgreningar och platser)
- `scripts/expand_curated_datasets.py` (idempotent utökning för länder, robotar, försörjningskedja, investeringar, policyer, media och ordlista)
- `scripts/build_research_datasets.py` (återskapar alla JSON- och GeoJSON-lager)

### Ämnes-ID:n i OpenAlex
- `T10879`: Robotisk lokomotion och reglering
- `T10653`: Robotmanipulation och inlärning
- `T10709`: Social robotinteraktion och HRI

### Viktiga API-frågor (strikt 5-spårsuppdelning)
- Fullräknande aggregering per land, institution och år (exklusive förbigående omnämnanden):
  - **Humanoid (strikt)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (strikt)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **Allmän robotik (riktmärke)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Frågor för mest citerade artiklar:
  - `"humanoid robot"` (2021-2026, topp 50 efter citeringar)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, topp 50 efter citeringar)
  - `"vision language action robot manipulation"` (2023-2026, topp 40 efter citeringar)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licenser och villkor
- **OpenAlex**: https://help.openalex.org/ (CC0-metadata; enskilda länkade fulltexter omfattas av utgivarens/författarens licenser).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minst 3 sekunders artighetsfördröjning; verifiera licens per preprint).

## 4. Språkmatris för 30 språk (`i18n/locales.json`)

| # | Kod | Engelskt namn | Inhemskt namn | Skrift | Riktn. | Reserv |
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
