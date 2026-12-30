# 07. 機器人、人形與獵豹型（Cheetaroid）分類體系與 30 語言詞彙表策略

> 結構化資料：[`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json)（82 個核心術語）、[`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json)（30 種語系 x 35+ 核心鍵值）

## 1. 機器人構型分類體系

```mermaid
flowchart TD
  R["機器人 (ISO 8373:2021)"] --> IND["工業機器人 / 協作機器人"]
  R --> MOB["移動機器人 / AMR / 移動操作機器人"]
  R --> LEG["足式與仿生機器人"]
  R --> WEAR["外骨骼 / 軟體機器人"]

  LEG --> HUM["人形機器人 (Humanoid Robot)"]
  LEG --> QUAD["四足機器人 (Quadruped Robot)"]
  LEG --> HEX["六足機器人 (Hexapod)"]

  HUM --> BIP["雙足人形 (Atlas, Optimus, G1)"]
  HUM --> WHL["輪式人形 (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["仿生人型 (Ameca, Sara)"]
  HUM --> CEN["人馬型機器人 (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (獵豹仿生高速四足機器人:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound 技術譜系)"]
```

## 2. 常見易混淆核心術語

| 術語 | 是否為 ISO 標準？ | 核心定義 | 代表性實例 |
| :--- | :---: | :--- | :--- |
| **Robot（機器人）** | `ISO 8373:2021` | 能在物理世界中進行自主移動或操作任務的致動機構 | 涵蓋所有機器人類別 |
| **Robotics（機器人學）** | `ISO 8373:2021` | 結合機械、電子、控制與 AI 的科學、工程與產業 | 整體學術與工業領域 |
| **Embodied AI（具身智慧）** | 非標準術語（研究 / 政策） | 透過身體載體與物理環境互動進而學習的 AI（中國稱：`具身智能`） | Figure Helix、AgiBot GO-1 |
| **Physical AI（實體 AI）** | 非標準術語（產業界） | 掌握物理定律與動力學的世界模型與機器人基礎 AI | NVIDIA Cosmos、GR00T |
| **Humanoid（人形機器人）** | `ISO 8373` / `25785-1` | 具備**類人功能形態**（頭部、軀幹、雙臂、雙腿或輪式底盤）的機器人 | Optimus、Atlas、Unitree G1、Figure |
| **Android（仿生人型機器人）** | 非標準術語（通用慣用語） | 專為高度擬真人類皮膚、表情與外觀而設計的人形機器人子類別 | Ameca、Clone Alpha、Sara |
| **Gynoid（女性仿生機器人）** | 非標準術語（通用慣用語） | 具備女性外觀的仿生人型機器人 | 社交 / 展演型仿生機器人 |
| **Wheeled Humanoid（輪式人形）** | 非標準術語（產業界） | 將人形上半身結合全向輪式底盤，以實現短期工廠投資報酬率（ROI） | Galbot G1、RB-Y1、HMND 01 Wheeled |
| **Quadruped（四足機器人）** | `ISO 25785-1`（CD） | 四足動態步行機器人 | Spot、ANYmal、Unitree Go2 |
| **Cheetaroid（獵豹型機器人）** | **非標準術語（區域 / 技術譜系用語）** | 請見下方專屬章節說明 | Sogang Cheetaroid、MIT Cheetah 譜系 |

## 3. 為何「Cheetaroid」在人形機器人地圖中至關重要

1. **術語的精確起源**：
   - **Cheetaroid** 在南韓最廣為人知的出處，是由**西江大學（Sogang University）Kyoungchul Kong 教授團隊**主導的救災用仿生高速四足機器人計畫名稱。
   - 在大眾討論中，此詞也常被非正式地用來統稱受獵豹啟發的高速四足機器人技術譜系，包含 **MIT Cheetah**（Sangbae Kim 教授）與 **KAIST Hound**（Hae-Won Park 教授）。由於它**並非 ISO 標準術語**，網頁介面會將其標記為區域 / 技術譜系用語，並連結至其父類別（`Quadruped Robot`）。
2. **現代電動人形機器人的技術母體**：
   - 由 MIT Cheetah 譜系開創的**準直驅（Quasi-Direct Drive, QDD）**致動器與**凸優化模型預測控制（Convex MPC）**，結合 ETH ANYmal 與 KAIST Hound 的大規模平行 **RL Sim-to-Real** 訓練管線，直接促成了 Unitree H1/G1、Berkeley Humanoid 與 Digit 等現代電動雙足人形機器人的快速崛起。
   - 因此，`data/robots.json` 將具代表性的四足平台標記為 `form_factor: "quadruped_cheetahroid"`，讓使用者可在地圖上單獨切換顯示。

## 4. 30 種語言在地化指南

- **在地譯文 + 原文縮寫**：諸如 `VLA`、`QDD`、`Sim2Real` 與 `WBC` 等國際通用縮寫，皆會以在地語言搭配 `(VLA)` 並列呈現，使開發者與一般讀者都能快速掃描辨識（例如韓文 `비전-언어-행동 모델 (VLA)`、阿拉伯文 `نموذج الرؤية واللغة والفعل (VLA)`）。
- **保留區域語境註記**：具文化特定性的概念，例如中國的 `具身智能 (Embodied AI)` 與南韓的 `치타로이드 (Cheetaroid)`，在所有在地化 UI 檢視中皆會保留 `regional_note` 欄位。
- **RTL 雙向排版驗證**：阿拉伯文（`ar`）、希伯來文（`he`）與波斯文（`fa`）檢視畫面會套用 `<bdi>` 或 CSS `unicode-bidi: isolate`，確保混排縮寫（`(VLA)`、`(QDD)`）與數字不會破壞雙向文字排版。
