# 09. चीन ह्यूमनॉइड रोबोटिक्स पारिस्थितिकी तंत्र: गहन विश्लेषण

> **स्नैपशॉट (`as_of_date`)**: `2026-12-30`  
> **प्राथमिक डेटा**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. कार्यकारी सारांश: अनुसंधान, BOM और बड़े पैमाने पर उत्पादन त्रयी

इस एटलस में ट्रैक किए गए सभी 92 देशों में, **चीन (`CN`)** और **संयुक्त राज्य अमेरिका (`US`)** एक स्पष्ट वैश्विक द्वैध (`Tier 1 Leader`) बनाते हैं। चीन **ट्रैक किए गए रोबोट प्लेटफ़ॉर्म (49), घरेलू आपूर्ति-श्रृंखला कंपनियों (29), मैप किए गए संस्थानों (107), और ह्यूमनॉइड/लोकोमोशन/मैनिपुलेशन शोध पत्रों की मात्रा** में विश्व स्तर पर अग्रणी है। संयुक्त राज्य अमेरिका **ट्रैक की गई पूंजी ($10.10B बनाम $7.30B)**, **VLA फाउंडेशन-मॉडल शोध पत्रों (30,669 बनाम 26,566)**, और **ओपन-सोर्स रिपॉजिटरी (114 बनाम 88)** में अग्रणी है।

| मुख्य मीट्रिक (2020 से 2026) | चीन (CN) | अमेरिका (US) | कोरिया (KR) | जापान (JP) | जर्मनी (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| ह्यूमनॉइड शोध पत्र | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| लोकोमोशन शोध पत्र | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| मैनिपुलेशन शोध पत्र | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA और embodied AI शोध पत्र | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| मैप किए गए विश्वविद्यालय और प्रयोगशालाएँ | **107** | 103 | 13 | 31 | 21 |
| ट्रैक किए गए रोबोट प्लेटफ़ॉर्म | **49** | 32 | 15 | 14 | 5 |
| ट्रैक किए गए OEM और डेवलपर | **33** | 26 | 13 | 14 | 5 |
| मुख्य BOM आपूर्ति-श्रृंखला कंपनियाँ | **29** | 13 | 11 | 9 | 9 |
| ओपन-सोर्स रिपॉजिटरी | 88 | **114** | 5 | 4 | 7 |
| नीतियाँ और मानक | **9** | 7 | 5 | 3 | 2 |
| ट्रैक किए गए फंडिंग राउंड | **34** | 29 | 8 | 4 | 4 |
| ट्रैक की गई फंडिंग (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. चीन के 49 प्लेटफ़ॉर्म में से 88% चार क्षेत्रीय क्लस्टरों में केंद्रित हैं

![चार क्षेत्रीय क्लस्टर चीन के 49 ट्रैक किए गए ह्यूमनॉइड प्लेटफ़ॉर्म में से 88% का प्रतिनिधित्व करते हैं](visuals/03_china_four_cluster_architecture.png)
*स्रोत: Global Humanoid Atlas रिपॉजिटरी (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), 2026-12-30 तक।*

| क्लस्टर | प्लेटफ़ॉर्म | भूमिका | प्रमुख केंद्र और सार्वजनिक अवसंरचना | प्रमुख OEM और आपूर्तिकर्ता |
| :--- | ---: | :--- | :--- | :--- |
| **शेन्ज़ेन** (Nanshan) | 15 | बड़े पैमाने पर उत्पादन और BOM घाटी | $1.4B AI और रोबोटिक्स फंड, Shenzhen Embodied AI Plan (2025 से 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **बीजिंग** (E-Town & Haidian) | 11 | मानक और विश्वविद्यालय स्पिनआउट | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon और World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **हांगझोउ** (Zhejiang) | 9 | बाज़ार-नेतृत्व वाला लागत विघटन | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **शंघाई** (Zhangjiang) | 8 | विषम प्रशिक्षण डेटा और VLA | OpenLoong/Qinglong, 5,000 m² विषम प्रशिक्षण स्थल (~100 रोबोट), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 से GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **उभरते हब** | 6 | EV क्रॉसओवर और रिड्यूसर | USTC (Hefei), HIT (Harbin), Anhui EV योजना | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. शीर्ष 15 चीनी विश्वविद्यालय और प्रयोगशालाएँ (OpenAlex 2020 से 2026)

| रैंक | संस्थान (OpenAlex ID) | शहर | ह्यूमनॉइड | लोकोमोशन | मैनिपुलेशन | VLA | उद्धरण |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Beijing | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Beijing | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Beijing | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Beijing | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Beijing | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Beijing | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Beijing | 264 | 129 | 864 | 869 | 983,676 |

## 4. प्लेटफ़ॉर्म श्रेणियाँ और EV OEM क्रॉसओवर (49 चीनी प्लेटफ़ॉर्म)

- **चरण मिश्रण**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2। फॉर्म फैक्टर: 38 द्विपाद, 7 पहिएदार, 4 क्वाड्रुपेड।
- **Tier 1 मात्रा और मूल्य विघटनकर्ता**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, NIO/BYD/Zeekr/Geely/Audi-FAW में परिनियोजित)।
- **Tier 2 embodied AI स्टार्टअप्स**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**।
- **Tier 3 EV OEM क्रॉसओवर**: **XPeng IRON** (76 DOF, $6.3B मूल्यांकन पर $900M स्पिन-आउट), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**।
- **Tier 4 राज्य ओपन संदर्भ प्लेटफ़ॉर्म**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg पेलोड, ओपन सोर्स)।

## 5. ऊर्ध्वाधर BOM आपूर्ति श्रृंखला और लागत में गिरावट (29 चीनी आपूर्तिकर्ता)

![एक्चुएटर और कुशल हाथ ह्यूमनॉइड हार्डवेयर BOM का 73% हिस्सा हैं](visuals/01_humanoid_bom_cutaway.png)
*स्रोत: Global Humanoid Atlas आपूर्ति-श्रृंखला संश्लेषण (`data/supply_chain.json`, वैश्विक स्तर पर 91 में से 29 चीनी आपूर्तिकर्ता)।*

चीन प्रत्येक BOM परत में Tier 1 और Tier 2 घरेलू अग्रणी कंपनियाँ बनाए रखता है: हार्मोनिक और RV रिड्यूसर (**Leaderdrive**, **Shuanghuan**, **Laifual**), प्लेनेटरी रोलर स्क्रू और रैखिक एक्चुएटर (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), कोरलेस/फ्रेमलेस मोटर (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), कुशल हाथ (**Inspire Robots**, **BrainCo**, **Linkerbot**), स्पर्श और F/T सेंसर (**PaXini**, **Keli**), 3D LiDAR और विज़न (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), रोबोटिक्स सिलिकॉन (**D-Robotics**, **Black Sesame**), तथा बैटरियाँ (**CATL**, **EVE Energy**)।

## 6. प्रमुख चीनी ओपन-सोर्स embodied AI रिपॉजिटरी (88 ट्रैक की गईं)

वास्तविक हार्डवेयर और प्रयोगशालाओं से सीधे जुड़ी प्रमुख रिपॉजिटरी में [`taichi`](https://github.com/taichi-dev/taichi) (28.5k स्टार्स), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k), और [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k) शामिल हैं।

## 7. पूंजी संरचना, 2028 राष्ट्रीय मानक और भू-राजनीति

- **राज्य मार्गदर्शन निधियाँ (~$2.94B, ट्रैक किए गए $7.30B का 40%)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M)।
- **निजी मेगा राउंड और IPO**: XPeng IRON ($900M / $6.3B मूल्यांकन), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), साथ ही **UBTECH** (9880), **RoboSense** (2498) और **Dobot** (2432) के लिए HKEX IPO।
- **मानक और नियंत्रण**: MIIT 2023 दिशानिर्देशों ने **2026 से 2028 मानक प्रणाली (SAC/TC591 के तहत 100+ राष्ट्रीय मानक)** का मार्ग प्रशस्त किया, जिसमें मॉड्यूलरिटी, सुरक्षा, मशीन पहचान प्रकटीकरण और भावना-मोड बंद स्विच शामिल हैं, साथ ही पैर वाले लोकोमोशन हार्डवेयर पर लक्षित 2026 निर्यात नियंत्रण भी शामिल हैं।

## 8. स्रोत और लाइसेंस

डेटा रिपॉजिटरी JSONs (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/), और GitHub सार्वजनिक रिपॉजिटरी मेटाडेटा से प्राप्त किया गया है। श्रेय शर्तों के लिए `.licenses/` नोटिस देखें।
