# 05. Politiques mondiales, réglementations de sécurité et d'éthique et normes de la robotique humanoïde

> Données structurées : [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 politiques, consortiums et normes internationales)

## 1. Normes internationales de sécurité (ISO/TC 299, Genève)

| Norme | Statut | Portée principale et pertinence pour les humanoïdes |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parties 1 et 2) | **Publiée (2025)** | Première révision complète depuis 2011. Introduit le **principe de sécurité de l'application** couvrant l'ensemble de la cellule de déploiement plutôt que le robot isolé, intègre les règles sur les robots collaboratifs (`ISO/TS 15066`) et ajoute des exigences de cybersécurité pour les robots. Adoption aux États-Unis : `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Projet (CD)** | Comble le vide des normes AGV/AMR à roues avec un référentiel dédié aux **robots mobiles industriels dynamiquement stables** (bipèdes, quadrupèdes, humanoïdes à équilibrage dynamique). Définit les risques d'effondrement en cas de perte d'alimentation, les forces de collision admissibles et le **zonage dynamique (Dynamic Zoning)**. |

## 2. Matrice comparative des stratégies politiques régionales

| Pays / Région | Politique phare ou agence | Modèle de gouvernance | Caractéristiques clés (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Chine (`CN`)** | Lignes directrices du MIIT, normes sur les humanoïdes et l'IA incarnée | Production de masse et normalisation pilotées par l'État | Objectif de 100+ normes nationales d'ici 2028 ; **règles d'éthique (étiquetage persistant d'identité machine, bouton d'arrêt obligatoire d'imitation émotionnelle, garde-fous contre la dépendance affective)** et contrôles à l'exportation sur les composants matériels à pattes. |
| **Corée du Sud (`KR`)** | K-Humanoid Alliance (M.AX), lignes directrices de sécurité des humanoïdes | Consortium public-privé | Coalition pilotée par le MOTIE réunissant 40+ partenaires industriels, académiques et de recherche (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) engageant **KRW 1T+ jusqu'en 2030**. Préparation de la première directive coréenne de sécurité pour la collaboration humanoïde sans barrière en 2026. |
| **États-Unis (`US`)** | Pilotage par le marché + NSF/DARPA + relocalisation | Capital-risque privé et usage dual | Commercialisation des modèles de fondation portée par les géants technologiques et les startups, relocalisation des chaînes d'approvisionnement et adoption de `ANSI/A3 R15.06-2025`. |
| **Japon (`JP`)** | Moonshot Goal 3, NEDO | R&D sur les défis sociétaux | R&D à long terme sur les robots IA (horizon 2050) pour la coexistence humain-robot dans une société vieillissante, tout en protégeant les atouts clés dans les réducteurs de précision et les capteurs. |
| **Union européenne (`EU/BE`)** | Règlement Machines `(EU) 2023/1230`, EU AI Act | Réglementaire et centré sur l'humain | **Application obligatoire à partir du 20 janvier 2027**. Exige une certification légale des fonctions de sécurité basées sur l'IA et de la cybersécurité ; l'AI Omnibus simplifie la conformité de l'IA incarnée à haut risque dans le cadre du Règlement Machines. |
| **Allemagne (`DE`)** | Robotics Institute Germany (RIG) | Réseau national distribué de R&D | Financement d'amorçage du BMBF de EUR 20M+ fédérant 14 institutions dont TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer et Max Planck. |
| **Royaume-Uni (`GB`)** | ARIA (Robot Dexterity & Locomotion) | R&D à haut risque et haut rendement | Subventions ciblées pour la dextérité tactile, les percées en locomotion et les pôles de commercialisation. |
| **France (`FR`)** | France 2030 / PEPR Robotique | Souveraineté technologique | Effort ancré autour du CNRS, d'Inria et du CEA sur l'IA incarnée sobre en énergie et un écosystème européen souverain d'humanoïdes. |
| **Singapour (`SG`)** | National Robotics Programme (NRP) | Banc d'essai et interopérabilité | Pilote les normes de flottes multi-robots `Open-RMF`, les déploiements hospitaliers/logistiques et l'intégration de la sécurité au travail avec le MOM. |
| **Inde (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Industrie manufacturière et croissance d'écosystème | Objectif de pôle mondial de l'IA physique d'ici 2030 combinant normes BIS, bacs à sable réglementaires et commande publique. |
| **Arabie saoudite et Émirats arabes unis (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Capitaux souverains et villes intelligentes | Capitaux à grande échelle (Prosperity7), recherche MBZUAI et bancs d'essai de terrain à NEOM et dans les villes intelligentes. |
| **Canada (`CA`)** | Stratégie pancanadienne en matière d'IA | R&D public-privé | Investissement public direct en capital (BDC, InBC) dans des acteurs commerciaux d'humanoïdes tels que Sanctuary AI. |
| **Australie (`AU`)** | National Robotics Strategy (DISR) | Priorité à la robotique de terrain | Robotique minière et agricole en environnements difficiles, parallèlement à la transition de la sécurité au travail. |
| **Taïwan (`TW`)** | Politique des semi-conducteurs et des machines intelligentes | Pôle mondial de composants | Puces d'IA (TSMC) associées aux roulements de précision, capteurs et infrastructures manufacturières de Foxconn/Delta. |

## 3. Points de contrôle géopolitiques et de contrôle des exportations

- **Bifurcation des chaînes d'approvisionnement** : contrôles chinois sur les aimants de terres rares, les actionneurs à bas coût et les composants matériels à pattes face aux contrôles de sécurité américains et alliés sur le calcul IA, les outils de simulation et les capteurs avancés.
- **Utilisation sur la carte** : filtrez `policies.json` par `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) pour comparer les régions à forte régulation (EU, CN, KR) aux régions pilotées par le marché (US, NO).
