# Global Humanoid Map: 研究文档总目录 (`docs/`)

> 在线服务: **https://jaichangpark.github.io/humanoid-map/**  
> 代码仓库: **https://github.com/JAICHANGPARK/humanoid-map**  
> 数据基准日 (`as_of_date`): `2026-12-30`

本目录汇总了全球人形机器人生态地图的全部深度研究报告、数据字典与可视化图表。

## 1. 研究报告清单

| 编号 | 文档 | 核心内容 |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | 总览、多层 GeoJSON 架构、30 语种 i18n 策略 |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv 国家与高校论文统计及引用分析 |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | 开源硬件、仿真强化学习、WBC、VLA 与数据集 |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | 市场规模预测、BOM 成本曲线与机器人目录 |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | 头部融资、并购、IPO 与产业引导基金 |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | 各国政策以及 ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | 官方 YouTube、播客、通讯与顶级学术会议 |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | 分类体系(人形、仿生、猎豹四足)与 30 语术语 |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON 字段字典、采集查询与许可证 |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | 中国生态深度研究(四大集群、前15高校、49款机器人、29家供应链) |

## 2. 已验证数据集汇总

| 类别 | 数量 | 文件 |
| :--- | ---: | :--- |
| 国家与地区 | 92 | `data/countries.json` |
| 人形与四足机器人 | 145 | `data/robots.json` |
| 核心硬件供应链企业 | 91 | `data/supply_chain.json` |
| 高校与研究机构 (ROR + WGS84) | 600 | `data/institutions.json` |
| 学术论文 (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| 开源仓库 | 286 | `data/opensource.json` |
| 融资、并购、IPO 与政府基金 | 101 | `data/investments.json` |
| 政策与国际标准 | 62 | `data/policies.json` |
| 多语种新闻 (en/ko/ja/de) | 564 | `data/news.json` |
| 媒体与会议 | 107 | `data/media_channels.json` |
| 术语表 | 82 | `data/glossary.json` |
| 综合 GeoJSON 要素 | 1,377 | `data/geo/global_all_layers.geojson` |

已验证结构化记录总数: **5,106 条** (0 错误)。
