# Global Humanoid Map: Indeks Penyelidikan (`docs/`)

> Aplikasi web langsung: **https://jaichangpark.github.io/humanoid-map/**  
> Repositori: **https://github.com/JAICHANGPARK/humanoid-map**  
> Tarikh petikan (`as_of_date`): `2026-12-30`

Indeks ini merangkumi semua laporan penyelidikan mendalam, kamus data, dan rajah visual yang menggerakkan Global Humanoid Atlas.

## 1. Laporan penyelidikan

| # | Dokumen | Fokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visi, seni bina GeoJSON berbilang lapisan, strategi i18n 30 bahasa |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Kedudukan negara dan institusi OpenAlex/arXiv, makmal teratas, sitasi |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Perkakasan terbuka, simulasi/RL, WBC, VLA, set data, teleoperasi |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Ramalan pasaran, lengkung kos BOM, katalog robot serantau |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Pusingan mega, M&A, IPO, dana negeri, modal rentas sempadan |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Strategi kebangsaan dan piawaian ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Saluran YouTube OEM/makmal, podcast, surat berita, persidangan |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomi (humanoid, android, cheetaroid) dan glosari 30 bahasa |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Skema JSON/GeoJSON, pertanyaan OpenAlex/arXiv, lesen |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Analisis mendalam ekosistem China: 4 kluster, 15 universiti teratas, 49 robot, 29 firma BOM |

## 2. Ringkasan set data yang disahkan (`data/`, `i18n/`)

| Lapisan | Bilangan | Fail sumber |
| :--- | ---: | :--- |
| Negara (penunjuk makro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Platform humanoid & kuadruped | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Firma rantaian bekalan perkakasan | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universiti & makmal (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Kertas penyelidikan (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Trend penerbitan tahunan (2010 hingga 2026) | 17 | `data/trends.json` |
| Repositori sumber terbuka | 286 | `data/opensource.json` |
| Pelaburan, M&A, IPO, dana negeri | 101 | `data/investments.json` |
| Dasar & piawaian ISO | 62 | `data/policies.json` |
| Artikel berita global (en/ko/ja/de) | 564 | `data/news.json` |
| Hab sosial, YouTube & persidangan | 107 | `data/media_channels.json` |
| Istilah glosari robotik | 82 | `data/glossary.json` |
| Tempatan UI yang disokong (termasuk 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Ciri titik GeoJSON gabungan | 1,377 | `data/geo/global_all_layers.geojson` |

Jumlah rekod berstruktur yang disahkan: **5,106** (`python3 scripts/validate_data.py`, 0 ralat).
