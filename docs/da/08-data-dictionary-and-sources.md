# 08. Dataordbog, indsamlingsforespørgsler og sprogmatrice for 30 sprog

> Skæringsdato (`as_of_date`): `2026-12-30` | Formelt JSON-skema: `../data/schema/data-schema.json`

## 1. Koordinatsystem og datakonventioner

- **Standard JSON (`data/*.json`)**: Eksplicitte numeriske felter `lat` (`-90..90`) og `lng` (`-180..180`), WGS84-datum
- **GeoJSON (`data/geo/*.geojson`)**: Streng RFC 7946-rækkefølge: `geometry.coordinates` er altid **`[lng, lat]`**
- **Landekoder**: ISO 3166-1 alpha-2 med store bogstaver, der dækker **92 lande** i `countries.json` (0 advarsler om referentiel integritet)
- **Citationer og estimater**: Hver markeds-, investerings- og politikpost indeholder `source_url` eller `sources[]`, hvor betingede mål og estimerede priser er eksplicit mærket

## 2. Feltordbog for datasamlinger

| Fil | Nøgle / påkrævede felter | Noter |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automatisk aggregeret af `build_research_datasets.py` ud fra strenge 5-spors OpenAlex-optællinger og andre datasamlinger (92 lande) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batchopslag fra OpenAlex `institutions`-API (600 institutioner) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 værker i alt |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 strenge årlige OpenAlex-optællinger på tværs af 5 spor (humanoid, vla, locomotion, manipulation, robotics) samt forespørgselsmetadata |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platforme (`commercial`, `pilot`, `rd`, `historical`), 47 verificerede produktfotos |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globale leverandører af aktuatorer, halvledere og sensorer |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 GitHub GraphQL-verificerede repositories (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 handler; uoplyste beløb (f.eks. IPO-ansøgninger) forbliver `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 poster på tværs af `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikler, 195 udgivere, 256 verificerede artikel-/robotbilleder (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` til konferencer) | 107 YouTube-kanaler, laboratorieportaler, tidsskrifter, podcasts, nyhedsbreve, fællesskaber og konferencer |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termer, der adskiller ISO-standarder fra regionale/linjebaserede termer (`cheetaroid`) |

## 3. Indsamlingspipelines til OpenAlex, arXiv og GitHub

Reproducerbare scripts:
- `scripts/refresh_papers.py` (årlige OpenAlex-tendenser, lande-/institutionsoptællinger, 16 emnesider, 500+ institutioner samt 12 arXiv `cs.RO`-forespørgsler)
- `scripts/harvest_github_repos.py` (16 forespørgsler via GitHub Search API + GraphQL-batchberigelse for stjerner, forks og placeringer)
- `scripts/expand_curated_datasets.py` (idempotent udvidelse af lande, robotter, forsyningskæde, investeringer, politikker, medier og ordliste)
- `scripts/build_research_datasets.py` (regenererer alle JSON- og GeoJSON-lag)

### OpenAlex-emne-ID'er
- `T10879`: Robotlokomotion og styring
- `T10653`: Robotmanipulation og læring
- `T10709`: Social robotinteraktion og HRI

### Centrale API-forespørgsler (streng 5-spors adskillelse)
- Fuld optællingsaggregering efter land, institution og år (eksklusive perifere omtaler):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **Generel robotteknologi (benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Forespørgsler efter mest citerede artikler:
  - `"humanoid robot"` (2021-2026, top 50 efter citationer)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 efter citationer)
  - `"vision language action robot manipulation"` (2023-2026, top 40 efter citationer)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licenser og vilkår
- **OpenAlex**: https://help.openalex.org/ (CC0-metadata; de enkelte linkede fuldtekster har udgiver-/forfatterlicenser).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minimum 3 sekunders høflighedsforsinkelse; verificér licens pr. preprint).

## 4. Sprogmatrice for 30 sprog (`i18n/locales.json`)

| # | Kode | Engelsk navn | Lokalt navn | Skrift | Retning | Fallback |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Engelsk | English | Latn | LTR | `en` |
| 2 | `ko` | Koreansk | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Kinesisk (forenklet) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Kinesisk (traditionel) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japansk | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Tysk | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Fransk | Français | Latn | LTR | `en` |
| 8 | `es` | Spansk | Español | Latn | LTR | `en` |
| 9 | `pt` | Portugisisk | Português | Latn | LTR | `en` |
| 10 | `it` | Italiensk | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Hollandsk | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Svensk | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norsk | Norsk | Latn | LTR | `en` |
| 14 | `da` | Dansk | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finsk | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polsk | Polski | Latn | LTR | `en` |
| 17 | `cs` | Tjekkisk | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russisk | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukrainsk | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Tyrkisk | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabisk | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebraisk | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persisk | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengali | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamesisk | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Thai | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonesisk | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malajisk | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filippinsk | Filipino | Latn | LTR | `en` |
