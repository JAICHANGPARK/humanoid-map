# 07. Taksonomiya ng Robotics, Humanoid at Cheetaroid at Estratehiya sa Glosaryo sa 30 Wika

> Nakabalangkas na datos: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 pangunahing termino), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 locale x 35+ pangunahing key)

## 1. Taksonomiya ng Anyo ng Robotics

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Pang-industriya / Cobot"]
  R --> MOB["Mobile / AMR / Mobile Manipulator"]
  R --> LEG["May Binti at Bio-inspired"]
  R --> WEAR["Exoskeleton / Soft Robot"]

  LEG --> HUM["Humanoid na Robot"]
  LEG --> QUAD["Quadruped na Robot"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Bipedal na Humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["May Gulong na Humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Centaur na Robot (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Mabilis na quadruped na hango sa cheetah:\nAngkang Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Mga Pangunahing Terminong Madalas Pagkamalan

| Termino | Pamantayang ISO? | Pangunahing Kahulugan | Mga Kinatawang Halimbawa |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mekanismong may actuator na may kakayahang gumalaw o magmanipula nang awtonomo sa pisikal na mundo | Sumasaklaw sa lahat ng kategorya ng robot |
| **Robotics** | `ISO 8373:2021` | Agham, inhinyeriya, at industriya na pinagsasama ang mechanics, electronics, control, at AI | Buong larangan ng akademya at industriya |
| **Embodied AI** | Hindi pamantayan (pananaliksik/patakaran) | AI na natututo sa pamamagitan ng pisikal na pakikipag-ugnayan sa kapaligiran gamit ang katawan (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Hindi pamantayan (industriya) | Mga world model at robot foundation AI na sumasaklaw sa mga pisikal na batas at dynamics | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot na may **hugis na parang tao** (ulo, katawan, dalawang braso, mga binti o gulong) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Hindi pamantayan (karaniwang gamit) | Subclass ng humanoid na idinisenyo upang malapit na kahawig ng balat, ekspresyon, at anyo ng tao | Ameca, Clone Alpha, Sara |
| **Gynoid** | Hindi pamantayan (karaniwang gamit) | Android na may pambabaeng anyo ng tao | Mga panlipunan/pang-eksibisyong android |
| **Wheeled Humanoid** | Hindi pamantayan (industriya) | Itaas na katawan ng humanoid na ipinares sa omnidirectional na base na may gulong para sa agarang ROI sa pabrika | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | Robot na may apat na binti na dynamic na naglalakad | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Hindi pamantayan (rehiyonal/angkang termino)** | Tingnan ang nakalaang seksyon sa ibaba | Sogang Cheetaroid, angkang MIT Cheetah |

## 3. Bakit Mahalaga ang "Cheetaroid" sa isang Mapa ng Humanoid

1. **Tumpak na pinagmulan ng termino**:
   - Ang **Cheetaroid** ay pinakakilala sa South Korea bilang pangalan ng isang proyektong robot na quadruped na mabilis at bio-inspired para sa pagtugon sa sakuna na pinamumunuan ng **pangkat ni Prof. Kyoungchul Kong sa Sogang University**.
   - Sa mga popular na talakayan, ginagamit din ito nang impormal upang pangkatin ang angkan ng mga mabilis na quadruped na hango sa cheetah kabilang ang **MIT Cheetah** (Prof. Sangbae Kim) at **KAIST Hound** (Prof. Hae-Won Park). Dahil ito ay **hindi isang pamantayang termino ng ISO**, minamarkahan ito ng web UI bilang isang rehiyonal/angkang termino at iniuugnay ito sa pangunahing klase nito (`Quadruped Robot`).
2. **Teknolohikal na pinagmulan ng mga modernong electric humanoid**:
   - Ang mga actuator na **Quasi-Direct Drive (QDD)** at **Convex MPC** na pinasimulan ng angkang MIT Cheetah, kasama ang mga malawakang parallel na pipeline ng **RL Sim-to-Real** mula sa ETH ANYmal at KAIST Hound, ay direktang nagbigay-daan sa mabilis na pag-usbong ng mga modernong electric bipedal humanoid tulad ng Unitree H1/G1, Berkeley Humanoid, at Digit.
   - Alinsunod dito, nilalagyan ng tag ng `data/robots.json` ang mga kinatawang quadruped platform ng `form_factor: "quadruped_cheetahroid"` upang maihiwalay ng mga user ang pag-toggle sa mga ito sa mapa.

## 4. Mga Alituntunin sa Lokalisasyon sa 30 Wika

- **Katutubong salin + orihinal na akronim**: Ang mga pandaigdigang akronim tulad ng `VLA`, `QDD`, `Sim2Real`, at `WBC` ay ipinapakita gamit ang katutubong teksto kasama ang `(VLA)` upang mabilis na mabasa ng kapwa mga developer at pangkalahatang mambabasa (halimbawa, Korean `비전-언어-행동 모델 (VLA)`, Arabic `نموذج الرؤية واللغة والفعل (VLA)`).
- **Panatilihin ang mga tala ng rehiyonal na konteksto**: Ang mga konseptong partikular sa kultura tulad ng `具身智能 (Embodied AI)` ng China at `치타로이드 (Cheetaroid)` ng Korea ay nagpapanatili ng `regional_note` sa lahat ng naka-localize na view ng UI.
- **Pagpapatunay sa RTL**: Ang mga view ng Arabic (`ar`), Hebrew (`he`), at Persian (`fa`) ay gumagamit ng `<bdi>` o CSS `unicode-bidi: isolate` upang hindi masira ng mga pinaghalong akronim (`(VLA)`, `(QDD)`) at numero ang bidirectional na layout.
