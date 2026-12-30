# Global Humanoid Map: 調査ドキュメント索引 (`docs/`)

> ライブサービス: **https://jaichangpark.github.io/humanoid-map/**  
> リポジトリ: **https://github.com/JAICHANGPARK/humanoid-map**  
> 基準日 (`as_of_date`): `2026-12-30`

世界のヒューマノイドロボット市場・研究・サプライチェーン・投資・政策をまとめた調査レポート一覧です。

## 1. レポート一覧

| 番号 | ドキュメント | 主な内容 |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | 総括、多層GeoJSON設計、30言語i18n戦略 |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv 国別・大学別論文数および引用分析 |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | オープンハードウェア、強化学習、WBC、VLA、データセット |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | 市場規模予測、BOM原価曲線、主要ロボット一覧 |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | 大型調達・M&A・IPO・政府ファンド動向 |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | 各国戦略および ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | 公式YouTube、ポッドキャスト、ニュースレター、学会 |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | 分類体系(ヒューマノイド・アンドロイド・チータロイド) |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSONスキーマ、収集クエリ、ライセンス |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | 中国エコシステム深層分析(4大拠点・上位15大学・49機種・29部品企業) |

## 2. 検証済みデータセット概要

| 項目 | 件数 | ファイル |
| :--- | ---: | :--- |
| 国・地域 | 92 | `data/countries.json` |
| ヒューマノイド・四脚ロボット | 145 | `data/robots.json` |
| 部品サプライチェーン企業 | 91 | `data/supply_chain.json` |
| 大学・研究機関 (ROR + WGS84) | 600 | `data/institutions.json` |
| 論文 (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| オープンソースリポジトリ | 286 | `data/opensource.json` |
| 投資ラウンド・M&A・IPO・公的基金 | 101 | `data/investments.json` |
| 政策・国際標準 | 62 | `data/policies.json` |
| ニュース記事 (en/ko/ja/de) | 564 | `data/news.json` |
| メディア・学会 | 107 | `data/media_channels.json` |
| 用語集 | 82 | `data/glossary.json` |
| 統合GeoJSON地物 | 1,377 | `data/geo/global_all_layers.geojson` |

合計検証レコード数: **5,106件** (エラー0件)。
