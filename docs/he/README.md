# Global Humanoid Map: אינדקס מחקר (`docs/`)

> אפליקציית אינטרנט חיה: **https://jaichangpark.github.io/humanoid-map/**  
> מאגר קוד: **https://github.com/JAICHANGPARK/humanoid-map**  
> תאריך תמונת מצב (`as_of_date`): `2026-12-30`

אינדקס זה מכסה את כל דוחות המחקר המעמיק, מילוני הנתונים והתרשימים החזותיים המניעים את Global Humanoid Atlas.

## 1. דוחות מחקר

| # | מסמך | מוקד |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | חזון, ארכיטקטורת GeoJSON רב-שכבתית, אסטרטגיית i18n ל-30 שפות |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | דירוגי מדינות ומוסדות ב-OpenAlex/arXiv, מעבדות מובילות, ציטוטים |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | חומרה פתוחה, סימולציה/RL, WBC, VLA, מערכי נתונים, טלה-אופרציה |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | תחזיות שוק, עקומת עלויות BOM, קטלוג רובוטים אזורי |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | סבבי-ענק, M&A, הנפקות (IPO), קרנות ממשלתיות, הון חוצה-גבולות |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | אסטרטגיות לאומיות ותקני ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | ערוצי YouTube של OEM/מעבדות, פודקאסטים, ניוזלטרים, כנסים |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | טקסונומיה (הומנואיד, אנדרואיד, cheetaroid) ומילון מונחים ב-30 שפות |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | סכמות JSON/GeoJSON, שאילתות OpenAlex/arXiv, רישיונות |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | צלילה עמוקה לאקוסיסטם של סין: 4 אשכולות, 15 אוניברסיטאות מובילות, 49 רובוטים, 29 חברות BOM |

## 2. סיכום מערך הנתונים המאומת (`data/`, `i18n/`)

| שכבה | כמות | קובץ מקור |
| :--- | ---: | :--- |
| מדינות (מדדי מאקרו) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| פלטפורמות הומנואידים והולכים על ארבע | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| חברות בשרשרת אספקת חומרה | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| אוניברסיטאות ומעבדות (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| מאמרי מחקר (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| מגמות פרסום שנתיות (2010 עד 2026) | 17 | `data/trends.json` |
| מאגרי קוד פתוח | 286 | `data/opensource.json` |
| השקעות, M&A, הנפקות, קרנות ממשלתיות | 101 | `data/investments.json` |
| מדיניות ותקני ISO | 62 | `data/policies.json` |
| כתבות חדשות גלובליות (en/ko/ja/de) | 564 | `data/news.json` |
| מוקדי רשתות חברתיות, YouTube וכנסים | 107 | `data/media_channels.json` |
| מונחים במילון הרובוטיקה | 82 | `data/glossary.json` |
| שפות ממשק משתמש נתמכות (כולל 3 RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| ישויות נקודה משולבות ב-GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

סך רשומות מובנות מאומתות: **5,106** (`python3 scripts/validate_data.py`, 0 שגיאות).
