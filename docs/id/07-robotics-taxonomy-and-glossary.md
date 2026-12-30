# 07. Taksonomi Robotika, Humanoid & Cheetaroid serta Strategi Glosarium 30 Bahasa

> Data terstruktur: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 istilah inti), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 lokal x 35+ kunci inti)

## 1. Taksonomi Faktor Bentuk Robotika

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industri / Cobot"]
  R --> MOB["Robot Bergerak / AMR / Manipulator Bergerak"]
  R --> LEG["Berkaki & Terinspirasi Biologi"]
  R --> WEAR["Eksoskeleton / Robot Lunak"]

  LEG --> HUM["Robot Humanoid"]
  LEG --> QUAD["Robot Kuadruped"]
  LEG --> HEX["Heksapod"]

  HUM --> BIP["Humanoid Bipedal (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoid Beroda (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Robot Centaur (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Kuadruped berkecepatan tinggi terinspirasi citah:\ngaris keturunan Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Istilah Inti yang Sering Tertukar

| Istilah | Standar ISO? | Definisi Inti | Contoh Representatif |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mekanisme teraktuasi yang mampu melakukan lokomosi atau manipulasi otonom di dunia fisik | Mencakup semua kategori robot |
| **Robotika** | `ISO 8373:2021` | Sains, rekayasa, dan industri yang memadukan mekanika, elektronika, kontrol, dan AI | Seluruh bidang akademik & industri |
| **Embodied AI** | Non-standar (riset/kebijakan) | AI yang belajar melalui interaksi fisik dengan lingkungan melalui suatu tubuh (Tiongkok: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Non-standar (industri) | Model dunia dan AI fondasi robot yang menangkap hukum dan dinamika fisika | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot dengan **morfologi fungsional menyerupai manusia** (kepala, torso, dua lengan, kaki atau roda) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Non-standar (penggunaan umum) | Subkelas humanoid yang dirancang sangat menyerupai kulit, ekspresi, dan penampilan manusia | Ameca, Clone Alpha, Sara |
| **Gynoid** | Non-standar (penggunaan umum) | Android dengan penampilan manusia feminin | Android sosial/pameran |
| **Humanoid Beroda** | Non-standar (industri) | Tubuh bagian atas humanoid yang dipasangkan dengan basis beroda omnidireksional untuk ROI pabrik jangka pendek | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Kuadruped** | `ISO 25785-1` (CD) | Robot berkaki empat yang berjalan secara dinamis | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Non-standar (istilah regional/garis keturunan)** | Lihat bagian khusus di bawah | Sogang Cheetaroid, garis keturunan MIT Cheetah |

## 3. Mengapa "Cheetaroid" Penting pada Peta Humanoid

1. **Asal-usul istilah yang tepat**:
   - **Cheetaroid** paling dikenal di Korea Selatan sebagai nama proyek robot kuadruped berkecepatan tinggi yang terinspirasi biologi untuk tanggap bencana yang dipimpin oleh **tim Prof. Kyoungchul Kong di Universitas Sogang**.
   - Dalam diskusi populer, istilah ini juga digunakan secara informal untuk mengelompokkan garis keturunan kuadruped berkecepatan tinggi yang terinspirasi citah termasuk **MIT Cheetah** (Prof. Sangbae Kim) dan **KAIST Hound** (Prof. Hae-Won Park). Karena **bukan istilah standar ISO**, antarmuka web menandainya sebagai istilah regional/garis keturunan dan menautkannya ke kelas induknya (`Quadruped Robot`).
2. **Induk teknologi dari humanoid elektrik modern**:
   - Aktuator **Quasi-Direct Drive (QDD)** dan **Convex MPC** yang dipelopori oleh garis keturunan MIT Cheetah, bersama dengan alur **RL Sim-to-Real** paralel masif dari ETH ANYmal dan KAIST Hound, secara langsung memungkinkan kebangkitan cepat humanoid bipedal elektrik modern seperti Unitree H1/G1, Berkeley Humanoid, dan Digit.
   - Oleh karena itu, `data/robots.json` menandai platform kuadruped representatif dengan `form_factor: "quadruped_cheetahroid"` sehingga pengguna dapat mengaktifkannya secara terpisah di peta.

## 4. Pedoman Lokalisasi 30 Bahasa

- **Terjemahan bahasa asli + akronim asli**: Akronim internasional seperti `VLA`, `QDD`, `Sim2Real`, dan `WBC` ditampilkan dengan teks bahasa asli berdampingan dengan `(VLA)` agar pengembang maupun pembaca umum dapat memindai dengan cepat (misalnya, bahasa Korea `비전-언어-행동 모델 (VLA)`, bahasa Arab `نموذج الرؤية واللغة والفعل (VLA)`).
- **Pertahankan catatan konteks regional**: Konsep spesifik budaya seperti `具身智能 (Embodied AI)` dari Tiongkok dan `치타로이드 (Cheetaroid)` dari Korea mempertahankan `regional_note` di seluruh tampilan UI terlokalisasi.
- **Verifikasi RTL**: Tampilan bahasa Arab (`ar`), Ibrani (`he`), dan Persia (`fa`) menerapkan `<bdi>` atau CSS `unicode-bidi: isolate` sehingga campuran akronim (`(VLA)`, `(QDD)`) dan angka tidak pernah merusak tata letak dua arah.
