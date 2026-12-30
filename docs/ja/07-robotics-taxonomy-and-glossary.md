# 07. ロボティクス・ヒューマノイド・Cheetaroid 分類体系および30言語用語集戦略

> 構造化データ: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json)（82の基本用語）、[`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json)（30ロケール x 35+ 基本キー）

## 1. ロボティクス フォームファクター分類体系

```mermaid
flowchart TD
  R["ロボット (ISO 8373:2021)"] --> IND["産業用ロボット / 協働ロボット (Cobot)"]
  R --> MOB["移動ロボット / AMR / モバイルマニピュレータ"]
  R --> LEG["脚式・生体模倣ロボット"]
  R --> WEAR["外骨格 / ソフトロボット"]

  LEG --> HUM["ヒューマノイドロボット"]
  LEG --> QUAD["四足歩行ロボット"]
  LEG --> HEX["六足歩行ロボット"]

  HUM --> BIP["二足歩行ヒューマノイド (Atlas, Optimus, G1)"]
  HUM --> WHL["車輪型ヒューマノイド (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["アンドロイド / ガイノイド (Ameca, Sara)"]
  HUM --> CEN["ケンタウロス型ロボット (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (チーター着想の高速四足歩行ロボット:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound 系譜)"]
```

## 2. 混同されやすい基本用語

| 用語 | ISO 規格 | 基本定義 | 代表例 |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | 物理世界で自律的な移動またはマニピュレーションが可能な駆動機構 | すべてのロボットカテゴリを包含 |
| **Robotics** | `ISO 8373:2021` | 機械工学、電子工学、制御、およびAIを融合した科学・工学・産業分野 | 学術および産業分野全体 |
| **Embodied AI** | 非標準（研究・政策） | 身体を通じて環境と物理的に相互作用しながら学習するAI（中国語: `具身智能`） | Figure Helix, AgiBot GO-1 |
| **Physical AI** | 非標準（産業界） | 物理法則と動力学を捉える世界モデルおよびロボット基盤AI | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | **人間のような機能的形態**（頭部、胴体、双腕、脚部または車輪）を持つロボット | Optimus, Atlas, Unitree G1, Figure |
| **Android** | 非標準（一般用語） | 人間の皮膚、表情、外見に極めて近くなるよう設計されたヒューマノイドのサブクラス | Ameca, Clone Alpha, Sara |
| **Gynoid** | 非標準（一般用語） | 女性の外見を持つアンドロイド | ソーシャル・展示用アンドロイド |
| **Wheeled Humanoid** | 非標準（産業界） | 短期的な工場ROIを高めるため、ヒューマノイドの上半身と全方向移動台車を組み合わせた構成 | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | 4本の脚で動的に歩行するロボット | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **非標準（地域・系譜用語）** | 下記の専用セクションを参照 | Sogang Cheetaroid, MIT Cheetah 系譜 |

## 3. ヒューマノイドマップにおいて「Cheetaroid」が重要な理由

1. **用語の正確な由来**:
   - **Cheetaroid** は、韓国において**西江大学校（Sogang University）の Kyoungchul Kong 教授チーム**が主導した災害対応・生体模倣型高速四足歩行ロボットプロジェクトの名称として最もよく知られています。
   - 一般的な議論では、**MIT Cheetah**（Sangbae Kim 教授）や **KAIST Hound**（Hae-Won Park 教授）を含む、チーターに着想を得た高速四足歩行ロボットの系譜を非公式に総称する際にも使われます。**ISO標準用語ではない**ため、Web UI上では地域・系譜用語として表示し、上位クラス（`Quadruped Robot`）にリンクしています。
2. **現代の電動ヒューマノイドの技術的ルーツ**:
   - MIT Cheetah の系譜が開拓した**準ダイレクトドライブ（QDD: Quasi-Direct Drive）**アクチュエータと **Convex MPC**、そして ETH ANYmal や KAIST Hound による超並列 **RL Sim-to-Real** パイプラインは、Unitree H1/G1、Berkeley Humanoid、Digit といった現代の電動二足歩行ヒューマノイドの急速な台頭を直接的に支えました。
   - これに伴い、`data/robots.json` では代表的な四足歩行プラットフォームに `form_factor: "quadruped_cheetahroid"` のタグを付与し、ユーザーがマップ上で個別に表示・非表示を切り替えられるようにしています。

## 4. 30言語ローカライズガイドライン

- **現地語訳 + 原語略称**: `VLA`、`QDD`、`Sim2Real`、`WBC` などの国際的な略称は、開発者と一般読者の双方が素早く把握できるよう、現地語訳に `(VLA)` を併記して表示します（例: 韓国語 `비전-언어-행동 모델 (VLA)`、アラビア語 `نموذج الرؤية واللغة والفعل (VLA)`）。
- **地域固有のコンテキスト注記の保持**: 中国の `具身智能 (Embodied AI)` や韓国の `치타로이드 (Cheetaroid)` のような文化・地域固有の概念については、ローカライズされたUIビュー全体で `regional_note` を保持します。
- **RTL（右横書き）の検証**: アラビア語（`ar`）、ヘブライ語（`he`）、ペルシア語（`fa`）のビューでは、略称（`(VLA)`、`(QDD)`）や数値の混在によって双方向レイアウトが崩れないよう、`<bdi>` または CSS の `unicode-bidi: isolate` を適用します。
