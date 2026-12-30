# 08. Datový slovník, sběrné dotazy a matice 30 jazykových lokalizací

> Datum snímku (`as_of_date`): `2026-12-30` | Formální schéma JSON: `../data/schema/data-schema.json`

## 1. Souřadnicový systém a datové konvence

- **Standardní JSON (`data/*.json`)**: Explicitní číselná pole `lat` (`-90..90`) a `lng` (`-180..180`), geodetický systém WGS84
- **GeoJSON (`data/geo/*.geojson`)**: Přísné pořadí podle RFC 7946: `geometry.coordinates` je vždy **`[lng, lat]`**
- **Kódy zemí**: Velká písmena podle ISO 3166-1 alpha-2 pokrývající **92 zemí** v `countries.json` (0 varování referenční integrity)
- **Citace a odhady**: Každý záznam o trhu, investicích a politikách obsahuje `source_url` nebo `sources[]`, přičemž podmíněné cíle a odhadované ceny jsou explicitně označeny

## 2. Slovník polí kolekcí

| Soubor | Klíčová / povinná pole | Poznámky |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automaticky agregováno skriptem `build_research_datasets.py` z přísných 5stopých počtů OpenAlex a dalších kolekcí (92 zemí) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Dávkový dotaz z API `institutions` služby OpenAlex (600 institucí) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): celkem 2,959 prací |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Přísné roční počty OpenAlex pro roky 2010-2026 v 5 oblastech (humanoid, vla, locomotion, manipulation, robotics) plus metadata dotazů |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platforem (`commercial`, `pilot`, `rd`, `historical`), 47 ověřených produktových fotografií |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globálních dodavatelů aktuátorů, polovodičů a senzorů |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 repozitářů ověřených přes GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 transakcí; nezveřejněné částky (např. podání k IPO) zůstávají `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 záznamů napříč kategoriemi `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 článků, 195 vydavatelů, 256 ověřených obrázků článků a robotů (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` pro konference) | 107 YouTube kanálů, portálů laboratoří, časopisů, podcastů, newsletterů, komunit a konferencí |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 pojmů oddělujících normy ISO od regionálních/linijních pojmů (`cheetaroid`) |

## 3. Pipeline pro sběr dat z OpenAlex, arXiv a GitHubu

Reprodukovatelné skripty:
- `scripts/refresh_papers.py` (roční trendy OpenAlex, počty podle zemí a institucí, 16 tematických stránek, 500+ institucí a 12 dotazů arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 dotazů GitHub Search API + dávkové obohacení přes GraphQL o hvězdičky, forky a lokality)
- `scripts/expand_curated_datasets.py` (idempotentní rozšíření pro země, roboty, dodavatelský řetězec, investice, politiky, média a glosář)
- `scripts/build_research_datasets.py` (přegeneruje všechny vrstvy JSON a GeoJSON)

### ID témat v OpenAlex
- `T10879`: Robotická lokomoce a řízení
- `T10653`: Robotická manipulace a učení
- `T10709`: Sociální interakce s roboty a HRI

### Klíčové dotazy API (přísné oddělení 5 stop)
- Agregace s plným započítáváním podle země, instituce a roku (bez okrajových zmínek):
  - **Humanoid (přísný)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (přísný)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Lokomoce**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulace**: `topics.id:T10653,publication_year:2020-2026`
  - **Obecná robotika (srovnávací základ)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Dotazy na nejcitovanější články:
  - `"humanoid robot"` (2021-2026, top 50 podle citací)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 podle citací)
  - `"vision language action robot manipulation"` (2023-2026, top 40 podle citací)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licence a podmínky
- **OpenAlex**: https://help.openalex.org/ (metadata CC0; jednotlivé odkazované plné texty podléhají licencím vydavatelů nebo autorů).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (minimální prodleva zdvořilosti 3 sekundy; ověřte licenci u každého preprintu).

## 4. Matice 30 jazykových lokalizací (`i18n/locales.json`)

| # | Kód | Název v angličtině | Nativní název | Písmo | Směr | Záložní jazyk |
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
