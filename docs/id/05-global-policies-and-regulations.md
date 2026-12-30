# 05. Kebijakan Robotika Humanoid Global, Regulasi Keselamatan & Etika, serta Standar

> Data terstruktur: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 kebijakan, konsorsium, dan standar internasional)

## 1. Standar Keselamatan Internasional (ISO/TC 299, Jenewa)

| Standar | Status | Cakupan Utama dan Relevansi Humanoid |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Bagian 1 & 2) | **Diterbitkan (2025)** | Revisi penuh pertama sejak 2011. Memperkenalkan **Prinsip Keselamatan Aplikasi (Application-Safety Principle)** yang mencakup seluruh sel penerapan alih-alih robot yang berdiri sendiri, menyerap aturan robot kolaboratif (`ISO/TS 15066`), serta menambahkan persyaratan keamanan siber robot. Adopsi AS: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Draf (CD)** | Mengatasi celah pada standar AGV/AMR beroda dengan buku aturan khusus untuk **robot bergerak industri yang stabil secara dinamis** (biped, kuadruped, humanoid penyeimbang). Mendefinisikan bahaya jatuh saat kehilangan daya, gaya tumbukan yang diizinkan, serta **Zonasi Dinamis (Dynamic Zoning)**. |

## 2. Matriks Perbandingan Strategi Kebijakan Regional

| Negara / Wilayah | Kebijakan atau Lembaga Unggulan | Model Tata Kelola | Karakteristik Utama (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Tiongkok (`CN`)** | Pedoman MIIT, Standar Humanoid & Embodied AI | Produksi massal & standar yang dipimpin negara | Target 100+ standar nasional pada 2028; **aturan etika (pelabelan identitas mesin persisten, sakelar pemati imitasi emosi wajib, perlindungan ketergantungan emosional)** dan kontrol ekspor pada komponen perangkat keras berkaki. |
| **Korea Selatan (`KR`)** | K-Humanoid Alliance (M.AX), Pedoman Keselamatan Humanoid | Konsorsium publik-swasta | Koalisi yang dipimpin MOTIE berisi 40+ mitra industri/akademisi/riset (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) dengan komitmen **KRW 1T+ hingga 2030**. Menyiapkan pedoman keselamatan kolaborasi humanoid tanpa pagar pertama di Korea pada 2026. |
| **Amerika Serikat (`US`)** | Dipimpin pasar + NSF/DARPA + reshoring | VC swasta & penggunaan ganda | Komersialisasi model fondasi yang didorong perusahaan teknologi besar dan startup, pemulangan rantai pasok (reshoring), dan adopsi `ANSI/A3 R15.06-2025`. |
| **Jepang (`JP`)** | Moonshot Goal 3, NEDO | Litbang tantangan sosial | Litbang robot AI jangka panjang (target 2050) untuk koeksistensi manusia-robot dalam masyarakat menua, sambil melindungi keunggulan inti pada reduktor presisi dan sensor. |
| **Uni Eropa (`EU/BE`)** | Regulasi Mesin `(EU) 2023/1230`, EU AI Act | Berbasis regulasi & berpusat pada manusia | **Penegakan wajib dimulai 20 Januari 2027**. Mewajibkan sertifikasi hukum untuk fungsi keselamatan berbasis AI dan keamanan siber; AI Omnibus menyederhanakan kesesuaian Embodied AI berisiko tinggi di bawah Regulasi Mesin. |
| **Jerman (`DE`)** | Robotics Institute Germany (RIG) | Jaringan litbang nasional terdistribusi | Pendanaan awal BMBF sebesar EUR 20M+ yang menyatukan 14 institusi termasuk TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer, dan Max Planck. |
| **Inggris Raya (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Litbang berisiko tinggi, hasil tinggi | Hibah terfokus untuk ketangkasan taktil, terobosan lokomosi, dan pusat komersialisasi. |
| **Prancis (`FR`)** | France 2030 / PEPR Robotics | Kedaulatan teknologi | Upaya yang berpusat pada CNRS, Inria, dan CEA untuk Embodied AI hemat energi serta ekosistem humanoid Eropa yang berdaulat. |
| **Singapura (`SG`)** | National Robotics Programme (NRP) | Wahana uji & interoperabilitas | Memimpin standar armada multi-robot `Open-RMF`, penerapan di rumah sakit/logistik, dan integrasi keselamatan kerja MOM. |
| **India (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Pertumbuhan manufaktur & ekosistem | Target pusat Physical AI global 2030 yang menggabungkan standar BIS, sandbox regulasi, dan permintaan pengadaan publik. |
| **Arab Saudi & UEA (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Modal negara & kota pintar | Modal skala besar (Prosperity7), riset MBZUAI, dan wahana uji lapangan NEOM/kota pintar. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Litbang publik-swasta | Investasi modal publik langsung (BDC, InBC) ke pelaku humanoid komersial seperti Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Fokus robotika lapangan | Robotika pertambangan dan pertanian di lingkungan keras bersamaan dengan transisi keselamatan tempat kerja. |
| **Taiwan (`TW`)** | Kebijakan semikonduktor & mesin pintar | Pusat komponen global | Cip AI (TSMC) ditambah bantalan presisi, sensor, dan infrastruktur manufaktur Foxconn/Delta. |

## 3. Titik Pemeriksaan Geopolitik & Kontrol Ekspor

- **Bifurkasi rantai pasok**: Kontrol Tiongkok atas magnet tanah jarang, aktuator berbiaya rendah, dan komponen perangkat keras berkaki berhadapan dengan kontrol keamanan AS dan sekutunya atas komputasi AI, perangkat simulasi, dan sensor canggih.
- **Penggunaan peta**: Saring `policies.json` berdasarkan `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) untuk membandingkan wilayah dengan regulasi ketat (EU, CN, KR) dengan wilayah yang dipimpin pasar (US, NO).
