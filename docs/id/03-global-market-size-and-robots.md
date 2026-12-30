# 03. Prakiraan Ukuran Pasar Global dan Katalog Robot

> Set data: `data/robots.json` (**145 platform** di seluruh `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 pemasok Tier 1/2**).

## 1. Prakiraan pasar institusional

| Sumber | Horizon | Prakiraan pendapatan | Proyeksi volume |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 hingga 2026 | Di bawah $1B | 50k hingga 90k pengiriman awal |
| Goldman Sachs (base) | 2035 | $38B | 1.4M unit tahunan |
| Goldman Sachs (bull) | 2035 | $205B | Adopsi industri & perawatan secara luas |
| Morgan Stanley | 2050 | $5T | ~1B unit aktif global |

## 2. Penurunan biaya BOM dan anatomi

![Aktuator dan tangan cekatan mewakili 73% dari BOM perangkat keras humanoid](visuals/01_humanoid_bom_cutaway.png)
*Sumber: Sintesis rantai pasok perangkat keras Global Humanoid Atlas (`data/supply_chain.json`, 91 pemasok yang dilacak) dan pembongkaran OEM.*

- **Kompresi harga**: Platform riset secara historis berharga **$150k hingga $250k**; platform komersial terbaru menargetkan **$5.9k hingga $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, target `Tesla Optimus` $20k hingga $30k).
- **Pangsa biaya komponen**: Aktuator dan sekrup (~55%), tangan cekatan dan sensor taktil (~18%), komputasi/sensor/baterai (~17%), dan struktur/perakitan (~10%).
- **Pembagian faktor bentuk**: Bipedal (88 platform), humanoid beroda (29), kuadruped/cheetaroid (13), tubuh bagian atas (11), android (4).
