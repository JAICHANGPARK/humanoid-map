# 10. ヒューマノイド共通規格・中国オープンソースプラットフォーム・コア技術スタック

> `as_of_date`: `2026-12-30`
> 関連データセット: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

本レポートは、(1) 中国の2026年国家・業界ヒューマノイド規格 (`MIIT/TC8 · HEIS 2026`、`GB/T`、`SJ/T`)、(2) 中国の主要オープンソース・ヒューマノイドリファレンスプラットフォーム (`OpenLoong`、`Tiangong/TienKung`、`AgiBot Lingxi X1`)、(3) 国際的な安全性および相互運用性規格 (`ISO 25785-1`、`ISO 10218:2025`、`ANSI/UL`、`EU 2023/1230`、`IEEE`、`Open-RMF`)、および (4) ハードウェアアクチュエータからフィジカルAI (Physical AI) に至る**7層ヒューマノイド共通技術スタック**を整理したものです。

---

## 1. 中国のヒューマノイド共通規格 (`MIIT/TC8` · `HEIS 2026`)

中国工業情報化部 (MIIT)、国家市場監督管理総局/国家標準化管理委員会 (SAMR/SAC)、および**ヒューマノイドロボット・エンボディドインテリジェンス標準化技術委員会 (`MIIT/TC8`)** の主導により、中国は世界初のフルスタック国家ヒューマノイド標準化プログラムを推進しています。**`HEIS 2026`** フレームワークでは、以下の6つの柱にわたり**2028年までに100以上の主要規格**を策定する目標を掲げています。

1. **基礎共通性**: 用語定義、一意のデジタル識別子、およびコーディング規則
2. **脳型・インテリジェントコンピューティング**: 大脳/小脳AIアーキテクチャ、学習パイプライン、およびデータライフサイクル
3. **四肢・コンポーネント**: 一体型電動関節、器用なハンド (デクステラスハンド)、構造モジュール、およびインターフェース
4. **完成機・システム**: 統合プロトコル、環境適応性、およびシミュレーション/実地評価
5. **応用シナリオ**: 構造化・半構造化環境での導入ルール (製造、物流、介護、サービス)
6. **安全・倫理**: 衝突安全、サイバーセキュリティ、機械アイデンティティの開示、および感情的依存に対する保護措置

| 規格 | 区分 | 適用範囲 | 実務上の影響 |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | 国家規格 | シミュレーション試験プラットフォーム | 実機展開前の仮想検証を標準化 |
| **`GB/T 48317` シリーズ** | 国家規格 | ヒューマノイドの一般要件、知覚、計画、運動制御、およびマニピュレーション要件 | 共通のシステムレベル技術基準 |
| **`SJ/T 12353`** | 業界規格 | 物理トレーニング拠点の構築 | データ収集施設のレイアウトを標準化 (例: 上海) |
| **`SJ/T 12354`** | 業界規格 | エンボディドAI学習データ管理 | 収集、クリーニング、ラベリング、およびライフサイクルセキュリティを規定 |
| **`SJ/T 12355`** | 業界規格 | **知能レベル評価 (`L0–L5`)** | 4軸レーダープロファイル (知覚、意思決定、実行、協調) によりL0 (プリセット) からL5 (自己進化型自律) までを評価 |
| **`SJ/T 12356`** | 業界規格 | 一体型電動駆動関節 | 機械・通信インターフェース、EMC、および安全性試験方法を統一 |
| **`SJ/T 12357`** | 業界規格 | 多指デクステラスハンド | 共通の把持力、制御インターフェース、フィードバック、および可搬重量指標を定義 |

公式リファレンス: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. 中国のオープンソース・ヒューマノイドリファレンスプラットフォーム

| プラットフォーム (組織 / 都市) | 種別 | 主要オープンリポジトリ | 技術的ハイライト |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | 国家オープンソースプラットフォーム (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | フルサイズCAD/マニュアル、**ROS非依存の軽量C++制御** (EtherCAT)、MPC/WBC (MuJoCo/Pinocchio)、Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | 国家オープンソースプラットフォーム | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | 電動ヒューマノイドURDF/ドキュメント、**IsaacLab RL + MuJoCo sim-to-sim**、`XR-1` クロスエンボディメントVLA、**RoboMIND** ベンチマーク |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | 商用オープンソーススタック | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | 完全なBOM、STEP/CAD、組立SOP、**`AimRT`** C++ミドルウェア (ROS 2/gRPC/HTTP)、`AgiBot World` 軌道コーパス |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | 事実上の研究用ハードウェア標準 | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | 低コストなG1/H1/R1プラットフォームとCycloneDDS SDKおよびMuJoCo/IsaacLab学習パイプラインの組み合わせ |

---

## 3. 国際的な安全・倫理・相互運用性規格

### 3.1 従来の `STO` がヒューマノイドに不十分な理由
静的に安定した産業用ロボットアームや車輪型AMRでは、**`STO (Safe Torque Off)`** によってモータートルクを遮断することで安全に機械を停止できます。しかし、重量40–90 kgの**動的に安定したヒューマノイド**では、急激なトルク遮断は制御不能な転倒と運動エネルギーによる衝撃の危険を引き起こします。そのため、**`ISO 25785-1`** などの最新規格では、**安全アクティブダンピング (Safe Active Damping)**、制御された膝折れ/退避姿勢への移行、**転倒ゾーン離隔距離**、デュアルエンコーダ、およびフェイルセーフ機械ブレーキが重視されています。

| 規格 / フレームワーク | 策定機関 / 地域 | ステータス | 主な焦点 |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (国際) | 発行済み (2025) | アプリケーション安全原則、`ISO/TS 15066` 協働ロボット制限値の統合、サイバーセキュリティ要件の追加 |
| **`ISO 25785-1`** | ISO/TC 299 (国際) | 原案 (CD) | 動的安定型の産業用移動ロボット (能動安定化、転倒ゾーン、転倒ハザード) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (国際) | 発行済み | 制御パフォーマンスレベル (PL)、機能安全 (SIL)、およびロボットサイバーセキュリティ |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (米国) | 発行済み | 米国産業用ロボット安全規格および商用AMRの電気・バッテリー・機能安全 |
| **EU機械規則 `(EU) 2023/1230` & EU AI法** | 欧州連合 | 2027年1月義務化 | AI安全機能およびサイバーセキュリティに対する適合性評価の義務化 |
| **`IEEE 1872 / 1872.1` & `7000` シリーズ** | IEEE SA (国際) | 発行済み | ロボットタスク表現オントロジーおよび倫理的配慮を組み込んだシステム設計 |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (シンガポール) | 発行済み | マルチベンダーフリート相互運用性 (ドア、エレベーター、交通制御、充電) |

---

## 4. 7層ヒューマノイドコア技術スタック

| レイヤー | 役割 | 主要規格 / 技術 | 本アトラス内のオープンソース事例 |
| :---: | :--- | :--- | :--- |
| **L1. アクチュエータ & メカニカル** | トルク密度、バックドライバビリティ、インターフェース | QDD、波動歯車装置 (ハーモニックドライブ)、遊星ローラねじ、`SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. リアルタイムフィールドバス & 電源** | 1 kHz以上の決定論的関節制御ループ | **EtherCAT** (全身)、**CAN-FD** (`ISO 11898-1`、ハンド/ノード)、48–72V バス | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. キネマティクス & 物理フォーマット** | シミュレーションおよびデジタルツイン記述 | **URDF**、**MJCF** (MuJoCo)、**SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. ランタイムミドルウェア** | ノード間メッセージングおよびハードウェア抽象化 | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`)、**`AimRT`**、ROS非依存C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. ロコモーション & WBC** | バランス維持、衝撃リカバリ、モーション追従 | ZMP、凸MPC + QP WBC、並列RL sim-to-real、遠隔操作/リターゲティング | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. フィジカルAI / VLA** | 視覚・言語指示から連続アクションへの変換 | Diffusion Policy、Flow Matching、Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. ロギング & データセットフォーマット** | マルチモーダル記録およびクロスエンボディメント学習 | **MCAP**、**LeRobot** (Parquet+MP4)、**RLDS**、`AgiBot World`、`RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
