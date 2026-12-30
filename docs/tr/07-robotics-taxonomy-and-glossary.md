# 07. Robotik, İnsansı Robot ve Cheetaroid Taksonomisi ile 30 Dilli Terimler Sözlüğü Stratejisi

> Yapılandırılmış veri: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 temel terim), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 yerel ayar x 35+ temel anahtar)

## 1. Robotik Form Faktörü Taksonomisi

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Endüstriyel / Cobot"]
  R --> MOB["Mobil / AMR / Mobil Manipülatör"]
  R --> LEG["Bacaklı ve Biyo-esinlenmeli"]
  R --> WEAR["Dış İskelet / Yumuşak Robot"]

  LEG --> HUM["İnsansı Robot"]
  LEG --> QUAD["Dört Ayaklı Robot"]
  LEG --> HEX["Altı Ayaklı (Hexapod)"]

  HUM --> BIP["İki Ayaklı İnsansı (Atlas, Optimus, G1)"]
  HUM --> WHL["Tekerlekli İnsansı (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Centaur Robot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Çitadan esinlenen yüksek hızlı dört ayaklı:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound soyu)"]
```

## 2. Sıkça Karıştırılan Temel Terimler

| Terim | ISO Standardı mı? | Temel Tanım | Temsili Örnekler |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Fiziksel dünyada otonom lokomosyon veya manipülasyon yapabilen tahrikli mekanizma | Tüm robot kategorilerini kapsar |
| **Robotik (Robotics)** | `ISO 8373:2021` | Mekanik, elektronik, kontrol ve yapay zekayı birleştiren bilim, mühendislik ve endüstri | Tüm akademik ve endüstriyel alan |
| **Somutlaştırılmış Yapay Zeka (Embodied AI)** | Standart dışı (araştırma/politika) | Bir gövde aracılığıyla çevreyle fiziksel etkileşim kurarak öğrenen yapay zeka (Çin: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Fiziksel Yapay Zeka (Physical AI)** | Standart dışı (endüstri) | Fiziksel yasaları ve dinamikleri yakalayan dünya modelleri ve robot temel yapay zekası | NVIDIA Cosmos, GR00T |
| **İnsansı Robot (Humanoid)** | `ISO 8373` / `25785-1` | **İnsan benzeri işlevsel morfolojiye** sahip robot (kafa, gövde, çift kol, bacaklar veya tekerlekler) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Standart dışı (yaygın kullanım) | İnsan derisine, yüz ifadelerine ve görünümüne yakından benzeyecek şekilde tasarlanmış insansı robot alt sınıfı | Ameca, Clone Alpha, Sara |
| **Gynoid** | Standart dışı (yaygın kullanım) | Kadın insan görünümüne sahip android | Sosyal/sergi androidleri |
| **Tekerlekli İnsansı (Wheeled Humanoid)** | Standart dışı (endüstri) | Yakın vadeli fabrika yatırım getirisi (ROI) için çok yönlü tekerlekli bir tabanla eşleştirilmiş insansı üst gövde | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Dört Ayaklı (Quadruped)** | `ISO 25785-1` (CD) | Dört bacaklı dinamik yürüyen robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Standart dışı (bölgesel/soy terimi)** | Aşağıdaki özel bölüme bakın | Sogang Cheetaroid, MIT Cheetah soyu |

## 3. "Cheetaroid" Bir İnsansı Robot Haritasında Neden Önemlidir?

1. **Terimin doğru kökeni**:
   - **Cheetaroid**, Güney Kore'de en iyi **Sogang Üniversitesi'nden Prof. Kyoungchul Kong'un ekibi** tarafından yürütülen afet müdahale amaçlı, biyo-esinlenmeli yüksek hızlı dört ayaklı robot projesinin adı olarak bilinmektedir.
   - Popüler tartışmalarda ayrıca **MIT Cheetah** (Prof. Sangbae Kim) ve **KAIST Hound** (Prof. Hae-Won Park) dahil olmak üzere çitadan esinlenen yüksek hızlı dört ayaklı robot soyunu gruplamak için gayri resmi olarak kullanılmaktadır. **Bir ISO standart terimi olmadığı için** web arayüzü bunu bölgesel/soy terimi olarak işaretler ve üst sınıfına (`Quadruped Robot`) bağlar.
2. **Modern elektrikli insansı robotların teknolojik atası**:
   - MIT Cheetah soyunun öncülük ettiği **Yarı Doğrudan Tahrik (QDD)** aktüatörleri ve **Dışbükey MPC (Convex MPC)**, ETH ANYmal ve KAIST Hound'un kitlesel paralel **RL Sim-to-Real** işlem hatlarıyla birleşerek Unitree H1/G1, Berkeley Humanoid ve Digit gibi modern elektrikli iki ayaklı insansı robotların hızlı yükselişini doğrudan mümkün kıldı.
   - Bu doğrultuda, `data/robots.json` kullanıcıların haritada ayrı olarak açıp kapatabilmesi için temsili dört ayaklı platformları `form_factor: "quadruped_cheetahroid"` olarak etiketler.

## 4. 30 Dilli Yerelleştirme Yönergeleri

- **Yerel çeviri + özgün kısaltma**: `VLA`, `QDD`, `Sim2Real` ve `WBC` gibi uluslararası kısaltmalar hem geliştiricilerin hem de genel okuyucuların hızlıca tarayabilmesi için yerel metinle birlikte `(VLA)` şeklinde sunulur (örneğin Korece `비전-언어-행동 모델 (VLA)`, Arapça `نموذج الرؤية واللغة والفعل (VLA)`).
- **Bölgesel bağlam notlarını koruma**: Çin'in `具身智能 (Embodied AI)` ve Kore'nin `치타로이드 (Cheetaroid)` gibi kültüre özgü kavramları yerelleştirilmiş arayüz görünümlerinde bir `regional_note` alanını korur.
- **RTL doğrulaması**: Arapça (`ar`), İbranice (`he`) ve Farsça (`fa`) görünümleri, karışık kısaltmaların (`(VLA)`, `(QDD)`) ve sayıların çift yönlü düzeni bozmaması için `<bdi>` veya CSS `unicode-bidi: isolate` uygular.
