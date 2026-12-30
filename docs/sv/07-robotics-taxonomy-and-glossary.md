# 07. Taxonomi för robotik, humanoider och Cheetaroid samt ordlistestrategi för 30 språk

> Strukturerade data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 kärntermer), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 språkversioner x 35+ kärnnycklar)

## 1. Taxonomi för robotikens formfaktorer

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industrirobot / Cobot"]
  R --> MOB["Mobil robot / AMR / Mobil manipulator"]
  R --> LEG["Benförsedd och bioinspirerad"]
  R --> WEAR["Exoskelett / Mjuk robot"]

  LEG --> HUM["Humanoid robot"]
  LEG --> QUAD["Fyrbent robot"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Tvåbent humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Hjulförsedd humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Kentaurrobot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Gepardinspirerad höghastighetsfyrbent robot:\nlinjen Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Vanligt förväxlade kärntermer

| Term | ISO-standard? | Kärndefinition | Representativa exempel |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Aktuerad mekanism med förmåga till autonom lokomotion eller manipulation i den fysiska världen | Omfattar alla robotkategorier |
| **Robotik** | `ISO 8373:2021` | Vetenskap, ingenjörskonst och industri som kombinerar mekanik, elektronik, reglerteknik och AI | Hela det akademiska och industriella fältet |
| **Embodied AI** | Ej standardiserad (forskning/policy) | AI som lär sig genom fysisk interaktion med en miljö via en kropp (Kina: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Ej standardiserad (industri) | Världsmodeller och grundläggande robot-AI som fångar fysiska lagar och dynamik | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot med en **människoliknande funktionell morfologi** (huvud, bål, två armar, ben eller hjul) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Ej standardiserad (allmänt språkbruk) | Underklass av humanoid utformad för att nära likna mänsklig hud, ansiktsuttryck och utseende | Ameca, Clone Alpha, Sara |
| **Gynoid** | Ej standardiserad (allmänt språkbruk) | Android med ett feminint mänskligt utseende | Sociala och utställningsandroider |
| **Hjulförsedd humanoid** | Ej standardiserad (industri) | Humanoid överkropp kombinerad med en rundstrålande hjulbas för kortsiktig fabriks-ROI | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Fyrbent robot (Quadruped)** | `ISO 25785-1` (CD) | Fyrbent dynamiskt gående robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Ej standardiserad (regional/linjeterm)** | Se dedikerat avsnitt nedan | Sogang Cheetaroid, linjen MIT Cheetah |

## 3. Varför "Cheetaroid" är viktigt på en humanoidkarta

1. **Termens korrekta ursprung**:
   - **Cheetaroid** är mest känd i Sydkorea som namnet på ett bioinspirerat höghastighetsprojekt för fyrbenta katastrofinsatsrobotar som leds av **Prof. Kyoungchul Kongs team vid Sogang University**.
   - I allmänna diskussioner används termen även informellt för att gruppera den gepardinspirerade linjen av höghastighetsfyrbenta robotar, inklusive **MIT Cheetah** (Prof. Sangbae Kim) och **KAIST Hound** (Prof. Hae-Won Park). Eftersom det **inte är en ISO-standardterm** markerar webbgränssnittet den som en regional/linjeterm och länkar den till dess överordnade klass (`Quadruped Robot`).
2. **Teknologisk föregångare till moderna elektriska humanoider**:
   - **Quasi-Direct Drive (QDD)**-aktuatorer och **Convex MPC** som banades väg för av MIT Cheetah-linjen, tillsammans med massivt parallella **RL Sim-to-Real**-flöden från ETH ANYmal och KAIST Hound, möjliggjorde direkt den snabba framväxten av moderna elektriska tvåbenta humanoider som Unitree H1/G1, Berkeley Humanoid och Digit.
   - Följaktligen taggar `data/robots.json` representativa fyrbenta plattformar med `form_factor: "quadruped_cheetahroid"` så att användare kan slå på och av dem separat på kartan.

## 4. Riktlinjer för lokalisering till 30 språk

- **Inhemsk översättning + ursprunglig akronym**: Internationella akronymer såsom `VLA`, `QDD`, `Sim2Real` och `WBC` återges med översatt text tillsammans med `(VLA)` så att både utvecklare och allmänna läsare snabbt kan skumma texten (till exempel koreanska `비전-언어-행동 모델 (VLA)`, arabiska `نموذج الرؤية واللغة والفعل (VLA)`).
- **Bevara regionala kontextnoter**: Kulturellt specifika begrepp som Kinas `具身智能 (Embodied AI)` och Koreas `치타로이드 (Cheetaroid)` behåller en `regional_note` i lokaliserade UI-vyer.
- **RTL-verifiering**: Vyer för arabiska (`ar`), hebreiska (`he`) och persiska (`fa`) använder `<bdi>` eller CSS `unicode-bidi: isolate` så att blandade akronymer (`(VLA)`, `(QDD)`) och siffror aldrig bryter den dubbelriktade layouten.
