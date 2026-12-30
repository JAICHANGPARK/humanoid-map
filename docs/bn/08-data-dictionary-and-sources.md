# 08. ডেটা ডিকশনারি, সংগ্রহ কুয়েরি এবং 30-ভাষার লোকেল ম্যাট্রিক্স

> হালনাগাদ তারিখ (`as_of_date`): `2026-12-30` | আনুষ্ঠানিক JSON স্কিমা: `../data/schema/data-schema.json`

## 1. স্থানাঙ্ক ব্যবস্থা এবং ডেটা নিয়মাবলি

- **স্ট্যান্ডার্ড JSON (`data/*.json`)**: সুস্পষ্ট সাংখ্যিক ক্ষেত্র `lat` (`-90..90`) এবং `lng` (`-180..180`), WGS84 ড্যাটাম
- **GeoJSON (`data/geo/*.geojson`)**: কঠোর RFC 7946 ক্রম: `geometry.coordinates` সর্বদা **`[lng, lat]`**
- **দেশের কোড**: `countries.json`-এ **92টি দেশ** জুড়ে বড় হাতের ISO 3166-1 alpha-2 (0টি রেফারেন্সিয়াল অখণ্ডতা সতর্কতা)
- **তথ্যসূত্র ও অনুমান**: প্রতিটি বাজার, বিনিয়োগ এবং নীতি রেকর্ডে `source_url` অথবা `sources[]` অন্তর্ভুক্ত রয়েছে, যেখানে শর্তাধীন লক্ষ্যমাত্রা এবং আনুমানিক মূল্য স্পষ্টভাবে চিহ্নিত করা হয়েছে

## 2. সংগ্রহ ক্ষেত্রের ডিকশনারি

| ফাইল | মূল / প্রয়োজনীয় ক্ষেত্রসমূহ | নোট |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | কঠোর 5-ট্র্যাক OpenAlex গণনা এবং অন্যান্য সংগ্রহ (92টি দেশ) থেকে `build_research_datasets.py` দ্বারা স্বয়ংক্রিয়ভাবে সংকলিত |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API থেকে ব্যাচ লুকআপ (600টি প্রতিষ্ঠান) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): মোট 2,959টি কাজ |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 5টি ট্র্যাক (humanoid, vla, locomotion, manipulation, robotics) জুড়ে 2010-2026 কঠোর বার্ষিক OpenAlex গণনা এবং কুয়েরি মেটাডেটা |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145টি প্ল্যাটফর্ম (`commercial`, `pilot`, `rd`, `historical`), 47টি যাচাইকৃত পণ্যের ছবি |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91টি বৈশ্বিক অ্যাকচুয়েটর, সেমিকন্ডাক্টর এবং সেন্সর সরবরাহকারী |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286টি GitHub GraphQL-যাচাইকৃত রিপোজিটরি (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101টি চুক্তি; অপ্রকাশিত পরিমাণ (যেমন, IPO ফাইলিং) `null` হিসেবে থাকে |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` জুড়ে 62টি এন্ট্রি |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564টি নিবন্ধ, 195টি প্রকাশক, 256টি যাচাইকৃত নিবন্ধ/রোবট ছবি (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (এবং কনফারেন্সের জন্য `city`, `lat`, `lng`) | 107টি YouTube চ্যানেল, ল্যাব পোর্টাল, জার্নাল, পডকাস্ট, নিউজলেটার, কমিউনিটি এবং কনফারেন্স |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO মানদণ্ডকে আঞ্চলিক/বংশধারা পদ (`cheetaroid`) থেকে পৃথককারী 82টি পদ |

## 3. OpenAlex, arXiv এবং GitHub সংগ্রহ পাইপলাইন

পুনরুৎপাদনযোগ্য স্ক্রিপ্টসমূহ:
- `scripts/refresh_papers.py` (OpenAlex বার্ষিক প্রবণতা, দেশ/প্রতিষ্ঠান গণনা, 16টি টপিক পৃষ্ঠা, 500+ প্রতিষ্ঠান, এবং 12টি arXiv `cs.RO` কুয়েরি)
- `scripts/harvest_github_repos.py` (16টি GitHub Search API কুয়েরি + স্টার, ফর্ক এবং অবস্থানের জন্য GraphQL ব্যাচ সমৃদ্ধকরণ)
- `scripts/expand_curated_datasets.py` (দেশ, রোবট, সাপ্লাই চেইন, বিনিয়োগ, নীতিমালা, মিডিয়া এবং শব্দকোষের জন্য আইডেমপোটেন্ট সম্প্রসারণ)
- `scripts/build_research_datasets.py` (সমস্ত JSON এবং GeoJSON স্তর পুনরায় তৈরি করে)

### OpenAlex টপিক আইডি
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### মূল API কুয়েরি (কঠোর 5-ট্র্যাক পৃথকীকরণ)
- দেশ, প্রতিষ্ঠান এবং বছর অনুযায়ী পূর্ণ-গণনা সমষ্টি (প্রাসঙ্গিক উল্লেখ বাদ দিয়ে):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- সর্বাধিক সাইটেশনপ্রাপ্ত গবেষণাপত্রের কুয়েরি:
  - `"humanoid robot"` (2021-2026, সাইটেশন অনুযায়ী শীর্ষ 50টি)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, সাইটেশন অনুযায়ী শীর্ষ 50টি)
  - `"vision language action robot manipulation"` (2023-2026, সাইটেশন অনুযায়ী শীর্ষ 40টি)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### লাইসেন্সিং এবং শর্তাবলি
- **OpenAlex**: https://help.openalex.org/ (CC0 মেটাডেটা; সংযুক্ত পৃথক পূর্ণ-পাঠ্যে প্রকাশক/লেখকের লাইসেন্স প্রযোজ্য)।
- **arXiv API**: https://info.arxiv.org/help/api/index.html (সর্বনিম্ন 3-সেকেন্ড শিষ্টাচার বিরতি; প্রতিটি প্রি-প্রিন্টের লাইসেন্স যাচাই করুন)।

## 4. 30-ভাষার লোকেল ম্যাট্রিক্স (`i18n/locales.json`)

| # | কোড | ইংরেজি নাম | স্থানীয় নাম | লিপি | দিক | ফলব্যাক |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | ইংরেজি | English | Latn | LTR | `en` |
| 2 | `ko` | কোরীয় | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | চীনা (সরলীকৃত) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | চীনা (ঐতিহ্যবাহী) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | জাপানি | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | জার্মান | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | ফরাসি | Français | Latn | LTR | `en` |
| 8 | `es` | স্প্যানিশ | Español | Latn | LTR | `en` |
| 9 | `pt` | পর্তুগিজ | Português | Latn | LTR | `en` |
| 10 | `it` | ইতালীয় | Italiano | Latn | LTR | `en` |
| 11 | `nl` | ডাচ | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | সুইডিশ | Svenska | Latn | LTR | `en` |
| 13 | `no` | নরওয়েজীয় | Norsk | Latn | LTR | `en` |
| 14 | `da` | ড্যানিশ | Dansk | Latn | LTR | `en` |
| 15 | `fi` | ফিনিশ | Suomi | Latn | LTR | `en` |
| 16 | `pl` | পোলিশ | Polski | Latn | LTR | `en` |
| 17 | `cs` | চেক | Čeština | Latn | LTR | `en` |
| 18 | `ru` | রুশ | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | ইউক্রেনীয় | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | তুর্কি | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | আরবি | العربية | Arab | **RTL** | `en` |
| 22 | `he` | হিব্রু | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | ফার্সি | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | হিন্দি | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | বাংলা | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | ভিয়েতনামী | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | থাই | ไทย | Thai | LTR | `en` |
| 28 | `id` | ইন্দোনেশীয় | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | মালয় | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | ফিলিপিনো | Filipino | Latn | LTR | `en` |
