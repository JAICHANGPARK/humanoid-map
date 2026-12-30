# 03. Küresel Pazar Büyüklüğü Tahminleri ve Robot Kataloğu

> Veri kümeleri: `data/robots.json` (`commercial`, `pilot`, `rd`, `historical` genelinde **145 platform**), `data/supply_chain.json` (**91 Tier 1/2 tedarikçi**).

## 1. Kurumsal pazar tahminleri

| Kaynak | Ufuk | Gelir tahmini | Hacim görünümü |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 - 2026 | $1B altı | 50k - 90k erken sevkiyat |
| Goldman Sachs (baz) | 2035 | $38B | Yıllık 1.4M birim |
| Goldman Sachs (iyimser) | 2035 | $205B | Geniş endüstriyel ve bakım benimsemesi |
| Morgan Stanley | 2050 | $5T | ~1B aktif küresel birim |

## 2. BOM maliyet düşüşü ve anatomi

![Aktüatörler ve hünerli eller insansı robot donanım BOM maliyetinin 73% payını oluşturuyor](visuals/01_humanoid_bom_cutaway.png)
*Kaynaklar: Global Humanoid Atlas donanım tedarik zinciri sentezi (`data/supply_chain.json`, 91 izlenen tedarikçi) ve OEM söküm analizleri.*

- **Fiyat sıkışması**: Araştırma platformları tarihsel olarak **$150k - $250k** arasında mal olurken, son ticari platformlar **$5.9k - $30k** arasını hedeflemektedir (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` $20k - $30k hedefi).
- **Bileşen maliyet payı**: Aktüatörler ve vidalar (~55%), hünerli eller ve dokunsal sensörler (~18%), hesaplama/sensörler/batarya (~17%) ve yapı/montaj (~10%).
- **Form faktörü dağılımı**: İki ayaklı (88 platform), tekerlekli insansı (29), dört ayaklı/cheetaroid (13), üst gövde (11), android (4).
