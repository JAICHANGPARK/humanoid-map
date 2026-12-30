# Global Humanoid Map: فهرس الأبحاث (`docs/`)

> تطبيق الويب المباشر: **https://jaichangpark.github.io/humanoid-map/**  
> المستودع: **https://github.com/JAICHANGPARK/humanoid-map**  
> تاريخ اللقطة (`as_of_date`): `2026-12-30`

يغطي هذا الفهرس جميع تقارير الأبحاث المتعمقة، وقواميس البيانات، والمخططات المرئية التي تشغل Global Humanoid Atlas.

## 1. تقارير الأبحاث

| # | المستند | التركيز |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | الرؤية، بنية GeoJSON متعددة الطبقات، استراتيجية التدويل (i18n) لـ 30 لغة |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | تصنيفات الدول والمؤسسات في OpenAlex/arXiv، أبرز المختبرات، الاستشهادات |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | العتاد المفتوح، المحاكاة والتعلم المعزز (RL)، التحكم بكامل الجسم (WBC)، نماذج VLA، مجموعات البيانات، التشغيل عن بعد |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | توقعات السوق، منحنى تكلفة قائمة المواد (BOM)، دليل الروبوتات الإقليمي |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | الجولات الاستثمارية الضخمة، الاندماج والاستحواذ (M&A)، الاكتتابات العامة (IPO)، الصناديق الحكومية، رأس المال العابر للحدود |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | الاستراتيجيات الوطنية ومعايير ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | قنوات YouTube للشركات المصنعة والمختبرات، البودكاست، النشرات الإخبارية، المؤتمرات |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | التصنيف (humanoid، android، cheetaroid) ومعجم المصطلحات بـ 30 لغة |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | مخططات JSON/GeoJSON، استعلامات OpenAlex/arXiv، التراخيص |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | دراسة معمقة لمنظومة الصين: 4 تجمعات، أفضل 15 جامعة، 49 روبوتاً، 29 شركة في سلسلة توريد BOM |

## 2. ملخص مجموعات البيانات الموثقة (`data/`, `i18n/`)

| الطبقة | العدد | الملف المصدر |
| :--- | ---: | :--- |
| الدول (مؤشرات الاقتصاد الكلي) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| منصات الروبوتات البشرية ورباعية الأرجل | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| شركات سلسلة توريد العتاد | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| الجامعات والمختبرات (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| الأوراق البحثية (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| اتجاهات النشر السنوية (2010 إلى 2026) | 17 | `data/trends.json` |
| المستودعات مفتوحة المصدر | 286 | `data/opensource.json` |
| الاستثمارات، M&A، IPOs، الصناديق الحكومية | 101 | `data/investments.json` |
| السياسات ومعايير ISO | 62 | `data/policies.json` |
| المقالات الإخبارية العالمية (en/ko/ja/de) | 564 | `data/news.json` |
| مراكز التواصل الاجتماعي وYouTube والمؤتمرات | 107 | `data/media_channels.json` |
| مصطلحات معجم الروبوتات | 82 | `data/glossary.json` |
| لغات واجهة المستخدم المدعومة (بما فيها 3 لغات RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| معالم النقاط المدمجة في GeoJSON | 1,377 | `data/geo/global_all_layers.geojson` |

إجمالي السجلات المهيكلة الموثقة: **5,106** (`python3 scripts/validate_data.py`, 0 أخطاء).
