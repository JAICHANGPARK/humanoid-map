# 08. डेटा डिक्शनरी, हार्वेस्ट क्वेरीज़ और 30-भाषा लोकेल मैट्रिक्स

> अद्यतन तिथि (`as_of_date`): `2026-12-30` | औपचारिक JSON स्कीमा: `../data/schema/data-schema.json`

## 1. निर्देशांक प्रणाली और डेटा परिपाटियाँ

- **मानक JSON (`data/*.json`)**: स्पष्ट संख्यात्मक फ़ील्ड `lat` (`-90..90`) और `lng` (`-180..180`), WGS84 डेटम
- **GeoJSON (`data/geo/*.geojson`)**: सख्त RFC 7946 क्रम: `geometry.coordinates` हमेशा **`[lng, lat]`** होता है
- **देश कोड**: बड़े अक्षरों में ISO 3166-1 alpha-2, जो `countries.json` में **92 देशों** को कवर करता है (0 संदर्भात्मक अखंडता चेतावनियाँ)
- **उद्धरण और अनुमान**: प्रत्येक बाज़ार, निवेश और नीति रिकॉर्ड में `source_url` या `sources[]` शामिल हैं, तथा सशर्त लक्ष्यों और अनुमानित कीमतों को स्पष्ट रूप से लेबल किया गया है

## 2. संग्रह फ़ील्ड डिक्शनरी

| फ़ाइल | कुंजी / आवश्यक फ़ील्ड | टिप्पणियाँ |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | सख्त 5-ट्रैक OpenAlex गणनाओं और अन्य संग्रहों से `build_research_datasets.py` द्वारा स्वतः संकलित (92 देश) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API से बैच लुकअप (600 संस्थान) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): कुल 2,959 कार्य |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 5 ट्रैक्स (humanoid, vla, locomotion, manipulation, robotics) और क्वेरी मेटाडेटा में 2010-2026 की सख्त वार्षिक OpenAlex गणनाएँ |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 प्लेटफ़ॉर्म (`commercial`, `pilot`, `rd`, `historical`), 47 सत्यापित उत्पाद फ़ोटो |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 वैश्विक एक्चुएटर, सेमीकंडक्टर और सेंसर आपूर्तिकर्ता |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 GitHub GraphQL-सत्यापित रिपॉजिटरी (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 सौदे; अघोषित राशियाँ (जैसे IPO फाइलिंग) `null` रहती हैं |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` में 62 प्रविष्टियाँ |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 लेख, 195 प्रकाशक, 256 सत्यापित लेख/रोबोट छवियाँ (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (सम्मेलनों के लिए + `city`, `lat`, `lng`) | 107 YouTube चैनल, प्रयोगशाला पोर्टल, जर्नल, पॉडकास्ट, न्यूज़लेटर, समुदाय और सम्मेलन |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO मानकों को क्षेत्रीय/वंश पदों (`cheetaroid`) से अलग करने वाले 82 पद |

## 3. OpenAlex, arXiv और GitHub हार्वेस्ट पाइपलाइन

पुनरुत्पादनीय स्क्रिप्ट्स:
- `scripts/refresh_papers.py` (OpenAlex वार्षिक रुझान, देश/संस्थान गणनाएँ, 16 विषय पृष्ठ, 500+ संस्थान, तथा 12 arXiv `cs.RO` क्वेरीज़)
- `scripts/harvest_github_repos.py` (स्टार्स, फोर्क और स्थानों के लिए 16 GitHub Search API क्वेरीज़ + GraphQL बैच संवर्धन)
- `scripts/expand_curated_datasets.py` (देशों, रोबोट, आपूर्ति श्रृंखला, निवेश, नीतियों, मीडिया और शब्दावली के लिए आइडम्पोटेंट विस्तार)
- `scripts/build_research_datasets.py` (सभी JSON और GeoJSON परतों को पुनः उत्पन्न करता है)

### OpenAlex विषय IDs
- `T10879`: रोबोटिक लोकोमोशन और नियंत्रण
- `T10653`: रोबोट मैनिपुलेशन और लर्निंग
- `T10709`: सोशल रोबोट इंटरैक्शन और HRI

### मुख्य API क्वेरीज़ (सख्त 5-ट्रैक पृथक्करण)
- देश, संस्थान और वर्ष के अनुसार पूर्ण-गणना संकलन (आकस्मिक उल्लेखों को छोड़कर):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- सर्वाधिक उद्धृत शोध पत्र क्वेरीज़:
  - `"humanoid robot"` (2021-2026, उद्धरणों के अनुसार शीर्ष 50)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, उद्धरणों के अनुसार शीर्ष 50)
  - `"vision language action robot manipulation"` (2023-2026, उद्धरणों के अनुसार शीर्ष 40)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### लाइसेंसिंग और शर्तें
- **OpenAlex**: https://help.openalex.org/ (CC0 मेटाडेटा; व्यक्तिगत लिंक किए गए पूर्ण पाठ प्रकाशक/लेखक लाइसेंस के अधीन होते हैं)।
- **arXiv API**: https://info.arxiv.org/help/api/index.html (3-सेकंड न्यूनतम शिष्टाचार विलंब; प्रत्येक प्रीप्रिंट का लाइसेंस सत्यापित करें)।

## 4. 30-भाषा लोकेल मैट्रिक्स (`i18n/locales.json`)

| # | कोड | अंग्रेज़ी नाम | मूल नाम | लिपि | दिशा | फ़ॉलबैक |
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
