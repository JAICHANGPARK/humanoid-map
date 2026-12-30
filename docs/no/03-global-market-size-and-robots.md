# 03. Globale markedsprognoser og robotkatalog

> Datasett: `data/robots.json` (**145 plattformer** på tvers av `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2-leverandører**).

## 1. Institusjonelle markedsprognoser

| Kilde | Horisont | Omsetningsprognose | Volumutsikter |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 til 2026 | Under $1B | 50k til 90k tidlige leveranser |
| Goldman Sachs (base) | 2035 | $38B | 1.4M årlige enheter |
| Goldman Sachs (bull) | 2035 | $205B | Bred adopsjon i industri og omsorg |
| Morgan Stanley | 2050 | $5T | ~1B aktive enheter globalt |

## 2. BOM-kostnadskollaps og anatomi

![Aktuatorer og gripehender utgjør 73% av maskinvarens BOM på en humanoid](visuals/01_humanoid_bom_cutaway.png)
*Kilder: Global Humanoid Atlas-syntese av maskinvarens leverandørkjede (`data/supply_chain.json`, 91 sporede leverandører) og OEM-nedbrytninger.*

- **Priskompresjon**: Forskningsplattformer kostet historisk **$150k til $250k**; nyere kommersielle plattformer sikter mot **$5.9k til $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` mål på $20k til $30k).
- **Komponentenes kostnadsandel**: Aktuatorer og skruer (~55%), gripehender og taktile sensorer (~18%), regnekraft/sensorer/batteri (~17%) og struktur/montering (~10%).
- **Fordeling etter formfaktor**: Tobeint (88 plattformer), hjulgående humanoid (29), firbeint/cheetaroid (13), overkropp (11), android (4).
