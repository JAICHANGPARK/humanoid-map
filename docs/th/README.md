# Global Humanoid Map: ดัชนีงานวิจัย (`docs/`)

> เว็บแอปพลิเคชันจริง: **https://jaichangpark.github.io/humanoid-map/**  
> คลังโค้ด (Repository): **https://github.com/JAICHANGPARK/humanoid-map**  
> วันที่เก็บข้อมูลภาพรวม (`as_of_date`): `2026-12-30`

ดัชนีนี้ครอบคลุมรายงานวิจัยเชิงลึก พจนานุกรมข้อมูล และแผนภาพประกอบทั้งหมดที่ขับเคลื่อน Global Humanoid Atlas

## 1. รายงานวิจัย

| # | เอกสาร | ประเด็นหลัก |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | วิสัยทัศน์ สถาปัตยกรรม GeoJSON หลายชั้น และกลยุทธ์ i18n รองรับ 30 ภาษา |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | การจัดอันดับประเทศและสถาบันบน OpenAlex/arXiv ห้องปฏิบัติการชั้นนำ และการอ้างอิง |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | ฮาร์ดแวร์แบบเปิด การจำลอง/RL, WBC, VLA, ชุดข้อมูล และการควบคุมระยะไกล (teleoperation) |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | การคาดการณ์ตลาด เส้นโค้งต้นทุน BOM และแค็ตตาล็อกหุ่นยนต์รายภูมิภาค |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | การระดมทุนขนาดใหญ่ (Mega rounds), M&A, IPO, กองทุนภาครัฐ และเงินทุนข้ามพรมแดน |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | ยุทธศาสตร์ระดับชาติ และมาตรฐาน ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | ช่อง YouTube ของ OEM/ห้องปฏิบัติการ พอดแคสต์ จดหมายข่าว และงานประชุมวิชาการ |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | อนุกรมวิธาน (humanoid, android, cheetaroid) และอภิธานศัพท์ 30 ภาษา |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | สคีมา JSON/GeoJSON การสืบค้น OpenAlex/arXiv และสัญญาอนุญาต |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | เจาะลึกระบบนิเวศของจีน: 4 คลัสเตอร์, 15 มหาวิทยาลัยชั้นนำ, หุ่นยนต์ 49 รุ่น และบริษัท BOM 29 แห่ง |

## 2. สรุปชุดข้อมูลที่ผ่านการตรวจสอบแล้ว (`data/`, `i18n/`)

| ชั้นข้อมูล | จำนวน | ไฟล์ต้นทาง |
| :--- | ---: | :--- |
| ประเทศ (ตัวชี้วัดระดับมหภาค) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| แพลตฟอร์มหุ่นยนต์ฮิวแมนนอยด์และหุ่นยนต์สี่ขา | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| บริษัทในห่วงโซ่อุปทานฮาร์ดแวร์ | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| มหาวิทยาลัยและห้องปฏิบัติการ (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| บทความวิจัย (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| แนวโน้มการตีพิมพ์รายปี (2010 ถึง 2026) | 17 | `data/trends.json` |
| คลังซอฟต์แวร์โอเพนซอร์ส | 286 | `data/opensource.json` |
| การลงทุน, M&A, IPO และกองทุนภาครัฐ | 101 | `data/investments.json` |
| นโยบายและมาตรฐาน ISO | 62 | `data/policies.json` |
| บทความข่าวทั่วโลก (en/ko/ja/de) | 564 | `data/news.json` |
| ศูนย์รวมโซเชียล YouTube และงานประชุมวิชาการ | 107 | `data/media_channels.json` |
| คำศัพท์ในอภิธานศัพท์วิทยาการหุ่นยนต์ | 82 | `data/glossary.json` |
| ภาษาของ UI ที่รองรับ (รวม RTL 3 ภาษา) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| ฟีเจอร์จุดพิกัด GeoJSON รวมทั้งหมด | 1,377 | `data/geo/global_all_layers.geojson` |

ระเบียนข้อมูลเชิงโครงสร้างที่ผ่านการตรวจสอบรวมทั้งหมด: **5,106** รายการ (`python3 scripts/validate_data.py`, 0 ข้อผิดพลาด)
