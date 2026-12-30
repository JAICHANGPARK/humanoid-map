# 08. Datenwörterbuch, Harvest-Abfragen und Gebietsschema-Matrix für 30 Sprachen

> Stichtag (`as_of_date`): `2026-12-30` | Formales JSON-Schema: `../data/schema/data-schema.json`

## 1. Koordinatensystem & Datenkonventionen

- **Standard-JSON (`data/*.json`)**: Explizite numerische Felder `lat` (`-90..90`) und `lng` (`-180..180`), WGS84-Datum
- **GeoJSON (`data/geo/*.geojson`)**: Strikte RFC-7946-Reihenfolge: `geometry.coordinates` ist immer **`[lng, lat]`**
- **Ländercodes**: Großgeschriebenes ISO 3166-1 Alpha-2 für **92 Länder** in `countries.json` (0 Warnungen zur referenziellen Integrität)
- **Quellenangaben und Schätzungen**: Jeder Markt-, Investitions- und Richtliniendatensatz enthält `source_url` oder `sources[]`, wobei bedingte Ziele und geschätzte Preise ausdrücklich gekennzeichnet sind

## 2. Feldwörterbuch der Datensammlungen

| Datei | Schlüssel / Pflichtfelder | Hinweise |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automatisch von `build_research_datasets.py` aus strikten 5-Spur-OpenAlex-Zählungen und weiteren Sammlungen aggregiert (92 Länder) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Stapelabruf über die OpenAlex-API `institutions` (600 Institutionen) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): insgesamt 2,959 Arbeiten |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Strikte jährliche OpenAlex-Zählungen für 2010-2026 über 5 Spuren (humanoid, vla, locomotion, manipulation, robotics) plus Abfrage-Metadaten |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 Plattformen (`commercial`, `pilot`, `rd`, `historical`), 47 verifizierte Produktfotos |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globale Aktuator-, Halbleiter- und Sensorzulieferer |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 über GitHub GraphQL verifizierte Repositories (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 Transaktionen; nicht offengelegte Beträge (z. B. Börsenprospekte) bleiben `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 Einträge über `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 Artikel, 195 Publikationen, 256 verifizierte Artikel-/Roboterbilder (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` für Konferenzen) | 107 YouTube-Kanäle, Laborportale, Fachzeitschriften, Podcasts, Newsletter, Communitys und Konferenzen |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 Begriffe, die ISO-Normen von regionalen bzw. Abstammungsbegriffen (`cheetaroid`) trennen |

## 3. OpenAlex-, arXiv- & GitHub-Harvest-Pipelines

Reproduzierbare Skripte:
- `scripts/refresh_papers.py` (jährliche OpenAlex-Trends, Länder-/Institutionszählungen, 16 Themenseiten, 500+ Institutionen sowie 12 arXiv-`cs.RO`-Abfragen)
- `scripts/harvest_github_repos.py` (16 GitHub-Search-API-Abfragen + GraphQL-Stapelanreicherung für Sterne, Forks und Standorte)
- `scripts/expand_curated_datasets.py` (idempotente Erweiterung für Länder, Roboter, Lieferkette, Investitionen, Richtlinien, Medien und Glossar)
- `scripts/build_research_datasets.py` (generiert alle JSON- und GeoJSON-Layer neu)

### OpenAlex-Themen-IDs
- `T10879`: Robotische Fortbewegung und Regelung (Robotic Locomotion and Control)
- `T10653`: Robotermanipulation und Lernen (Robot Manipulation and Learning)
- `T10709`: Soziale Roboterinteraktion und HRI (Social Robot Interaction and HRI)

### Zentrale API-Abfragen (strikte 5-Spur-Trennung)
- Vollständige Zählaggregation nach Land, Institution und Jahr (ohne beiläufige Erwähnungen):
  - **Humanoid (Strikt)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strikt)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Fortbewegung**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **Allgemeine Robotik (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Abfragen für meistzitierte Publikationen:
  - `"humanoid robot"` (2021-2026, Top 50 nach Zitationen)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, Top 50 nach Zitationen)
  - `"vision language action robot manipulation"` (2023-2026, Top 40 nach Zitationen)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Lizenzen & Nutzungsbedingungen
- **OpenAlex**: https://help.openalex.org/ (CC0-Metadaten; einzelne verlinkte Volltexte unterliegen den Lizenzen der Verlage bzw. Autoren).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (mindestens 3 Sekunden Wartezeit zwischen Anfragen; Lizenz je Preprint prüfen).

## 4. Gebietsschema-Matrix für 30 Sprachen (`i18n/locales.json`)

| # | Code | Englischer Name | Eigenname | Schrift | Richtung | Fallback |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Englisch | English | Latn | LTR | `en` |
| 2 | `ko` | Koreanisch | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Chinesisch (vereinfacht) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Chinesisch (traditionell) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japanisch | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Deutsch | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Französisch | Français | Latn | LTR | `en` |
| 8 | `es` | Spanisch | Español | Latn | LTR | `en` |
| 9 | `pt` | Portugiesisch | Português | Latn | LTR | `en` |
| 10 | `it` | Italienisch | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Niederländisch | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Schwedisch | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norwegisch | Norsk | Latn | LTR | `en` |
| 14 | `da` | Dänisch | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finnisch | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polnisch | Polski | Latn | LTR | `en` |
| 17 | `cs` | Tschechisch | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russisch | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukrainisch | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Türkisch | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabisch | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebräisch | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persisch | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengalisch | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamesisch | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Thailändisch | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonesisch | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malaiisch | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipino | Filipino | Latn | LTR | `en` |
