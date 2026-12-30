# Global Humanoid Map: Araştırma Dizini (`docs/`)

> Canlı web uygulaması: **https://jaichangpark.github.io/humanoid-map/**  
> Depo: **https://github.com/JAICHANGPARK/humanoid-map**  
> Anlık görüntü tarihi (`as_of_date`): `2026-12-30`

Bu dizin, Global Humanoid Atlas'a güç veren tüm derin araştırma raporlarını, veri sözlüklerini ve görsel diyagramları kapsar.

## 1. Araştırma raporları

| # | Belge | Odak |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Vizyon, çok katmanlı GeoJSON mimarisi, 30 dilli i18n stratejisi |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv ülke ve kurum sıralamaları, önde gelen laboratuvarlar, atıflar |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Açık donanım, simülasyon/RL, WBC, VLA, veri kümeleri, teleoperasyon |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Pazar tahminleri, BOM maliyet eğrisi, bölgesel robot kataloğu |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Mega turlar, M&A, halka arzlar (IPO), devlet fonları, sınır ötesi sermaye |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Ulusal stratejiler ve ISO 10218:2025 / ISO 25785-1 standartları |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM/laboratuvar YouTube kanalları, podcast'ler, bültenler, konferanslar |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Taksonomi (humanoid, android, cheetaroid) ve 30 dilli terimler sözlüğü |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON şemaları, OpenAlex/arXiv sorguları, lisanslar |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Çin ekosistemi derinlemesine incelemesi: 4 küme, ilk 15 üniversite, 49 robot, 29 BOM firması |

## 2. Doğrulanmış veri kümesi özeti (`data/`, `i18n/`)

| Katman | Sayı | Kaynak dosya |
| :--- | ---: | :--- |
| Ülkeler (makro göstergeler) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| İnsansı ve dört ayaklı platformlar | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Donanım tedarik zinciri firmaları | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Üniversiteler ve laboratuvarlar (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Araştırma makaleleri (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Yıllık yayın eğilimleri (2010 - 2026) | 17 | `data/trends.json` |
| Açık kaynak depoları | 286 | `data/opensource.json` |
| Yatırımlar, M&A, halka arzlar, devlet fonları | 101 | `data/investments.json` |
| Politikalar ve ISO standartları | 62 | `data/policies.json` |
| Küresel haber makaleleri (en/ko/ja/de) | 564 | `data/news.json` |
| Sosyal medya, YouTube ve konferans merkezleri | 107 | `data/media_channels.json` |
| Robotik terimler sözlüğü | 82 | `data/glossary.json` |
| Desteklenen arayüz yerelleri (3 RTL dahil) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Birleştirilmiş GeoJSON nokta özellikleri | 1,377 | `data/geo/global_all_layers.geojson` |

Toplam doğrulanmış yapılandırılmış kayıt: **5,106** (`python3 scripts/validate_data.py`, 0 hata).
