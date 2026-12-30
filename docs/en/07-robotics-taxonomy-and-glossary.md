# 07. Robotics, Humanoid & Cheetaroid Taxonomy and 30-Language Glossary Strategy

> Structured data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 core terms), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 locales x 35+ core keys)

## 1. Robotics Form-Factor Taxonomy

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industrial / Cobot"]
  R --> MOB["Mobile / AMR / Mobile Manipulator"]
  R --> LEG["Legged & Bio-inspired"]
  R --> WEAR["Exoskeleton / Soft Robot"]

  LEG --> HUM["Humanoid Robot"]
  LEG --> QUAD["Quadruped Robot"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Bipedal Humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Wheeled Humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Centaur Robot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Cheetah-inspired high-speed quadruped:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound lineage)"]
```

## 2. Commonly Confused Core Terms

| Term | ISO Standard? | Core Definition | Representative Examples |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Actuated mechanism capable of autonomous locomotion or manipulation in the physical world | Covers all robot categories |
| **Robotics** | `ISO 8373:2021` | Science, engineering, and industry combining mechanics, electronics, control, and AI | Entire academic & industrial field |
| **Embodied AI** | Non-standard (research/policy) | AI that learns through physical interaction with an environment via a body (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Non-standard (industry) | World models and robot foundation AI that capture physical laws and dynamics | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot with a **human-like functional morphology** (head, torso, dual arms, legs or wheels) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Non-standard (common usage) | Humanoid subclass designed to closely resemble human skin, expressions, and appearance | Ameca, Clone Alpha, Sara |
| **Gynoid** | Non-standard (common usage) | Android with a feminine human appearance | Social/exhibition androids |
| **Wheeled Humanoid** | Non-standard (industry) | Humanoid upper body paired with an omnidirectional wheeled base for near-term factory ROI | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | Four-legged dynamically walking robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Non-standard (regional/lineage term)** | See dedicated section below | Sogang Cheetaroid, MIT Cheetah lineage |

## 3. Why "Cheetaroid" Matters on a Humanoid Map

1. **Accurate origin of the term**:
   - **Cheetaroid** is best known in South Korea as the name of a disaster-response, bio-inspired high-speed quadruped robot project led by **Prof. Kyoungchul Kong's team at Sogang University**.
   - In popular discussion, it is also used informally to group the cheetah-inspired high-speed quadruped lineage including **MIT Cheetah** (Prof. Sangbae Kim) and **KAIST Hound** (Prof. Hae-Won Park). Because it is **not an ISO standard term**, the web UI marks it as a regional/lineage term and links it to its parent class (`Quadruped Robot`).
2. **Technological parent of modern electric humanoids**:
   - **Quasi-Direct Drive (QDD)** actuators and **Convex MPC** pioneered by the MIT Cheetah lineage, together with massively parallel **RL Sim-to-Real** pipelines from ETH ANYmal and KAIST Hound, directly enabled the rapid rise of modern electric bipedal humanoids such as Unitree H1/G1, Berkeley Humanoid, and Digit.
   - Accordingly, `data/robots.json` tags representative quadruped platforms with `form_factor: "quadruped_cheetahroid"` so users can toggle them separately on the map.

## 4. 30-Language Localization Guidelines

- **Native translation + original acronym**: International acronyms such as `VLA`, `QDD`, `Sim2Real`, and `WBC` are rendered with native text alongside `(VLA)` so both developers and general readers can scan quickly (for example, Korean `비전-언어-행동 모델 (VLA)`, Arabic `نموذج الرؤية واللغة والفعل (VLA)`).
- **Preserve regional context notes**: Culturally specific concepts such as China's `具身智能 (Embodied AI)` and Korea's `치타로이드 (Cheetaroid)` retain a `regional_note` across localized UI views.
- **RTL verification**: Arabic (`ar`), Hebrew (`he`), and Persian (`fa`) views apply `<bdi>` or CSS `unicode-bidi: isolate` so mixed acronyms (`(VLA)`, `(QDD)`) and numbers never break bidirectional layout.
