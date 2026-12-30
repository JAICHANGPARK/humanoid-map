# Global Humanoid Map: Покажчик досліджень (`docs/`)

> Інтерактивний вебзастосунок: **https://jaichangpark.github.io/humanoid-map/**  
> Репозиторій: **https://github.com/JAICHANGPARK/humanoid-map**  
> Дата знімка (`as_of_date`): `2026-12-30`

Цей покажчик охоплює всі аналітичні звіти, словники даних і візуальні діаграми, що лежать в основі Global Humanoid Atlas.

## 1. Дослідницькі звіти

| # | Документ | Фокус |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Бачення, багатошарова архітектура GeoJSON, стратегія i18n для 30 мов |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Рейтинги країн і установ за OpenAlex/arXiv, провідні лабораторії, цитування |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Відкрите апаратне забезпечення, симуляція/RL, WBC, VLA, набори даних, телеоперація |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Прогнози ринку, крива вартості BOM, регіональний каталог роботів |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Мегараунди, M&A, IPO, державні фонди, транскордонний капітал |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Національні стратегії та стандарти ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-канали OEM і лабораторій, подкасти, розсилки, конференції |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Таксономія (humanoid, android, cheetaroid) і глосарій 30 мовами |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Схеми JSON/GeoJSON, запити OpenAlex/arXiv, ліцензії |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Глибокий огляд екосистеми Китаю: 4 кластери, топ-15 університетів, 49 роботів, 29 компаній BOM |

## 2. Зведення валідованих наборів даних (`data/`, `i18n/`)

| Шар | Кількість | Файл джерела |
| :--- | ---: | :--- |
| Країни (макропоказники) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Гуманоїдні та чотириногі платформи | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Компанії апаратного ланцюга постачання | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Університети та лабораторії (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Наукові статті (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Річні тренди публікацій (2010 - 2026) | 17 | `data/trends.json` |
| Репозиторії з відкритим вихідним кодом | 286 | `data/opensource.json` |
| Інвестиції, M&A, IPO, державні фонди | 101 | `data/investments.json` |
| Політики та стандарти ISO | 62 | `data/policies.json` |
| Глобальні новини (en/ko/ja/de) | 564 | `data/news.json` |
| Соціальні мережі, YouTube і конференц-хаби | 107 | `data/media_channels.json` |
| Терміни глосарія робототехніки | 82 | `data/glossary.json` |
| Підтримувані локалі інтерфейсу (вкл. 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Об'єднані точкові об'єкти GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

Загальна кількість валідованих структурованих записів: **5,106** (`python3 scripts/validate_data.py`, 0 помилок).
