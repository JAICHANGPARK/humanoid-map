# 08. Słownik danych, zapytania zbierające i macierz 30 lokalizacji językowych

> Data stanu (`as_of_date`): `2026-12-30` | Formalny schemat JSON: `../data/schema/data-schema.json`

## 1. Układ współrzędnych i konwencje danych

- **Standardowy JSON (`data/*.json`)**: jawne pola liczbowe `lat` (`-90..90`) i `lng` (`-180..180`), układ odniesienia WGS84
- **GeoJSON (`data/geo/*.geojson`)**: ścisła kolejność RFC 7946: `geometry.coordinates` to zawsze **`[lng, lat]`**
- **Kody krajów**: wielkie litery ISO 3166-1 alpha-2 obejmujące **92 kraje** w `countries.json` (0 ostrzeżeń integralności referencyjnej)
- **Cytowania i szacunki**: każdy rekord rynkowy, inwestycyjny i regulacyjny zawiera `source_url` lub `sources[]`, przy czym cele warunkowe oraz ceny szacunkowe są jawnie oznaczone

## 2. Słownik pól kolekcji

| Plik | Klucz / Wymagane pola | Uwagi |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Agregowane automatycznie przez `build_research_datasets.py` ze ścisłych 5-ścieżkowych zliczeń OpenAlex i innych kolekcji (92 kraje) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Wsadowe zapytania z API `institutions` OpenAlex (600 instytucji) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): łącznie 2,959 prac |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Ścisłe roczne zliczenia OpenAlex z lat 2010-2026 w 5 ścieżkach (humanoid, vla, locomotion, manipulation, robotics) oraz metadane zapytań |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platform (`commercial`, `pilot`, `rd`, `historical`), 47 zweryfikowanych zdjęć produktów |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globalnych dostawców siłowników, półprzewodników i sensorów |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repozytoriów zweryfikowanych przez GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 transakcji; nieujawnione kwoty (np. zgłoszenia IPO) pozostają jako `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 wpisy w kategoriach `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artykuły, 195 wydawnictw, 256 zweryfikowanych zdjęć artykułów i robotów (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` dla konferencji) | 107 kanałów YouTube, portali laboratoriów, czasopism, podcastów, newsletterów, społeczności i konferencji |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 terminy oddzielające normy ISO od pojęć regionalnych/linii konstrukcyjnych (`cheetaroid`) |

## 3. Potoki zbierania danych OpenAlex, arXiv i GitHub

Powtarzalne skrypty:
- `scripts/refresh_papers.py` (roczne trendy OpenAlex, zliczenia dla krajów/instytucji, 16 stron tematycznych, 500+ instytucji oraz 12 zapytań arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 zapytań GitHub Search API + wsadowe wzbogacanie GraphQL o gwiazdki, forki i lokalizacje)
- `scripts/expand_curated_datasets.py` (idempotentne rozszerzanie danych o krajach, robotach, łańcuchu dostaw, inwestycjach, politykach, mediach i słowniku)
- `scripts/build_research_datasets.py` (regeneruje wszystkie warstwy JSON i GeoJSON)

### Identyfikatory tematów OpenAlex
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### Kluczowe zapytania API (ścisła separacja 5 ścieżek)
- Agregacja pełnego zliczania według kraju, instytucji i roku (z wykluczeniem wzmianek pobocznych):
  - **Humanoid (ścisłe)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (ścisłe)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomocja**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulacja**: `topics.id:T10653,publication_year:2020-2026`
  - **Robotyka ogólna (punkt odniesienia)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Zapytania o najczęściej cytowane prace:
  - `"humanoid robot"` (2021-2026, top 50 według cytowań)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 według cytowań)
  - `"vision language action robot manipulation"` (2023-2026, top 40 według cytowań)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licencjonowanie i warunki
- **OpenAlex**: https://help.openalex.org/ (metadane CC0; poszczególne podlinkowane pełne teksty podlegają licencjom wydawców/autorów).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minimalne opóźnienie grzecznościowe 3 sekund; należy weryfikować licencję dla każdego preprintu).

## 4. Macierz 30 lokalizacji językowych (`i18n/locales.json`)

| # | Kod | Nazwa angielska | Nazwa rodzima | Pismo | Kierunek | Zapasowy |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Angielski | English | Latn | LTR | `en` |
| 2 | `ko` | Koreański | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Chiński (uproszczony) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Chiński (tradycyjny) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japoński | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Niemiecki | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Francuski | Français | Latn | LTR | `en` |
| 8 | `es` | Hiszpański | Español | Latn | LTR | `en` |
| 9 | `pt` | Portugalski | Português | Latn | LTR | `en` |
| 10 | `it` | Włoski | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Niderlandzki | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Szwedzki | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norweski | Norsk | Latn | LTR | `en` |
| 14 | `da` | Duński | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Fiński | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polski | Polski | Latn | LTR | `en` |
| 17 | `cs` | Czeski | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Rosyjski | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukraiński | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Turecki | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabski | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebrajski | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Perski | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengalski | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Wietnamski | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Tajski | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonezyjski | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malajski | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipiński | Filipino | Latn | LTR | `en` |
