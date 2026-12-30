# Global Humanoid Map: Indeks Riset (`docs/`)

> Aplikasi web langsung: **https://jaichangpark.github.io/humanoid-map/**  
> Repositori: **https://github.com/JAICHANGPARK/humanoid-map**  
> Tanggal cuplikan (`as_of_date`): `2026-12-30`

Indeks ini mencakup seluruh laporan riset mendalam, kamus data, dan diagram visual yang mendukung Global Humanoid Atlas.

## 1. Laporan riset

| # | Dokumen | Fokus |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Visi, arsitektur GeoJSON multi-lapis, strategi i18n 30 bahasa |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Peringkat negara dan institusi OpenAlex/arXiv, laboratorium teratas, sitasi |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Perangkat keras terbuka, simulasi/RL, WBC, VLA, set data, teleoperasi |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Prakiraan pasar, kurva biaya BOM, katalog robot regional |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Putaran pendanaan besar, M&A, IPO, dana pemerintah, modal lintas batas |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Strategi nasional serta standar ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Kanal YouTube OEM/lab, siniar, buletin, konferensi |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomi (humanoid, android, cheetaroid) dan glosarium 30 bahasa |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Skema JSON/GeoJSON, kueri OpenAlex/arXiv, lisensi |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Analisis mendalam ekosistem Tiongkok: 4 klaster, 15 universitas teratas, 49 robot, 29 perusahaan BOM |

## 2. Ringkasan set data tervalidasi (`data/`, `i18n/`)

| Lapisan | Jumlah | Berkas sumber |
| :--- | ---: | :--- |
| Negara (indikator makro) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Platform humanoid & kuadruped | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Perusahaan rantai pasok perangkat keras | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Universitas & laboratorium (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Makalah riset (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Tren publikasi tahunan (2010 hingga 2026) | 17 | `data/trends.json` |
| Repositori sumber terbuka | 286 | `data/opensource.json` |
| Investasi, M&A, IPO, dana pemerintah | 101 | `data/investments.json` |
| Kebijakan & standar ISO | 62 | `data/policies.json` |
| Artikel berita global (en/ko/ja/de) | 564 | `data/news.json` |
| Pusat media sosial, YouTube & konferensi | 107 | `data/media_channels.json` |
| Istilah glosarium robotika | 82 | `data/glossary.json` |
| Lokal UI yang didukung (termasuk 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Fitur titik GeoJSON gabungan | 1,377 | `data/geo/global_all_layers.geojson` |

Total catatan terstruktur yang tervalidasi: **5,106** (`python3 scripts/validate_data.py`, 0 galat).
