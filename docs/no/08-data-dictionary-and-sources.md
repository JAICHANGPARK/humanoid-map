# 08. Dataordbok, innsamlingsspørringer og språkmatrise for 30 språk

> Dato per (`as_of_date`): `2026-12-30` | Formelt JSON-skjema: `../data/schema/data-schema.json`

## 1. Koordinatsystem og datakonvensjoner

- **Standard JSON (`data/*.json`)**: Eksplisitte numeriske felter `lat` (`-90..90`) og `lng` (`-180..180`), WGS84-datum
- **GeoJSON (`data/geo/*.geojson`)**: Streng RFC 7946-rekkefølge: `geometry.coordinates` er alltid **`[lng, lat]`**
- **Landskoder**: Store bokstaver ISO 3166-1 alpha-2 som dekker **92 land** i `countries.json` (0 advarsler om referanseintegritet)
- **Siteringer og estimater**: Hver oppføring for marked, investering og policy inkluderer `source_url` eller `sources[]`, der betingede mål og estimerte priser er eksplisitt merket

## 2. Feltordbok for samlinger

| Fil | Nøkkel / obligatoriske felter | Merknader |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automatisk aggregert av `build_research_datasets.py` fra strenge 5-spors OpenAlex-antall og andre samlinger (92 land) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batch-oppslag fra OpenAlex `institutions`-API (600 institusjoner) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 arbeider totalt |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 strenge årlige OpenAlex-antall på tvers av 5 spor (humanoid, vla, locomotion, manipulation, robotics) samt spørringsmetadata |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plattformer (`commercial`, `pilot`, `rd`, `historical`), 47 verifiserte produktbilder |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globale leverandører av aktuatorer, halvledere og sensorer |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 GitHub GraphQL-verifiserte repositorier (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 avtaler; ikke-offentliggjorte beløp (f.eks. børsnoteringsdokumenter) forblir `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 oppføringer på tvers av `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikler, 195 utgivere, 256 verifiserte artikkel-/robotbilder (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` for konferanser) | 107 YouTube-kanaler, laboratorieportaler, tidsskrifter, podkaster, nyhetsbrev, fellesskap og konferanser |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termer som skiller ISO-standarder fra regionale termer og utviklingslinje-termer (`cheetaroid`) |

## 3. Innsamlingspipelines for OpenAlex, arXiv og GitHub

Reproduserbare skript:
- `scripts/refresh_papers.py` (OpenAlex årlige trender, land-/institusjonsantall, 16 emnesider, 500+ institusjoner, samt 12 arXiv `cs.RO`-spørringer)
- `scripts/harvest_github_repos.py` (16 GitHub Search API-spørringer + GraphQL batch-berikelse for stjerner, forks og lokasjoner)
- `scripts/expand_curated_datasets.py` (idempotent utvidelse for land, roboter, leverandørkjede, investeringer, retningslinjer, medier og ordliste)
- `scripts/build_research_datasets.py` (regenererer alle JSON- og GeoJSON-lag)

### OpenAlex-emne-ID-er
- `T10879`: Robotisk lokomosjon og kontroll
- `T10653`: Robotmanipulasjon og læring
- `T10709`: Sosial robotinteraksjon og HRI

### Viktige API-spørringer (streng 5-spors separasjon)
- Fulltellsaggregasjon per land, institusjon og år (ekskluderer forbipasserende omtaler):
  - **Humanoid (streng)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (streng)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomosjon**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulasjon**: `topics.id:T10653,publication_year:2020-2026`
  - **Generell robotikk (referansegrunnlag)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Spørringer for mest siterte artikler:
  - `"humanoid robot"` (2021-2026, topp 50 etter siteringer)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, topp 50 etter siteringer)
  - `"vision language action robot manipulation"` (2023-2026, topp 40 etter siteringer)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Lisensiering og vilkår
- **OpenAlex**: https://help.openalex.org/ (CC0-metadata; individuelle lenkede fulltekster har utgiver-/forfatterlisenser).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minimum 3 sekunders høflighetsforsinkelse; verifiser lisens per preprint).

## 4. Språkmatrise for 30 språk (`i18n/locales.json`)

| # | Kode | Engelsk navn | Egennavn | Skriftsystem | Retn | Reserve |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | Engelsk | English | Latn | LTR | `en` |
| 2 | `ko` | Koreansk | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Kinesisk (forenklet) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Kinesisk (tradisjonell) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japansk | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | Tysk | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | Fransk | Français | Latn | LTR | `en` |
| 8 | `es` | Spansk | Español | Latn | LTR | `en` |
| 9 | `pt` | Portugisisk | Português | Latn | LTR | `en` |
| 10 | `it` | Italiensk | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Nederlandsk | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Svensk | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norsk | Norsk | Latn | LTR | `en` |
| 14 | `da` | Dansk | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finsk | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polsk | Polski | Latn | LTR | `en` |
| 17 | `cs` | Tsjekkisk | Čeština | Latn | LTR | `en` |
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
| 29 | `ms` | Malayisk | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filippinsk | Filipino | Latn | LTR | `en` |
