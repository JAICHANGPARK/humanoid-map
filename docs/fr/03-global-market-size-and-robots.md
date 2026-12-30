# 03. Prévisions de taille du marché mondial et catalogue de robots

> Jeux de données : `data/robots.json` (**145 plateformes** réparties entre `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 fournisseurs de rang 1/2**).

## 1. Prévisions institutionnelles de marché

| Source | Horizon | Prévision de chiffre d'affaires | Perspectives de volume |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 à 2026 | Moins de $1B | 50k à 90k premières livraisons |
| Goldman Sachs (base) | 2035 | $38B | 1.4M d'unités par an |
| Goldman Sachs (bull) | 2035 | $205B | Adoption généralisée dans l'industrie et les soins |
| Morgan Stanley | 2050 | $5T | ~1B d'unités actives dans le monde |

## 2. Effondrement du coût BOM et anatomie

![Les actionneurs et les mains dextres représentent 73% du BOM matériel d'un humanoïde](visuals/01_humanoid_bom_cutaway.png)
*Sources : synthèse de la chaîne d'approvisionnement matérielle du Global Humanoid Atlas (`data/supply_chain.json`, 91 fournisseurs suivis) et démontages d'OEM.*

- **Compression des prix** : les plateformes de recherche coûtaient historiquement **$150k à $250k** ; les plateformes commerciales récentes visent **$5.9k à $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, cible `Tesla Optimus` $20k à $30k).
- **Répartition du coût par composant** : actionneurs et vis (~55%), mains dextres et capteurs tactiles (~18%), calcul/capteurs/batterie (~17%), et structure/assemblage (~10%).
- **Répartition par facteur de forme** : bipède (88 plateformes), humanoïde sur roues (29), quadrupède/cheetaroid (13), haut du corps (11), androïde (4).
