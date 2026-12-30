# 03. Mga Pagtataya sa Laki ng Pandaigdigang Merkado at Katalogo ng Robot

> Mga dataset: `data/robots.json` (**145 plataporma** sa `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2 na supplier**).

## 1. Mga pagtataya ng institusyon sa merkado

| Pinagmulan | Saklaw ng panahon | Pagtataya ng kita | Pananaw sa dami |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 hanggang 2026 | Mas mababa sa $1B | 50k hanggang 90k na mga unang pagpapadala |
| Goldman Sachs (base) | 2035 | $38B | 1.4M taunang unit |
| Goldman Sachs (bull) | 2035 | $205B | Malawakang paggamit sa industriya at pangangalaga |
| Morgan Stanley | 2050 | $5T | ~1B aktibong pandaigdigang unit |

## 2. Pagbagsak ng gastos ng BOM at anatomiya

![Ang mga actuator at dexterous hand ay kumakatawan sa 73% ng BOM ng hardware ng humanoid](visuals/01_humanoid_bom_cutaway.png)
*Mga pinagmulan: Sintesis ng supply chain ng hardware ng Global Humanoid Atlas (`data/supply_chain.json`, 91 sinusubaybayang supplier) at mga teardown ng OEM.*

- **Pagbaba ng presyo**: Ang mga platapormang pang-pananaliksik ay dating nagkakahalaga ng **$150k hanggang $250k**; ang mga kamakailang komersyal na plataporma ay nagta-target ng **$5.9k hanggang $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` $20k hanggang $30k na target).
- **Bahagi sa gastos ng komponent**: Mga actuator at turnilyo (~55%), mga dexterous hand at tactile sensor (~18%), compute/mga sensor/baterya (~17%), at istraktura/pagbuo (~10%).
- **Paghahati ayon sa anyo**: Bipedal (88 plataporma), wheeled humanoid (29), quadruped/cheetaroid (13), upper-body (11), android (4).
