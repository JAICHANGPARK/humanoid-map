# 10. Piawaian Umum Humanoid, Platform Sumber Terbuka China & Tindanan Teknologi Teras

> `as_of_date`: `2026-12-30`
> Set data terpaut: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Laporan ini menyatukan (1) piawaian humanoid kebangsaan dan industri China 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) platform rujukan humanoid sumber terbuka utama China (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) piawaian keselamatan dan kebolehoperasian antarabangsa (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), dan (4) **tindanan teknologi umum humanoid 7 lapisan** daripada penggerak perkakasan hingga Physical AI.

---

## 1. Piawaian Umum Humanoid China (`MIIT/TC8` · `HEIS 2026`)

Diterajui oleh Kementerian Industri dan Teknologi Maklumat (MIIT), SAMR/SAC, dan **Jawatankuasa Teknikal Penyeragaman Robot Humanoid dan Kecerdasan Terjelma (`MIIT/TC8`)**, China sedang melaksanakan program piawaian humanoid kebangsaan tindanan penuh pertama di dunia. Rangka kerja **`HEIS 2026`** menyasarkan **100+ piawaian utama menjelang 2028** merentasi enam tonggak:

1. **Kesamaan Asas**: istilah, pengecam digital unik, dan peraturan pengekodan
2. **Pengkomputeran Pintar & Menyerupai Otak**: seni bina AI serebrum/serebelum, saluran paip latihan, dan kitaran hayat data
3. **Anggota & Komponen**: sendi elektrik bersepadu, tangan tangkas, modul struktur, dan antara muka
4. **Mesin & Sistem Lengkap**: protokol penyepaduan, kebolehsuaian persekitaran, dan penilaian simulasi/lapangan
5. **Senario Aplikasi**: peraturan penempatan berstruktur dan separa berstruktur (pembuatan, logistik, penjagaan, perkhidmatan)
6. **Keselamatan & Etika**: keselamatan perlanggaran, keselamatan siber, pendedahan identiti mesin, dan perlindungan kebergantungan emosi

| Piawaian | Peringkat | Skop | Impak Praktikal |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Kebangsaan | Platform ujian simulasi | Menyeragamkan pengesahan maya sebelum penempatan fizikal |
| **Siri `GB/T 48317`** | Kebangsaan | Keperluan umum humanoid, persepsi, perancangan, kawalan gerakan, dan manipulasi | Garis dasar teknikal peringkat sistem yang dikongsi |
| **`SJ/T 12353`** | Industri | Pembinaan tapak latihan fizikal | Menyeragamkan susun atur fasiliti pengumpulan data (cth., Shanghai) |
| **`SJ/T 12354`** | Industri | Pengurusan data latihan Embodied AI | Mengawal selia pengumpulan, pembersihan, pelabelan, dan keselamatan kitaran hayat |
| **`SJ/T 12355`** | Industri | **Penggredan kecerdasan (`L0–L5`)** | Menilai L0 (pratetap) hingga L5 (autonomi berkembang kendiri) melalui profil radar 4 paksi (persepsi, keputusan, pelaksanaan, kerjasama) |
| **`SJ/T 12356`** | Industri | Sendi pacuan elektrik bersepadu | Menyelaraskan antara muka mekanikal/komunikasi, EMC, dan kaedah ujian keselamatan |
| **`SJ/T 12357`** | Industri | Tangan tangkas berbilang jari | Mentakrifkan metrik daya cengkaman, antara muka kawalan, maklum balas, dan muatan yang dikongsi |

Rujukan rasmi: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Platform Rujukan Humanoid Sumber Terbuka China

| Platform (Org / Bandar) | Jenis | Repositori Terbuka Utama | Sorotan Teknikal |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Platform terbuka kebangsaan (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manual bersaiz penuh, **kawalan C++ ringan tanpa ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Platform terbuka kebangsaan | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/dokumen humanoid elektrik, **IsaacLab RL + MuJoCo sim-to-sim**, VLA rentas penjelmaan `XR-1`, penanda aras **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Tindanan sumber terbuka komersial | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM penuh, STEP/CAD, SOP pemasangan, perisian tengah C++ **`AimRT`** (ROS 2/gRPC/HTTP), korpus trajektori `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Piawaian perkakasan penyelidikan de facto | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Platform G1/H1/R1 kos rendah dipadankan dengan SDK CycloneDDS dan saluran paip latihan MuJoCo/IsaacLab |

---

## 3. Piawaian Keselamatan, Etika & Kebolehoperasian Global

### 3.1 Mengapa `STO` Tradisional Tidak Memadai untuk Humanoid
Dalam lengan industri yang stabil secara statik atau AMR beroda, pemotongan tork motor melalui **`STO (Safe Torque Off)`** menghentikan mesin dengan selamat. Dalam **humanoid stabil secara dinamik** seberat 40–90 kg, penyingkiran tork secara mendadak menyebabkan keruntuhan tidak terkawal dan bahaya impak kinetik. Oleh itu, piawaian baharu seperti **`ISO 25785-1`** menekankan **Redaman Aktif Selamat**, peralihan melutut/parkir terkawal, **jarak pemisahan zon jatuh**, pengekod berganda, dan brek mekanikal selamat gagal.

| Piawaian / Rangka Kerja | Badan / Wilayah | Status | Fokus Utama |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Bahagian 1 & 2) | ISO/TC 299 (Global) | Diterbitkan (2025) | Prinsip keselamatan aplikasi, menyerap had cobot `ISO/TS 15066`, menambah keperluan keselamatan siber |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Draf (CD) | Robot mudah alih industri stabil secara dinamik (kestabilan aktif, zon jatuh, bahaya keruntuhan) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Diterbitkan | PL kawalan, keselamatan berfungsi (SIL), dan keselamatan siber robot |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (AS) | Diterbitkan | Keselamatan robot industri AS dan keselamatan elektrik/bateri/berfungsi AMR komersial |
| **Peraturan Mesin `(EU) 2023/1230` & EU AI Act** | Kesatuan Eropah | Wajib Jan 2027 | Penilaian pematuhan wajib untuk fungsi keselamatan AI dan keselamatan siber |
| **Siri `IEEE 1872 / 1872.1` & `7000`** | IEEE SA (Global) | Diterbitkan | Ontologi perwakilan tugas robot dan reka bentuk sistem sejajar etika |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapura) | Diterbitkan | Kebolehoperasian armada berbilang vendor (pintu, lif, trafik, pengecasan) |

---

## 4. Tindanan Teknikal Teras Humanoid 7 Lapisan

| Lapisan | Tanggungjawab | Piawaian / Teknologi Utama | Contoh Sumber Terbuka dalam Atlas Ini |
| :---: | :--- | :--- | :--- |
| **L1. Penggerak & Mekanikal** | Ketumpatan tork, kebolehpacuan balik, antara muka | QDD, pacuan harmonik, skru penggelek planet, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Bas Medan Masa Nyata & Kuasa** | Gelung kawalan sendi deterministik 1 kHz+ | **EtherCAT** (seluruh badan), **CAN-FD** (`ISO 11898-1`, tangan/nod), bas 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Format Kinematik & Fizik** | Simulasi & penerangan kembar digital | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Perisian Tengah Masa Jalan** | Pemesejan antara nod & peniskalaan perkakasan | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ tanpa ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomosi & WBC** | Keseimbangan, pemulihan impak, penjejakan gerakan | ZMP, Convex MPC + QP WBC, RL selari sim-to-real, teleop/penyasaran semula | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Arahan bahasa-penglihatan kepada tindakan berterusan | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Format Pengelogan & Set Data** | Rakaman multimodal & latihan rentas penjelmaan | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
