# 08. Kamus Data, Pertanyaan Penuaian, dan Matriks Tempatan 30 Bahasa

> Tarikh setakat (`as_of_date`): `2026-12-30` | Skema JSON Rasmi: `../data/schema/data-schema.json`

## 1. Sistem Koordinat & Konvensyen Data

- **JSON Piawai (`data/*.json`)**: Medan berangka eksplisit `lat` (`-90..90`) dan `lng` (`-180..180`), datum WGS84
- **GeoJSON (`data/geo/*.geojson`)**: Susunan RFC 7946 yang ketat: `geometry.coordinates` sentiasa **`[lng, lat]`**
- **Kod negara**: Huruf besar ISO 3166-1 alpha-2 yang merangkumi **92 negara** dalam `countries.json` (0 amaran integriti rujukan)
- **Sitasi dan anggaran**: Setiap rekod pasaran, pelaburan, dan dasar menyertakan `source_url` atau `sources[]`, dengan sasaran bersyarat dan harga anggaran dilabelkan secara eksplisit

## 2. Kamus Medan Koleksi

| Fail | Kunci / Medan Diperlukan | Nota |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Diagregatkan secara automatik oleh `build_research_datasets.py` daripada kiraan 5-trek OpenAlex yang ketat dan koleksi lain (92 negara) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Carian kelompok daripada API `institutions` OpenAlex (600 institusi) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 jumlah karya |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Kiraan tahunan OpenAlex yang ketat 2010-2026 merentasi 5 trek (humanoid, vla, locomotion, manipulation, robotics) serta metadata pertanyaan |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platform (`commercial`, `pilot`, `rd`, `historical`), 47 foto produk yang disahkan |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 pembekal penggerak, semikonduktor, dan penderia global |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repositori yang disahkan oleh GraphQL GitHub (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 perjanjian; jumlah yang tidak didedahkan (cth., pemfailan IPO) kekal `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 entri merentasi `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikel, 195 penerbit, 256 imej artikel/robot yang disahkan (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` untuk persidangan) | 107 saluran YouTube, portal makmal, jurnal, podcast, surat berita, komuniti, dan persidangan |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 istilah yang memisahkan piawaian ISO daripada istilah serantau/salasilah (`cheetaroid`) |

## 3. Saluran Paip Penuaian OpenAlex, arXiv & GitHub

Skrip boleh ulang:
- `scripts/refresh_papers.py` (trend tahunan OpenAlex, kiraan negara/institusi, 16 halaman topik, 500+ institusi, serta 12 pertanyaan `cs.RO` arXiv)
- `scripts/harvest_github_repos.py` (16 pertanyaan API Carian GitHub + pengayaan kelompok GraphQL untuk bintang, fork, dan lokasi)
- `scripts/expand_curated_datasets.py` (pengembangan idempoten untuk negara, robot, rantaian bekalan, pelaburan, dasar, media, dan glosari)
- `scripts/build_research_datasets.py` (menjana semula semua lapisan JSON dan GeoJSON)

### ID Topik OpenAlex
- `T10879`: Lokomosi dan Kawalan Robotik
- `T10653`: Manipulasi dan Pembelajaran Robot
- `T10709`: Interaksi Robot Sosial dan HRI

### Pertanyaan API Utama (Pengasingan 5-Trek yang Ketat)
- Pengagregatan kiraan penuh mengikut negara, institusi, dan tahun (tidak termasuk sebutan sepintas lalu):
  - **Humanoid (Ketat)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Ketat)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomosi**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulasi**: `topics.id:T10653,publication_year:2020-2026`
  - **Robotik Umum (Penanda Aras)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Pertanyaan kertas kerja paling banyak disitasi:
  - `"humanoid robot"` (2021-2026, 50 teratas mengikut sitasi)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, 50 teratas mengikut sitasi)
  - `"vision language action robot manipulation"` (2023-2026, 40 teratas mengikut sitasi)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Pelesenan & Terma
- **OpenAlex**: https://help.openalex.org/ (metadata CC0; teks penuh individu yang dipautkan membawa lesen penerbit/pengarang).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (kelewatan kesopanan minimum 3 saat; sahkan lesen bagi setiap pracetak).

## 4. Matriks Tempatan 30 Bahasa (`i18n/locales.json`)

| # | Kod | Nama Bahasa Inggeris | Nama Asli | Skrip | Arah | Sandaran |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Bahasa Inggeris | English | Latn | LTR | `en` |
| 2 | `ko` | Bahasa Korea | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Bahasa Cina (Ringkas) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Bahasa Cina (Tradisional) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Bahasa Jepun | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Bahasa Jerman | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Bahasa Perancis | Français | Latn | LTR | `en` |
| 8 | `es` | Bahasa Sepanyol | Español | Latn | LTR | `en` |
| 9 | `pt` | Bahasa Portugis | Português | Latn | LTR | `en` |
| 10 | `it` | Bahasa Itali | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Bahasa Belanda | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Bahasa Sweden | Svenska | Latn | LTR | `en` |
| 13 | `no` | Bahasa Norway | Norsk | Latn | LTR | `en` |
| 14 | `da` | Bahasa Denmark | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Bahasa Finland | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Bahasa Poland | Polski | Latn | LTR | `en` |
| 17 | `cs` | Bahasa Czech | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Bahasa Rusia | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Bahasa Ukraine | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Bahasa Turki | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Bahasa Arab | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Bahasa Ibrani | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Bahasa Parsi | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Bahasa Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bahasa Benggali | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Bahasa Vietnam | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Bahasa Thai | ไทย | Thai | LTR | `en` |
| 28 | `id` | Bahasa Indonesia | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Bahasa Melayu | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Bahasa Filipino | Filipino | Latn | LTR | `en` |
