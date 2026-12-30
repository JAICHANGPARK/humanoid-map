# 05. Mga Pandaigdigang Patakaran, Regulasyon sa Kaligtasan at Etika, at mga Pamantayan sa Humanoid Robotics

> Nakabalangkas na datos: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 patakaran, konsorsyum, at pandaigdigang pamantayan)

## 1. Mga Pandaigdigang Pamantayan sa Kaligtasan (ISO/TC 299, Geneva)

| Pamantayan | Katayuan | Pangunahing Saklaw at Kaugnayan sa Humanoid |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parts 1 & 2) | **Inilathala (2025)** | Unang kumpletong rebisyon mula noong 2011. Ipinapakilala ang **Application-Safety Principle** na sumasaklaw sa buong deployment cell sa halip na sa nakahiwalay na robot lamang, isinasama ang mga panuntunan sa collaborative robot (`ISO/TS 15066`), at nagdaragdag ng mga kinakailangan sa cybersecurity ng robot. Pagpapatupad sa US: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Draft (CD)** | Tinutugunan ang puwang sa mga pamantayan ng wheeled AGV/AMR gamit ang isang nakalaang aklat ng panuntunan para sa mga **dynamically stable na industriyal na mobile robot** (mga biped, quadruped, at nagbabalanse na humanoid). Tinutukoy ang mga panganib ng pagbagsak kapag nawalan ng kuryente, pinapayagang puwersa ng banggaan, at **Dynamic Zoning**. |

## 2. Matrix ng Paghahambing ng Rehiyonal na Estratehiya sa Patakaran

| Bansa / Rehiyon | Pangunahing Patakaran o Ahensya | Modelo ng Pamamahala | Mga Pangunahing Katangian (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | Mga Alituntunin ng MIIT, Mga Pamantayan sa Humanoid at Embodied AI | Pinamumunuan ng estado na malawakang produksyon at mga pamantayan | Target na 100+ pambansang pamantayan pagsapit ng 2028; **mga panuntunan sa etika (patuloy na paglalagay ng label ng pagkakakilanlan ng makina, sapilitang switch sa pag-off ng panggagaya ng emosyon, mga pananggalang sa emosyonal na pag-asa)** at mga kontrol sa pag-export sa mga komponent ng hardware na may binti. |
| **South Korea (`KR`)** | K-Humanoid Alliance (M.AX), Mga Alituntunin sa Kaligtasan ng Humanoid | Konsorsyum ng pampubliko-pribado | Koalisyon na pinamumunuan ng MOTIE na may 40+ katuwang mula sa industriya/akademya/pananaliksik (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) na nangangako ng **KRW 1T+ hanggang 2030**. Naghahanda ng unang alituntunin sa kaligtasan ng pakikipagtulungan ng humanoid nang walang bakod sa Korea sa 2026. |
| **United States (`US`)** | Pinamumunuan ng merkado + NSF/DARPA + reshoring | Pribadong VC at dual-use | Komersyalisasyon na pinamumunuan ng malalaking tech at startup ng mga foundation model, reshoring ng supply chain, at pagpapatupad ng `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | R&D para sa hamon sa lipunan | Pangmatagalang R&D sa AI robot (target sa 2050) para sa pakikipamuhay ng tao at robot sa isang tumatandang lipunan, habang pinoprotektahan ang mga pangunahing lakas sa mga precision reducer at sensor. |
| **European Union (`EU/BE`)** | Machinery Regulation `(EU) 2023/1230`, EU AI Act | Pang-regulasyon at nakasentro sa tao | **Magsisimula ang sapilitang pagpapatupad sa Enero 20, 2027**. Nangangailangan ng legal na sertipikasyon ng mga safety function na nakabatay sa AI at cybersecurity; pinapadali ng AI Omnibus ang pagsunod ng high-risk na embodied AI sa ilalim ng Machinery Regulation. |
| **Germany (`DE`)** | Robotics Institute Germany (RIG) | Nakakalat na pambansang network ng R&D | EUR 20M+ na seed funding ng BMBF na pinag-iisa ang 14 na institusyon kabilang ang TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer, at Max Planck. |
| **United Kingdom (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Mataas ang panganib, mataas ang balik na R&D | Mga nakatutok na grant para sa tactile dexterity, mga tagumpay sa locomotion, at mga hub ng komersyalisasyon. |
| **France (`FR`)** | France 2030 / PEPR Robotics | Soberanya sa teknolohiya | Pagsisikap na nakasentro sa CNRS, Inria, at CEA para sa matipid sa enerhiya na embodied AI at isang soberanong European humanoid ecosystem. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testbed at interoperability | Pinamumunuan ang mga pamantayan ng `Open-RMF` para sa multi-robot fleet, mga deployment sa ospital/logistics, at integrasyon sa kaligtasan sa lugar ng trabaho ng MOM. |
| **India (`IN`)** | MeitY National Robotics Strategy at IndiaAI | Pagmamanupaktura at paglago ng ecosystem | Target sa 2030 bilang pandaigdigang hub ng Physical AI na pinagsasama ang mga pamantayan ng BIS, mga regulatory sandbox, at pampublikong pangangailangan sa pagbili. |
| **Saudi Arabia & UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Soberanong kapital at mga smart city | Malakihang kapital (Prosperity7), pananaliksik sa MBZUAI, at mga field testbed sa NEOM/smart-city. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | Pampubliko-pribadong R&D | Direktang pamumuhunan ng pampublikong kapital (BDC, InBC) sa mga komersyal na kumpanya ng humanoid tulad ng Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Pokus sa field robotics | Robotics sa pagmimina at agrikultura sa malulupit na kapaligiran kasama ang paglipat sa kaligtasan sa lugar ng trabaho. |
| **Taiwan (`TW`)** | Patakaran sa semiconductor at smart machinery | Pandaigdigang hub ng komponent | Mga AI chip (TSMC) kasama ang mga precision bearing, sensor, at imprastraktura sa pagmamanupaktura ng Foxconn/Delta. |

## 3. Mga Checkpoint sa Geopolitics at Kontrol sa Pag-export

- **Paghahati ng supply chain**: Ang mga kontrol ng China sa mga rare-earth magnet, murang actuator, at mga komponent ng hardware na may binti laban sa mga kontrol sa seguridad ng US at mga kaalyado sa AI compute, mga tool sa simulation, at mga advanced na sensor.
- **Paggamit sa mapa**: I-filter ang `policies.json` ayon sa `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) upang paghambingin ang mga rehiyong may mataas na regulasyon (EU, CN, KR) sa mga rehiyong pinamumunuan ng merkado (US, NO).
