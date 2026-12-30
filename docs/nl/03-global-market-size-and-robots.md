# 03. Wereldwijde marktomvangprognoses en robotcatalogus

> Datasets: `data/robots.json` (**145 platformen** verdeeld over `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2-leveranciers**).

## 1. Institutionele marktprognoses

| Bron | Horizon | Omzetprognose | Volumevooruitzicht |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 tot 2026 | Onder $1B | 50k tot 90k vroege leveringen |
| Goldman Sachs (basis) | 2035 | $38B | 1.4M jaarlijkse eenheden |
| Goldman Sachs (optimistisch) | 2035 | $205B | Brede adoptie in industrie en zorg |
| Morgan Stanley | 2050 | $5T | ~1B actieve eenheden wereldwijd |

## 2. Daling van BOM-kosten en anatomie

![Actuatoren en behendige robothanden vormen 73% van de hardware-BOM van een humanoïde robot](visuals/01_humanoid_bom_cutaway.png)
*Bronnen: Synthese van de hardware-toeleveringsketen uit de Global Humanoid Atlas (`data/supply_chain.json`, 91 gevolgde leveranciers) en OEM-teardowns.*

- **Prijsdaling**: Onderzoeksplatformen kostten historisch gezien **$150k tot $250k**; recente commerciële platformen mikken op **$5.9k tot $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` streefprijs $20k tot $30k).
- **Kostenaandeel per component**: Actuatoren en spindels (~55%), behendige handen en tactiele sensoren (~18%), rekenkracht/sensoren/batterij (~17%) en structuur/assemblage (~10%).
- **Verdeling naar vormfactor**: Tweevoetig (88 platformen), humanoïde op wielen (29), viervoetig/cheetaroïde (13), bovenlichaam (11), androïde (4).
