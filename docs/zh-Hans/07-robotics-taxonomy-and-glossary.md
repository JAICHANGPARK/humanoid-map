# 07. 机器人、人形机器人与 Cheetaroid 分类法及 30 语言术语表策略

> 结构化数据：[`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json)（82 个核心术语）、[`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json)（30 种语言区域 x 35+ 核心词条）

## 1. 机器人构型分类法

```mermaid
flowchart TD
  R["机器人 (ISO 8373:2021)"] --> IND["工业机器人 / 协作机器人"]
  R --> MOB["移动机器人 / AMR / 移动操作机器人"]
  R --> LEG["足式与仿生机器人"]
  R --> WEAR["外骨骼 / 软体机器人"]

  LEG --> HUM["人形机器人"]
  LEG --> QUAD["四足机器人"]
  LEG --> HEX["六足机器人"]

  HUM --> BIP["双足人形机器人 (Atlas, Optimus, G1)"]
  HUM --> WHL["轮式人形机器人 (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["仿生人偶 / 女性仿生机器人 (Ameca, Sara)"]
  HUM --> CEN["半人马机器人 (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid（猎豹构型高速四足机器人：\nSogang Cheetaroid、MIT Cheetah、KAIST Hound 谱系）"]
```

## 2. 常见易混淆核心术语

| 术语 | 是否为 ISO 标准？ | 核心定义 | 代表性示例 |
| :--- | :---: | :--- | :--- |
| **Robot（机器人）** | `ISO 8373:2021` | 能够在物理世界中实现自主运动或操作的驱动机构 | 涵盖所有机器人类别 |
| **Robotics（机器人学）** | `ISO 8373:2021` | 融合机械、电子、控制与人工智能的科学、工程与产业 | 整个学术与工业领域 |
| **Embodied AI（具身智能）** | 非标准（学术/政策用语） | 通过物理本体与环境交互进行学习的 AI（中国常称：`具身智能`） | Figure Helix、AgiBot GO-1 |
| **Physical AI（物理 AI）** | 非标准（产业界用语） | 掌握物理规律与动力学的世界模型及机器人基础 AI | NVIDIA Cosmos、GR00T |
| **Humanoid（人形机器人）** | `ISO 8373` / `25785-1` | 具有**类人功能形态**（头部、躯干、双臂、双腿或轮式底盘）的机器人 | Optimus、Atlas、Unitree G1、Figure |
| **Android（仿生人偶）** | 非标准（通用惯例） | 旨在高度逼真模拟人类皮肤、表情与外貌的人形机器人子类 | Ameca、Clone Alpha、Sara |
| **Gynoid（女性仿生人偶）** | 非标准（通用惯例） | 具有女性人类外貌的仿生人偶 | 社交/展示类仿生人偶 |
| **Wheeled Humanoid（轮式人形机器人）** | 非标准（产业界用语） | 将人形上肢与全向轮式底盘结合，以追求近期工厂投资回报率（ROI） | Galbot G1、RB-Y1、HMND 01 Wheeled |
| **Quadruped（四足机器人）** | `ISO 25785-1` (CD) | 四足动态行走机器人 | Spot、ANYmal、Unitree Go2 |
| **Cheetaroid（猎豹构型四足机器人）** | **非标准（区域/谱系术语）** | 见下文专门章节说明 | Sogang Cheetaroid、MIT Cheetah 谱系 |

## 3. 为何 "Cheetaroid" 在人形机器人图谱中至关重要

1. **术语的准确起源**：
   - **Cheetaroid** 在韩国最为人熟知，是由**西江大学（Sogang University）Kyoungchul Kong 教授团队**主导的灾后救援仿生高速四足机器人项目名称。
   - 在大众讨论中，它也常被非正式地用于指代包含 **MIT Cheetah**（Sangbae Kim 教授）和 **KAIST Hound**（Hae-Won Park 教授）在内的猎豹仿生高速四足机器人谱系。由于它**并非 ISO 标准术语**，网页界面将其标注为区域/谱系术语，并关联至其上级类别（`Quadruped Robot`）。
2. **现代电驱人形机器人的技术母体**：
   - 由 MIT Cheetah 谱系开创的**准直驱（Quasi-Direct Drive, QDD）**执行器与**凸优化模型预测控制（Convex MPC）**，结合 ETH ANYmal 与 KAIST Hound 的大规模并行 **RL Sim-to-Real** 管线，直接催生了 Unitree H1/G1、Berkeley Humanoid 和 Digit 等现代电驱双足人形机器人的快速崛起。
   - 因此，`data/robots.json` 将代表性四足平台标记为 `form_factor: "quadruped_cheetahroid"`，以便用户在地图上单独切换显示。

## 4. 30 语言本地化指南

- **本土译文 + 原文缩写**：`VLA`、`QDD`、`Sim2Real` 和 `WBC` 等国际通用缩写采用"本土语言 + 英文缩写"的并列形式，例如 `(VLA)`，便于开发者与普通读者快速扫描阅读（如韩语 `비전-언어-행동 모델 (VLA)`、阿拉伯语 `نموذج الرؤية واللغة والفعل (VLA)`）。
- **保留区域语境注释**：中国的 `具身智能 (Embodied AI)` 与韩国的 `치타로이드 (Cheetaroid)` 等具有文化/区域特定背景的概念，在各本地化界面视图中均保留 `regional_note` 字段。
- **RTL 排版验证**：阿拉伯语（`ar`）、希伯来语（`he`）和波斯语（`fa`）视图采用 `<bdi>` 标签或 CSS `unicode-bidi: isolate`，确保混排的缩写词（`(VLA)`、`(QDD)`）与数字不会破坏双向文本布局。
