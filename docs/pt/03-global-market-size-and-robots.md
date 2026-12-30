# 03. Previsões do Mercado Global e Catálogo de Robôs

> Conjuntos de dados: `data/robots.json` (**145 plataformas** entre `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 fornecedores Tier 1/2**).

## 1. Previsões institucionais de mercado

| Fonte | Horizonte | Previsão de receita | Perspectiva de volume |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 a 2026 | Abaixo de $1B | 50k a 90k remessas iniciais |
| Goldman Sachs (base) | 2035 | $38B | 1.4M unidades anuais |
| Goldman Sachs (bull) | 2035 | $205B | Ampla adoção industrial e assistencial |
| Morgan Stanley | 2050 | $5T | ~1B unidades ativas globais |

## 2. Queda de custo da BOM e anatomia

![Atuadores e mãos hábeis representam 73% da BOM de hardware de um humanoide](visuals/01_humanoid_bom_cutaway.png)
*Fontes: síntese da cadeia de suprimentos de hardware do Global Humanoid Atlas (`data/supply_chain.json`, 91 fornecedores monitorados) e desmontagens de OEMs.*

- **Compressão de preços**: plataformas de pesquisa custavam historicamente **$150k a $250k**; plataformas comerciais recentes miram **$5.9k a $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, meta do `Tesla Optimus` de $20k a $30k).
- **Participação no custo de componentes**: atuadores e fusos (~55%), mãos hábeis e sensores táteis (~18%), computação/sensores/bateria (~17%) e estrutura/montagem (~10%).
- **Divisão por fator de forma**: bípede (88 plataformas), humanoide sobre rodas (29), quadrúpede/cheetaroid (13), tronco superior (11), androide (4).
