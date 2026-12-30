# 10. İnsansı Robot Ortak Standartları, Çin Açık Kaynak Platformları ve Temel Teknoloji Yığını

> `as_of_date`: `2026-12-30`
> Bağlantılı veri setleri: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Bu rapor; (1) Çin'in 2026 ulusal ve sektörel insansı robot standartlarını (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Çin'in amiral gemisi açık kaynaklı insansı robot referans platformlarını (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) uluslararası güvenlik ve birlikte çalışabilirlik standartlarını (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) ve (4) donanım eyleyicilerinden Fiziksel Yapay Zekaya kadar uzanan **7 katmanlı insansı robot ortak teknoloji yığınını** bir araya getirmektedir.

---

## 1. Çin'in İnsansı Robot Ortak Standartları (`MIIT/TC8` · `HEIS 2026`)

Sanayi ve Bilgi Teknolojileri Bakanlığı (MIIT), SAMR/SAC ve **İnsansı Robot ve Somutlaştırılmış Zeka Standardizasyon Teknik Komitesi (`MIIT/TC8`)** öncülüğünde Çin, dünyanın ilk tam yığın ulusal insansı robot standartları programını yürütmektedir. **`HEIS 2026`** çerçevesi, altı temel sütun genelinde **2028 yılına kadar 100+ temel standardı** hedeflemektedir:

1. **Temel Ortaklıklar**: terminoloji, benzersiz dijital tanımlayıcılar ve kodlama kuralları
2. **Beyin Benzeri ve Akıllı Hesaplama**: serebrum/serebellum yapay zeka mimarileri, eğitim hatları ve veri yaşam döngüsü
3. **Uzuvlar ve Bileşenler**: entegre elektrikli eklemler, maharetli eller, yapısal modüller ve arayüzler
4. **Tam Makineler ve Sistemler**: entegrasyon protokolleri, çevresel uyarlanabilirlik ve simülasyon/saha değerlendirmesi
5. **Uygulama Senaryoları**: yapılandırılmış ve yarı yapılandırılmış konuşlandırma kuralları (üretim, lojistik, bakım, hizmet)
6. **Güvenlik ve Etik**: çarpışma güvenliği, siber güvenlik, makine kimliği bildirimi ve duygusal bağımlılık güvenceleri

| Standart | Düzey | Kapsam | Pratik Etki |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Ulusal | Simülasyon test platformları | Fiziksel konuşlandırma öncesinde sanal doğrulamayı standartlaştırır |
| **`GB/T 48317` serisi** | Ulusal | İnsansı robot genel, algılama, planlama, hareket kontrolü ve manipülasyon gereksinimleri | Ortak sistem düzeyinde teknik temel |
| **`SJ/T 12353`** | Sektörel | Fiziksel eğitim sahası kurulumu | Veri toplama tesisi yerleşimlerini standartlaştırır (ör. Shanghai) |
| **`SJ/T 12354`** | Sektörel | Somutlaştırılmış Yapay Zeka eğitim verisi yönetimi | Toplama, temizleme, etiketleme ve yaşam döngüsü güvenliğini yönetir |
| **`SJ/T 12355`** | Sektörel | **Zeka derecelendirmesi (`L0–L5`)** | 4 eksenli radar profili (algılama, karar, yürütme, iş birliği) ile L0 (ön ayarlı) ile L5 (kendi kendine evrilen otonomi) arasında değerlendirme yapar |
| **`SJ/T 12356`** | Sektörel | Entegre elektrik tahrikli eklemler | Mekanik/iletişim arayüzlerini, EMC ve güvenlik test yöntemlerini uyumlaştırır |
| **`SJ/T 12357`** | Sektörel | Çok parmaklı maharetli eller | Ortak kavrama kuvveti, kontrol arayüzü, geri bildirim ve yük kapasitesi metriklerini tanımlar |

Resmi referanslar: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Çin'in Açık Kaynaklı İnsansı Robot Referans Platformları

| Platform (Kuruluş / Şehir) | Tür | Temel Açık Depolar | Teknik Öne Çıkanlar |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Ulusal açık platform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Tam boyutlu CAD/kılavuzlar, **ROS bağımsız hafif C++ kontrolü** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Ulusal açık platform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Elektrikli insansı robot URDF/belgeleri, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` çapraz somutlaştırma VLA, **RoboMIND** kıyaslaması |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Ticari açık kaynak yığını | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Tam BOM, STEP/CAD, montaj SOP'ları, **`AimRT`** C++ ara katman yazılımı (ROS 2/gRPC/HTTP), `AgiBot World` yörünge derlemi |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Fiili araştırma donanım standardı | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | CycloneDDS SDK ve MuJoCo/IsaacLab eğitim hatlarıyla eşleştirilmiş düşük maliyetli G1/H1/R1 platformları |

---

## 3. Küresel Güvenlik, Etik ve Birlikte Çalışabilirlik Standartları

### 3.1 Geleneksel `STO` İnsansı Robotlar İçin Neden Yetersiz Kalır
Statik olarak kararlı endüstriyel kollarda veya tekerlekli AMR'lerde motor torkunu **`STO (Safe Torque Off)`** ile kesmek makineyi güvenli bir şekilde durdurur. 40–90 kg ağırlığındaki **dinamik olarak kararlı bir insansı robotta** ise ani tork kesintisi kontrolsüz bir çökmeye ve kinetik darbe tehlikesine yol açar. Bu nedenle **`ISO 25785-1`** gibi gelişmekte olan standartlar **Güvenli Aktif Sönümleme**, kontrollü diz çökme/park geçişleri, **düşme bölgesi ayırma mesafeleri**, çift enkoderler ve arızaya karşı güvenli mekanik frenler üzerinde durmaktadır.

| Standart / Çerçeve | Kurum / Bölge | Durum | Temel Odak |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Bölüm 1 ve 2) | ISO/TC 299 (Küresel) | Yayımlandı (2025) | Uygulama güvenliği ilkesi, `ISO/TS 15066` cobot sınırlarını kapsar, siber güvenlik gereksinimleri ekler |
| **`ISO 25785-1`** | ISO/TC 299 (Küresel) | Taslak (CD) | Dinamik olarak kararlı endüstriyel mobil robotlar (aktif kararlılık, düşme bölgeleri, çökme tehlikeleri) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Küresel) | Yayımlandı | Kontrol PL, işlevsel güvenlik (SIL) ve robot siber güvenliği |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (ABD) | Yayımlandı | ABD endüstriyel robot güvenliği ve ticari AMR elektriksel/batarya/işlevsel güvenliği |
| **Makine Yönetmeliği `(EU) 2023/1230` ve AB Yapay Zeka Yasası** | Avrupa Birliği | Ocak 2027'de Zorunlu | Yapay zeka güvenlik işlevleri ve siber güvenlik için zorunlu uygunluk değerlendirmesi |
| **`IEEE 1872 / 1872.1` ve `7000` Serisi** | IEEE SA (Küresel) | Yayımlandı | Robot görev temsili ontolojileri ve etik açıdan uyumlu sistem tasarımı |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapur) | Yayımlandı | Çok satıcılı filo birlikte çalışabilirliği (kapılar, asansörler, trafik, şarj) |

---

## 4. 7 Katmanlı İnsansı Robot Temel Teknoloji Yığını

| Katman | Sorumluluk | Temel Standartlar / Teknoloji | Bu Atlastaki Açık Kaynak Örnekleri |
| :---: | :--- | :--- | :--- |
| **L1. Eyleyiciler ve Mekanik** | Tork yoğunluğu, geri sürülebilirlik, arayüzler | QDD, harmonik tahrik, planet makaralı vida, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Gerçek Zamanlı Saha Veri Yolu ve Güç** | 1 kHz+ deterministik eklem kontrol döngüleri | **EtherCAT** (tam vücut), **CAN-FD** (`ISO 11898-1`, eller/düğümler), 48–72V veri yolu | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematik ve Fizik Biçimleri** | Simülasyon ve dijital ikiz tanımları | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Çalışma Zamanı Ara Katman Yazılımı** | Düğümler arası mesajlaşma ve donanım soyutlama | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS bağımsız C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomosyon ve WBC** | Denge, darbe telafisi, hareket takibi | ZMP, Convex MPC + QP WBC, paralel RL sim-to-real, teleoperasyon/yeniden hedefleme | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Fiziksel Yapay Zeka / VLA** | Görüş-dil talimatlarından sürekli eylemlere | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Günlükleme ve Veri Seti Biçimleri** | Çok modlu kayıt ve çapraz somutlaştırma eğitimi | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
