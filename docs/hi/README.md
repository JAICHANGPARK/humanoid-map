# Global Humanoid Map: अनुसंधान सूचकांक (`docs/`)

> लाइव वेब ऐप: **https://jaichangpark.github.io/humanoid-map/**  
> रिपॉजिटरी: **https://github.com/JAICHANGPARK/humanoid-map**  
> स्नैपशॉट तिथि (`as_of_date`): `2026-12-30`

यह सूचकांक Global Humanoid Atlas को संचालित करने वाली सभी गहन-अनुसंधान रिपोर्ट, डेटा डिक्शनरी और विज़ुअल आरेखों को कवर करता है।

## 1. अनुसंधान रिपोर्ट

| # | दस्तावेज़ | मुख्य विषय |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | विज़न, बहु-स्तरीय GeoJSON आर्किटेक्चर, 30-भाषा i18n रणनीति |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv देश और संस्थान रैंकिंग, शीर्ष प्रयोगशालाएँ, उद्धरण |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | ओपन हार्डवेयर, सिमुलेशन/RL, WBC, VLA, डेटासेट, टेलीऑपरेशन |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | बाज़ार पूर्वानुमान, BOM लागत वक्र, क्षेत्रीय रोबोट कैटलॉग |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | मेगा राउंड, M&A, IPO, राज्य निधि, सीमा-पार पूंजी |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | राष्ट्रीय रणनीतियाँ और ISO 10218:2025 / ISO 25785-1 मानक |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM/प्रयोगशाला YouTube चैनल, पॉडकास्ट, न्यूज़लेटर, सम्मेलन |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | वर्गीकरण (ह्यूमनॉइड, एंड्रॉइड, चीटारॉइड) और 30-भाषा शब्दावली |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON स्कीमा, OpenAlex/arXiv क्वेरीज़, लाइसेंस |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | चीन पारिस्थितिकी तंत्र गहन विश्लेषण: 4 क्लस्टर, शीर्ष 15 विश्वविद्यालय, 49 रोबोट, 29 BOM कंपनियाँ |

## 2. सत्यापित डेटासेट सारांश (`data/`, `i18n/`)

| स्तर | संख्या | स्रोत फ़ाइल |
| :--- | ---: | :--- |
| देश (मैक्रो संकेतक) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| ह्यूमनॉइड और क्वाड्रुपेड प्लेटफ़ॉर्म | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| हार्डवेयर आपूर्ति-श्रृंखला कंपनियाँ | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| विश्वविद्यालय और प्रयोगशालाएँ (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| शोध पत्र (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| वार्षिक प्रकाशन रुझान (2010 से 2026) | 17 | `data/trends.json` |
| ओपन-सोर्स रिपॉजिटरी | 286 | `data/opensource.json` |
| निवेश, M&A, IPO, राज्य निधि | 101 | `data/investments.json` |
| नीतियाँ और ISO मानक | 62 | `data/policies.json` |
| वैश्विक समाचार लेख (en/ko/ja/de) | 564 | `data/news.json` |
| सोशल, YouTube और सम्मेलन हब | 107 | `data/media_channels.json` |
| रोबोटिक्स शब्दावली पद | 82 | `data/glossary.json` |
| समर्थित UI लोकेल (3 RTL सहित) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| संयुक्त GeoJSON बिंदु फ़ीचर | 1,377 | `data/geo/global_all_layers.geojson` |

कुल सत्यापित संरचित रिकॉर्ड: **5,106** (`python3 scripts/validate_data.py`, 0 त्रुटियाँ)।
