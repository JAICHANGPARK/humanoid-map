# 08. Datadictionaire, oogstzoekopdrachten en localematrix voor 30 talen

> Peildatum (`as_of_date`): `2026-12-30` | Formeel JSON-schema: `../data/schema/data-schema.json`

## 1. Coördinatenstelsel & dataconventies

- **Standaard JSON (`data/*.json`)**: Expliciete numerieke velden `lat` (`-90..90`) en `lng` (`-180..180`), WGS84-datum
- **GeoJSON (`data/geo/*.geojson`)**: Strikte RFC 7946-volgorde: `geometry.coordinates` is altijd **`[lng, lat]`**
- **Landcodes**: ISO 3166-1 alpha-2 in hoofdletters voor **92 landen** in `countries.json` (0 waarschuwingen voor referentiële integriteit)
- **Bronvermeldingen en schattingen**: Elk markt-, investerings- en beleidsrecord bevat `source_url` of `sources[]`, waarbij voorwaardelijke doelstellingen en geschatte prijzen expliciet zijn gelabeld

## 2. Velddictionaire per collectie

| Bestand | Sleutel- / Verplichte velden | Opmerkingen |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automatisch geaggregeerd door `build_research_datasets.py` uit strikte 5-sporen OpenAlex-tellingen en andere collecties (92 landen) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batch-opzoeking via de OpenAlex `institutions` API (600 instellingen) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 werken in totaal |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 strikte jaarlijkse OpenAlex-tellingen over 5 sporen (humanoid, vla, locomotion, manipulation, robotics) plus zoekopdracht-metadata |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platformen (`commercial`, `pilot`, `rd`, `historical`), 47 geverifieerde productfoto's |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 wereldwijde leveranciers van actuatoren, halfgeleiders en sensoren |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 via GitHub GraphQL geverifieerde repository's (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 deals; niet-openbaar gemaakte bedragen (bijv. bij IPO-aanvragen) blijven `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 vermeldingen verdeeld over `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikelen, 195 uitgevers, 256 geverifieerde artikel-/robotafbeeldingen (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` voor conferenties) | 107 YouTube-kanalen, labportalen, tijdschriften, podcasts, nieuwsbrieven, community's en conferenties |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termen die ISO-normen scheiden van regionale/afstammingstermen (`cheetaroid`) |

## 3. Oogstpipelines voor OpenAlex, arXiv & GitHub

Reproduceerbare scripts:
- `scripts/refresh_papers.py` (jaarlijkse OpenAlex-trends, tellingen per land/instelling, 16 onderwerppagina's, 500+ instellingen, plus 12 arXiv `cs.RO`-zoekopdrachten)
- `scripts/harvest_github_repos.py` (16 GitHub Search API-zoekopdrachten + GraphQL-batchverrijking voor sterren, forks en locaties)
- `scripts/expand_curated_datasets.py` (idempotente uitbreiding voor landen, robots, toeleveringsketen, investeringen, beleid, media en woordenlijst)
- `scripts/build_research_datasets.py` (regenereert alle JSON- en GeoJSON-lagen)

### OpenAlex-onderwerp-ID's
- `T10879`: Robotlocomotie en -besturing
- `T10653`: Robotmanipulatie en -leren
- `T10709`: Sociale robotinteractie en HRI

### Belangrijkste API-zoekopdrachten (strikte scheiding van 5 sporen)
- Volledige telaggregatie per land, instelling en jaar (exclusief terloopse vermeldingen):
  - **Humanoïde (strikt)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (strikt)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotie**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulatie**: `topics.id:T10653,publication_year:2020-2026`
  - **Algemene robotica (benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Zoekopdrachten voor meest geciteerde papers:
  - `"humanoid robot"` (2021-2026, top 50 op citaties)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 op citaties)
  - `"vision language action robot manipulation"` (2023-2026, top 40 op citaties)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licenties & voorwaarden
- **OpenAlex**: https://help.openalex.org/ (CC0-metadata; individuele gekoppelde volledige teksten vallen onder uitgevers-/auteurslicenties).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minimale beleefdheidsvertraging van 3 seconden; controleer de licentie per preprint).

## 4. Localematrix voor 30 talen (`i18n/locales.json`)

| # | Code | Engelse naam | Eigen naam | Schrift | Richting | Terugval |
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
