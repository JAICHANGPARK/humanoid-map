# 03. Globale Marktgrößenprognosen und Roboterkatalog

> Datensätze: `data/robots.json` (**145 Plattformen** über `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier-1/2-Zulieferer**).

## 1. Institutionelle Marktprognosen

| Quelle | Zeithorizont | Umsatzprognose | Absatzprognose |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 bis 2026 | Unter $1B | 50k bis 90k frühe Auslieferungen |
| Goldman Sachs (Basisszenario) | 2035 | $38B | 1.4M Einheiten jährlich |
| Goldman Sachs (Bullen-Szenario) | 2035 | $205B | Breite Akzeptanz in Industrie & Pflege |
| Morgan Stanley | 2050 | $5T | ~1B aktive Einheiten weltweit |

## 2. BOM-Kostenverfall und Anatomie

![Aktuatoren und geschickte Roboterhände machen 73% der Hardware-BOM eines Humanoiden aus](visuals/01_humanoid_bom_cutaway.png)
*Quellen: Hardware-Lieferkettensynthese des Global Humanoid Atlas (`data/supply_chain.json`, 91 erfasste Zulieferer) und OEM-Teardowns.*

- **Preiskompression**: Forschungsplattformen kosteten historisch **$150k bis $250k**; aktuelle kommerzielle Plattformen zielen auf **$5.9k bis $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` $20k bis $30k Zielpreis).
- **Kostenanteil der Komponenten**: Aktuatoren und Gewindespindeln (~55%), geschickte Hände und taktile Sensoren (~18%), Rechenleistung/Sensoren/Batterie (~17%) sowie Struktur/Montage (~10%).
- **Aufteilung nach Bauform**: Zweibeinig (88 Plattformen), Rad-Humanoid (29), vierbeinig/Cheetaroid (13), Oberkörper (11), Android (4).
