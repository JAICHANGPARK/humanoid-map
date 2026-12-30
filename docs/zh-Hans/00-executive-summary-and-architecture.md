# 00. 总览与系统架构设计

> 数据基准日 (`as_of_date`): `2026-12-30` | 范围: 全球研究数据、30 语种国际化、3D 地球与文明六边形地图

## 1. 项目愿景

**Global Humanoid Map** 将全球人形机器人生态整合到一张支持 **30 种语言**(含阿拉伯语、希伯来语、波斯语 RTL)的交互式世界地图中，交叉关联六大维度数据:

1. **研究与论文**: OpenAlex / arXiv 论文关联 600 所高校与研究机构坐标(ROR + WGS84)。
2. **开源生态**: 涵盖开源硬件、仿真强化学习、全身控制(WBC)、VLA 模型、数据集与遥操作的 286 个仓库。
3. **市场规模与机器人**: 高盛、摩根士丹利、TrendForce 预测，BOM 成本拆解及 145 款跟踪平台。
4. **投融资与资本流动**: 101 笔融资、并购、IPO 与政府引导基金，累计追踪金额达 $33.5B。
5. **政策与标准**: 各国战略及 `ISO 10218:2025`、`ISO 25785-1` 安全标准。
6. **新闻与社区**: 195 家媒体的 564 篇多语种新闻(含 256 篇配图)及 107 个频道与顶会。

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API indexed works (2010 to 2026), aggregated in `data/trends.json`.*

![Annual humanoid funding jumped 32x from 2023 to 2025 as China and the US split leadership](visuals/04_global_capital_and_leadership.png)
*Sources: Global Humanoid Atlas investment tracker (`data/investments.json`) and country metrics (`data/countries.json`).*

## 2. 双地图模式与多语言

- **3D 地球模式 (MapLibre GL JS v5)**: 国别热度着色、128 个活跃城市枢纽、悬停卡片与机器人实拍图。
- **文明六边形地图 (HTML5 Canvas)**: 受 `karpathy.ai/usaciv` 启发，将真实研发、产能、融资与开源指标映射为地形、国界、贸易线、区域与奇观。
- **30 语种本地化**: `i18n/ui-messages-30lang.json` 全量界面翻译、`Intl.DisplayNames` 国名本地化及核心报告多语版(`ko` / `en` / `ja` / `zh-Hans`)。
