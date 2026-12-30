# 03. Pronósticos del tamaño del mercado global y catálogo de robots

> Conjuntos de datos: `data/robots.json` (**145 plataformas** en estados `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 proveedores Tier 1/2**).

## 1. Pronósticos institucionales del mercado

| Fuente | Horizonte | Pronóstico de ingresos | Perspectiva de volumen |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 a 2026 | Menos de $1B | 50k a 90k envíos iniciales |
| Goldman Sachs (base) | 2035 | $38B | 1.4M unidades anuales |
| Goldman Sachs (alcista) | 2035 | $205B | Adopción amplia en industria y cuidados |
| Morgan Stanley | 2050 | $5T | ~1B unidades activas globales |

## 2. Desplome de costos de BOM y anatomía

![Los actuadores y las manos diestras representan el 73% de la BOM del hardware humanoide](visuals/01_humanoid_bom_cutaway.png)
*Fuentes: síntesis de la cadena de suministro de hardware de Global Humanoid Atlas (`data/supply_chain.json`, 91 proveedores rastreados) y análisis de despiece (teardowns) de OEM.*

- **Compresión de precios**: las plataformas de investigación costaban históricamente **$150k a $250k**; las plataformas comerciales recientes apuntan a **$5.9k a $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` objetivo de $20k a $30k).
- **Participación de costos por componente**: actuadores y husillos (~55%), manos diestras y sensores táctiles (~18%), cómputo/sensores/batería (~17%) y estructura/ensamblaje (~10%).
- **Distribución por factor de forma**: bípedos (88 plataformas), humanoides sobre ruedas (29), cuadrúpedos/cheetaroid (13), torso superior (11), androides (4).
