# 10. Normes communes des humanoïdes, plateformes open source chinoises et pile technologique de base

> `as_of_date`: `2026-12-30`
> Jeux de données liés : [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Ce rapport consolide (1) les normes nationales et industrielles chinoises 2026 pour les humanoïdes (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) les plateformes de référence open source chinoises phares pour les humanoïdes (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) les normes internationales de sécurité et d'interopérabilité (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), et (4) la **pile technologique commune des humanoïdes en 7 couches**, des actionneurs matériels à l'IA physique.

---

## 1. Normes communes chinoises pour les humanoïdes (`MIIT/TC8` · `HEIS 2026`)

Pilotée par le ministère de l'Industrie et des Technologies de l'information (MIIT), le SAMR/SAC et le **Comité technique de normalisation des robots humanoïdes et de l'intelligence incarnée (`MIIT/TC8`)**, la Chine déploie le premier programme national complet de normalisation pour les humanoïdes au monde. Le cadre **`HEIS 2026`** vise **plus de 100 normes clés d'ici 2028** réparties sur six piliers :

1. **Socle commun fondamental** : terminologie, identifiants numériques uniques et règles de codage
2. **Informatique de type cérébral et intelligente** : architectures d'IA de type cerveau/cervelet, pipelines d'entraînement et cycle de vie des données
3. **Membres et composants** : articulations électriques intégrées, mains dextres, modules structurels et interfaces
4. **Machines complètes et systèmes** : protocoles d'intégration, adaptabilité environnementale et évaluation en simulation et sur le terrain
5. **Scénarios d'application** : règles de déploiement en environnements structurés et semi-structurés (industrie manufacturière, logistique, soins, services)
6. **Sécurité et éthique** : sécurité anti-collision, cybersécurité, divulgation de l'identité machine et garde-fous contre la dépendance émotionnelle

| Norme | Niveau | Périmètre | Impact pratique |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | National | Plateformes de test par simulation | Standardise la validation virtuelle avant le déploiement physique |
| **Série `GB/T 48317`** | National | Exigences générales pour les humanoïdes, perception, planification, contrôle du mouvement et manipulation | Référentiel technique commun au niveau système |
| **`SJ/T 12353`** | Industrie | Construction de sites d'entraînement physique | Standardise l'aménagement des installations de collecte de données (p. ex. Shanghai) |
| **`SJ/T 12354`** | Industrie | Gestion des données d'entraînement pour l'IA incarnée | Encadre la collecte, le nettoyage, l'étiquetage et la sécurité sur tout le cycle de vie |
| **`SJ/T 12355`** | Industrie | **Classification de l'intelligence (`L0–L5`)** | Évalue de L0 (prédéfini) à L5 (autonomie auto-évolutive) via un profil radar à 4 axes (perception, décision, exécution, collaboration) |
| **`SJ/T 12356`** | Industrie | Articulations intégrées à entraînement électrique | Harmonise les interfaces mécaniques et de communication, la CEM et les méthodes d'essai de sécurité |
| **`SJ/T 12357`** | Industrie | Mains dextres polyarticulées | Définit les métriques communes de force de préhension, d'interface de commande, de retour d'information et de charge utile |

Références officielles : [Conseil des affaires d'État de Chine](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Plateformes de référence open source chinoises pour les humanoïdes

| Plateforme (Org. / Ville) | Type | Principaux dépôts ouverts | Points forts techniques |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Plateforme nationale ouverte (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAO et manuels taille réelle, **contrôle C++ léger sans ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), RL sous Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Plateforme nationale ouverte | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF et documentation d'humanoïde électrique, **RL IsaacLab + sim-to-sim MuJoCo**, VLA multi-morphologies `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Pile commerciale open source | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Nomenclature complète (BOM), STEP/CAO, procédures d'assemblage (SOP), middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), corpus de trajectoires `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Standard matériel de fait pour la recherche | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Plateformes G1/H1/R1 à faible coût associées au SDK CycloneDDS et aux pipelines d'entraînement MuJoCo/IsaacLab |

---

## 3. Normes mondiales de sécurité, d'éthique et d'interopérabilité

### 3.1 Pourquoi le `STO` traditionnel est insuffisant pour les humanoïdes
Dans les bras industriels statiquement stables ou les AMR à roues, la coupure du couple moteur via **`STO (Safe Torque Off)`** arrête la machine en toute sécurité. Dans un **humanoïde dynamiquement stable** de 40–90 kg, une suppression brutale du couple provoque un effondrement incontrôlé et un risque d'impact cinétique. Les normes émergentes telles que **`ISO 25785-1`** mettent donc l'accent sur l'**amortissement actif sûr** (Safe Active Damping), les transitions contrôlées d'agenouillement ou de mise en stationnement, les **distances de séparation des zones de chute**, les doubles codeurs et les freins mécaniques à sécurité intrinsèque.

| Norme / Cadre | Organisme / Région | Statut | Axe principal |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parties 1 et 2) | ISO/TC 299 (Mondial) | Publiée (2025) | Principe de sécurité des applications, intègre les limites cobot `ISO/TS 15066`, ajoute des exigences de cybersécurité |
| **`ISO 25785-1`** | ISO/TC 299 (Mondial) | Projet (CD) | Robots mobiles industriels dynamiquement stables (stabilité active, zones de chute, risques d'effondrement) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Mondial) | Publiée | Niveau de performance de commande (PL), sécurité fonctionnelle (SIL) et cybersécurité des robots |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Publiée | Sécurité des robots industriels aux États-Unis et sécurité électrique, batterie et fonctionnelle des AMR commerciaux |
| **Règlement Machines `(EU) 2023/1230` et AI Act de l'UE** | Union européenne | Obligatoire janv. 2027 | Évaluation de conformité obligatoire pour les fonctions de sécurité basées sur l'IA et la cybersécurité |
| **`IEEE 1872 / 1872.1` et série `7000`** | IEEE SA (Mondial) | Publiée | Ontologies de représentation des tâches robotiques et conception de systèmes alignée sur l'éthique |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapour) | Publiée | Interopérabilité de flottes multi-fournisseurs (portes, ascenseurs, trafic, recharge) |

---

## 4. Pile technique de base des humanoïdes en 7 couches

| Couche | Responsabilité | Normes / Technologies clés | Exemples open source dans cet atlas |
| :---: | :--- | :--- | :--- |
| **L1. Actionneurs et mécanique** | Densité de couple, réversibilité (backdrivability), interfaces | QDD, réducteur harmonique, vis à rouleaux planétaires, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Bus de terrain temps réel et puissance** | Boucles de contrôle articulaire déterministes à 1 kHz+ | **EtherCAT** (corps complet), **CAN-FD** (`ISO 11898-1`, mains/nœuds), bus 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Formats cinématiques et physiques** | Descriptions pour la simulation et les jumeaux numériques | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware d'exécution** | Messagerie inter-nœuds et abstraction matérielle | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ sans ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomotion et WBC** | Équilibre, récupération d'impact, suivi de mouvement | ZMP, MPC convexe + WBC QP, RL parallèle sim-to-real, téléopération/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. IA physique / VLA** | Instructions vision-langage vers actions continues | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Journalisation et formats de jeux de données** | Enregistrement multimodal et entraînement multi-morphologies | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
