# 07. Taksonomi for robotteknologi, humanoider og cheetaroider samt ordlistestrategi på 30 sprog

> Strukturerede data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 kernetermer), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 sprog x 35+ kernenøgler)

## 1. Taksonomi for robotters formfaktorer

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industrirobot / Cobot"]
  R --> MOB["Mobil / AMR / Mobil manipulator"]
  R --> LEG["Benbaseret og bioinspireret"]
  R --> WEAR["Eksoskelet / Blød robot"]

  LEG --> HUM["Humanoid robot"]
  LEG --> QUAD["Firbenet robot"]
  LEG --> HEX["Heksapod"]

  HUM --> BIP["Tobenede humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Hjulbaseret humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Kentaurrobot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Gepard-inspireret højhastigheds-firbenet robot:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound-linjen)"]
```

## 2. Ofte forvekslede kernetermer

| Term | ISO-standard? | Kernedefinition | Repræsentative eksempler |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Aktueret mekanisme med evne til autonom lokomotion eller manipulation i den fysiske verden | Dækker alle robotkategorier |
| **Robotteknologi (Robotics)** | `ISO 8373:2021` | Videnskab, ingeniørkunst og industri, der kombinerer mekanik, elektronik, styring og AI | Hele det akademiske og industrielle felt |
| **Embodied AI** | Ikke-standard (forskning/politik) | AI, der lærer gennem fysisk interaktion med omgivelserne via en krop (Kina: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Ikke-standard (industri) | Verdensmodeller og robot-fundament-AI, der indfanger fysiske love og dynamik | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot med en **menneskelignende funktionel morfologi** (hoved, torso, to arme, ben eller hjul) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Ikke-standard (almindelig brug) | Underklasse af humanoider designet til at ligne menneskelig hud, udtryk og udseende tæt | Ameca, Clone Alpha, Sara |
| **Gynoid** | Ikke-standard (almindelig brug) | Android med et feminint menneskeligt udseende | Sociale/udstillingsandroider |
| **Hjulbaseret humanoid (Wheeled Humanoid)** | Ikke-standard (industri) | Humanoid overkrop kombineret med en omnidirektionel hjulbase til kortsigtet fabriks-ROI | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Firbenet robot (Quadruped)** | `ISO 25785-1` (CD) | Firbenet, dynamisk gående robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Ikke-standard (regionalt/linjebegreb)** | Se det dedikerede afsnit nedenfor | Sogang Cheetaroid, MIT Cheetah-linjen |

## 3. Hvorfor "Cheetaroid" er vigtig på et humanoidkort

1. **Præcis oprindelse af termen**:
   - **Cheetaroid** er bedst kendt i Sydkorea som navnet på et katastrofeberedskabs- og bioinspireret højhastigheds-firbenet robotprojekt ledet af **prof. Kyoungchul Kongs team ved Sogang University**.
   - I populær omtale bruges det også uformelt som samlebetegnelse for den gepard-inspirerede linje af højhastigheds-firbenede robotter, herunder **MIT Cheetah** (prof. Sangbae Kim) og **KAIST Hound** (prof. Hae-Won Park). Da det **ikke er en ISO-standardterm**, markerer web-UI'et det som et regionalt/linjebaseret begreb og knytter det til overklassen (`Quadruped Robot`).
2. **Teknologisk ophav til moderne elektriske humanoider**:
   - **Quasi-Direct Drive (QDD)**-aktuatorer og **Convex MPC**, som MIT Cheetah-linjen var pionerer inden for, muliggjorde sammen med massivt parallelle **RL Sim-to-Real**-pipelines fra ETH ANYmal og KAIST Hound den hurtige fremmarch af moderne elektriske tobenede humanoider som Unitree H1/G1, Berkeley Humanoid og Digit.
   - Derfor mærker `data/robots.json` repræsentative firbenede platforme med `form_factor: "quadruped_cheetahroid"`, så brugere kan slå dem til og fra separat på kortet.

## 4. Retningslinjer for lokalisering til 30 sprog

- **Modersmålsoversættelse + originalt akronym**: Internationale akronymer som `VLA`, `QDD`, `Sim2Real` og `WBC` vises med modersmålstekst sammen med `(VLA)`, så både udviklere og almindelige læsere hurtigt kan skimme teksten (for eksempel koreansk `비전-언어-행동 모델 (VLA)`, arabisk `نموذج الرؤية واللغة والفعل (VLA)`).
- **Bevar regionale kontekstnoter**: Kulturelt specifikke begreber som Kinas `具身智能 (Embodied AI)` og Koreas `치타로이드 (Cheetaroid)` beholder en `regional_note` på tværs af lokaliserede UI-visninger.
- **RTL-verifikation**: Visninger på arabisk (`ar`), hebraisk (`he`) og persisk (`fa`) anvender `<bdi>` eller CSS `unicode-bidi: isolate`, så blandede akronymer (`(VLA)`, `(QDD)`) og tal aldrig ødelægger det bidirektionelle layout.
