# 05. Küresel İnsansı Robotik Politikaları, Güvenlik ve Etik Düzenlemeleri ile Standartlar

> Yapılandırılmış veri: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 politika, konsorsiyum ve uluslararası standart)

## 1. Uluslararası Güvenlik Standartları (ISO/TC 299, Cenevre)

| Standart | Durum | Temel Kapsam ve İnsansı Robotlarla İlgisi |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Bölüm 1 ve 2) | **Yayımlandı (2025)** | 2011'den bu yana ilk tam revizyon. Bağımsız robot yerine tüm kurulum hücresini kapsayan **Uygulama Güvenliği İlkesi'ni (Application-Safety Principle)** getirir, işbirlikçi robot kurallarını (`ISO/TS 15066`) bünyesine katar ve robot siber güvenlik gereksinimlerini ekler. ABD uyarlaması: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Taslak (CD)** | **Dinamik olarak dengeli endüstriyel mobil robotlar** (iki ayaklılar, dört ayaklılar, dengeleyen insansı robotlar) için özel bir kural kitabı ile tekerlekli AGV/AMR standartlarındaki boşluğu giderir. Güç kaybında çökme tehlikelerini, izin verilen çarpışma kuvvetlerini ve **Dinamik Bölgeleme'yi (Dynamic Zoning)** tanımlar. |

## 2. Bölgesel Politika Stratejisi Karşılaştırma Matrisi

| Ülke / Bölge | Öncü Politika veya Kurum | Yönetişim Modeli | Temel Özellikler (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Çin (`CN`)** | MIIT Yönergeleri, İnsansı ve Somutlaştırılmış Yapay Zeka (Embodied AI) Standartları | Devlet öncülüğünde seri üretim ve standartlar | 2028'e kadar 100+ ulusal standart hedefi; **etik kurallar (kalıcı makine kimliği etiketlemesi, zorunlu duygu taklidi kapatma anahtarı, duygusal bağımlılık güvenceleri)** ve bacaklı donanım bileşenlerinde ihracat kontrolleri. |
| **Güney Kore (`KR`)** | K-Humanoid Alliance (M.AX), İnsansı Robot Güvenlik Yönergeleri | Kamu-özel sektör konsorsiyumu | MOTIE öncülüğünde 40+ sanayi/akademi/araştırma ortağından (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) oluşan ve **2030'a kadar KRW 1T+ taahhüt eden** koalisyon. 2026'da Kore'nin çitsiz ilk insansı robot işbirliği güvenlik yönergesini hazırlamaktadır. |
| **Amerika Birleşik Devletleri (`US`)** | Pazar odaklı + NSF/DARPA + yurt içine dönüş (reshoring) | Özel VC ve çift kullanımlı (dual-use) | Büyük teknoloji şirketleri ve girişimlerin yönlendirdiği temel model ticarileştirmesi, tedarik zincirinin yurt içine taşınması ve `ANSI/A3 R15.06-2025` benimsenmesi. |
| **Japonya (`JP`)** | Moonshot Goal 3, NEDO | Toplumsal sorun odaklı Ar-Ge | Yaşlanan bir toplumda insan-robot bir arada yaşaması için uzun ufuklu yapay zeka robot Ar-Ge'si (2050 hedefi); hassas redüktörler ve sensörlerdeki temel güçlü yönlerin korunması. |
| **Avrupa Birliği (`EU/BE`)** | Makine Tüzüğü `(EU) 2023/1230`, AB Yapay Zeka Yasası (EU AI Act) | Düzenleyici ve insan odaklı | **Zorunlu uygulama 20 Ocak 2027'de başlar**. Yapay zeka tabanlı güvenlik işlevlerinin ve siber güvenliğin yasal sertifikasyonunu gerektirir; AI Omnibus, Makine Tüzüğü kapsamındaki yüksek riskli somutlaştırılmış yapay zeka uygunluğunu kolaylaştırır. |
| **Almanya (`DE`)** | Robotics Institute Germany (RIG) | Dağıtık ulusal Ar-Ge ağı | TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer ve Max Planck dahil 14 kurumu birleştiren BMBF EUR 20M+ başlangıç fonu. |
| **Birleşik Krallık (`GB`)** | ARIA (Robot Hüneri ve Lokomosyon) | Yüksek riskli, yüksek getirili Ar-Ge | Dokunsal hüner, lokomosyon atılımları ve ticarileştirme merkezleri için odaklı hibeler. |
| **Fransa (`FR`)** | France 2030 / PEPR Robotics | Teknolojik egemenlik | Enerji verimli somutlaştırılmış yapay zeka ve egemen bir Avrupa insansı robot ekosistemi üzerine CNRS, Inria ve CEA merkezli çalışma. |
| **Singapur (`SG`)** | National Robotics Programme (NRP) | Test yatağı ve birlikte çalışabilirlik | `Open-RMF` çoklu robot filo standartlarına, hastane/lojistik kurulumlarına ve MOM iş yeri güvenliği entegrasyonuna liderlik eder. |
| **Hindistan (`IN`)** | MeitY Ulusal Robotik Stratejisi ve IndiaAI | Üretim ve ekosistem büyümesi | BIS standartlarını, düzenleyici test alanlarını (sandbox) ve kamu alımı talebini birleştiren 2030 küresel Physical AI merkezi hedefi. |
| **Suudi Arabistan ve BAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Egemen sermaye ve akıllı şehirler | Büyük ölçekli sermaye (Prosperity7), MBZUAI araştırmaları ve NEOM/akıllı şehir saha test yatakları. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Kamu-özel sektör Ar-Ge | Sanctuary AI gibi ticari insansı robot oyuncularına doğrudan kamu sermayesi yatırımı (BDC, InBC). |
| **Avustralya (`AU`)** | National Robotics Strategy (DISR) | Saha robotiği odağı | İş yeri güvenliği dönüşümünün yanı sıra zorlu ortam madencilik ve tarım robotiği. |
| **Tayvan (`TW`)** | Yarı iletken ve akıllı makine politikası | Küresel bileşen merkezi | Yapay zeka yongaları (TSMC) ile hassas rulmanlar, sensörler ve Foxconn/Delta üretim altyapısı. |

## 3. Jeopolitik ve İhracat Kontrolü Kontrol Noktaları

- **Tedarik zinciri ayrışması**: Çin'in nadir toprak mıknatısları, düşük maliyetli aktüatörler ve bacaklı donanım bileşenleri üzerindeki kontrollerine karşılık ABD ve müttefiklerinin yapay zeka hesaplama gücü, simülasyon araçları ve gelişmiş sensörler üzerindeki güvenlik kontrolleri.
- **Harita kullanımı**: Yüksek düzenlemeli bölgeleri (EU, CN, KR) pazar odaklı bölgelerle (US, NO) karşılaştırmak için `policies.json` dosyasını `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) alanına göre filtreleyin.
