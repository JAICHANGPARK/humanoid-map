# 07. Taxonomie voor robotica, humanoïden & cheetaroïden en woordenlijststrategie voor 30 talen

> Gestructureerde data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 kernbegrippen), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 locales x 35+ kernsleutels)

## 1. Taxonomie van robot-vormfactoren

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industriële robot / Cobot"]
  R --> MOB["Mobiele robot / AMR / Mobiele manipulator"]
  R --> LEG["Met benen & bio-geïnspireerd"]
  R --> WEAR["Exoskelet / Zachte robot"]

  LEG --> HUM["Humanoïde robot"]
  LEG --> QUAD["Viervoetige robot"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Tweevoetige humanoïde (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoïde op wielen (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androïde / Gynoïde (Ameca, Sara)"]
  HUM --> CEN["Centaur-robot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (op jachtluipaarden geïnspireerde snelle viervoeter:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound-lijn)"]
```

## 2. Veelverwarde kernbegrippen

| Begrip | ISO-norm? | Kerndefinitie | Representatieve voorbeelden |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Geactueerd mechanisme dat in staat is tot autonome locomotie of manipulatie in de fysieke wereld | Omvat alle robotcategorieën |
| **Robotica** | `ISO 8373:2021` | Wetenschap, techniek en industrie die mechanica, elektronica, regeltechniek en AI combineert | Gehele academische & industriële vakgebied |
| **Embodied AI** | Niet-gestandaardiseerd (onderzoek/beleid) | AI die leert door fysieke interactie met een omgeving via een lichaam (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Niet-gestandaardiseerd (industrie) | Wereldmodellen en robot-fundament-AI die fysieke wetten en dynamica vastleggen | NVIDIA Cosmos, GR00T |
| **Humanoïde** | `ISO 8373` / `25785-1` | Robot met een **mensachtige functionele morfologie** (hoofd, romp, twee armen, benen of wielen) | Optimus, Atlas, Unitree G1, Figure |
| **Androïde** | Niet-gestandaardiseerd (gangbaar gebruik) | Subklasse van humanoïden die ontworpen is om sterk te lijken op menselijke huid, gezichtsuitdrukkingen en uiterlijk | Ameca, Clone Alpha, Sara |
| **Gynoïde** | Niet-gestandaardiseerd (gangbaar gebruik) | Androïde met een vrouwelijk menselijk uiterlijk | Sociale en tentoonstellingsandroïden |
| **Humanoïde op wielen** | Niet-gestandaardiseerd (industrie) | Humanoïde bovenlichaam gecombineerd met een omnidirectioneel onderstel op wielen voor snelle ROI in fabrieken | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Viervoeter (Quadruped)** | `ISO 25785-1` (CD) | Dynamisch lopende robot op vier poten | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Niet-gestandaardiseerd (regionale/afstammingsterm)** | Zie de speciale sectie hieronder | Sogang Cheetaroid, MIT Cheetah-lijn |

## 3. Waarom "Cheetaroid" van belang is op een humanoïdekaart

1. **Nauwkeurige herkomst van de term**:
   - **Cheetaroid** is in Zuid-Korea vooral bekend als de naam van een bio-geïnspireerd, snel viervoetig robotproject voor rampenbestrijding onder leiding van **het team van prof. Kyoungchul Kong aan Sogang University**.
   - In bredere discussies wordt de term informeel gebruikt om de lijn van op jachtluipaarden geïnspireerde snelle viervoeters te groeperen, waaronder **MIT Cheetah** (prof. Sangbae Kim) en **KAIST Hound** (prof. Hae-Won Park). Omdat het **geen ISO-standaardterm** is, markeert de web-UI deze als een regionale/afstammingsterm en koppelt deze aan de bovenliggende klasse (`Quadruped Robot`).
2. **Technologische voorloper van moderne elektrische humanoïden**:
   - **Quasi-Direct Drive (QDD)**-actuatoren en **Convex MPC**, gepionierd door de MIT Cheetah-lijn, vormden samen met massaal parallelle **RL Sim-to-Real**-pipelines van ETH ANYmal en KAIST Hound de directe basis voor de snelle opkomst van moderne elektrische tweevoetige humanoïden zoals Unitree H1/G1, Berkeley Humanoid en Digit.
   - Daarom tagt `data/robots.json` representatieve viervoetige platformen met `form_factor: "quadruped_cheetahroid"` zodat gebruikers ze afzonderlijk op de kaart kunnen aan- en uitzetten.

## 4. Richtlijnen voor lokalisatie in 30 talen

- **Moedertaalvertaling + oorspronkelijk acroniem**: Internationale acroniemen zoals `VLA`, `QDD`, `Sim2Real` en `WBC` worden weergegeven met tekst in de doeltaal naast `(VLA)`, zodat zowel ontwikkelaars als algemene lezers snel kunnen scannen (bijvoorbeeld Koreaans `비전-언어-행동 모델 (VLA)`, Arabisch `نموذج الرؤية واللغة والفعل (VLA)`).
- **Behoud van regionale contextnotities**: Cultureel specifieke begrippen zoals het Chinese `具身智能 (Embodied AI)` en het Koreaanse `치타로이드 (Cheetaroid)` behouden een `regional_note` in alle gelokaliseerde UI-weergaven.
- **RTL-verificatie**: Weergaven in het Arabisch (`ar`), Hebreeuws (`he`) en Perzisch (`fa`) passen `<bdi>` of CSS `unicode-bidi: isolate` toe zodat gemengde acroniemen (`(VLA)`, `(QDD)`) en getallen de bidirectionele lay-out nooit verstoren.
