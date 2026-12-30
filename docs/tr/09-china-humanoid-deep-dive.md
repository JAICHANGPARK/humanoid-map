# 09. Çin İnsansı Robotik Ekosistemi Derinlemesine İncelemesi

> **Anlık görüntü (`as_of_date`)**: `2026-12-30`  
> **Birincil veriler**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Yönetici özeti: araştırma, BOM ve seri üretim üçlüsü

Bu atlasta izlenen 92 ülkenin tamamı genelinde **Çin (`CN`)** ve **Amerika Birleşik Devletleri (`US`)** açık bir küresel ikili tekel (`Tier 1 Leader`) oluşturmaktadır. Çin, **izlenen robot platformları (49), yerel tedarik zinciri firmaları (29), eşlenen kurumlar (107) ve insansı/lokomosyon/manipülasyon makale hacmi** alanlarında dünya lideridir. Amerika Birleşik Devletleri ise **izlenen sermaye ($10.10B vs $7.30B)**, **VLA temel model makaleleri (30,669 vs 26,566)** ve **açık kaynak depolarında (114 vs 88)** lider konumdadır.

| Temel metrik (2020 - 2026) | Çin (CN) | ABD (US) | Kore (KR) | Japonya (JP) | Almanya (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| İnsansı makaleler | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Lokomosyon makaleleri | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipülasyon makaleleri | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA ve embodied AI makaleleri | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Eşlenen üniversiteler ve laboratuvarlar | **107** | 103 | 13 | 31 | 21 |
| İzlenen robot platformları | **49** | 32 | 15 | 14 | 5 |
| İzlenen OEM'ler ve geliştiriciler | **33** | 26 | 13 | 14 | 5 |
| Temel BOM tedarik zinciri firmaları | **29** | 13 | 11 | 9 | 9 |
| Açık kaynak depoları | 88 | **114** | 5 | 4 | 7 |
| Politikalar ve standartlar | **9** | 7 | 5 | 3 | 2 |
| İzlenen finansman turları | **34** | 29 | 8 | 4 | 4 |
| İzlenen finansman (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Çin'in 49 platformunun 88% payını dört bölgesel küme oluşturuyor

![Çin'in izlenen 49 insansı robot platformunun 88% payını dört bölgesel küme oluşturuyor](visuals/03_china_four_cluster_architecture.png)
*Kaynaklar: Global Humanoid Atlas deposu (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), 2026-12-30 itibarıyla.*

| Küme | Platformlar | Rol | Çapalar ve kamu altyapısı | Önemli OEM'ler ve tedarikçiler |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Seri üretim ve BOM vadisi | $1.4B Yapay Zeka ve Robotik Fonu, Shenzhen Embodied AI Planı (2025 - 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pekin** (E-Town ve Haidian) | 11 | Standartlar ve üniversite yan şirketleri | X-Humanoid (Tiangong), $1.4B Pekin Robotik Fonu, Yarı Maraton ve Dünya İnsansı Robot Oyunları | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Pazar odaklı maliyet kırılımı | Zhejiang Üniversitesi, Zhejiang İnsansı Robot Planı (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Şanghay** (Zhangjiang) | 8 | Heterojen eğitim verisi ve VLA | OpenLoong/Qinglong, 5,000 m² heterojen eğitim alanı (~100 robot), Şanghay AI Lab | AgiBot A2/Lingxi, Fourier GR-1 - GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Yükselen merkezler** | 6 | EV geçişleri ve redüktörler | USTC (Hefei), HIT (Harbin), Anhui EV planı | XPeng IRON, GAC GoMate (Guangzhou), MagicLab ve Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. En iyi 15 Çin üniversitesi ve laboratuvarı (OpenAlex 2020 - 2026)

| Sıra | Kurum (OpenAlex ID) | Şehir | İnsansı | Lokomosyon | Manipülasyon | VLA | Atıflar |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pekin | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Şanghay | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pekin | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pekin | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pekin | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pekin | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Şanghay | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pekin | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Şanghay | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pekin | 264 | 129 | 864 | 869 | 983,676 |

## 4. Platform kademeleri ve EV OEM geçişleri (49 Çin platformu)

- **Aşama dağılımı**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Form faktörleri: 38 iki ayaklı, 7 tekerlekli, 4 dört ayaklı.
- **Kademe 1 hacim ve fiyat bozucuları**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880; NIO/BYD/Zeekr/Geely/Audi-FAW fabrikalarında konuşlandırılmış).
- **Kademe 2 somutlaştırılmış yapay zeka (embodied AI) girişimleri**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Kademe 3 EV OEM geçişleri**: **XPeng IRON** (76 DOF, $6.3B değerlemeyle $900M yan şirket yatırımı), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Kademe 4 devlet açık referans platformları**: **Tiangong / Tiangong Ultra** (Pekin X-Humanoid), **Qinglong / OpenLoong** (Şanghay, 40 kg taşıma kapasitesi, açık kaynak).

## 5. Dikey BOM tedarik zinciri ve maliyet düşüşü (29 Çinli tedarikçi)

![Aktüatörler ve hünerli eller insansı robot donanım BOM maliyetinin 73% payını oluşturuyor](visuals/01_humanoid_bom_cutaway.png)
*Kaynaklar: Global Humanoid Atlas tedarik zinciri sentezi (`data/supply_chain.json`, küresel 91 tedarikçi arasında 29 Çinli tedarikçi).*

Çin, her BOM katmanında Kademe 1 ve Kademe 2 yerel şampiyonlarını elinde tutmaktadır: harmonik ve RV redüktörler (**Leaderdrive**, **Shuanghuan**, **Laifual**), planet makaralı vidalar ve doğrusal aktüatörler (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), çekirdeksiz/çerçevesiz motorlar (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), hünerli eller (**Inspire Robots**, **BrainCo**, **Linkerbot**), dokunsal ve kuvvet/tork (F/T) sensörleri (**PaXini**, **Keli**), 3B LiDAR ve görüntüleme (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotik yongaları (**D-Robotics**, **Black Sesame**) ve bataryalar (**CATL**, **EVE Energy**).

## 6. Önde gelen Çin açık kaynaklı embodied AI depoları (88 izlenen)

Doğrudan gerçek donanım ve laboratuvarlarla bağlantılı başlıca depolar arasında [`taichi`](https://github.com/taichi-dev/taichi) (28.5k yıldız), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) ve [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k) yer almaktadır.

## 7. Sermaye yapısı, 2028 ulusal standartları ve jeopolitik

- **Devlet yönlendirme fonları (~$2.94B, izlenen $7.30B tutarının 40% payı)**: Pekin Robotik Fonu ($1.4B), Shenzhen Yapay Zeka ve Robotik Fonu ($1.4B), Şanghay Embodied AI Fonu ($140M).
- **Özel mega turlar ve halka arzlar**: XPeng IRON ($900M / $6.3B değerleme), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M) ile **UBTECH** (9880), **RoboSense** (2498) ve **Dobot** (2432) için HKEX halka arzları.
- **Standartlar ve kontroller**: MIIT 2023 Yol Gösterici Görüşleri, modülerlik, güvenlik, makine kimliği beyanı ve duygu modu kapatma anahtarlarını kapsayan **2026 - 2028 Standart Sistemine (SAC/TC591 altında 100+ ulusal standart)** ve bacaklı lokomosyon donanımlarına yönelik 2026 hedefli ihracat kontrollerine öncülük etmiştir.

## 8. Kaynaklar ve lisanslar

Veriler depo JSON'larından (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) ve GitHub halka açık depo meta verilerinden elde edilmiştir. Atıf koşulları için `.licenses/` bildirimlerine bakın.
