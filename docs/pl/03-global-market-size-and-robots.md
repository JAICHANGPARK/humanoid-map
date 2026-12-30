# 03. Prognozy wielkości globalnego rynku i katalog robotów

> Zbiory danych: `data/robots.json` (**145 platform** w kategoriach `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 dostawców Tier 1/2**).

## 1. Instytucjonalne prognozy rynkowe

| Źródło | Horyzont | Prognoza przychodów | Prognoza wolumenu |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 do 2026 | Poniżej $1B | 50k do 90k wczesnych dostaw |
| Goldman Sachs (scenariusz bazowy) | 2035 | $38B | 1.4M jednostek rocznie |
| Goldman Sachs (scenariusz optymistyczny) | 2035 | $205B | Szeroka adopcja w przemyśle i opiece |
| Morgan Stanley | 2050 | $5T | ~1B aktywnych jednostek globalnie |

## 2. Załamanie kosztów BOM i anatomia konstrukcji

![Siłowniki i zręczne dłonie odpowiadają za 73% kosztu BOM sprzętu humanoidalnego](visuals/01_humanoid_bom_cutaway.png)
*Źródła: synteza łańcucha dostaw sprzętu Global Humanoid Atlas (`data/supply_chain.json`, 91 śledzonych dostawców) oraz analizy demontażu OEM.*

- **Kompresja cen**: platformy badawcze kosztowały historycznie **$150k do $250k**; najnowsze platformy komercyjne celują w przedział **$5.9k do $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, cel `Tesla Optimus` $20k do $30k).
- **Udział kosztów komponentów**: siłowniki i śruby (~55%), zręczne dłonie i sensory dotykowe (~18%), obliczenia/sensory/akumulator (~17%) oraz struktura i montaż (~10%).
- **Podział według formy konstrukcyjnej**: dwunożne (88 platform), humanoidalne na kołach (29), czworonożne/cheetaroid (13), górna część tułowia (11), androidy (4).
