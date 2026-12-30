# 03. Globaalit markkinakokoennusteet ja robottikatalogi

> Tietoaineistot: `data/robots.json` (**145 alustaa** luokissa `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 Tier 1/2 -toimittajaa**).

## 1. Instituutioiden markkinaennusteet

| Lähde | Aikajänne | Liikevaihtoennuste | Volyymiarvio |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025-2026 | Alle $1B | 50k-90k varhaista toimitusta |
| Goldman Sachs (perusura) | 2035 | $38B | 1.4M yksikköä vuodessa |
| Goldman Sachs (optimistinen) | 2035 | $205B | Laaja käyttöönotto teollisuudessa ja hoivassa |
| Morgan Stanley | 2050 | $5T | ~1B aktiivista yksikköä maailmanlaajuisesti |

## 2. BOM-kustannusten romahdus ja anatomia

![Toimilaitteet ja näppärät kädet muodostavat 73% humanoidilaitteiston osaluettelosta (BOM)](visuals/01_humanoid_bom_cutaway.png)
*Lähteet: Global Humanoid Atlas -laitteistotoimitusketjun synteesi (`data/supply_chain.json`, 91 seurattua toimittajaa) ja OEM-purkuanalyysit.*

- **Hintapaine**: Tutkimusalustat maksoivat historiallisesti **$150k-$250k**; uusimmat kaupalliset alustat tähtäävät hintaluokkaan **$5.9k-$30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` $20k-$30k tavoitehinta).
- **Komponenttien kustannusosuus**: Toimilaitteet ja ruuvit (~55%), näppärät robottikädet ja tuntoanturit (~18%), laskenta/anturit/akku (~17%) sekä rakenne/kokoonpano (~10%).
- **Rakennejakauma**: Kaksijalkaiset (88 alustaa), pyörälliset humanoidit (29), nelijalkaiset/cheetaroidit (13), ylävartaloalustat (11), androidit (4).
