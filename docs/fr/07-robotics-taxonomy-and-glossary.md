# 07. Taxonomie de la robotique, des humanoïdes et du Cheetaroid et stratégie du glossaire en 30 langues

> Données structurées : [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 termes de référence), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 langues x 35+ clés principales)

## 1. Taxonomie des facteurs de forme en robotique

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industriel / Cobot"]
  R --> MOB["Mobile / AMR / Manipulateur mobile"]
  R --> LEG["À pattes et bio-inspiré"]
  R --> WEAR["Exosquelette / Robot souple"]

  LEG --> HUM["Robot humanoïde"]
  LEG --> QUAD["Robot quadrupède"]
  LEG --> HEX["Hexapode"]

  HUM --> BIP["Humanoïde bipède (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoïde sur roues (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androïde / Gynoïde (Ameca, Sara)"]
  HUM --> CEN["Robot centaure (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Quadrupède à grande vitesse inspiré du guépard :\nlignée Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Termes fondamentaux fréquemment confondus

| Terme | Norme ISO ? | Définition principale | Exemples représentatifs |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mécanisme actionné capable de locomotion ou de manipulation autonome dans le monde physique | Couvre toutes les catégories de robots |
| **Robotique** | `ISO 8373:2021` | Science, ingénierie et industrie combinant mécanique, électronique, commande et IA | L'ensemble du domaine académique et industriel |
| **IA incarnée (Embodied AI)** | Non standard (recherche/politique) | IA qui apprend par l'interaction physique avec un environnement via un corps (Chine : `具身智能`) | Figure Helix, AgiBot GO-1 |
| **IA physique (Physical AI)** | Non standard (industrie) | Modèles du monde et IA de fondation robotique capturant les lois physiques et la dynamique | NVIDIA Cosmos, GR00T |
| **Humanoïde** | `ISO 8373` / `25785-1` | Robot doté d'une **morphologie fonctionnelle de type humain** (tête, torse, deux bras, jambes ou roues) | Optimus, Atlas, Unitree G1, Figure |
| **Androïde** | Non standard (usage courant) | Sous-classe d'humanoïde conçue pour ressembler étroitement à la peau, aux expressions et à l'apparence humaines | Ameca, Clone Alpha, Sara |
| **Gynoïde** | Non standard (usage courant) | Androïde d'apparence humaine féminine | Androïdes sociaux/d'exposition |
| **Humanoïde sur roues** | Non standard (industrie) | Haut du corps humanoïde associé à une base mobile omnidirectionnelle à roues pour un retour sur investissement industriel à court terme | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadrupède** | `ISO 25785-1` (CD) | Robot marcheur dynamique à quatre pattes | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Non standard (terme régional/de lignée)** | Voir la section dédiée ci-dessous | Sogang Cheetaroid, lignée MIT Cheetah |

## 3. Pourquoi le « Cheetaroid » est important sur une carte des humanoïdes

1. **Origine exacte du terme** :
   - **Cheetaroid** est surtout connu en Corée du Sud comme le nom d'un projet de robot quadrupède bio-inspiré à grande vitesse pour l'intervention en cas de catastrophe, mené par **l'équipe du Prof. Kyoungchul Kong à l'Université Sogang**.
   - Dans les discussions courantes, il est également utilisé de manière informelle pour regrouper la lignée des quadrupèdes à grande vitesse inspirés du guépard, incluant **MIT Cheetah** (Prof. Sangbae Kim) et **KAIST Hound** (Prof. Hae-Won Park). Comme il **ne s'agit pas d'un terme normalisé ISO**, l'interface web l'indique comme un terme régional/de lignée et le relie à sa classe parente (`Quadruped Robot`).
2. **Parent technologique des humanoïdes électriques modernes** :
   - Les actionneurs à **entraînement quasi-direct (QDD)** et le **MPC convexe** inaugurés par la lignée MIT Cheetah, associés aux pipelines massivement parallèles de **RL Sim-to-Real** d'ETH ANYmal et de KAIST Hound, ont directement permis l'essor rapide des humanoïdes bipèdes électriques modernes tels qu'Unitree H1/G1, Berkeley Humanoid et Digit.
   - En conséquence, `data/robots.json` étiquette les plateformes quadrupèdes représentatives avec `form_factor: "quadruped_cheetahroid"` afin que les utilisateurs puissent les activer séparément sur la carte.

## 4. Directives de localisation en 30 langues

- **Traduction native + sigle original** : les sigles internationaux tels que `VLA`, `QDD`, `Sim2Real` et `WBC` sont affichés avec le texte natif accompagné de `(VLA)` afin que développeurs et lecteurs généralistes puissent parcourir rapidement le contenu (par exemple en coréen `비전-언어-행동 모델 (VLA)`, en arabe `نموذج الرؤية واللغة والفعل (VLA)`).
- **Préservation des notes contextuelles régionales** : les concepts culturellement spécifiques tels que `具身智能 (Embodied AI)` en Chine et `치타로이드 (Cheetaroid)` en Corée conservent un champ `regional_note` dans toutes les vues localisées de l'interface.
- **Vérification RTL** : les vues en arabe (`ar`), hébreu (`he`) et persan (`fa`) appliquent `<bdi>` ou la propriété CSS `unicode-bidi: isolate` afin que les sigles mixtes (`(VLA)`, `(QDD)`) et les nombres ne brisent jamais la mise en page bidirectionnelle.
