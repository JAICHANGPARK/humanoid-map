# Global Humanoid Map: Tutkimushakemisto (`docs/`)

> Live-verkkosovellus: **https://jaichangpark.github.io/humanoid-map/**  
> Tietovarasto: **https://github.com/JAICHANGPARK/humanoid-map**  
> Tilannekuvapäivä (`as_of_date`): `2026-12-30`

Tämä hakemisto kattaa kaikki Global Humanoid Atlas -palvelun taustalla olevat syvätutkimusraportit, tietohakemistot ja visuaaliset kaaviot.

## 1. Tutkimusraportit

| # | Asiakirja | Painopiste |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visio, monikerroksinen GeoJSON-arkkitehtuuri, 30 kielen i18n-strategia |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv-maa- ja instituutiosijoitukset, huippulaboratoriot, viittaukset |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Avoin laitteisto, simulointi/RL, WBC, VLA, tietoaineistot, teleoperaatio |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Markkinaennusteet, BOM-kustannuskäyrä, alueellinen robottikatalogi |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Megakierrokset, yrityskaupat (M&A), listautumiset (IPO), valtion rahastot, rajat ylittävä pääoma |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Kansalliset strategiat sekä ISO 10218:2025- ja ISO 25785-1 -standardit |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM-valmistajien ja laboratorioiden YouTube-kanavat, podcastit, uutiskirjeet, konferenssit |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomia (humanoid, android, cheetaroid) ja 30 kielen sanasto |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON-skeemat, OpenAlex/arXiv-haut, lisenssit |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Syväkatsaus Kiinan ekosysteemiin: 4 klusteria, 15 huippuyliopistoa, 49 robottia, 29 BOM-yritystä |

## 2. Validoidun tietoaineiston yhteenveto (`data/`, `i18n/`)

| Taso | Määrä | Lähdetiedosto |
| :--- | ---: | :--- |
| Maat (makroindikaattorit) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Humanoidi- ja nelijalkaiset alustat | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Laitteiston toimitusketjuyritykset | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Yliopistot ja laboratoriot (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Tutkimusartikkelit (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Vuosittaiset julkaisutrendit (2010-2026) | 17 | `data/trends.json` |
| Avoimen lähdekoodin tietovarastot | 286 | `data/opensource.json` |
| Investoinnit, M&A, IPO:t, valtion rahastot | 101 | `data/investments.json` |
| Politiikat ja ISO-standardit | 62 | `data/policies.json` |
| Globaalit uutisartikkelit (en/ko/ja/de) | 564 | `data/news.json` |
| Sosiaalisen median, YouTube- ja konferenssikeskukset | 107 | `data/media_channels.json` |
| Robotiikan sanaston termit | 82 | `data/glossary.json` |
| Tuetut käyttöliittymäkielet (sis. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Yhdistetyt GeoJSON-pistekohteet | 1,377 | `data/geo/global_all_layers.geojson` |

Validoituja jäsenneltyjä tietueita yhteensä: **5,106** (`python3 scripts/validate_data.py`, 0 virhettä).
