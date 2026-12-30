# Global Humanoid Map: نمایه پژوهش‌ها (`docs/`)

> وب‌اپلیکیشن زنده: **https://jaichangpark.github.io/humanoid-map/**  
> مخزن: **https://github.com/JAICHANGPARK/humanoid-map**  
> تاریخ تصویر وضعیت (`as_of_date`): `2026-12-30`

این نمایه همه گزارش‌های پژوهش عمیق، واژه‌نامه‌های داده و نمودارهای بصری پشتیبان Global Humanoid Atlas را پوشش می‌دهد.

## 1. گزارش‌های پژوهشی

| # | سند | تمرکز |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | چشم‌انداز، معماری چندلایه GeoJSON، راهبرد بومی‌سازی 30 زبانه (i18n) |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | رتبه‌بندی کشورها و نهادها در OpenAlex/arXiv، آزمایشگاه‌های برتر، استنادات |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | سخت‌افزار باز، شبیه‌سازی/RL، WBC، VLA، مجموعه‌داده‌ها، تله‌اپریشن |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | پیش‌بینی‌های بازار، منحنی هزینه BOM، کاتالوگ منطقه‌ای ربات‌ها |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | مگا-راندها، ادغام و تملک (M&A)، عرضه‌های اولیه (IPO)، صندوق‌های دولتی، سرمایه فرامرزی |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | راهبردهای ملی و استانداردهای ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | کانال‌های YouTube سازندگان و آزمایشگاه‌ها، پادکست‌ها، خبرنامه‌ها، کنفرانس‌ها |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | رده‌بندی (humanoid، android، cheetaroid) و واژه‌نامه 30 زبانه |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | طرح‌واره‌های JSON/GeoJSON، پرس‌وجوهای OpenAlex/arXiv، مجوزها |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | بررسی عمیق منظومه چین: 4 خوشه، 15 دانشگاه برتر، 49 ربات، 29 شرکت BOM |

## 2. خلاصه مجموعه‌داده اعتبارسنجی‌شده (`data/`، `i18n/`)

| لایه | تعداد | فایل منبع |
| :--- | ---: | :--- |
| کشورها (شاخص‌های کلان) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| پلتفرم‌های انسان‌نما و چهارپا | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| شرکت‌های زنجیره تأمین سخت‌افزار | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| دانشگاه‌ها و آزمایشگاه‌ها (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| مقالات پژوهشی (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| روندهای انتشار سالانه (2010 تا 2026) | 17 | `data/trends.json` |
| مخازن متن‌باز | 286 | `data/opensource.json` |
| سرمایه‌گذاری‌ها، M&A، IPO و صندوق‌های دولتی | 101 | `data/investments.json` |
| سیاست‌ها و استانداردهای ISO | 62 | `data/policies.json` |
| مقالات خبری جهانی (en/ko/ja/de) | 564 | `data/news.json` |
| مراکز اجتماعی، YouTube و کنفرانس‌ها | 107 | `data/media_channels.json` |
| اصطلاحات واژه‌نامه رباتیک | 82 | `data/glossary.json` |
| زبان‌های پشتیبانی‌شده رابط کاربری (شامل 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| عوارض نقطه‌ای ترکیبی GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

مجموع رکوردهای ساختاریافته اعتبارسنجی‌شده: **5,106** (`python3 scripts/validate_data.py`، 0 خطا).
