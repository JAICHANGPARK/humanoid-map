# 08. Dizionario dei dati, query di raccolta e matrice delle 30 lingue

> Data di riferimento (`as_of_date`): `2026-12-30` | Schema JSON formale: `../data/schema/data-schema.json`

## 1. Sistema di coordinate e convenzioni dei dati

- **JSON standard (`data/*.json`)**: campi numerici espliciti `lat` (`-90..90`) e `lng` (`-180..180`), datum WGS84
- **GeoJSON (`data/geo/*.geojson`)**: ordinamento rigoroso RFC 7946: `geometry.coordinates` è sempre **`[lng, lat]`**
- **Codici paese**: ISO 3166-1 alpha-2 in maiuscolo che coprono **92 paesi** in `countries.json` (0 avvisi di integrità referenziale)
- **Citazioni e stime**: ogni record di mercato, investimento e politica include `source_url` o `sources[]`, con obiettivi condizionati e prezzi stimati contrassegnati esplicitamente

## 2. Dizionario dei campi delle collezioni

| File | Campi chiave / obbligatori | Note |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Aggregato automaticamente da `build_research_datasets.py` dai conteggi rigorosi su 5 tracce OpenAlex e dalle altre collezioni (92 paesi) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Ricerca batch dall'API `institutions` di OpenAlex (600 istituzioni) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 lavori totali |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Conteggi annuali rigorosi OpenAlex 2010-2026 su 5 tracce (humanoid, vla, locomotion, manipulation, robotics) più metadati delle query |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 piattaforme (`commercial`, `pilot`, `rd`, `historical`), 47 foto di prodotto verificate |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 fornitori globali di attuatori, semiconduttori e sensori |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repository verificati tramite GraphQL di GitHub (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 operazioni; gli importi non divulgati (ad es. documenti di IPO) restano `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 voci tra `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 articoli, 195 testate, 256 immagini verificate di articoli/robot (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` per le conferenze) | 107 canali YouTube, portali di laboratori, riviste, podcast, newsletter, community e conferenze |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termini che separano gli standard ISO dai termini regionali/di discendenza (`cheetaroid`) |

## 3. Pipeline di raccolta OpenAlex, arXiv e GitHub

Script riproducibili:
- `scripts/refresh_papers.py` (trend annuali OpenAlex, conteggi per paese/istituzione, 16 pagine di argomenti, 500+ istituzioni, più 12 query arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 query GitHub Search API + arricchimento batch GraphQL per stelle, fork e località)
- `scripts/expand_curated_datasets.py` (espansione idempotente per paesi, robot, catena di fornitura, investimenti, politiche, media e glossario)
- `scripts/build_research_datasets.py` (rigenera tutti i livelli JSON e GeoJSON)

### ID degli argomenti OpenAlex
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### Query API principali (separazione rigorosa su 5 tracce)
- Aggregazione a conteggio completo per paese, istituzione e anno (escludendo menzioni incidentali):
  - **Umanoide (rigoroso)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (rigoroso)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomozione**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipolazione**: `topics.id:T10653,publication_year:2020-2026`
  - **Robotica generale (benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Query per gli articoli più citati:
  - `"humanoid robot"` (2021-2026, primi 50 per citazioni)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, primi 50 per citazioni)
  - `"vision language action robot manipulation"` (2023-2026, primi 40 per citazioni)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licenze e condizioni
- **OpenAlex**: https://help.openalex.org/ (metadati CC0; i singoli testi completi collegati seguono le licenze dell'editore o dell'autore).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (ritardo minimo di cortesia di 3 secondi; verificare la licenza di ciascun preprint).

## 4. Matrice delle 30 lingue (`i18n/locales.json`)

| # | Codice | Nome inglese | Nome nativo | Scrittura | Dir | Fallback |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Inglese | English | Latn | LTR | `en` |
| 2 | `ko` | Coreano | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Cinese (semplificato) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Cinese (tradizionale) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Giapponese | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Tedesco | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Francese | Français | Latn | LTR | `en` |
| 8 | `es` | Spagnolo | Español | Latn | LTR | `en` |
| 9 | `pt` | Portoghese | Português | Latn | LTR | `en` |
| 10 | `it` | Italiano | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Olandese | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Svedese | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norvegese | Norsk | Latn | LTR | `en` |
| 14 | `da` | Danese | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finlandese | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polacco | Polski | Latn | LTR | `en` |
| 17 | `cs` | Ceco | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russo | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ucraino | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Turco | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabo | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Ebraico | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persiano | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengalese | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamita | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Thailandese | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonesiano | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malese | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filippino | Filipino | Latn | LTR | `en` |
