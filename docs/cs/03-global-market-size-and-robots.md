# 03. Prognózy velikosti globálního trhu a katalog robotů

> Datové sady: `data/robots.json` (**145 platforem** napříč kategoriemi `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 dodavatelů Tier 1/2**).

## 1. Institucionální tržní prognózy

| Zdroj | Horizont | Prognóza tržeb | Výhled objemu |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 až 2026 | Pod $1B | 50k až 90k prvních dodávek |
| Goldman Sachs (základní scénář) | 2035 | $38B | 1.4M kusů ročně |
| Goldman Sachs (optimistický scénář) | 2035 | $205B | Široké nasazení v průmyslu a péči |
| Morgan Stanley | 2050 | $5T | ~1B aktivních jednotek globálně |

## 2. Propad nákladů BOM a anatomie

![Aktuátory a obratné ruce tvoří 73% hardwarového kusovníku (BOM) humanoida](visuals/01_humanoid_bom_cutaway.png)
*Zdroje: Syntéza hardwarového dodavatelského řetězce Global Humanoid Atlas (`data/supply_chain.json`, 91 sledovaných dodavatelů) a rozbory výrobců OEM.*

- **Stlačení cen**: Výzkumné platformy historicky stály **$150k až $250k**; nedávné komerční platformy cílí na **$5.9k až $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` cílová cena $20k až $30k).
- **Podíl komponent na nákladech**: Aktuátory a šrouby (~55%), obratné ruce a taktilní senzory (~18%), výpočetní jednotka/senzory/baterie (~17%) a konstrukce/montáž (~10%).
- **Rozdělení podle konstrukčního provedení**: Bipedální (88 platforem), kolový humanoid (29), čtyřnohý/cheetaroid (13), horní část těla (11), android (4).
