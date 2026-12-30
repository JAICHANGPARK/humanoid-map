# 08. Dictionnaire de données, requêtes de collecte et matrice des 30 langues

> Date de référence (`as_of_date`) : `2026-12-30` | Schéma JSON formel : `../data/schema/data-schema.json`

## 1. Système de coordonnées et conventions de données

- **JSON standard (`data/*.json`)** : champs numériques explicites `lat` (`-90..90`) et `lng` (`-180..180`), référentiel WGS84
- **GeoJSON (`data/geo/*.geojson`)** : ordre strict conforme à la RFC 7946 : `geometry.coordinates` est toujours **`[lng, lat]`**
- **Codes pays** : ISO 3166-1 alpha-2 en majuscules couvrant **92 pays** dans `countries.json` (0 avertissement d'intégrité référentielle)
- **Citations et estimations** : chaque enregistrement de marché, d'investissement et de politique inclut `source_url` ou `sources[]`, avec les objectifs conditionnels et les prix estimés explicitement étiquetés

## 2. Dictionnaire des champs par collection

| Fichier | Clé / Champs requis | Notes |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Auto-agrégé par `build_research_datasets.py` à partir des comptages OpenAlex stricts sur 5 axes et d'autres collections (92 pays) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Requête par lots depuis l'API `institutions` d'OpenAlex (600 institutions) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source` : `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946) : 2,959 travaux au total |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Comptages annuels OpenAlex stricts 2010-2026 sur 5 axes (humanoid, vla, locomotion, manipulation, robotics) plus métadonnées de requête |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plateformes (`commercial`, `pilot`, `rd`, `historical`), 47 photos de produits vérifiées |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 fournisseurs mondiaux d'actionneurs, de semi-conducteurs et de capteurs |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 dépôts vérifiés via GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 opérations ; les montants non divulgués (ex. dépôts d'IPO) restent `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 entrées réparties entre `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 articles, 195 éditeurs, 256 images d'articles/robots vérifiées (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` pour les conférences) | 107 chaînes YouTube, portails de laboratoires, revues, podcasts, infolettres, communautés et conférences |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termes séparant les normes ISO des termes régionaux/de lignée (`cheetaroid`) |

## 3. Pipelines de collecte OpenAlex, arXiv et GitHub

Scripts reproductibles :
- `scripts/refresh_papers.py` (tendances annuelles OpenAlex, comptages par pays/institution, 16 pages thématiques, 500+ institutions, plus 12 requêtes arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 requêtes via l'API GitHub Search + enrichissement par lots GraphQL pour les étoiles, forks et localisations)
- `scripts/expand_curated_datasets.py` (expansion idempotente pour les pays, robots, chaîne d'approvisionnement, investissements, politiques, médias et glossaire)
- `scripts/build_research_datasets.py` (régénère toutes les couches JSON et GeoJSON)

### Identifiants thématiques OpenAlex
- `T10879` : Locomotion et contrôle robotiques
- `T10653` : Manipulation et apprentissage robotiques
- `T10709` : Interaction sociale des robots et HRI

### Requêtes API clés (séparation stricte en 5 axes)
- Agrégation en comptage complet par pays, institution et année (en excluant les mentions incidentes) :
  - **Humanoïde (Strict)** : `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)** : `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion** : `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation** : `topics.id:T10653,publication_year:2020-2026`
  - **Robotique générale (Référence)** : `title_and_abstract.search:robotics,publication_year:2020-2026`
- Requêtes des articles les plus cités :
  - `"humanoid robot"` (2021-2026, top 50 par citations)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 par citations)
  - `"vision language action robot manipulation"` (2023-2026, top 40 par citations)
- arXiv `cs.RO` :
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licences et conditions d'utilisation
- **OpenAlex** : https://help.openalex.org/ (métadonnées CC0 ; les textes intégraux liés individuellement relèvent des licences des éditeurs/auteurs).
- **arXiv API** : https://info.arxiv.org/help/api/index.html (délai de courtoisie minimal de 3 secondes ; vérifier la licence propre à chaque prépublication).

## 4. Matrice des 30 langues (`i18n/locales.json`)

| # | Code | Nom anglais | Nom natif | Écriture | Dir | Repli |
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
