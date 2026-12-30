# 00. 総括およびシステムアーキテクチャ設計

> 基準日 (`as_of_date`): `2026-12-30` | 対象: グローバル調査データ・30言語対応・3D地球儀 & 文明マップ

## 1. プロジェクト概要

**Global Humanoid Map** は、世界のヒューマノイドロボット生態系を1つのインタラクティブ世界地図上に統合し、**30言語**(アラビア語・ヘブライ語・ペルシャ語のRTL対応含む)で横断探索できるプラットフォームです。

1. **研究・論文**: OpenAlex / arXivの論文を600大学・研究機関の座標(ROR + WGS84)に紐付け。
2. **オープンソース**: ハードウェア、強化学習シミュレータ、WBC、VLA、データセット、遠隔操作の286リポジトリ。
3. **市場規模・ロボット**: Goldman Sachs / Morgan Stanley / TrendForceの市場予測、BOM原価構成、145機種。
4. **投資・資本フロー**: 累計$33.5Bの投資ラウンド・M&A・IPO・政府ファンド101件。
5. **政策・国際標準**: 各国戦略および `ISO 10218:2025`、`ISO 25785-1` 安全規格。
6. **ニュース・メディア**: 195媒体・564件の多言語ニュース(実写256件付き)と107件のSNS・学会情報。

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API indexed works (2010 to 2026), aggregated in `data/trends.json`.*

![Annual humanoid funding jumped 32x from 2023 to 2025 as China and the US split leadership](visuals/04_global_capital_and_leadership.png)
*Sources: Global Humanoid Atlas investment tracker (`data/investments.json`) and country metrics (`data/countries.json`).*

## 2. デュアルマップと多言語設計

- **3D地球儀モード (MapLibre GL JS v5)**: 国別ヒートマップ、128主要都市ハブ、ホバーカード、ロボット実写プレビュー。
- **文明マップモード (HTML5 Canvas)**: `karpathy.ai/usaciv` に着想を得た六角形4X戦略マップ(地形・国境・交易路・資源・ランキング)。
- **30言語i18n**: `i18n/ui-messages-30lang.json` によるUI完全翻訳、`Intl.DisplayNames` 国名翻訳、主要レポートの多言語版(`ko` / `en` / `ja` / `zh-Hans`)。
