# 07. Taksonomi for robotikk, humanoider og Cheetaroid samt ordlistestrategi på 30 språk

> Strukturerte data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 kjernetekniske termer), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 språk x 35+ kjernenøkler)

## 1. Formfaktor-taksonomi for robotikk

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industrirobot / Cobot"]
  R --> MOB["Mobil / AMR / Mobil manipulator"]
  R --> LEG["Beindrevet og bio-inspirert"]
  R --> WEAR["Eksoskjelett / Myk robot"]

  LEG --> HUM["Humanoid robot"]
  LEG --> QUAD["Firbeint robot"]
  LEG --> HEX["Heksapod"]

  HUM --> BIP["Tobeint humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Hjulgående humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Kentaur-robot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Gepard-inspirert høyhastighets firbeint:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound-linjen)"]
```

## 2. Ofte forvekslede kjernetekniske termer

| Term | ISO-standard? | Kjernedefinisjon | Representative eksempler |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Aktuert mekanisme som er i stand til autonom lokomosjon eller manipulasjon i den fysiske verden | Dekker alle robotkategorier |
| **Robotikk** | `ISO 8373:2021` | Vitenskap, ingeniørkunst og industri som kombinerer mekanikk, elektronikk, reguleringsteknikk og AI | Hele det akademiske og industrielle feltet |
| **Embodied AI** | Ikke-standard (forskning/policy) | AI som lærer gjennom fysisk interaksjon med et miljø via en kropp (Kina: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Ikke-standard (industri) | Verdensmodeller og grunnmodeller for roboter som fanger fysiske lover og dynamikk | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot med en **menneskelignende funksjonell morfologi** (hode, overkropp, to armer, bein eller hjul) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Ikke-standard (vanlig bruk) | Underklasse av humanoider designet for å ligne sterkt på menneskelig hud, ansiktsuttrykk og utseende | Ameca, Clone Alpha, Sara |
| **Gynoid** | Ikke-standard (vanlig bruk) | Android med et kvinnelig menneskelig utseende | Sosiale og utstillingsandroider |
| **Hjulgående humanoid** | Ikke-standard (industri) | Humanoid overkropp kombinert med en retningsuavhengig hjulbase for kortsiktig fabrikk-ROI | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Firbeint (Quadruped)** | `ISO 25785-1` (CD) | Firbeint dynamisk gående robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Ikke-standard (regional/utviklingslinje-term)** | Se eget avsnitt nedenfor | Sogang Cheetaroid, MIT Cheetah-linjen |

## 3. Hvorfor «Cheetaroid» er viktig på et humanoidkart

1. **Nøyaktig opprinnelse til termen**:
   - **Cheetaroid** er best kjent i Sør-Korea som navnet på et katastrofehåndterende, bio-inspirert høyhastighetsprosjekt for firbeinte roboter ledet av **prof. Kyoungchul Kongs team ved Sogang University**.
   - I populær omtale brukes det også uformelt for å gruppere den gepard-inspirerte utviklingslinjen av høyhastighets firbeinte roboter, inkludert **MIT Cheetah** (prof. Sangbae Kim) og **KAIST Hound** (prof. Hae-Won Park). Fordi det **ikke er en ISO-standardterm**, merker nettgrensesnittet den som en regional eller utviklingslinje-term og kobler den til overklassen (`Quadruped Robot`).
2. **Teknologisk opphav til moderne elektriske humanoider**:
   - **Quasi-Direct Drive (QDD)**-aktuatorer og **Convex MPC**, som MIT Cheetah-linjen var pioner på, sammen med massivt parallelle **RL Sim-to-Real**-pipelines fra ETH ANYmal og KAIST Hound, muliggjorde direkte den raske fremveksten av moderne elektriske tobeinte humanoider som Unitree H1/G1, Berkeley Humanoid og Digit.
   - Følgelig merker `data/robots.json` representative firbeinte plattformer med `form_factor: "quadruped_cheetahroid"` slik at brukere kan slå dem av og på separat på kartet.

## 4. Retningslinjer for lokalisering på 30 språk

- **Oversettelse til lokalt språk + originalt akronym**: Internasjonale akronymer som `VLA`, `QDD`, `Sim2Real` og `WBC` gjengis med oversatt tekst ved siden av `(VLA)` slik at både utviklere og vanlige lesere kan skumlese raskt (for eksempel koreansk `비전-언어-행동 모델 (VLA)`, arabisk `نموذج الرؤية واللغة والفعل (VLA)`).
- **Bevar regionale kontekstnotater**: Kulturelt spesifikke begreper som Kinas `具身智能 (Embodied AI)` og Koreas `치타로이드 (Cheetaroid)` beholder et `regional_note` på tvers av lokaliserte UI-visninger.
- **RTL-verifisering**: Visninger på arabisk (`ar`), hebraisk (`he`) og persisk (`fa`) bruker `<bdi>` eller CSS `unicode-bidi: isolate` slik at blandede akronymer (`(VLA)`, `(QDD)`) og tall aldri ødelegger toveisoppsettet.
