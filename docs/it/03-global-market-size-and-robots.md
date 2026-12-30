# 03. Previsioni sulla dimensione del mercato globale e catalogo dei robot

> Dataset: `data/robots.json` (**145 piattaforme** tra `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 fornitori Tier 1/2**).

## 1. Previsioni istituzionali di mercato

| Fonte | Orizzonte | Previsione dei ricavi | Prospettive di volume |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025-2026 | Meno di $1B | 50k-90k consegne iniziali |
| Goldman Sachs (base) | 2035 | $38B | 1.4M unità annue |
| Goldman Sachs (bull) | 2035 | $205B | Ampia adozione industriale e nell'assistenza |
| Morgan Stanley | 2050 | $5T | ~1B unità attive a livello globale |

## 2. Crollo dei costi BOM e anatomia

![Attuatori e mani destre rappresentano il 73% della BOM hardware di un umanoide](visuals/01_humanoid_bom_cutaway.png)
*Fonti: sintesi della catena di fornitura hardware del Global Humanoid Atlas (`data/supply_chain.json`, 91 fornitori monitorati) e teardown OEM.*

- **Compressione dei prezzi**: le piattaforme di ricerca costavano storicamente tra **$150k e $250k**; le recenti piattaforme commerciali puntano a una fascia tra **$5.9k e $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` target $20k-$30k).
- **Quota di costo per componente**: attuatori e viti (~55%), mani destre e sensori tattili (~18%), calcolo/sensori/batteria (~17%) e struttura/assemblaggio (~10%).
- **Suddivisione per fattore di forma**: bipede (88 piattaforme), umanoide su ruote (29), quadrupede/cheetaroid (13), parte superiore del corpo (11), androide (4).
