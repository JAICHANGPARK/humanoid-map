# 08. Veri Sözlüğü, Veri Toplama Sorguları ve 30 Dilli Yerel Ayar Matrisi

> Geçerlilik tarihi (`as_of_date`): `2026-12-30` | Biçimsel JSON Şeması: `../data/schema/data-schema.json`

## 1. Koordinat Sistemi ve Veri Kuralları

- **Standart JSON (`data/*.json`)**: Açık sayısal alanlar `lat` (`-90..90`) ve `lng` (`-180..180`), WGS84 datumu
- **GeoJSON (`data/geo/*.geojson`)**: Katı RFC 7946 sıralaması: `geometry.coordinates` her zaman **`[lng, lat]`** biçimindedir
- **Ülke kodları**: `countries.json` içinde **92 ülkeyi** kapsayan büyük harfli ISO 3166-1 alpha-2 kodları (0 başvurusal bütünlük uyarısı)
- **Atıflar ve tahminler**: Her pazar, yatırım ve politika kaydı `source_url` veya `sources[]` alanlarını içerir; koşullu hedefler ve tahmini fiyatlar açıkça etiketlenmiştir

## 2. Koleksiyon Alan Sözlüğü

| Dosya | Anahtar / Zorunlu Alanlar | Notlar |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | 92 ülke için sıkı 5 izlekli OpenAlex sayımlarından ve diğer koleksiyonlardan `build_research_datasets.py` tarafından otomatik olarak toplulaştırılır |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API'sinden toplu sorgu (600 kurum) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): toplam 2,959 çalışma |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 5 izlek (humanoid, vla, locomotion, manipulation, robotics) genelinde 2010-2026 sıkı yıllık OpenAlex sayımları ve sorgu meta verileri |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platform (`commercial`, `pilot`, `rd`, `historical`), 47 doğrulanmış ürün fotoğrafı |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 küresel aktüatör, yarı iletken ve sensör tedarikçisi |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | GitHub GraphQL ile doğrulanmış 286 depo (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 anlaşma; açıklanmayan tutarlar (örneğin halka arz başvuruları) `null` olarak kalır |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` genelinde 62 kayıt |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 makale, 195 yayıncı, 256 doğrulanmış makale/robot görseli (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ konferanslar için `city`, `lat`, `lng`) | 107 YouTube kanalı, laboratuvar portalı, dergi, podcast, bülten, topluluk ve konferans |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO standartlarını bölgesel/soy terimlerinden (`cheetaroid`) ayıran 82 terim |

## 3. OpenAlex, arXiv ve GitHub Veri Toplama İşlem Hatları

Yeniden üretilebilir betikler:
- `scripts/refresh_papers.py` (OpenAlex yıllık eğilimleri, ülke/kurum sayımları, 16 konu sayfası, 500+ kurum ve 12 arXiv `cs.RO` sorgusu)
- `scripts/harvest_github_repos.py` (16 GitHub Search API sorgusu + yıldızlar, çatallar ve konumlar için GraphQL toplu zenginleştirme)
- `scripts/expand_curated_datasets.py` (ülkeler, robotlar, tedarik zinciri, yatırımlar, politikalar, medya ve terimler sözlüğü için eşgüçlü genişletme)
- `scripts/build_research_datasets.py` (tüm JSON ve GeoJSON katmanlarını yeniden oluşturur)

### OpenAlex Konu Kimlikleri
- `T10879`: Robotik Lokomosyon ve Kontrol
- `T10653`: Robot Manipülasyonu ve Öğrenme
- `T10709`: Sosyal Robot Etkileşimi ve HRI

### Temel API Sorguları (Katı 5 İzlekli Ayrım)
- Ülke, kurum ve yıla göre tam sayımlı toplulaştırma (yüzeysel değinmeleri hariç tutarak):
  - **İnsansı (Sıkı)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Sıkı)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomosyon**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipülasyon**: `topics.id:T10653,publication_year:2020-2026`
  - **Genel Robotik (Kıyaslama)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- En çok atıf alan makale sorguları:
  - `"humanoid robot"` (2021-2026, atıf sayısına göre ilk 50)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, atıf sayısına göre ilk 50)
  - `"vision language action robot manipulation"` (2023-2026, atıf sayısına göre ilk 40)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Lisanslama ve Koşullar
- **OpenAlex**: https://help.openalex.org/ (CC0 meta verileri; bağlantılı tekil tam metinler yayıncı/yazar lisanslarına tabidir).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (en az 3 saniyelik nezaket gecikmesi; ön baskı başına lisansı doğrulayın).

## 4. 30 Dilli Yerel Ayar Matrisi (`i18n/locales.json`)

| # | Kod | İngilizce Ad | Yerel Ad | Yazı | Yön | Yedek |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | İngilizce | English | Latn | LTR | `en` |
| 2 | `ko` | Korece | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Çince (Basitleştirilmiş) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Çince (Geleneksel) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japonca | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Almanca | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Fransızca | Français | Latn | LTR | `en` |
| 8 | `es` | İspanyolca | Español | Latn | LTR | `en` |
| 9 | `pt` | Portekizce | Português | Latn | LTR | `en` |
| 10 | `it` | İtalyanca | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Felemenkçe | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | İsveççe | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norveççe | Norsk | Latn | LTR | `en` |
| 14 | `da` | Danca | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Fince | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Lehçe | Polski | Latn | LTR | `en` |
| 17 | `cs` | Çekçe | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Rusça | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukraynaca | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Türkçe | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arapça | العربية | Arab | **RTL** | `en` |
| 22 | `he` | İbranice | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Farsça | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hintçe | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengalce | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamca | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Tayca | ไทย | Thai | LTR | `en` |
| 28 | `id` | Endonezce | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malayca | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipince | Filipino | Latn | LTR | `en` |
