# 03. Global Market Size Forecasts and Robot Catalog

> Datasets: `data/robots.json` (**145 platforms** across `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2 suppliers**).

## 1. Institutional market forecasts

| Source | Horizon | Revenue forecast | Volume outlook |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 to 2026 | Under $1B | 50k to 90k early shipments |
| Goldman Sachs (base) | 2035 | $38B | 1.4M annual units |
| Goldman Sachs (bull) | 2035 | $205B | Broad industrial & care adoption |
| Morgan Stanley | 2050 | $5T | ~1B active global units |

## 2. BOM cost collapse and anatomy

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas hardware supply-chain synthesis (`data/supply_chain.json`, 91 tracked suppliers) and OEM teardowns.*

- **Price compression**: Research platforms historically cost **$150k to $250k**; recent commercial platforms target **$5.9k to $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` $20k to $30k target).
- **Component cost share**: Actuators and screws (~55%), dexterous hands and tactile sensors (~18%), compute/sensors/battery (~17%), and structure/assembly (~10%).
- **Form-factor split**: Bipedal (88 platforms), wheeled humanoid (29), quadruped/cheetaroid (13), upper-body (11), android (4).
