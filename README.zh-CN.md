<div align="center">

# 🌐 Global Humanoid Map

**将全球人形机器人生态系统整合到一张地图上的开源交互式图谱与已验证数据集**：涵盖研究论文、开源生态、硬件与 BOM、资本投融资、上市股票、全球新闻、政策标准、发展历史及 30 种语言文档。

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · **简体中文**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square&logo=githubpages&logoColor=white)](https://jaichangpark.github.io/humanoid-map/)
[![Deploy Pages](https://img.shields.io/github/actions/workflow/status/JAICHANGPARK/humanoid-map/deploy-pages.yml?branch=main&label=deploy&style=flat-square)](https://github.com/JAICHANGPARK/humanoid-map/actions/workflows/deploy-pages.yml)
[![Structured Records](https://img.shields.io/badge/records-5%2C374%20verified-2da44e?style=flat-square)](#数据集规模一览)
[![Map Pins](https://img.shields.io/badge/GeoJSON%20pins-1%2C631%20%C2%B7%2010%20layers-1f6feb?style=flat-square)](#数据集规模一览)
[![Languages](https://img.shields.io/badge/i18n-30%20languages%20%2B%20RTL-8250df?style=flat-square)](#核心亮点)
[![Tech Stack](https://img.shields.io/badge/stack-React%2019%20%C2%B7%20TS%20%C2%B7%20MapLibre%20GL-3178c6?style=flat-square)](#架构与技术栈)

[在线演示](https://jaichangpark.github.io/humanoid-map/) ·
[界面预览](#界面预览) ·
[数据集规模](#数据集规模一览) ·
[快速开始](#快速开始) ·
[研究文档](#研究报告与-okf-知识包) ·
[OKF 知识图谱](okf/index.md)

<br />

<a href="https://jaichangpark.github.io/humanoid-map/">
  <img src="assets/readme/hero-demo.gif" alt="Global Humanoid Map 演示预告" width="100%" />
</a>

<sub>点击上方预览图直达在线交互式图谱：<b>92 个国家 · 1,631 个地图节点 · 5,374 条已验证记录 · 30 种语言</b>（数据基准日: <code>2026-12-30</code>）。</sub>

</div>

---

## 📸 界面预览

点击任意标题即可直接跳转至在线 GitHub Pages 的对应视图。

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map">
        <img src="assets/readme/screens/01_atlas_globe_dark.png" alt="3D 地球仪与 2D 交互式世界图谱" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map">1. 3D 地球仪 & 2D 交互式图谱</a></strong><br />
      <sub>基于 MapLibre GL JS 覆盖 92 个国家，实时切换 10 个 GeoJSON 图层（1,631 个节点）、分级着色、活跃城市枢纽与浅/深色主题。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">
        <img src="assets/readme/screens/02_civ_hex_map.png" alt="4X 策略六边形世界地图（Civ 模式）" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">2. 4X 策略六边形世界地图（Civ 模式）</a></strong><br />
      <sub>以《文明》（Civilization）风格的六边形策略地图呈现全球机器人产业枢纽，一目了然地对比科研、生产、资本、政策与区域供应链实力。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">
        <img src="assets/readme/screens/03_robots_market.png" alt="机器人目录、市场预测与 BOM 解剖图" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">3. 机器人目录 · 市场预测 & BOM 解剖图</a></strong><br />
      <sub>对比 153 款人形与猎豹构型机器人、94 家企业、94 家核心供应链厂商、美元价格区间、板载算力（CPU/GPU/TOPS）与 BOM 成本拆解图。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=research">
        <img src="assets/readme/screens/04_research_papers.png" alt="研究格局与 2026 VLA 爆发曲线" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=research">4. 研究格局 & 2026 VLA 爆发分析</a></strong><br />
      <sub>浏览 2,959 篇索引论文（OpenAlex、arXiv 与精选里程碑）、600 所带 ROR 坐标的高校/实验室、2010–2026 年度趋势及各研究方向国家排名。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">
        <img src="assets/readme/screens/05_opensource_graph.png" alt="开源目录与关系图谱" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">5. 开源生态 & 关系图谱</a></strong><br />
      <sub>涵盖仿真、控制、VLA/AI、硬件、数据集与遥操作六大方向的 315 个 GitHub 星标验证仓库，并提供 110 节点 / 253 边的交互式关系图谱。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">
        <img src="assets/readme/screens/06_capital_stocks.png" alt="资本、上市股票与 ISO 政策" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">6. 资本 · 上市股票 & ISO 政策/标准</a></strong><br />
      <sub>一站式追踪 85 只按国家与板块分组的机器人概念股、104 笔 VC/M&amp;A/IPO 融资与公共项目，以及 72 项国家政策与 ISO/GB 安全标准。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=news">
        <img src="assets/readme/screens/07_global_news.png" alt="全球人形机器人新闻中心" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=news">7. 全球人形机器人新闻中心</a></strong><br />
      <sub>聚合英/韩/日/德 RSS 源共 195 家媒体的 564 条新闻，内置来源名称与域名徽章、分类筛选及 CSV/JSON 导出功能。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=history">
        <img src="assets/readme/screens/08_history_timeline.png" alt="交互式历史时间线（1973–2026）" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=history">8. 交互式历史时间线（1973–2026）</a></strong><br />
      <sub>通过动态世界地图与年度国家竞速图，回放从早期双足行走到具身智能（Physical AI）时代的 6 大时期、301 个关键里程碑。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">
        <img src="assets/readme/screens/09_roadmap.png" alt="人形机器人学习与工程路线图" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">9. 人形机器人路线图</a></strong><br />
      <sub>结构化 6 阶段学习与开发路径，直连开源仓库、经典论文、硬件平台、BOM 指南与 OKF 核心概念。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">
        <img src="assets/readme/screens/10_docs_rtl.png" alt="30 种语言文档、RTL 阅读器与 OKF 图谱" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">10. 30 种语言文档 · RTL & OKF 图谱</a></strong><br />
      <sub>内置 Markdown 阅读器，完整收录 13 篇深度研究报告的 30 种语言版本（含 <code>ar</code>、<code>he</code>、<code>fa</code> 全镜像 RTL 排版）及 OKF v0.3 交互式知识图谱。</sub>
    </td>
  </tr>
</table>

---

## 📊 数据集规模一览

以下所有数据在每次推送时均由 [`scripts/validate_data.py`](scripts/validate_data.py) 自动校验（基准日: `2026-12-30`）。

| 类别 | 数量 | 数据文件 | 说明 |
| :--- | ---: | :--- | :--- |
| **结构化记录总数** | **5,374** | `data/*.json` | JSON Schema 与坐标交叉校验通过 |
| **GeoJSON 地图节点** | **1,631** | [`data/geo/global_all_layers.geojson`](data/geo/global_all_layers.geojson) | 10 个图层: 实验室 `600` · 开源 `315` · 机器人 `153` · 投资 `104` · 企业 `94` · 供应链 `94` · 国家 `92` · 股票 `85` · 政策 `72` · 工厂实证 `22` |
| **研究论文** | **2,959** | [`data/papers.json`](data/papers.json) | 里程碑 `31` · OpenAlex `982` · arXiv `1,946`（`1,991` 篇已关联机构坐标） |
| **年度研究趋势** | **17 年** | [`data/trends.json`](data/trends.json) | 多赛道论文发表增速（`2010–2026`） |
| **高校与研究机构** | **600** | [`data/institutions.json`](data/institutions.json) | OpenAlex ROR ID 与 WGS84 经纬度 |
| **开源仓库** | **315** | [`data/opensource.json`](data/opensource.json) | GitHub 实时 Star/Fork 验证 · `73` 个已关联论文 |
| **开源关系图谱** | **110 / 253** | [`data/oss_graph.json`](data/oss_graph.json) | `110` 节点 · `253` 边（仓库与论文双向关联） |
| **软件栈分类体系** | **8 层 / 37 标签** | [`data/software_stack.json`](data/software_stack.json) | 覆盖仿真、控制、VLA、中间件等核心技术标签 |
| **人形与猎豹构型机器人** | **153** | [`data/robots.json`](data/robots.json) | 参数规格、美元价格区间、板载算力/TOPS 及硬件解剖 |
| **人形与具身智能企业** | **94** | [`data/companies.json`](data/companies.json) | 分国别 OEM 与 Physical AI 企业名录 |
| **核心硬件供应链** | **94** | [`data/supply_chain.json`](data/supply_chain.json) | 执行器、减速器、灵巧手、传感器、芯片与电池 |
| **已验证工厂实证部署** | **22** | [`data/deployments.json`](data/deployments.json) | 实车/产线试点与多班次部署记录及出处 |
| **投资 · 并购 · IPO · 公共项目** | **104** | [`data/investments.json`](data/investments.json) | 标注来源的融资轮次与国家级资助计划 |
| **上市机器人股票** | **85** | [`data/stocks.json`](data/stocks.json) | 基于 Yahoo Finance 的国家与板块快照 |
| **政策 · 法规 · ISO 标准** | **72** | [`data/policies.json`](data/policies.json) | 国家战略、`ISO 10218:2025`、`ISO 25785-1`、`MIIT/TC8` |
| **全球新闻** | **564** | [`data/news.json`](data/news.json) | `195` 家媒体（英/韩/日/德 RSS 聚合） |
| **历史时间线里程碑** | **301** | [`data/timeline.json`](data/timeline.json) | `6` 个时期 · `26` 个年度快照（`1973–2026`） |
| **媒体 · YouTube · 顶级会议** | **107** | [`data/media_channels.json`](data/media_channels.json) | 官方频道、播客、通讯与 Tier-1 学术会议 |
| **机器人术语表** | **96** | [`data/glossary.json`](data/glossary.json) | ISO 8373 分类、BOM 术语与猎豹构型谱系 |
| **多语言本地化（`i18n`）** | **30 种语言** | [`i18n/`](i18n/) | `381` UI 键 × `30` = `11,430` 条译文 + RTL（`ar`/`he`/`fa`）+ 多语言文档 |

---

## ✨ 核心亮点

- **单一事实来源（Single Source of Truth）**: `data/` 正本数据、`i18n/` 译文与 `docs/` 报告会在开发与构建时由 [`scripts/sync_web_assets.py`](scripts/sync_web_assets.py) 自动同步到 Web 应用。
- **30 种语言国际化 + 全镜像 RTL**: 原生支持英、韩、简/繁中文、日、主要欧洲语言与南亚/东南亚语言，并对阿拉伯语（`ar`）、希伯来语（`he`）、波斯语（`fa`）提供完整 RTL 布局。
- **来源透明与链接全量审计**: [`scripts/audit_urls.py`](scripts/audit_urls.py) 定期检查 404/失效/劫持链接，核心记录均标注 `source_name` 与来源域名。
- **内置 Open Knowledge Folder（`okf/`）**: 将数据集、研究报告、区域分析、政策、指标与操作手册构建为 OKF v0.3 知识图谱，可在应用内 `Docs → OKF` 直接浏览。
- **全视图筛选与导出**: 在机器人目录、论文、开源仓库、股票、政策与新闻视图中均支持搜索、多维筛选、排序、分页及 CSV/JSON 导出。
- **自动化 CI/CD 部署**: 每次推送到 `main` 分支都会先校验 5,374 条记录、1,631 个 GeoJSON 节点与 30 种语言完整性，再自动构建并发布到 GitHub Pages。

---

## 🏗️ 架构与技术栈

```text
humanoid-map/
├── .github/workflows/deploy-pages.yml  # 数据校验 + Vite 构建 + GitHub Pages 自动部署
├── .licenses/                          # OpenAlex 与 arXiv API 使用条款及许可记录
├── assets/readme/                      # README 演示 GIF 与优化截图
├── data/                               # 正本 JSON 数据集与 RFC 7946 GeoJSON (data/geo/)
├── docs/                               # 13 篇深度研究报告及 30 种语言译本
├── i18n/                               # 30 种语言元数据、Schema 与 UI/术语词典
├── okf/                                # OKF v0.3 结构化知识包与图谱可视化器
├── scripts/                            # 采集、构建、链接审计、校验与资源同步脚本
└── web/                                # Vite + React 19 + TypeScript + MapLibre GL JS 应用
```

- **前端**: React 19, TypeScript 5.7, Vite 6, MapLibre GL JS 5, Lucide Icons, `marked`, `topojson-client` + `world-atlas`
- **数据管线**: Python 3.12, OpenAlex / arXiv 采集器, GitHub API / RSS / Yahoo Finance 增强脚本, Schema 与 GeoJSON 校验器
- **托管与 CI**: GitHub Actions → GitHub Pages（纯静态 SPA，零后端依赖）

---

## 🚀 快速开始

```bash
# 1. 克隆仓库
git clone https://github.com/JAICHANGPARK/humanoid-map.git
cd humanoid-map

# 2. 校验全部结构化数据集、GeoJSON 图层与 30 种语言完整性
python3 scripts/validate_data.py

# 3. 安装依赖并启动本地开发服务器
#    （自动将 data/、i18n/、docs/ 同步至 web/public/content/）
cd web
npm install
npm run dev

# 4. 生产构建（GitHub Pages 静态包）
npm run build
```

### 重新采集与更新数据

```bash
python3 scripts/refresh_papers.py           # 重新采集 OpenAlex / arXiv + 构建 + 校验（需安装 uv）
python3 scripts/harvest_github_repos.py     # 更新 GitHub 仓库 Star/Fork 与元数据
python3 scripts/harvest_news.py             # 拉取 4 种语言最新 RSS 新闻
python3 scripts/harvest_stocks.py           # 刷新上市机器人股票快照
python3 scripts/build_oss_graph_and_links.py# 重建开源关系图谱及论文-仓库交叉链接
python3 scripts/build_research_datasets.py  # 重建衍生 JSON / GeoJSON 产物
python3 scripts/audit_urls.py               # 审计数据集外部链接
python3 scripts/validate_okf.py             # 校验 OKF v0.3 知识包
python3 scripts/validate_data.py            # 执行全量完整性校验
```

---

## 📚 研究报告与 OKF 知识包

全部 13 篇报告均可直接在在线应用的 [`Docs` 标签页](https://jaichangpark.github.io/humanoid-map/?tab=docs) 与 [`docs/README.md`](docs/README.md) 中查阅。

| # | 报告 | 核心内容 |
| :-: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](docs/00-executive-summary-and-architecture.md) | 愿景、多层 GeoJSON 架构与 30 种语言 i18n 策略 |
| 01 | [01-research-landscape-and-papers.md](docs/01-research-landscape-and-papers.md) | OpenAlex/arXiv 实测统计、Top 20 研究机构坐标与经典论文引用 |
| 02 | [02-opensource-and-repositories.md](docs/02-opensource-and-repositories.md) | 开源硬件、仿真/RL、WBC、VLA 模型、数据集与遥操作技术栈 |
| 03 | [03-global-market-size-and-robots.md](docs/03-global-market-size-and-robots.md) | 市场规模预测、硬件 BOM 拆解与人形机器人目录 |
| 04 | [04-global-investment-and-funding.md](docs/04-global-investment-and-funding.md) | 巨额融资、并购、IPO、主权基金与跨境资本流动 |
| 05 | [05-global-policies-and-regulations.md](docs/05-global-policies-and-regulations.md) | 各国产业政策与 `ISO 10218:2025` / `ISO 25785-1` 安全标准 |
| 06 | [06-social-youtube-and-media-hub.md](docs/06-social-youtube-and-media-hub.md) | 官方 OEM/实验室 YouTube、播客、通讯与 Tier-1 学术会议 |
| 07 | [07-robotics-taxonomy-and-glossary.md](docs/07-robotics-taxonomy-and-glossary.md) | ISO 8373 分类体系、人形/仿生人/猎豹构型定义与术语表 |
| 08 | [08-data-dictionary-and-sources.md](docs/08-data-dictionary-and-sources.md) | 完整 JSON/GeoJSON 数据字典、查询披露与 30 种语言矩阵 |
| 09 | [09-china-humanoid-deep-dive.md](docs/09-china-humanoid-deep-dive.md) | 中国四大区域集群、顶尖高校、整机厂、供应链与 VLA 生态 |
| 10 | [10-standards-and-core-technologies.md](docs/10-standards-and-core-technologies.md) | `MIIT/TC8 · HEIS 2026`、`GB/T` 与 `SJ/T` 标准、开放平台与 7 层技术栈 |
| 11 | [11-global-humanoid-companies-by-country.md](docs/11-global-humanoid-companies-by-country.md) | 按国家分组的全球 94 家龙头人形与具身智能企业名录 |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](docs/12-hardware-compute-and-deployments-deep-dive.md) | 2025–2026 板载算力芯片、BOM 内化与 22 项已验证工厂实证深度报告 |

> 亦可浏览机器可读的 **Open Knowledge Folder（`okf/`）**：[`okf/index.md`](okf/index.md) 或直接在应用内交互查看。

---

## 🤝 参与贡献（Contributing）

欢迎一切形式的贡献！无论是新增最新发布的人形机器人、修正参数或价格、更新 GitHub 仓库链接、完善 30 种语言翻译，还是修复地图 UI 问题：

1. Fork 本仓库并创建特性分支（`git checkout -b data/add-robot`）。
2. 编辑 `data/`、`i18n/`、`docs/`、`okf/` 或 `web/` 中的正本文件。
3. 运行 `python3 scripts/validate_data.py`（若修改了前端代码，请一并执行 `cd web && npm run build`）。
4. 提交 Pull Request，并为新增记录或数值附上官方来源链接。

---

## 📄 数据来源与许可声明

- **OpenAlex**: 通过 `literature-search-openalex` CLI 采集。使用条款请参阅 https://help.openalex.org/ ，并请另行核实单篇论文的许可协议。
- **arXiv**: 通过 `literature-search-arxiv` CLI 采集。API 使用条款请参阅 https://info.arxiv.org/help/api/index.html ，并请核实各预印本的许可条件。
- 许可记录文件：[`.licenses/literature_search_openalex_LICENSE.txt`](.licenses/literature_search_openalex_LICENSE.txt) 与 [`.licenses/literature_search_arxiv_LICENSE.txt`](.licenses/literature_search_arxiv_LICENSE.txt)。
- **快照声明**: 市场规模预测、融资总额、上市股票快照及政策记录均基于截至 `2026-12-30` 的公开报道、机构预测与官方公告整理，条件性目标与估算值已在数据集中单独标注。
