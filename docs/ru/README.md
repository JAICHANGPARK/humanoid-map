# Global Humanoid Map: Индекс исследований (`docs/`)

> Веб-приложение: **https://jaichangpark.github.io/humanoid-map/**  
> Репозиторий: **https://github.com/JAICHANGPARK/humanoid-map**  
> Дата снимка (`as_of_date`): `2026-12-30`

Этот индекс объединяет все аналитические отчеты, словари данных и визуальные диаграммы, лежащие в основе Global Humanoid Atlas.

## 1. Исследовательские отчеты

| # | Документ | Тема |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Видение, многослойная архитектура GeoJSON, стратегия i18n на 30 языков |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Рейтинги стран и организаций OpenAlex/arXiv, ведущие лаборатории, цитирования |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Открытое железо, симуляция/RL, WBC, VLA, датасеты, телеоперация |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Прогнозы рынка, кривая стоимости BOM, региональный каталог роботов |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Мегараунды, M&A, IPO, госфонды, трансграничный капитал |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Национальные стратегии и стандарты ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | YouTube-каналы OEM и лабораторий, подкасты, рассылки, конференции |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Таксономия (гуманоид, андроид, чиитароид) и глоссарий на 30 языков |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Схемы JSON/GeoJSON, запросы OpenAlex/arXiv, лицензии |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Глубокий анализ экосистемы Китая: 4 кластера, топ-15 вузов, 49 роботов, 29 поставщиков BOM |

## 2. Сводка проверенных датасетов (`data/`, `i18n/`)

| Слой | Количество | Исходный файл |
| :--- | ---: | :--- |
| Страны (макропоказатели) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Гуманоидные и четвероногие платформы | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Компании цепочки поставок | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Университеты и лаборатории (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Научные статьи (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Годовые тренды публикаций (2010-2026) | 17 | `data/trends.json` |
| Репозитории с открытым кодом | 286 | `data/opensource.json` |
| Инвестиции, M&A, IPO, госфонды | 101 | `data/investments.json` |
| Политики и стандарты ISO | 62 | `data/policies.json` |
| Глобальные новостные статьи (en/ko/ja/de) | 564 | `data/news.json` |
| Соцсети, YouTube и конференции | 107 | `data/media_channels.json` |
| Термины глоссария робототехники | 82 | `data/glossary.json` |
| Поддерживаемые языки интерфейса (включая 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Объединенные точечные объекты GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

Всего проверенных структурированных записей: **5,106** (`python3 scripts/validate_data.py`, 0 ошибок).
