# 03. Globale markedsstørrelsesprognoser og robotkatalog

> Datasæt: `data/robots.json` (**145 platforme** på tværs af `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2-leverandører**).

## 1. Institutionelle markedsprognoser

| Kilde | Horisont | Omsætningsprognose | Volumenudsigt |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 til 2026 | Under $1B | 50k til 90k tidlige leverancer |
| Goldman Sachs (basis) | 2035 | $38B | 1.4M årlige enheder |
| Goldman Sachs (bull) | 2035 | $205B | Bred udbredelse i industri og pleje |
| Morgan Stanley | 2050 | $5T | ~1B aktive enheder globalt |

## 2. BOM-omkostningsfald og anatomi

![Aktuatorer og fingerfærdige hænder udgør 73% af humanoide robotters hardware-BOM](visuals/01_humanoid_bom_cutaway.png)
*Kilder: Global Humanoid Atlas' syntese af hardware-forsyningskæden (`data/supply_chain.json`, 91 sporede leverandører) og OEM-teardowns.*

- **Priskompression**: Forskningsplatforme har historisk kostet **$150k til $250k**; nyere kommercielle platforme sigter mod **$5.9k til $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` mål på $20k til $30k).
- **Komponentomkostningsandel**: Aktuatorer og skruer (~55%), fingerfærdige hænder og taktile sensorer (~18%), beregning/sensorer/batteri (~17%) samt struktur/montering (~10%).
- **Fordeling af formfaktorer**: Tobenede (88 platforme), hjulbaserede humanoider (29), firbenede/cheetaroider (13), overkrop (11), androider (4).
