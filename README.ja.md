<div align="center">

# 🌐 Global Humanoid Map

**世界のヒューマノイドロボット生態系全体をひとつの地図に統合するオープンソースのインタラクティブ・アトラス＆検証済みデータセット**: 研究・論文・オープンソース・ハードウェア/BOM・資本・上場株式・グローバルニュース・政策/標準・歴史・30言語ドキュメント。

[English](README.md) · [한국어](README.ko.md) · **日本語** · [简体中文](README.zh-CN.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square&logo=githubpages&logoColor=white)](https://jaichangpark.github.io/humanoid-map/)
[![Deploy Pages](https://img.shields.io/github/actions/workflow/status/JAICHANGPARK/humanoid-map/deploy-pages.yml?branch=main&label=deploy&style=flat-square)](https://github.com/JAICHANGPARK/humanoid-map/actions/workflows/deploy-pages.yml)
[![Structured Records](https://img.shields.io/badge/records-5%2C374%20verified-2da44e?style=flat-square)](#データセット規模一覧)
[![Map Pins](https://img.shields.io/badge/GeoJSON%20pins-1%2C631%20%C2%B7%2010%20layers-1f6feb?style=flat-square)](#データセット規模一覧)
[![Languages](https://img.shields.io/badge/i18n-30%20languages%20%2B%20RTL-8250df?style=flat-square)](#主な特徴)
[![Tech Stack](https://img.shields.io/badge/stack-React%2019%20%C2%B7%20TS%20%C2%B7%20MapLibre%20GL-3178c6?style=flat-square)](#アーキテクチャと技術スタック)

[ライブデモ](https://jaichangpark.github.io/humanoid-map/) ·
[画面プレビュー](#画面プレビュー) ·
[データセット規模](#データセット規模一覧) ·
[ローカル実行](#クイックスタート) ·
[リサーチ文書](#リサーチレポートと-okf-バンドル) ·
[OKF ナレッジグラフ](okf/index.md)

<br />

<a href="https://jaichangpark.github.io/humanoid-map/">
  <img src="assets/readme/hero-demo.gif" alt="Global Humanoid Map デモプレビュー" width="100%" />
</a>

<sub>上のプレビューをクリックするとライブ Web サービスへ移動します。<b>92か国 · 地図ピン 1,631個 · 検証済みレコード 5,374件 · 30言語</b>（データ基準日: <code>2026-12-30</code>）。</sub>

</div>

---

## 📸 画面プレビュー

各タイトルをクリックすると、ライブ GitHub Pages の該当タブへ直接移動します。

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map">
        <img src="assets/readme/screens/01_atlas_globe_dark.png" alt="3D グローブおよび 2D インタラクティブ・アトラス" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map">1. 3D グローブ & 2D インタラクティブ・アトラス</a></strong><br />
      <sub>MapLibre GL JS による 92か国の世界地図上で、10層の GeoJSON レイヤー（1,631ピン）、コロプレス陰影、主要都市ハブ、ライト/ダークテーマをリアルタイムに切り替えられます。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">
        <img src="assets/readme/screens/02_civ_hex_map.png" alt="4X 戦略ヘックス世界地図（Civ モード）" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=map&view=civ">2. 4X 戦略ヘックス世界地図（Civ モード）</a></strong><br />
      <sub>世界のロボティクス・ハブを Civilization 風のヘックス戦略地図として可視化し、科学・生産・資本・政策・地域サプライチェーンの力量を一目で比較できます。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">
        <img src="assets/readme/screens/03_robots_market.png" alt="ロボットカタログ・市場予測・BOM 解剖図" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=robots">3. ロボットカタログ・市場予測 & BOM 解剖図</a></strong><br />
      <sub>ヒューマノイド・チータロイド 153機種、企業 94社、主要部品サプライヤー 94社、USD 価格帯、オンボード演算（CPU/GPU/TOPS）、BOM コスト構造を比較できます。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=research">
        <img src="assets/readme/screens/04_research_papers.png" alt="研究ランドスケープと 2026 VLA 急増チャート" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=research">4. 研究ランドスケープ & 2026 VLA 急増分析</a></strong><br />
      <sub>OpenAlex・arXiv・キュレーション論文 2,959本、ROR 座標付き大学/研究所 600機関、2010–2026 年次推移、トラック別の国別ランキングを探索できます。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">
        <img src="assets/readme/screens/05_opensource_graph.png" alt="オープンソース・ディレクトリと関係グラフ" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=opensource">5. オープンソース & 関係グラフ</a></strong><br />
      <sub>シミュレーション・制御・VLA/AI・ハードウェア・データセット・テレオペ 6分野の GitHub スター検証済み 315リポジトリと、110ノード/253エッジの関係グラフを提供します。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">
        <img src="assets/readme/screens/06_capital_stocks.png" alt="資本フロー・上場株式・ISO 政策" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=capital">6. 資本・上場株式 & ISO 政策/標準</a></strong><br />
      <sub>国・セクター別の上場ロボティクス銘柄 85社、VC/M&amp;A/IPO・公共プログラム 104件、各国政策および ISO/GB 安全標準 72件を統合追跡します。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=news">
        <img src="assets/readme/screens/07_global_news.png" alt="グローバル・ヒューマノイドニュースハブ" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=news">7. グローバル・ヒューマノイドニュースハブ</a></strong><br />
      <sub>英/韓/日/独 RSS から収集した 195媒体・564記事を、媒体名・ドメインバッジ・カテゴリフィルター・CSV/JSON エクスポート付きで一覧できます。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=history">
        <img src="assets/readme/screens/08_history_timeline.png" alt="インタラクティブ歴史年表（1973–2026）" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=history">8. インタラクティブ歴史年表（1973–2026）</a></strong><br />
      <sub>初期の二足歩行からフィジカル AI まで、6時代・301のマイルストーンをアニメーション世界地図と年次国別レースチャートで再生できます。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">
        <img src="assets/readme/screens/09_roadmap.png" alt="ヒューマノイド・ロボティクス・ロードマップ" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=roadmap">9. ヒューマノイド・ロボティクス・ロードマップ</a></strong><br />
      <sub>オープンソースリポジトリ、重要論文、ロボットプラットフォーム、BOM ガイド、OKF 概念へ直接リンクされた 6段階の学習・開発ロードマップを収録しています。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">
        <img src="assets/readme/screens/10_docs_rtl.png" alt="30言語ドキュメント・RTL リーダー・OKF グラフ" width="100%" />
      </a>
      <br />
      <strong><a href="https://jaichangpark.github.io/humanoid-map/?tab=docs">10. 30言語ドキュメント・RTL & OKF グラフ</a></strong><br />
      <sub>13本のディープリサーチ報告書を 30言語（<code>ar</code>、<code>he</code>、<code>fa</code> の RTL 完全ミラーリング対応）と OKF v0.3 ナレッジグラフビューアで内蔵閲覧できます。</sub>
    </td>
  </tr>
</table>

---

## 📊 データセット規模一覧

以下の数値はすべて毎回のプッシュ時に [`scripts/validate_data.py`](scripts/validate_data.py) によって自動検証されます（基準日: `2026-12-30`）。

| カテゴリ | 件数 | 元ファイル | 詳細 |
| :--- | ---: | :--- | :--- |
| **総構造化レコード** | **5,374** | `data/*.json` | スキーマ・座標のクロスバリデーション済み |
| **GeoJSON 地図ピン** | **1,631** | [`data/geo/global_all_layers.geojson`](data/geo/global_all_layers.geojson) | 10層: 研究機関 `600` · OSS `315` · ロボット `153` · 投資 `104` · 企業 `94` · サプライチェーン `94` · 国 `92` · 上場株式 `85` · 政策 `72` · 工場実証 `22` |
| **研究論文** | **2,959** | [`data/papers.json`](data/papers.json) | ランドマーク `31` · OpenAlex `982` · arXiv `1,946`（`1,991`本が研究機関座標と紐付け済み） |
| **年次研究トレンド** | **17年** | [`data/trends.json`](data/trends.json) | マルチトラック論文出版推移（`2010–2026`） |
| **大学・研究機関** | **600** | [`data/institutions.json`](data/institutions.json) | OpenAlex ROR ID および WGS84 座標 |
| **オープンソースリポジトリ** | **315** | [`data/opensource.json`](data/opensource.json) | GitHub スター/フォーク検証済み · 論文リンク `73`件 |
| **OSS 関係グラフ** | **110 / 253** | [`data/oss_graph.json`](data/oss_graph.json) | `110`ノード · `253`エッジ（リポジトリと論文の相互リンク） |
| **ソフトウェアスタック分類** | **8層 / 37タグ** | [`data/software_stack.json`](data/software_stack.json) | 制御・シミュ・VLA・ミドルウェア等の技術タグ体系 |
| **ヒューマノイド・チータロイド** | **153** | [`data/robots.json`](data/robots.json) | スペック、USD 価格帯、オンボード演算/TOPS、ハードウェア構造 |
| **ヒューマノイド・フィジカル AI 企業** | **94** | [`data/companies.json`](data/companies.json) | 国別 OEM およびフィジカル AI 企業ディレクトリ |
| **主要部品サプライチェーン** | **94** | [`data/supply_chain.json`](data/supply_chain.json) | アクチュエータ・減速機・ハンド・センサ・半導体・バッテリー |
| **検証済み工場実証・導入** | **22** | [`data/deployments.json`](data/deployments.json) | 実稼働・パイロット導入事例と出典 |
| **投資・M&A・IPO・公共事業** | **104** | [`data/investments.json`](data/investments.json) | 出典明記の調達ラウンドおよび国家支援プログラム |
| **上場ロボティクス株式** | **85** | [`data/stocks.json`](data/stocks.json) | Yahoo Finance ベースの国・セクター別スナップショット |
| **政策・規制・ISO 標準** | **72** | [`data/policies.json`](data/policies.json) | 国家戦略、`ISO 10218:2025`、`ISO 25785-1`、`MIIT/TC8` |
| **グローバルニュース** | **564** | [`data/news.json`](data/news.json) | `195`媒体（英/韓/日/独 RSS フィード収集） |
| **歴史タイムライン** | **301** | [`data/timeline.json`](data/timeline.json) | `6`時代 · `26`年次スナップショット（`1973–2026`） |
| **メディア・YouTube・国際会議** | **107** | [`data/media_channels.json`](data/media_channels.json) | 公式チャンネル、ポッドキャスト、ニュースレター、Tier-1 学会 |
| **ロボティクス用語集** | **96** | [`data/glossary.json`](data/glossary.json) | ISO 8373 分類、BOM 用語、チータロイド系譜 |
| **多言語対応（`i18n`）** | **30言語** | [`i18n/`](i18n/) | `381` UI キー × `30` = `11,430`翻訳 + RTL（`ar`/`he`/`fa`）+ 多言語ドキュメント |

---

## ✨ 主な特徴

- **Single Source of Truth アーキテクチャ**: `data/` の正本データ、`i18n/` の翻訳、`docs/` の報告書を、開発サーバー起動時・ビルド時に [`scripts/sync_web_assets.py`](scripts/sync_web_assets.py) が Web アプリへ自動同期します。
- **30言語 i18n + RTL 完全対応**: 英語・韓国語・中国語（簡/繁）・日本語・主要欧州語・東南アジア/南アジア言語に加え、アラビア語（`ar`）・ヘブライ語（`he`）・ペルシャ語（`fa`）の右横書き（RTL）レイアウトをネイティブサポートしています。
- **出典の透明性と URL 健全性監査**: [`scripts/audit_urls.py`](scripts/audit_urls.py) により 404・期限切れ・乗っ取りリンクを監査し、主要レコードには `source_name` とドメインを明記しています。
- **Open Knowledge Folder（`okf/`）内蔵**: データセット・報告書・地域分析・政策・指標・プレイブックを OKF v0.3 ナレッジグラフとして構造化し、アプリ内の `Docs → OKF` から直接閲覧できます。
- **全ビュー対応のエクスポート機能**: カタログ・論文・リポジトリ・株式・政策・ニュースの各画面で検索・複合フィルター・ソート・ページネーション・CSV/JSON エクスポートが可能です。
- **自動検証 & GitHub Pages CI/CD**: `main` へのプッシュごとに 5,374件のレコード、1,631個の GeoJSON ピン、30言語翻訳の整合性を自動検証して静的サイトをデプロイします。

---

## 🏗️ アーキテクチャと技術スタック

```text
humanoid-map/
├── .github/workflows/deploy-pages.yml  # データ検証 + Vite ビルド + GitHub Pages 自動デプロイ
├── .licenses/                          # OpenAlex & arXiv API 利用規約・ライセンス記録
├── assets/readme/                      # README 用ヒーロー GIF および最適化スクリーンショット
├── data/                               # 正本 JSON データセット & RFC 7946 GeoJSON (data/geo/)
├── docs/                               # 13本のディープリサーチ報告書 + 30言語翻訳版
├── i18n/                               # 30言語ロケール定義・スキーマ・UI/用語辞書
├── okf/                                # OKF v0.3 ナレッジバンドル & 可視化ビューア
├── scripts/                            # 収集・ビルド・URL 監査・検証・アセット同期スクリプト
└── web/                                # Vite + React 19 + TypeScript + MapLibre GL JS アプリ
```

- **フロントエンド**: React 19, TypeScript 5.7, Vite 6, MapLibre GL JS 5, Lucide Icons, `marked`, `topojson-client` + `world-atlas`
- **データパイプライン**: Python 3.12, OpenAlex / arXiv コレクター, GitHub API / RSS / Yahoo Finance エンリッチャー, スキーマ・GeoJSON バリデータ
- **ホスティング & CI**: GitHub Actions → GitHub Pages（バックエンド不要の静的 SPA）

---

## 🚀 クイックスタート

```bash
# 1. リポジトリをクローン
git clone https://github.com/JAICHANGPARK/humanoid-map.git
cd humanoid-map

# 2. 全構造化データ・GeoJSON レイヤー・30言語翻訳の完全性を検証
python3 scripts/validate_data.py

# 3. 依存パッケージをインストールして開発サーバーを起動
#    （data/, i18n/, docs/ は web/public/content/ へ自動同期されます）
cd web
npm install
npm run dev

# 4. 本番ビルド（GitHub Pages 静的バンドル）
npm run build
```

### データセットの再収集・更新

```bash
python3 scripts/refresh_papers.py           # OpenAlex / arXiv 再収集 + 再ビルド + 検証（要 uv）
python3 scripts/harvest_github_repos.py     # GitHub リポジトリのスター・フォーク・メタデータ更新
python3 scripts/harvest_news.py             # 4言語 RSS から最新ニュースを取得
python3 scripts/harvest_stocks.py           # 上場ロボティクス銘柄スナップショットを更新
python3 scripts/build_oss_graph_and_links.py# OSS 関係グラフと論文-リポジトリ相互リンクを再構築
python3 scripts/build_research_datasets.py  # 派生 JSON / GeoJSON アーティファクトを再構築
python3 scripts/audit_urls.py               # データセット内の外部リンクを監査
python3 scripts/validate_okf.py             # OKF v0.3 ナレッジバンドルを検証
python3 scripts/validate_data.py            # 全体整合性の最終検証
```

---

## 📚 リサーチレポートと OKF バンドル

全13本の報告書は、ライブ Web アプリの [`Docs` タブ](https://jaichangpark.github.io/humanoid-map/?tab=docs) および [`docs/README.md`](docs/README.md) から閲覧できます。

| # | レポート | 主な内容 |
| :-: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](docs/00-executive-summary-and-architecture.md) | ビジョン、多層 GeoJSON アーキテクチャ、30言語 i18n 戦略 |
| 01 | [01-research-landscape-and-papers.md](docs/01-research-landscape-and-papers.md) | OpenAlex/arXiv 実測指標、Top 20 研究機関座標、主要引用論文 |
| 02 | [02-opensource-and-repositories.md](docs/02-opensource-and-repositories.md) | オープンハードウェア、シミュ/RL、WBC、VLA、データセット、テレオペ |
| 03 | [03-global-market-size-and-robots.md](docs/03-global-market-size-and-robots.md) | 市場予測、ハードウェア BOM 内訳、ヒューマノイドロボット一覧 |
| 04 | [04-global-investment-and-funding.md](docs/04-global-investment-and-funding.md) | メガラウンド・M&A・IPO・政府系ファンド・クロスボーダー投資 |
| 05 | [05-global-policies-and-regulations.md](docs/05-global-policies-and-regulations.md) | 各国政策および `ISO 10218:2025` / `ISO 25785-1` 安全規格 |
| 06 | [06-social-youtube-and-media-hub.md](docs/06-social-youtube-and-media-hub.md) | 公式 OEM/研究所 YouTube、ポッドキャスト、ニュースレター、Tier-1 学会 |
| 07 | [07-robotics-taxonomy-and-glossary.md](docs/07-robotics-taxonomy-and-glossary.md) | ISO 8373 分類体系、ヒューマノイド・アンドロイド・チータロイド用語集 |
| 08 | [08-data-dictionary-and-sources.md](docs/08-data-dictionary-and-sources.md) | JSON/GeoJSON データ辞書、クエリ開示、30ロケール・マトリクス |
| 09 | [09-china-humanoid-deep-dive.md](docs/09-china-humanoid-deep-dive.md) | 中国 4大クラスター、主要大学、OEM、サプライヤー、VLA 生態系 |
| 10 | [10-standards-and-core-technologies.md](docs/10-standards-and-core-technologies.md) | `MIIT/TC8 · HEIS 2026`、`GB/T`・`SJ/T` 規格、オープンプラットフォームと 7層スタック |
| 11 | [11-global-humanoid-companies-by-country.md](docs/11-global-humanoid-companies-by-country.md) | 国別グローバル・ヒューマノイド & フィジカル AI 企業 94社ディレクトリ |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](docs/12-hardware-compute-and-deployments-deep-dive.md) | 2025–2026 オンボード演算チップ、BOM、検証済み工場実証 22件の深掘り分析 |

> 機械可読な **Open Knowledge Folder（`okf/`）** は [`okf/index.md`](okf/index.md) またはアプリ内ビューアから確認できます。

---

## 🤝 コントリビュート（Contributing）

新規ヒューマノイドロボットの追加、スペック・価格情報の修正、GitHub リポジトリ情報の更新、30言語翻訳の改善、地図 UI のバグ修正など、あらゆる貢献を歓迎します。

1. 本リポジトリをフォークし、作業ブランチを作成します（`git checkout -b data/add-robot`）。
2. `data/`、`i18n/`、`docs/`、`okf/`、または `web/` の正本ファイルを更新します。
3. `python3 scripts/validate_data.py`（Web コード変更時は `cd web && npm run build` も）を実行して通過を確認します。
4. 新規レコードや数値の公式出典 URL を添えて Pull Request を作成してください。

---

## 📄 データ出典とライセンス表記

- **OpenAlex**: `literature-search-openalex` CLI を通じて収集しています。利用規約は https://help.openalex.org/ を参照し、各論文の個別ライセンスを別途ご確認ください。
- **arXiv**: `literature-search-arxiv` CLI を通じて収集しています。API 利用規約は https://info.arxiv.org/help/api/index.html を参照し、各プレプリントのライセンス条件をご確認ください。
- ライセンス記録ファイル: [`.licenses/literature_search_openalex_LICENSE.txt`](.licenses/literature_search_openalex_LICENSE.txt)、[`.licenses/literature_search_arxiv_LICENSE.txt`](.licenses/literature_search_arxiv_LICENSE.txt)。
- **スナップショットに関する注意**: 市場規模予測、投資額、上場株式スナップショット、政策データは `2026-12-30` 時点の公開報道・アナリスト推計・公式発表を集計したものです。条件付き目標や推計値はデータセット内で明示的に区別されています。
