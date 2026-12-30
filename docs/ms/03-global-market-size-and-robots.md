# 03. Ramalan Saiz Pasaran Global dan Katalog Robot

> Set data: `data/robots.json` (**145 platform** merentasi `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 pembekal Tahap 1/2**).

## 1. Ramalan pasaran institusi

| Sumber | Horizon | Ramalan hasil | Prospek volum |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 hingga 2026 | Di bawah $1B | 50k hingga 90k penghantaran awal |
| Goldman Sachs (asas) | 2035 | $38B | 1.4M unit tahunan |
| Goldman Sachs (bull) | 2035 | $205B | Penerimagunaan industri & penjagaan yang meluas |
| Morgan Stanley | 2050 | $5T | ~1B unit aktif global |

## 2. Kejatuhan kos BOM dan anatomi

![Penggerak dan tangan tangkas mewakili 73% daripada BOM perkakasan humanoid](visuals/01_humanoid_bom_cutaway.png)
*Sumber: Sintesis rantaian bekalan perkakasan Global Humanoid Atlas (`data/supply_chain.json`, 91 pembekal yang dijejaki) dan penguraian OEM.*

- **Pemampatan harga**: Platform penyelidikan secara sejarahnya berharga **$150k hingga $250k**; platform komersial terkini menyasarkan **$5.9k hingga $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` sasaran $20k hingga $30k).
- **Bahagian kos komponen**: Penggerak dan skru (~55%), tangan tangkas dan penderia sentuhan (~18%), pengkomputeran/penderia/bateri (~17%), serta struktur/pemasangan (~10%).
- **Pecahan bentuk faktor**: Bipedal (88 platform), humanoid beroda (29), kuadruped/cheetaroid (13), bahagian atas badan (11), android (4).
