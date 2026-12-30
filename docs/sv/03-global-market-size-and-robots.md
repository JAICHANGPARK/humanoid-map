# 03. Globala marknadsprognoser och robotkatalog

> Dataset: `data/robots.json` (**145 plattformar** inom `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2-leverantörer**).

## 1. Institutionella marknadsprognoser

| Källa | Tidshorisont | Intäktsprognos | Volymutsikt |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 till 2026 | Under $1B | 50k till 90k tidiga leveranser |
| Goldman Sachs (bas) | 2035 | $38B | 1.4M årliga enheter |
| Goldman Sachs (optimistisk) | 2035 | $205B | Bred användning inom industri och omsorg |
| Morgan Stanley | 2050 | $5T | ~1B aktiva enheter globalt |

## 2. BOM-kostnadskollaps och anatomi

![Aktuatorer och fingerfärdiga händer utgör 73% av BOM för humanoid hårdvara](visuals/01_humanoid_bom_cutaway.png)
*Källor: Syntes av hårdvaruförsörjningskedjan i Global Humanoid Atlas (`data/supply_chain.json`, 91 spårade leverantörer) och OEM-nedbrytningar.*

- **Prispress**: Forskningsplattformar kostade historiskt **$150k till $250k**; nyare kommersiella plattformar siktar på **$5.9k till $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` mål $20k till $30k).
- **Komponenternas kostnadsandel**: Aktuatorer och skruvar (~55%), fingerfärdiga händer och taktila sensorer (~18%), beräkning/sensorer/batteri (~17%) samt struktur/montering (~10%).
- **Fördelning efter formfaktor**: Tvåbenta (88 plattformar), hjulförsedda humanoider (29), fyrbenta/cheetaroid (13), överkropp (11), androider (4).
