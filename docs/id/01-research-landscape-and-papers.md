# 01. Lanskap Riset Global dan Pemetaan Makalah

> Sumber: [OpenAlex API](https://help.openalex.org/) (CC0) dan [arXiv API](https://info.arxiv.org/help/api/index.html). Tanggal cuplikan: `2026-12-30`.

![Riset VLA dan manipulasi mendorong lonjakan publikasi 23x dari 2010 hingga 2026](visuals/02_research_surge_small_multiples.png)
*Sumber: Karya terindeks tahunan OpenAlex API (2010 hingga 2026), diagregasi dalam `data/trends.json`.*

## 1. Luaran riset per negara (OpenAlex, 2020 hingga 2026)

Tiongkok (`CN`) dan Amerika Serikat (`US`) membentuk dua besar global yang jelas, diikuti oleh Eropa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Asia Timur (`JP`, `KR`, `HK`, `SG`), Kanada, India, dan Australia.

| Peringkat | Negara | Makalah humanoid | Lokomosi (`T10879`) | Manipulasi (`T10653`) | VLA / AI | Institusi terpeta |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Tiongkok (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Amerika Serikat (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Inggris Raya (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Jerman (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Jepang (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Korea Selatan (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologi pemetaan afiliasi institusi

Atlas ini memetakan **600 universitas dan laboratorium riset** menggunakan pengidentifikasi OpenAlex ROR terverifikasi dan koordinat WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Total katalog makalah terindeks berisi **2,959 karya terdeduplikasi** (`31` makalah tonggak pilihan, `982` OpenAlex, `1,946` arXiv) dengan **1,991 makalah tertaut langsung** ke institusi yang dipetakan.

## 3. Evolusi paradigma (2018 hingga 2026)

1. **Kontrol berbasis model (ZMP, MPC, WBC)** menetapkan dasar keseimbangan dinamis dan perangkat keras bipedal.
2. **Sim-to-real RL** membuka kemampuan lokomosi kuadruped dan bipedal yang gesit dengan biaya rendah (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Model fondasi VLA (titik balik 2023)** mendorong **lonjakan publikasi 22.9x** (`2,285` menjadi `52,413` karya/tahun) yang menyatukan visi, bahasa, dan aksi robot kontinu.
