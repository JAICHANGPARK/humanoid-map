# 07. Tassonomia della robotica, degli umanoidi e dei Cheetaroid e strategia del glossario in 30 lingue

> Dati strutturati: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 termini chiave), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 lingue x 35+ chiavi principali)

## 1. Tassonomia dei fattori di forma robotici

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industriale / Cobot"]
  R --> MOB["Mobile / AMR / Manipolatore mobile"]
  R --> LEG["Su zampe e bio-ispirato"]
  R --> WEAR["Esoscheletro / Soft Robot"]

  LEG --> HUM["Robot umanoide"]
  LEG --> QUAD["Robot quadrupede"]
  LEG --> HEX["Esapode"]

  HUM --> BIP["Umanoide bipede (Atlas, Optimus, G1)"]
  HUM --> WHL["Umanoide su ruote (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androide / Ginoide (Ameca, Sara)"]
  HUM --> CEN["Robot centauro (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Quadrupede ad alta velocità ispirato al ghepardo:\nSogang Cheetaroid, MIT Cheetah, discendenza KAIST Hound)"]
```

## 2. Termini chiave frequentemente confusi

| Termine | Standard ISO? | Definizione principale | Esempi rappresentativi |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Meccanismo attuato capace di locomozione o manipolazione autonoma nel mondo fisico | Copre tutte le categorie di robot |
| **Robotics** | `ISO 8373:2021` | Scienza, ingegneria e industria che combinano meccanica, elettronica, controllo e AI | L'intero ambito accademico e industriale |
| **Embodied AI** | Non standard (ricerca/politiche) | AI che apprende attraverso l'interazione fisica con un ambiente tramite un corpo (Cina: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Non standard (industria) | Modelli del mondo e AI fondazionale per robotica che catturano le leggi fisiche e la dinamica | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot con una **morfologia funzionale umanoide** (testa, torso, due braccia, gambe o ruote) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Non standard (uso comune) | Sottoclasse di umanoide progettata per imitare fedelmente pelle, espressioni e aspetto umano | Ameca, Clone Alpha, Sara |
| **Gynoid** | Non standard (uso comune) | Androide con aspetto umano femminile | Androidi sociali e da esposizione |
| **Wheeled Humanoid** | Non standard (industria) | Parte superiore umanoide abbinata a una base omnidirezionale su ruote per un ROI di fabbrica a breve termine | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | Robot a quattro zampe capace di camminata dinamica | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Non standard (termine regionale/di discendenza)** | Vedere la sezione dedicata qui sotto | Sogang Cheetaroid, discendenza MIT Cheetah |

## 3. Perché "Cheetaroid" è rilevante su una mappa degli umanoidi

1. **Origine accurata del termine**:
   - **Cheetaroid** è noto soprattutto in Corea del Sud come il nome di un progetto di robot quadrupede ad alta velocità, bio-ispirato e destinato al soccorso in caso di disastri, guidato dal **team del Prof. Kyoungchul Kong alla Sogang University**.
   - Nel linguaggio divulgativo viene inoltre usato informalmente per raggruppare la discendenza dei quadrupedi ad alta velocità ispirati al ghepardo, tra cui **MIT Cheetah** (Prof. Sangbae Kim) e **KAIST Hound** (Prof. Hae-Won Park). Poiché **non è un termine standard ISO**, l'interfaccia web lo contrassegna come termine regionale/di discendenza e lo collega alla sua classe padre (`Quadruped Robot`).
2. **Genitore tecnologico dei moderni umanoidi elettrici**:
   - Gli attuatori **Quasi-Direct Drive (QDD)** e il **Convex MPC** introdotti dalla discendenza MIT Cheetah, insieme alle pipeline **RL Sim-to-Real** massivamente parallele di ETH ANYmal e KAIST Hound, hanno reso direttamente possibile la rapida ascesa dei moderni umanoidi bipedi elettrici come Unitree H1/G1, Berkeley Humanoid e Digit.
   - Di conseguenza, `data/robots.json` contrassegna le piattaforme quadrupedi rappresentative con `form_factor: "quadruped_cheetahroid"` così che gli utenti possano attivarle o disattivarle separatamente sulla mappa.

## 4. Linee guida per la localizzazione in 30 lingue

- **Traduzione nativa + acronimo originale**: acronimi internazionali come `VLA`, `QDD`, `Sim2Real` e `WBC` sono resi con il testo nella lingua nativa affiancato da `(VLA)`, così che sia gli sviluppatori sia i lettori generici possano orientarsi rapidamente (ad esempio, coreano `비전-언어-행동 모델 (VLA)`, arabo `نموذج الرؤية واللغة والفعل (VLA)`).
- **Conservazione delle note sul contesto regionale**: concetti culturalmente specifici come l'espressione cinese `具身智能 (Embodied AI)` e quella coreana `치타로이드 (Cheetaroid)` mantengono un campo `regional_note` nelle viste localizzate dell'interfaccia.
- **Verifica RTL**: le viste in arabo (`ar`), ebraico (`he`) e persiano (`fa`) applicano `<bdi>` o la regola CSS `unicode-bidi: isolate` affinché acronimi misti (`(VLA)`, `(QDD)`) e numeri non compromettano mai il layout bidirezionale.
