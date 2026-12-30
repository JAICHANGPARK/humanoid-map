# 08. Tietohakemisto, keräilyhaut ja 30 kielen kielialuematriisi

> Tilannekuvapäivä (`as_of_date`): `2026-12-30` | Muodollinen JSON-skeema: `../data/schema/data-schema.json`

## 1. Koordinaatisto ja datakäytännöt

- **Standardi JSON (`data/*.json`)**: Eksplisiittiset numeeriset kentät `lat` (`-90..90`) ja `lng` (`-180..180`), WGS84-datumi
- **GeoJSON (`data/geo/*.geojson`)**: Tiukka RFC 7946 -järjestys: `geometry.coordinates` on aina **`[lng, lat]`**
- **Maakoodit**: Suuraakkosinen ISO 3166-1 alpha-2, joka kattaa **92 maata** tiedostossa `countries.json` (0 viite-eheysvaroitusta)
- **Viittaukset ja arviot**: Jokainen markkina-, investointi- ja politiikkatietue sisältää kentän `source_url` tai `sources[]`, ja ehdolliset tavoitteet sekä arvioidut hinnat on merkitty eksplisiittisesti

## 2. Kokoelman kenttäsanakirja

| Tiedosto | Avain- / pakolliset kentät | Huomautukset |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Automaattisesti aggregoitu skriptillä `build_research_datasets.py` tiukoista 5-polkuisista OpenAlex-määristä ja muista kokoelmista (92 maata) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Erähaku OpenAlex `institutions` API -rajapinnasta (600 instituutiota) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): yhteensä 2,959 teosta |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 tiukat vuosittaiset OpenAlex-määrät 5 polulla (humanoid, vla, locomotion, manipulation, robotics) sekä hakujen metatiedot |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 alustaa (`commercial`, `pilot`, `rd`, `historical`), 47 varmennettua tuotekuvaa |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 globaalia toimilaite-, puolijohde- ja anturitoimittajaa |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 GitHub GraphQL -varmennettua tietovarastoa (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 kauppaa; julkistamattomat summat (esim. listautumisilmoitukset) pysyvät arvossa `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 tietuetta luokissa `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikkelia, 195 julkaisijaa, 256 varmennettua artikkeli-/robottikuvaa (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` konferensseille) | 107 YouTube-kanavaa, laboratorioportaalia, tiedelehteä, podcastia, uutiskirjettä, yhteisöä ja konferenssia |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termiä, jotka erottavat ISO-standardit alueellisista/sukulinjatermeistä (`cheetaroid`) |

## 3. OpenAlex-, arXiv- ja GitHub-keräysputket

Toistettavat skriptit:
- `scripts/refresh_papers.py` (OpenAlexin vuosittaiset trendit, maa-/instituutiomäärät, 16 aihesivua, 500+ instituutiota sekä 12 arXiv `cs.RO` -hakua)
- `scripts/harvest_github_repos.py` (16 GitHub Search API -hakua + GraphQL-erärikastus tähdille, haaroituksille ja sijainneille)
- `scripts/expand_curated_datasets.py` (idempotentti laajennus maille, roboteille, toimitusketjulle, investoinneille, politiikoille, medialle ja sanastolle)
- `scripts/build_research_datasets.py` (generoi uudelleen kaikki JSON- ja GeoJSON-tasot)

### OpenAlex-aihetunnisteet (Topic ID)
- `T10879`: Robottien liikkuminen ja säätö
- `T10653`: Robottimanipulaatio ja oppiminen
- `T10709`: Sosiaalinen robottivuorovaikutus ja HRI

### Keskeiset API-haut (tiukka 5-polkuinen erottelu)
- Täysimääräinen laskenta-aggregointi maan, instituution ja vuoden mukaan (ohittaen satunnaiset maininnat):
  - **Humanoidi (tiukka)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (tiukka)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Liikkuminen (Locomotion)**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulaatio (Manipulation)**: `topics.id:T10653,publication_year:2020-2026`
  - **Yleinen robotiikka (vertailutaso)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Eniten viitattujen artikkelien haut:
  - `"humanoid robot"` (2021-2026, top 50 viittausten mukaan)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 viittausten mukaan)
  - `"vision language action robot manipulation"` (2023-2026, top 40 viittausten mukaan)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Lisensointi ja ehdot
- **OpenAlex**: https://help.openalex.org/ (CC0-metatiedot; yksittäisillä linkitetyillä kokoteksteillä on julkaisijan/tekijän lisenssit).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (vähintään 3 sekunnin kohteliaisuusviive; tarkista esijulkaisukohtainen lisenssi).

## 4. 30 kielen kielialuematriisi (`i18n/locales.json`)

| # | Koodi | Englanninkielinen nimi | Omankielinen nimi | Kirjoitusjärjestelmä | Suunta | Varajärjestelmä |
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
