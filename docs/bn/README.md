# Global Humanoid Map: গবেষণা সূচিপত্র (`docs/`)

> লাইভ ওয়েব অ্যাপ: **https://jaichangpark.github.io/humanoid-map/**  
> রিপোজিটরি: **https://github.com/JAICHANGPARK/humanoid-map**  
> স্ন্যাপশটের তারিখ (`as_of_date`): `2026-12-30`

এই সূচিপত্রে Global Humanoid Atlas-এর ভিত্তি হিসেবে কাজ করা সমস্ত গভীর-গবেষণা প্রতিবেদন, ডেটা ডিকশনারি এবং ভিজ্যুয়াল ডায়াগ্রাম অন্তর্ভুক্ত রয়েছে।

## 1. গবেষণা প্রতিবেদন

| # | নথি | মূল বিষয় |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | দৃষ্টিভঙ্গি, মাল্টি-লেয়ার GeoJSON আর্কিটেকচার, 30-ভাষার i18n কৌশল |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv দেশ ও প্রতিষ্ঠানের র‍্যাঙ্কিং, শীর্ষ ল্যাব, সাইটেশন |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | ওপেন হার্ডওয়্যার, সিমুলেশন/RL, WBC, VLA, ডেটাসেট, টেলিঅপারেশন |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | বাজারের পূর্বাভাস, BOM ব্যয়ের বক্ররেখা, আঞ্চলিক রোবট ক্যাটালগ |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | মেগা রাউন্ড, M&A, IPO, রাষ্ট্রীয় তহবিল, আন্তঃসীমান্ত মূলধন |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | জাতীয় কৌশল এবং ISO 10218:2025 / ISO 25785-1 মানদণ্ড |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM/ল্যাব YouTube চ্যানেল, পডকাস্ট, নিউজলেটার, কনফারেন্স |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | শ্রেণিবিন্যাস (humanoid, android, cheetaroid) এবং 30-ভাষার শব্দকোষ |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON স্কিমা, OpenAlex/arXiv কুয়েরি, লাইসেন্স |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | চীন ইকোসিস্টেম গভীর বিশ্লেষণ: 4টি ক্লাস্টার, শীর্ষ 15টি বিশ্ববিদ্যালয়, 49টি রোবট, 29টি BOM প্রতিষ্ঠান |

## 2. যাচাইকৃত ডেটাসেটের সারসংক্ষেপ (`data/`, `i18n/`)

| স্তর | সংখ্যা | উৎস ফাইল |
| :--- | ---: | :--- |
| দেশ (সামষ্টিক সূচক) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| হিউম্যানয়েড ও কোয়াড্রুপেড প্ল্যাটফর্ম | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| হার্ডওয়্যার সাপ্লাই-চেইন প্রতিষ্ঠান | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| বিশ্ববিদ্যালয় ও ল্যাব (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| গবেষণাপত্র (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| বার্ষিক প্রকাশনার প্রবণতা (2010 থেকে 2026) | 17 | `data/trends.json` |
| ওপেন-সোর্স রিপোজিটরি | 286 | `data/opensource.json` |
| বিনিয়োগ, M&A, IPO, রাষ্ট্রীয় তহবিল | 101 | `data/investments.json` |
| নীতিমালা ও ISO মানদণ্ড | 62 | `data/policies.json` |
| বৈশ্বিক সংবাদ নিবন্ধ (en/ko/ja/de) | 564 | `data/news.json` |
| সোশ্যাল, YouTube এবং কনফারেন্স হাব | 107 | `data/media_channels.json` |
| রোবটিক্স শব্দকোষের পদ | 82 | `data/glossary.json` |
| সমর্থিত UI লোকেল (3টি RTL সহ) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| সম্মিলিত GeoJSON পয়েন্ট ফিচার | 1,377 | `data/geo/global_all_layers.geojson` |

মোট যাচাইকৃত কাঠামোগত রেকর্ড: **5,106** (`python3 scripts/validate_data.py`, 0 ত্রুটি)।
