# 11. 国別グローバル・ヒューマノイドロボット企業ディレクトリ

> `as_of_date`: `2026-12-30`
> 構造化データセット: [`data/companies.json`](../../data/companies.json) (**92社 · 19カ国**), [`data/robots.json`](../../data/robots.json) (152プラットフォーム), [`data/investments.json`](../../data/investments.json) (追跡ラウンド101件)

本ディレクトリは、**19カ国92社のヒューマノイドロボティクスおよびフィジカルAI企業**を収録し、追跡対象のハードウェアプラットフォーム、公開オープンソースリポジトリ、および `data/investments.json` に記録された公開資金調達ラウンドに直接相互リンクしています。非公開の金額については推計せず、`Undisclosed` のままとしています。

---

## 1. 国別企業分布

| 国名 | コード | 企業数 | 追跡資金調達額 | 主要企業 |
| :--- | :---: | ---: | ---: | :--- |
| 中国 | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| 米国 | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| 韓国 | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| 日本 | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| フランス | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| ドイツ | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| インド | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| 英国 | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| イタリア | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| アラブ首長国連邦 | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| 台湾 | `TW` | 2 | - | Foxconn, Techman Robot |
| イスラエル | `IL` | 1 | $917M | Mentee Robotics |
| スイス | `CH` | 1 | $110M | ANYbotics |
| ノルウェー | `NO` | 1 | $100M | 1X Technologies |
| カナダ | `CA` | 1 | $58M | Sanctuary AI |
| スペイン | `ES` | 1 | - | PAL Robotics |
| ポーランド | `PL` | 1 | - | Clone Robotics |
| ロシア | `RU` | 1 | - | Sber Robotics Center |
| サウジアラビア | `SA` | 1 | - | QSS AI & Robots |

---

## 2. 中国 (`CN`, 28社)

| 企業名 | 国 / 都市 | 種別 / 上場区分 | 主要プラットフォーム | コア技術 | 追跡資金調達額 | ウェブサイト |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | EV自動運転用Turing AIチップおよびビジョンスタックをIRONヒューマノイドへ転用 | $900M | [リンク](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | 車輪式折りたたみデュアルアーム・ヒューマノイド、エンボディド把持VLA (北京大学/BIGAI) | $746M | [リンク](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | ポイント/車輪/足裏のマルチモーダル歩行 (TRON 1)、フルサイズOli/CL-2 | $428M | [リンク](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | 高速電動二足歩行ロボット (STAR1)、Humanoid-Gym RL、デクステラスハンドXHand | $340M | [リンク](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlowアクチュエータ、AimRTミドルウェア、AgiBot WorldおよびGO-1 VLA | $283M | [リンク](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | 低コストQDDアクチュエータ、RL sim-to-real歩行制御、CycloneDDS SDK2 | $236M | [リンク](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | 直立膝の自然歩行RL、低コストPM01、フルサイズSE01/T800 | $228M | [リンク](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | HarmonyOS対応フルサイズヒューマノイドKuavo、工場・物流パイロット導入 | $200M | [リンク](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | FSA一体型アクチュエータ、リハビリ技術由来の力制御、GR-1/GR-2/GR-3 | $172M | [リンク](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | RoboCupで実証された堅牢な二足歩行ロボット (T1/K1)、オープン開発者SDK | $150M | [リンク](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | 産業用フルサイズWalker Sシリーズ、自律バッテリー交換、フリート管理ソフトウェア | $130M | [リンク](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | 超高速・機敏な上半身ケーブル/腱駆動アクチュエーション (Astribot S1) | $100M | [リンク](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | 協働ロボットのサプライチェーンと精密アームをフルサイズヒューマノイドAtomへ拡張 | $97M | [リンク](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | 柔軟物・接触リッチなマニピュレーション向けエンボディド基盤モデル | $73M | [リンク](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | 高速マラソン走行二足歩行ロボット (N2)、表現力豊かなバイオニック顔部 | $42M | [リンク](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | モバイルデュアルアームR1ハードウェアとエンドツーエンドのエンボディドAIモデルの統合 | $40M | [リンク](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | 全天候型産業用四足歩行ロボット (X30/M20) および脚式制御のヒューマノイドへの拡張 | $30M | [リンク](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Dreame社インキュベーションによる電動アクチュエータおよび産業用ヒューマノイドMagicBot | $21M | [リンク](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | ホール効果6D触覚アレイセンサ + DexH13デクステラスハンドおよびTORAヒューマノイド | $15M | [リンク](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | オープンソースTiangong/TienKung電動ヒューマノイド、XR-1 VLA、RoboMINDベンチマーク | Undisclosed | [リンク](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | 浙江大学発の超高速脚式ダイナミクス技術 | Undisclosed | [リンク](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | グローバル商用サービスロボット群の運用実績をD7/D9ヒューマノイドへ展開 | Undisclosed | [リンク](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | スマートホーム・EV AIエコシステム、CyberOneヒューマノイドおよびCyberDog四足歩行ロボット | Undisclosed | [リンク](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/QinglongオープンソースCAD、ROS非依存C++フレームワーク、5,000 m²学習拠点 | Undisclosed | [リンク](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | 自動車ショールームおよび工場向けデュアルアーム・ヒューマノイド (Mornine) | Undisclosed | [リンク](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | バイオニック腱駆動軽量二足歩行ロボット (Xingzhe 2) | Undisclosed | [リンク](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | 可変車輪/脚ハイブリッド移動機構 (GoMate) | Undisclosed | [リンク](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | 遊星ローラねじリニアアクチュエータ、高可搬重量Forerunner K2 | Undisclosed | [リンク](https://www.gotokepler.com/) |

---

## 3. 米国 (`US`, 19) & カナダ (`CA`, 1)

| 企業名 | 国 / 都市 | 種別 / 上場区分 | 主要プラットフォーム | コア技術 | 追跡資金調達額 | ウェブサイト |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | π0 / π0.5 Vision-Language-Actionフローマッチング汎用ロボット基盤モデル | $2.50B | [リンク](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | 二足歩行・四足歩行・アームに跨がり汎用化されたオムニボディ・ロボットブレイン (S1) | $2.20B | [リンク](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | HelixエンドツーエンドVLA + BotQ高ボリュームヒューマノイド製造ライン | $1.75B | [リンク](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | モジュール式電動Apolloヒューマノイド + Google DeepMind Gemini Robotics | $935M | [リンク](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360°高トルク電動関節 (Electric Atlas)、数十年にわたる動的WBCの先行技術 | $880M | [リンク](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | 商用RaaSフリート (Digit)、RoboFab量産工場、Arcクラウドフリートマネージャ | $550M | [リンク](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | トラック荷降ろし向けマルチアーム・フィジカルAIスーパーヒューマノイド (Mech) | $145M | [リンク](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | ランドリーおよび工場向け高ROI商用フィジカルエージェント (DYNA 2.1) | $120M | [リンク](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | 耐放射線性の自律型宇宙用ヒューマノイド/尺取り虫型マニピュレータ | $45M | [リンク](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Skill Capture Glovesで学習したALOHA系譜の家庭用車輪型ロボット (Memo) | $35M | [リンク](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | 造船所・溶接・鉄骨作業向けに設計された堅牢な重工業用ヒューマノイド | $27M | [リンク](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | 堅牢なチタンフレーム産業用・デュアルユースヒューマノイド (Phantom MK1) | $11M | [リンク](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | 低コスト車輪型上半身マニピュレータ + ヒューマンインザループ遠隔操作 | $7M | [リンク](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | $15k未満のオープンソース開発者向けヒューマノイド (K-Bot) およびsim-to-realツールチェーン | $4M | [リンク](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor、Isaac Sim/Lab、Cosmosワールドモデル、GR00T N1オープンヒューマノイドVLA | Undisclosed | [リンク](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics、RT-2、Open X-Embodiment、MuJoCo物理エンジン | Undisclosed | [リンク](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | 独自FSDビジョンオンリー・ニューラルネット、独自リニア/ロータリーアクチュエータ、Optimus Gen 2/3 | Undisclosed | [リンク](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | IHMC発の低コストで堅牢な二足歩行モビリティ技術 | Undisclosed | [リンク](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | コンパクトで親しみやすいソーシャル・家庭用ヒューマノイド設計 | Undisclosed | [リンク](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Carbon認知AI + 油圧式高器用度触覚ハンド (Phoenix) | $58M | [リンク](https://www.sanctuary.ai/) |

---

## 4. 韓国 (`KR`, 10) & 日本 (`JP`, 9)

| 企業名 | 国 / 都市 | 種別 / 上場区分 | 主要プラットフォーム | コア技術 | 追跡資金調達額 | ウェブサイト |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Boston Dynamics親会社、Robotics LAB、グローバルなAtlas工場導入設備投資 | $2.10B | [リンク](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO系譜、独自アクチュエータ、RB-Y1モバイルデュアルアーム・ヒューマノイド | $182M | [リンク](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | 高器用度ハンドを備えた自律型製造業向けヒューマノイド (Friday) | $103M | [リンク](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | コンプライアント軽量アクチュエータ、ウェアラブル技術資産、ALLEX汎用ヒューマノイド | $10M | [リンク](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | 漢陽大学ERICA系譜、造船・建設向けALICEシリーズ | $4M | [リンク](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | DYNAMIXELスマートアクチュエータ、フィジカルAIデュアルアームAI Worker | Undisclosed | [リンク](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | 家電エコシステム + CLOiDバイオニック家庭/サービス用ヒューマノイド | Undisclosed | [リンク](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | ARCクラウドブレイン・ロボティクス、デジタルツイン、Ambidexコンプライアントマニピュレータ | Undisclosed | [リンク](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | ハードウェア非依存の器用さ基盤モデル (RLDX) および4D+工場データセット | Undisclosed | [リンク](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office、Rainbow Robotics親会社、AIホームおよびファブ自動化 | Undisclosed | [リンク](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | コンビニエンスストアで大規模導入された小売AI品出しロボット (TX SCARA / GHOST) | $170M | [リンク](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | 先駆的なZMP二足歩行技術の系譜 (ASIMO) および遠隔操作アバターロボット | Undisclosed | [リンク](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | 電子・医薬品工場に導入されているNEXTAGEデュアルアーム産業用ヒューマノイド | Undisclosed | [リンク](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | コンパクトなROSネイティブ・ヒューマノイド (Sciurus17, Foodly) およびAI教育プラットフォーム | Undisclosed | [リンク](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | アクチュエータ、CMOSイメージセンサ、および歴史的なQRIO/SDR-4X二足歩行エンターテインメントR&D | Undisclosed | [リンク](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | トルク制御型の研究用デュアルアームおよびヒューマノイドプラットフォーム (Torobo) | Undisclosed | [リンク](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | ソフトバブル全身マニピュレーション (Punyo)、Diffusion Policy、遠隔操作T-HR3 | Undisclosed | [リンク](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | 重作業・災害対応・産業用二足歩行ロボット (Kaleido 8/9)、堅牢な転倒リカバリ | Undisclosed | [リンク](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | クラウド遠隔操作型のビル警備・サービスロボット (ugo) | Undisclosed | [リンク](https://mirarobotics.io/) |

---

## 5. 欧州 (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| 企業名 | 国 / 都市 | 種別 / 上場区分 | 主要プラットフォーム | コア技術 | 追跡資金調達額 | ウェブサイト |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | 認知型力覚フィードバック・ロボティクス、Neuraverseクラウド、Porscheデザインの4NE-1 | $1.52B | [リンク](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLRトルク制御技術資産、Diana/Agile ONE産業用AIシステム | $220M | [リンク](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | 腱駆動のコンプライアント筋骨格型テレプレゼンス・ヒューマノイド (Robody) | Undisclosed | [リンク](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | 柔軟な腱駆動コンプライアントアクチュエータ、家庭安全型NEOヒューマノイド、OpenAI出資 | $100M | [リンク](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | 自己バランス型臨床用外骨格 (Atalante) から産業用ヒューマノイドへ拡張 | $75M | [リンク](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | 病院向けのスタイリッシュな球体移動型サービスヒューマノイド (Mirokaï/Miroki) | $16M | [リンク](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | 世界の教育・研究機関で広く利用される象徴的HRIプラットフォーム (NAO, Pepper) | Undisclosed | [リンク](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Hugging Face LeRobotと統合されたオープンソースの表現力豊かなデュアルアームReachy 2 | Undisclosed | [リンク](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | 工場・物流向けのモジュール式車輪/二足歩行産業用HMND 01プラットフォーム | $50M | [リンク](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | 超高表現力フェイシャルアニマトロニクスおよびソーシャルHRIアンドロイド (Ameca) | Undisclosed | [リンク](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | EU工場安全基準向けに開発されたCE認証済み認知型産業用ヒューマノイド (RoBee) | $30M | [リンク](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | IIT iCub/ergoCub産業スピンアウト、GENE.01の量産化を推進 | Undisclosed | [リンク](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | EUの代表的な研究用ヒューマノイド (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [リンク](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | 油圧/空圧人工筋肉による筋骨格アンドロイド (Clone Alpha) | Undisclosed | [リンク](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | ETH Zurich RSLスピンアウト、ATEX認証取得済み産業用四足歩行ロボット (ANYmal) | $110M | [リンク](https://www.anybotics.com/) |

---

## 6. 台湾 (`TW`)、インド (`IN`)、イスラエル (`IL`)、中東 (`AE`, `SA`) & ロシア (`RU`)

| 企業名 | 国 / 都市 | 種別 / 上場区分 | 主要プラットフォーム | コア技術 | 追跡資金調達額 | ウェブサイト |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | グローバルEMS製造規模、NVIDIA Isaacデジタルツイン、Nurabotアシスタント | Undisclosed | [リンク](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Quanta出資のビジョン統合型協働ロボットをデュアルアームTM Humanoidへ拡張 | Undisclosed | [リンク](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Reliance出資のAMR/ASRSリーダーが産業用ヒューマノイドへ参入 | $132M | [リンク](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | インド発の汎用AIヒューマノイド試作機 (Spaceo M1) | Undisclosed | [リンク](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | 力制御協働ロボットおよび両腕ヒューマノイド/外骨格システム (DRDOパートナー) | Undisclosed | [リンク](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Mobileyeにより買収されたsim-to-realビジョンオンリー・ニューラル学習ヒューマノイド | $917M | [リンク](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | 自律型地上車両およびフィジカルAI警備パトロールプラットフォーム (M1.5) | Undisclosed | [リンク](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC自律ロボティクスセンター + NVIDIA NVAITC Jetson Thorヒューマノイドラボ | Undisclosed | [リンク](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | アラビア語/英語バイリンガルの表現力豊かなヒューマノイド (Sara & Muhammad) | Undisclosed | [リンク](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | 企業AI・エンボディドロボティクス研究所 (Greenヒューマノイド試作機) | Undisclosed | [リンク](https://www.sberbank.com/) |
