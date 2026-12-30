# 07. Taksonomia robotyki, humanoidów i cheetaroidów oraz strategia słownika w 30 językach

> Dane ustrukturyzowane: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 terminy podstawowe), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 lokalizacji x 35+ kluczy podstawowych)

## 1. Taksonomia form konstrukcyjnych w robotyce

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Przemysłowy / Cobot"]
  R --> MOB["Mobilny / AMR / Manipulator mobilny"]
  R --> LEG["Kroczący i bioinspirowany"]
  R --> WEAR["Egzoszkielet / Robot miękki"]

  LEG --> HUM["Robot humanoidalny"]
  LEG --> QUAD["Robot czworonożny"]
  LEG --> HEX["Heksapod"]

  HUM --> BIP["Humanoid dwunożny (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoid na kołach (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Robot centaur (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (szybki czworonóg inspirowany gepardem:\nlinia Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Często mylone pojęcia podstawowe

| Termin | Norma ISO? | Podstawowa definicja | Reprezentatywne przykłady |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mechanizm z napędem zdolny do autonomicznej lokomocji lub manipulacji w świecie fizycznym | Obejmuje wszystkie kategorie robotów |
| **Robotyka** | `ISO 8373:2021` | Nauka, inżynieria i przemysł łączące mechanikę, elektronikę, sterowanie i AI | Cała dziedzina akademicka i przemysłowa |
| **Embodied AI** | Poza normą (badania/polityka) | AI ucząca się poprzez fizyczną interakcję ze środowiskiem za pośrednictwem ciała (Chiny: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Poza normą (przemysł) | Modele świata i bazowa AI dla robotów odwzorowujące prawa fizyki i dynamikę | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot o **morfologii funkcjonalnej zbliżonej do człowieka** (głowa, tułów, dwa ramiona, nogi lub koła) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Poza normą (użycie potoczne) | Podklasa humanoida zaprojektowana tak, aby wiernie przypominać ludzką skórę, mimikę i wygląd | Ameca, Clone Alpha, Sara |
| **Gynoid** | Poza normą (użycie potoczne) | Android o kobiecym wyglądzie | Androidy społeczne i wystawowe |
| **Humanoid na kołach** | Poza normą (przemysł) | Humanoidalna górna część tułowia połączona z wszechkierunkową platformą kołową dla szybszego ROI w fabrykach | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Czworonóg** | `ISO 25785-1` (CD) | Czteronożny robot kroczący dynamicznie | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Poza normą (termin regionalny/linii konstrukcyjnej)** | Zobacz dedykowaną sekcję poniżej | Linia Sogang Cheetaroid, MIT Cheetah |

## 3. Dlaczego „Cheetaroid” ma znaczenie na mapie humanoidów

1. **Dokładne pochodzenie terminu**:
   - **Cheetaroid** jest najlepiej znany w Korei Południowej jako nazwa bioinspirowanego, szybkiego robota czworonożnego do działań ratowniczych, rozwijanego przez zespół **prof. Kyoungchula Konga na Sogang University**.
   - W szerszej dyskusji bywa też używany nieformalnie do określenia całej linii szybkich czworonogów inspirowanych gepardem, w tym **MIT Cheetah** (prof. Sangbae Kim) oraz **KAIST Hound** (prof. Hae-Won Park). Ponieważ **nie jest to termin z normy ISO**, interfejs webowy oznacza go jako termin regionalny/linii konstrukcyjnej i łączy z klasą nadrzędną (`Quadruped Robot`).
2. **Technologiczny przodek nowoczesnych humanoidów elektrycznych**:
   - Siłowniki **Quasi-Direct Drive (QDD)** oraz **Convex MPC**, zapoczątkowane przez linię MIT Cheetah, wraz z masowo równoległymi potokami **RL Sim-to-Real** z ETH ANYmal i KAIST Hound, bezpośrednio umożliwiły szybki rozwój nowoczesnych elektrycznych humanoidów dwunożnych, takich jak Unitree H1/G1, Berkeley Humanoid oraz Digit.
   - Z tego powodu `data/robots.json` oznacza reprezentatywne platformy czworonożne tagiem `form_factor: "quadruped_cheetahroid"`, aby użytkownicy mogli osobno włączać i wyłączać je na mapie.

## 4. Wytyczne lokalizacji w 30 językach

- **Tłumaczenie rodzime + oryginalny akronim**: międzynarodowe akronimy takie jak `VLA`, `QDD`, `Sim2Real` oraz `WBC` są wyświetlane z opisem w języku docelowym oraz z akronimem `(VLA)`, aby zarówno programiści, jak i czytelnicy ogólni mogli szybko je rozpoznawać (na przykład po koreańsku `비전-언어-행동 모델 (VLA)`, po arabsku `نموذج الرؤية واللغة والفعل (VLA)`).
- **Zachowanie uwag o kontekście regionalnym**: pojęcia specyficzne kulturowo, takie jak chińskie `具身智能 (Embodied AI)` oraz koreańskie `치타로이드 (Cheetaroid)`, zachowują pole `regional_note` we wszystkich zlokalizowanych widokach interfejsu użytkownika.
- **Weryfikacja RTL**: widoki w języku arabskim (`ar`), hebrajskim (`he`) oraz perskim (`fa`) stosują `<bdi>` lub CSS `unicode-bidi: isolate`, dzięki czemu mieszane akronimy (`(VLA)`, `(QDD)`) oraz liczby nigdy nie zaburzają układu dwukierunkowego.
