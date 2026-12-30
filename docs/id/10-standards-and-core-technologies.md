# 10. Standar Umum Humanoid, Platform Sumber Terbuka Tiongkok & Tumpukan Teknologi Inti

> `as_of_date`: `2026-12-30`
> Dataset tertaut: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Laporan ini mengonsolidasikan (1) standar humanoid nasional dan industri Tiongkok tahun 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) platform referensi humanoid sumber terbuka unggulan Tiongkok (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) standar keselamatan dan interoperabilitas internasional (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), serta (4) **tumpukan teknologi umum humanoid 7-lapis** mulai dari aktuator perangkat keras hingga Physical AI.

---

## 1. Standar Umum Humanoid Tiongkok (`MIIT/TC8` · `HEIS 2026`)

Dipimpin oleh Ministry of Industry and Information Technology (MIIT), SAMR/SAC, dan **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**, Tiongkok menjalankan program standar humanoid nasional full-stack pertama di dunia. Kerangka kerja **`HEIS 2026`** menargetkan **100+ standar utama pada tahun 2028** di enam pilar:

1. **Kesamaan Dasar**: terminologi, pengenal digital unik, dan aturan pengodean
2. **Komputasi Serupa Otak & Cerdas**: arsitektur AI serebrum/serebelum, pipeline pelatihan, dan siklus hidup data
3. **Anggota Tubuh & Komponen**: sendi listrik terintegrasi, tangan cekatan, modul struktural, dan antarmuka
4. **Mesin Lengkap & Sistem**: protokol integrasi, adaptabilitas lingkungan, dan evaluasi simulasi/lapangan
5. **Skenario Aplikasi**: aturan penerapan terstruktur dan semi-terstruktur (manufaktur, logistik, perawatan, layanan)
6. **Keselamatan & Etika**: keselamatan tabrakan, keamanan siber, pengungkapan identitas mesin, dan perlindungan ketergantungan emosional

| Standar | Tingkat | Cakupan | Dampak Praktis |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nasional | Platform pengujian simulasi | Menstandardisasi validasi virtual sebelum penerapan fisik |
| **Seri `GB/T 48317`** | Nasional | Persyaratan umum humanoid, persepsi, perencanaan, kendali gerak, dan manipulasi | Garis dasar teknis tingkat sistem bersama |
| **`SJ/T 12353`** | Industri | Pembangunan lokasi pelatihan fisik | Menstandardisasi tata letak fasilitas pengumpulan data (mis., Shanghai) |
| **`SJ/T 12354`** | Industri | Manajemen data pelatihan Embodied AI | Mengatur pengumpulan, pembersihan, pelabelan, dan keamanan siklus hidup |
| **`SJ/T 12355`** | Industri | **Pemeringkatan kecerdasan (`L0–L5`)** | Mengevaluasi L0 (prasetel) hingga L5 (otonomi berkembang mandiri) melalui profil radar 4-sumbu (persepsi, keputusan, eksekusi, kolaborasi) |
| **`SJ/T 12356`** | Industri | Sendi penggerak listrik terintegrasi | Mengharmonisasikan antarmuka mekanis/komunikasi, EMC, dan metode uji keselamatan |
| **`SJ/T 12357`** | Industri | Tangan cekatan multi-jari | Mendefinisikan gaya genggaman bersama, antarmuka kendali, umpan balik, dan metrik beban muat |

Referensi resmi: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Platform Referensi Humanoid Sumber Terbuka Tiongkok

| Platform (Org / Kota) | Tipe | Repositori Terbuka Utama | Sorotan Teknis |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Platform terbuka nasional (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manual ukuran penuh, **kendali C++ ringan bebas-ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Platform terbuka nasional | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/dokumen humanoid listrik, **IsaacLab RL + MuJoCo sim-to-sim**, VLA lintas-perwujudan `XR-1`, tolok ukur **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Tumpukan sumber terbuka komersial | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM lengkap, STEP/CAD, SOP perakitan, middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), korpus trajektori `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Standar perangkat keras riset de facto | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Platform G1/H1/R1 berbiaya rendah dipadukan dengan CycloneDDS SDK dan pipeline pelatihan MuJoCo/IsaacLab |

---

## 3. Standar Keselamatan, Etika & Interoperabilitas Global

### 3.1 Mengapa `STO` Tradisional Tidak Memadai untuk Humanoid
Pada lengan industri yang stabil secara statis atau AMR beroda, pemutusan torsi motor melalui **`STO (Safe Torque Off)`** menghentikan mesin dengan aman. Pada **humanoid stabil dinamis** seberat 40–90 kg, penghilangan torsi secara mendadak menyebabkan keruntuhan tak terkendali dan bahaya benturan kinetik. Oleh karena itu, standar baru seperti **`ISO 25785-1`** menekankan **Peredaman Aktif Aman (Safe Active Damping)**, transisi berlutut/parkir terkendali, **jarak pemisahan zona jatuh**, enkoder ganda, dan rem mekanis fail-safe.

| Standar / Kerangka Kerja | Badan / Wilayah | Status | Fokus Utama |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Bagian 1 & 2) | ISO/TC 299 (Global) | Diterbitkan (2025) | Prinsip keselamatan aplikasi, menyerap batas cobot `ISO/TS 15066`, menambahkan persyaratan keamanan siber |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Draf (CD) | Robot bergerak industri stabil dinamis (stabilitas aktif, zona jatuh, bahaya keruntuhan) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Diterbitkan | Control PL, keselamatan fungsional (SIL), dan keamanan siber robot |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (AS) | Diterbitkan | Keselamatan robot industri AS serta keselamatan kelistrikan/baterai/fungsional AMR komersial |
| **Machinery Regulation `(EU) 2023/1230` & EU AI Act** | Uni Eropa | Wajib Jan 2027 | Penilaian kesesuaian wajib untuk fungsi keselamatan AI dan keamanan siber |
| **Seri `IEEE 1872 / 1872.1` & `7000`** | IEEE SA (Global) | Diterbitkan | Ontologi representasi tugas robot dan desain sistem yang selaras secara etis |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapura) | Diterbitkan | Interoperabilitas armada multi-vendor (pintu, lift, lalu lintas, pengisian daya) |

---

## 4. Tumpukan Teknis Inti Humanoid 7-Lapis

| Lapisan | Tanggung Jawab | Standar / Teknologi Utama | Contoh Sumber Terbuka di Atlas Ini |
| :---: | :--- | :--- | :--- |
| **L1. Aktuator & Mekanis** | Densitas torsi, kemampuan gerak balik (backdrivability), antarmuka | QDD, harmonic drive, sekrup rol planet, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Fieldbus Waktu Nyata & Daya** | Loop kendali sendi deterministik 1 kHz+ | **EtherCAT** (seluruh tubuh), **CAN-FD** (`ISO 11898-1`, tangan/simpul), bus 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Format Kinematika & Fisika** | Deskripsi simulasi & kembaran digital | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware Runtime** | Pengiriman pesan antar-simpul & abstraksi perangkat keras | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ bebas-ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomosi & WBC** | Keseimbangan, pemulihan benturan, pelacakan gerak | ZMP, Convex MPC + QP WBC, RL paralel sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Instruksi visi-bahasa menjadi aksi kontinu | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Format Pencatatan & Dataset** | Perekaman multimodal & pelatihan lintas-perwujudan | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
