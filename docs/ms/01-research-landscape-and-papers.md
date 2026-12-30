# 01. Landskap Penyelidikan Global dan Pemetaan Kertas Kerja

> Sumber: [OpenAlex API](https://help.openalex.org/) (CC0) dan [arXiv API](https://info.arxiv.org/help/api/index.html). Tarikh petikan: `2026-12-30`.

![Penyelidikan VLA dan manipulasi memacu lonjakan penerbitan 23x dari 2010 hingga 2026](visuals/02_research_surge_small_multiples.png)
*Sumber: Karya terindeks tahunan OpenAlex API (2010 hingga 2026), diagregatkan dalam `data/trends.json`.*

## 1. Output penyelidikan negara (OpenAlex, 2020 hingga 2026)

China (`CN`) dan Amerika Syarikat (`US`) membentuk dua negara teratas global yang jelas, diikuti oleh Eropah (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Asia Timur (`JP`, `KR`, `HK`, `SG`), Kanada, India, dan Australia.

| Kedudukan | Negara | Kertas kerja humanoid | Lokomosi (`T10879`) | Manipulasi (`T10653`) | VLA / AI | Institusi dipetakan |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | China (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Amerika Syarikat (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | United Kingdom (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Jerman (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Jepun (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Korea Selatan (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Metodologi pemetaan gabungan institusi

Atlas ini memetakan **600 universiti dan makmal penyelidikan** menggunakan pengecam ROR OpenAlex yang disahkan dan koordinat WGS84 (`data/institutions.json`, `data/geo/institutions.geojson`). Jumlah katalog kertas kerja terindeks mengandungi **2,959 karya dinyahduplikasi** (`31` mercu tanda terkurasi, `982` OpenAlex, `1,946` arXiv) dengan **1,991 kertas kerja dipautkan secara langsung** kepada institusi yang dipetakan.

## 3. Evolusi paradigma (2018 hingga 2026)

1. **Kawalan berasaskan model (ZMP, MPC, WBC)** menetapkan garis dasar keseimbangan dinamik dan perkakasan bipedal.
2. **RL simulasi-ke-nyata (Sim-to-real RL)** membuka kunci lokomosi kuadruped dan bipedal yang tangkas pada kos rendah (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Model asas VLA (titik perubahan 2023)** memacu **lonjakan penerbitan 22.9x** (`2,285` kepada `52,413` karya/tahun) yang menyatukan penglihatan, bahasa, dan tindakan robot berterusan.
