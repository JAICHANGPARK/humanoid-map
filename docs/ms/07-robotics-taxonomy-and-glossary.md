# 07. Taksonomi Robotik, Humanoid & Cheetaroid serta Strategi Glosari 30 Bahasa

> Data berstruktur: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 istilah teras), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 tempatan x 35+ kunci teras)

## 1. Taksonomi Bentuk Faktor Robotik

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industri / Cobot"]
  R --> MOB["Mudah Alih / AMR / Manipulator Mudah Alih"]
  R --> LEG["Berkaki & Berinspirasikan Bio"]
  R --> WEAR["Eksoskeleton / Robot Lembut"]

  LEG --> HUM["Robot Humanoid"]
  LEG --> QUAD["Robot Kuadruped"]
  LEG --> HEX["Heksapod"]

  HUM --> BIP["Humanoid Bipedal (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoid Beroda (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Robot Centaur (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Kuadruped berkelajuan tinggi berinspirasikan citah:\nSogang Cheetaroid, MIT Cheetah, salasilah KAIST Hound)"]
```

## 2. Istilah Teras yang Sering Dikelirukan

| Istilah | Piawaian ISO? | Takrif Teras | Contoh Perwakilan |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mekanisme tergerak yang berkeupayaan melakukan lokomosi atau manipulasi autonomi dalam dunia fizikal | Merangkumi semua kategori robot |
| **Robotik** | `ISO 8373:2021` | Sains, kejuruteraan, dan industri yang menggabungkan mekanik, elektronik, kawalan, dan AI | Keseluruhan bidang akademik & industri |
| **Embodied AI** | Bukan piawaian (penyelidikan/dasar) | AI yang belajar melalui interaksi fizikal dengan persekitaran melalui badan (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Bukan piawaian (industri) | Model dunia dan AI asas robot yang menangkap hukum fizikal dan dinamik | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot dengan **morfologi berfungsi seakan-akan manusia** (kepala, torso, dua lengan, kaki atau roda) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Bukan piawaian (penggunaan umum) | Subkelas humanoid yang direka bentuk agar menyerupai kulit, ekspresi, dan rupa manusia dengan rapat | Ameca, Clone Alpha, Sara |
| **Gynoid** | Bukan piawaian (penggunaan umum) | Android dengan penampilan manusia wanita | Android sosial/pameran |
| **Humanoid Beroda** | Bukan piawaian (industri) | Bahagian atas badan humanoid yang dipasangkan dengan tapak beroda omnidirectional untuk ROI kilang jangka terdekat | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Kuadruped** | `ISO 25785-1` (CD) | Robot berjalan secara dinamik berkaki empat | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Bukan piawaian (istilah serantau/salasilah)** | Lihat bahagian khusus di bawah | Sogang Cheetaroid, salasilah MIT Cheetah |

## 3. Mengapa "Cheetaroid" Penting pada Peta Humanoid

1. **Asal usul istilah yang tepat**:
   - **Cheetaroid** paling dikenali di Korea Selatan sebagai nama projek robot kuadruped berkelajuan tinggi berinspirasikan bio untuk tindak balas bencana yang diterajui oleh **pasukan Prof. Kyoungchul Kong di Sogang University**.
   - Dalam perbincangan popular, istilah ini juga digunakan secara tidak rasmi untuk mengelompokkan salasilah kuadruped berkelajuan tinggi berinspirasikan citah termasuk **MIT Cheetah** (Prof. Sangbae Kim) dan **KAIST Hound** (Prof. Hae-Won Park). Oleh sebab ia **bukan istilah piawaian ISO**, UI web menandakannya sebagai istilah serantau/salasilah dan memautkannya kepada kelas induknya (`Quadruped Robot`).
2. **Induk teknologi bagi humanoid elektrik moden**:
   - Penggerak **Quasi-Direct Drive (QDD)** dan **Convex MPC** yang dipelopori oleh salasilah MIT Cheetah, bersama-sama saluran paip **RL Sim-to-Real** selari secara besar-besaran daripada ETH ANYmal dan KAIST Hound, secara langsung membolehkan kebangkitan pantas humanoid bipedal elektrik moden seperti Unitree H1/G1, Berkeley Humanoid, dan Digit.
   - Sehubungan itu, `data/robots.json` mengetag platform kuadruped perwakilan dengan `form_factor: "quadruped_cheetahroid"` supaya pengguna boleh menogolnya secara berasingan pada peta.

## 4. Garis Panduan Penyetempatan 30 Bahasa

- **Terjemahan asli + akronim asal**: Akronim antarabangsa seperti `VLA`, `QDD`, `Sim2Real`, dan `WBC` dipaparkan dengan teks asli di samping `(VLA)` supaya pembangun dan pembaca umum dapat mengimbas dengan pantas (contohnya, bahasa Korea `비전-언어-행동 모델 (VLA)`, bahasa Arab `نموذج الرؤية واللغة والفعل (VLA)`).
- **Kekalkan nota konteks serantau**: Konsep khusus budaya seperti `具身智能 (Embodied AI)` dari China dan `치타로이드 (Cheetaroid)` dari Korea mengekalkan `regional_note` merentasi paparan UI setempat.
- **Pengesahan RTL**: Paparan bahasa Arab (`ar`), Ibrani (`he`), dan Parsi (`fa`) menggunakan `<bdi>` atau CSS `unicode-bidi: isolate` supaya akronim bercampur (`(VLA)`, `(QDD)`) dan nombor tidak pernah memecahkan reka letak dwiarah.
