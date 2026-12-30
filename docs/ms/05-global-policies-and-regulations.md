# 05. Dasar Robotik Humanoid Global, Peraturan Keselamatan & Etika, serta Piawaian

> Data berstruktur: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 dasar, konsortium, dan piawaian antarabangsa)

## 1. Piawaian Keselamatan Antarabangsa (ISO/TC 299, Geneva)

| Piawaian | Status | Skop Utama dan Perkaitan Humanoid |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Bahagian 1 & 2) | **Diterbitkan (2025)** | Semakan penuh pertama sejak 2011. Memperkenalkan **Prinsip Keselamatan Aplikasi** yang merangkumi keseluruhan sel pengerahan berbanding robot kendiri, menyerap peraturan robot kolaboratif (`ISO/TS 15066`), dan menambah keperluan keselamatan siber robot. Penerimagunaan AS: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Draf (CD)** | Menangani jurang dalam piawaian AGV/AMR beroda dengan buku peraturan khusus untuk **robot mudah alih industri yang stabil secara dinamik** (biped, kuadruped, humanoid mengimbang). Mentakrifkan bahaya rebah apabila kehilangan kuasa, daya perlanggaran yang dibenarkan, dan **Penzonan Dinamik**. |

## 2. Matriks Perbandingan Strategi Dasar Serantau

| Negara / Wilayah | Dasar atau Agensi Utama | Model Tadbir Urus | Ciri Utama (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | Garis Panduan MIIT, Piawaian Humanoid & Embodied AI | Pengeluaran besar-besaran & piawaian diterajui negeri | Sasaran 100+ piawaian kebangsaan menjelang 2028; **peraturan etika (pelabelan identiti mesin berterusan, suis mati peniruan emosi wajib, perlindungan kebergantungan emosi)** dan kawalan eksport ke atas komponen perkakasan berkaki. |
| **Korea Selatan (`KR`)** | K-Humanoid Alliance (M.AX), Garis Panduan Keselamatan Humanoid | Konsortium awam-swasta | Gabungan diterajui MOTIE yang terdiri daripada 40+ rakan kongsi industri/akademik/penyelidikan (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) dengan komitmen **KRW 1T+ hingga 2030**. Menyediakan garis panduan keselamatan kolaborasi humanoid tanpa pagar pertama Korea pada 2026. |
| **Amerika Syarikat (`US`)** | Diterajui pasaran + NSF/DARPA + penempatan semula domestik | VC swasta & dwiguna | Pengkomersialan model asas yang dipacu syarikat teknologi gergasi dan pemula, penempatan semula rantaian bekalan, dan penerimagunaan `ANSI/A3 R15.06-2025`. |
| **Jepun (`JP`)** | Moonshot Goal 3, NEDO | R&D cabaran kemasyarakatan | R&D robot AI jangka panjang (sasaran 2050) untuk kewujudan bersama manusia-robot dalam masyarakat menua, melindungi kekuatan teras dalam pengurang ketepatan dan penderia. |
| **Kesatuan Eropah (`EU/BE`)** | Peraturan Jentera `(EU) 2023/1230`, EU AI Act | Pengawalseliaan & berpusatkan manusia | **Penguatkuasaan wajib bermula pada 20 Januari 2027**. Memerlukan pensijilan undang-undang bagi fungsi keselamatan berasaskan AI dan keselamatan siber; AI Omnibus memperkemas pematuhan Embodied AI berisiko tinggi di bawah Peraturan Jentera. |
| **Jerman (`DE`)** | Robotics Institute Germany (RIG) | Rangkaian R&D kebangsaan teragih | Pembiayaan benih BMBF EUR 20M+ yang menyatukan 14 institusi termasuk TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer, dan Max Planck. |
| **United Kingdom (`GB`)** | ARIA (Ketangkasan & Lokomosi Robot) | R&D berisiko tinggi, berganjaran tinggi | Geran tertumpu untuk ketangkasan sentuhan, penemuan baharu lokomosi, dan hab pengkomersialan. |
| **Perancis (`FR`)** | France 2030 / PEPR Robotics | Kedaulatan teknologi | Usaha berteraskan CNRS, Inria, dan CEA terhadap Embodied AI cekap tenaga serta ekosistem humanoid Eropah yang berdaulat. |
| **Singapura (`SG`)** | National Robotics Programme (NRP) | Tapak ujian & saling kendali | Menerajui piawaian armada berbilang robot `Open-RMF`, pengerahan hospital/logistik, dan penyepaduan keselamatan tempat kerja MOM. |
| **India (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Pertumbuhan pembuatan & ekosistem | Sasaran hab Physical AI global 2030 yang menggabungkan piawaian BIS, kotak pasir pengawalseliaan, dan permintaan perolehan awam. |
| **Arab Saudi & UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Modal berdaulat & bandar pintar | Modal berskala besar (Prosperity7), penyelidikan MBZUAI, dan tapak ujian lapangan NEOM/bandar pintar. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | R&D awam-swasta | Pelaburan modal awam secara langsung (BDC, InBC) ke dalam pemain humanoid komersial seperti Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Tumpuan robotik lapangan | Robotik perlombongan dan pertanian persekitaran lasak di samping peralihan keselamatan tempat kerja. |
| **Taiwan (`TW`)** | Dasar semikonduktor & jentera pintar | Hab komponen global | Cip AI (TSMC) serta galas ketepatan, penderia, dan infrastruktur pembuatan Foxconn/Delta. |

## 3. Titik Semak Geopolitik & Kawalan Eksport

- **Pemisahan rantaian bekalan**: Kawalan China ke atas magnet nadir bumi, penggerak kos rendah, dan komponen perkakasan berkaki berbanding kawalan keselamatan AS dan sekutu ke atas pengkomputeran AI, alatan simulasi, dan penderia termaju.
- **Penggunaan peta**: Tapis `policies.json` mengikut `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) untuk membezakan wilayah berperaturan tinggi (EU, CN, KR) dengan wilayah diterajui pasaran (US, NO).
