# Global Humanoid Map: Indice della ricerca (`docs/`)

> App web live: **https://jaichangpark.github.io/humanoid-map/**  
> Repository: **https://github.com/JAICHANGPARK/humanoid-map**  
> Data dello snapshot (`as_of_date`): `2026-12-30`

Questo indice raccoglie tutti i report di ricerca approfondita, i dizionari dei dati e i diagrammi visivi che alimentano il Global Humanoid Atlas.

## 1. Report di ricerca

| # | Documento | Ambito |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visione, architettura GeoJSON multi-livello, strategia i18n in 30 lingue |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Classifiche OpenAlex/arXiv per paese e istituzione, principali laboratori, citazioni |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Hardware aperto, simulazione/RL, WBC, VLA, dataset, teleoperazione |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Previsioni di mercato, curva dei costi BOM, catalogo regionale dei robot |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Mega-round, M&A, IPO, fondi statali, capitali transfrontalieri |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Strategie nazionali e standard ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Canali YouTube di OEM/laboratori, podcast, newsletter, conferenze |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Tassonomia (umanoide, androide, cheetaroid) e glossario in 30 lingue |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Schemi JSON/GeoJSON, query OpenAlex/arXiv, licenze |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Approfondimento sull'ecosistema cinese: 4 cluster, prime 15 università, 49 robot, 29 aziende BOM |

## 2. Riepilogo dei dataset validati (`data/`, `i18n/`)

| Livello | Conteggio | File sorgente |
| :--- | ---: | :--- |
| Paesi (indicatori macro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Piattaforme umanoidi e quadrupedi | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Aziende della catena di fornitura hardware | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Università e laboratori (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Articoli di ricerca (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Trend annuali delle pubblicazioni (2010-2026) | 17 | `data/trends.json` |
| Repository open-source | 286 | `data/opensource.json` |
| Investimenti, M&A, IPO, fondi statali | 101 | `data/investments.json` |
| Politiche e standard ISO | 62 | `data/policies.json` |
| Articoli di notizie globali (en/ko/ja/de) | 564 | `data/news.json` |
| Hub social, YouTube e conferenze | 107 | `data/media_channels.json` |
| Termini del glossario di robotica | 82 | `data/glossary.json` |
| Lingue dell'interfaccia supportate (incl. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Feature puntuali GeoJSON combinate | 1,377 | `data/geo/global_all_layers.geojson` |

Totale record strutturati validati: **5,106** (`python3 scripts/validate_data.py`, 0 errori).
