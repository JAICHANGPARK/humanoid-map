# 07. Taxonomie für Robotik, Humanoide & Cheetaroide sowie Glossar-Strategie in 30 Sprachen

> Strukturierte Daten: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 Kernbegriffe), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 Gebietsschemata x 35+ Kernschlüssel)

## 1. Taxonomie der Roboter-Bauformen

```mermaid
flowchart TD
  R["Roboter (ISO 8373:2021)"] --> IND["Industrieroboter / Cobot"]
  R --> MOB["Mobil / AMR / Mobiler Manipulator"]
  R --> LEG["Beinbasiert & bioinspiriert"]
  R --> WEAR["Exoskelett / Soft-Roboter"]

  LEG --> HUM["Humanoider Roboter"]
  LEG --> QUAD["Vierbeiniger Roboter (Quadruped)"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Zweibeiniger Humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Rad-Humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Zentaur-Roboter (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Gepard-inspirierter Hochgeschwindigkeits-Quadruped:\nLinien Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Häufig verwechselte Kernbegriffe

| Begriff | ISO-Norm? | Kerndefinition | Repräsentative Beispiele |
| :--- | :---: | :--- | :--- |
| **Roboter** | `ISO 8373:2021` | Aktuierter Mechanismus, der zu autonomer Fortbewegung oder Manipulation in der physischen Welt fähig ist | Umfasst alle Roboterkategorien |
| **Robotik** | `ISO 8373:2021` | Wissenschaft, Technik und Industrie, die Mechanik, Elektronik, Regelungstechnik und KI verbindet | Gesamtes akademisches & industrielles Feld |
| **Embodied AI** | Keine Norm (Forschung/Politik) | KI, die durch physische Interaktion mit einer Umgebung über einen Körper lernt (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Keine Norm (Industrie) | Weltmodelle und Roboter-Basis-KI, die physikalische Gesetze und Dynamiken abbilden | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Roboter mit einer **menschenähnlichen funktionalen Morphologie** (Kopf, Torso, zwei Arme, Beine oder Räder) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Keine Norm (allgemeiner Sprachgebrauch) | Unterklasse der Humanoiden, die menschlicher Haut, Mimik und Erscheinung stark ähnelt | Ameca, Clone Alpha, Sara |
| **Gynoid** | Keine Norm (allgemeiner Sprachgebrauch) | Android mit weiblicher menschlicher Erscheinung | Sozial-/Ausstellungs-Androiden |
| **Rad-Humanoid** | Keine Norm (Industrie) | Humanoider Oberkörper kombiniert mit einer omnidirektionalen Radbasis für kurzfristigen Fabrik-ROI | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | Vierbeiniger, dynamisch laufender Roboter | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Keine Norm (regionaler/Abstammungsbegriff)** | Siehe eigenen Abschnitt unten | Sogang Cheetaroid, MIT-Cheetah-Linie |

## 3. Warum "Cheetaroid" auf einer Humanoid-Karte wichtig ist

1. **Genauer Ursprung des Begriffs**:
   - **Cheetaroid** ist in Südkorea vor allem als Name eines bioinspirierten Hochgeschwindigkeits-Quadruped-Roboterprojekts für die Katastrophenhilfe bekannt, das vom Team von **Prof. Kyoungchul Kong an der Sogang University** geleitet wird.
   - Im allgemeinen Sprachgebrauch wird der Begriff auch informell verwendet, um die Gepard-inspirierte Hochgeschwindigkeits-Quadruped-Linie zusammenzufassen, darunter **MIT Cheetah** (Prof. Sangbae Kim) und **KAIST Hound** (Prof. Hae-Won Park). Da es sich **nicht um einen ISO-Normbegriff** handelt, kennzeichnet die Web-UI ihn als regionalen bzw. Abstammungsbegriff und verknüpft ihn mit seiner übergeordneten Klasse (`Quadruped Robot`).
2. **Technologischer Vorläufer moderner elektrischer Humanoide**:
   - **Quasi-Direct-Drive (QDD)**-Aktuatoren und **Convex MPC**, die in der MIT-Cheetah-Linie entwickelt wurden, ermöglichten zusammen mit massiv parallelen **RL-Sim-to-Real**-Pipelines von ETH ANYmal und KAIST Hound direkt den raschen Aufstieg moderner elektrischer zweibeiniger Humanoide wie Unitree H1/G1, Berkeley Humanoid und Digit.
   - Dementsprechend versieht `data/robots.json` repräsentative Quadruped-Plattformen mit dem Tag `form_factor: "quadruped_cheetahroid"`, sodass Nutzer sie auf der Karte separat ein- und ausblenden können.

## 4. Richtlinien für die Lokalisierung in 30 Sprachen

- **Muttersprachliche Übersetzung + Originalakronym**: Internationale Akronyme wie `VLA`, `QDD`, `Sim2Real` und `WBC` werden mit muttersprachlichem Text neben `(VLA)` dargestellt, sodass sowohl Entwickler als auch allgemeine Leser schnell erfassen können, worum es geht (zum Beispiel Koreanisch `비전-언어-행동 모델 (VLA)`, Arabisch `نموذج الرؤية واللغة والفعل (VLA)`).
- **Regionale Kontexthinweise bewahren**: Kulturell spezifische Konzepte wie Chinas `具身智能 (Embodied AI)` und Koreas `치타로이드 (Cheetaroid)` behalten in allen lokalisierten UI-Ansichten eine `regional_note`.
- **RTL-Verifizierung**: Ansichten auf Arabisch (`ar`), Hebräisch (`he`) und Persisch (`fa`) verwenden `<bdi>` oder CSS `unicode-bidi: isolate`, damit gemischte Akronyme (`(VLA)`, `(QDD)`) und Zahlen niemals das bidirektionale Layout zerstören.
