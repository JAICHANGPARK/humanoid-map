# 08. Kamus Data, Kueri Panen Data, dan Matriks Lokal 30 Bahasa

> Tanggal acuan (`as_of_date`): `2026-12-30` | Skema JSON Formal: `../data/schema/data-schema.json`

## 1. Sistem Koordinat & Konvensi Data

- **JSON Standar (`data/*.json`)**: Bidang numerik eksplisit `lat` (`-90..90`) dan `lng` (`-180..180`), datum WGS84
- **GeoJSON (`data/geo/*.geojson`)**: Urutan RFC 7946 yang ketat: `geometry.coordinates` selalu berupa **`[lng, lat]`**
- **Kode negara**: ISO 3166-1 alpha-2 huruf kapital yang mencakup **92 negara** di `countries.json` (0 peringatan integritas referensial)
- **Sitasi dan estimasi**: Setiap catatan pasar, investasi, dan kebijakan menyertakan `source_url` atau `sources[]`, dengan target bersyarat dan harga estimasi diberi label secara eksplisit

## 2. Kamus Bidang Koleksi

| Berkas | Bidang Kunci / Wajib | Catatan |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Diagregasi otomatis oleh `build_research_datasets.py` dari hitungan ketat 5 jalur OpenAlex dan koleksi lainnya (92 negara) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Pencarian batch dari API `institutions` OpenAlex (600 institusi) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): total 2,959 karya |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Hitungan tahunan ketat OpenAlex 2010-2026 di 5 jalur (humanoid, vla, locomotion, manipulation, robotics) beserta metadata kueri |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platform (`commercial`, `pilot`, `rd`, `historical`), 47 foto produk terverifikasi |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 pemasok aktuator, semikonduktor, dan sensor global |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repositori terverifikasi GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 kesepakatan; nilai yang tidak diungkapkan (misalnya pengajuan IPO) tetap `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 entri di seluruh `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikel, 195 penerbit, 256 gambar artikel/robot terverifikasi (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` untuk konferensi) | 107 kanal YouTube, portal lab, jurnal, siniar, buletin, komunitas, dan konferensi |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 istilah yang memisahkan standar ISO dari istilah regional/garis keturunan (`cheetaroid`) |

## 3. Alur Panen OpenAlex, arXiv & GitHub

Skrip yang dapat direproduksi:
- `scripts/refresh_papers.py` (tren tahunan OpenAlex, hitungan negara/institusi, 16 halaman topik, 500+ institusi, ditambah 12 kueri arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 kueri GitHub Search API + pengayaan batch GraphQL untuk bintang, fork, dan lokasi)
- `scripts/expand_curated_datasets.py` (ekspansi idempoten untuk negara, robot, rantai pasok, investasi, kebijakan, media, dan glosarium)
- `scripts/build_research_datasets.py` (membuat ulang seluruh lapisan JSON dan GeoJSON)

### ID Topik OpenAlex
- `T10879`: Lokomosi dan Kontrol Robotika
- `T10653`: Manipulasi dan Pembelajaran Robot
- `T10709`: Interaksi Robot Sosial dan HRI

### Kueri API Utama (Pemisahan Ketat 5 Jalur)
- Agregasi penghitungan penuh menurut negara, institusi, dan tahun (mengecualikan penyebutan sepintas):
  - **Humanoid (Ketat)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Ketat)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomosi**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulasi**: `topics.id:T10653,publication_year:2020-2026`
  - **Robotika Umum (Tolok Ukur)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Kueri makalah paling banyak disitasi:
  - `"humanoid robot"` (2021-2026, 50 teratas berdasarkan sitasi)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, 50 teratas berdasarkan sitasi)
  - `"vision language action robot manipulation"` (2023-2026, 40 teratas berdasarkan sitasi)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Lisensi & Ketentuan
- **OpenAlex**: https://help.openalex.org/ (metadata CC0; masing-masing teks lengkap yang tertaut membawa lisensi penerbit/penulis).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (jeda kesopanan minimum 3 detik; verifikasi lisensi per pracetak).

## 4. Matriks Lokal 30 Bahasa (`i18n/locales.json`)

| # | Kode | Nama Inggris | Nama Asli | Aksara | Arah | Cadangan |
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
