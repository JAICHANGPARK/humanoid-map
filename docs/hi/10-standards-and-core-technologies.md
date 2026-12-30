# 10. ह्यूमनॉइड सामान्य मानक, चीन के ओपन-सोर्स प्लेटफॉर्म और मुख्य प्रौद्योगिकी स्टैक

> `as_of_date`: `2026-12-30`
> संबद्ध डेटासेट: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

यह रिपोर्ट (1) चीन के 2026 के राष्ट्रीय और उद्योग ह्यूमनॉइड मानकों (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) चीन के प्रमुख ओपन-सोर्स ह्यूमनॉइड संदर्भ प्लेटफॉर्म (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) अंतर्राष्ट्रीय सुरक्षा और अंतर-संचालनीयता मानकों (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), और (4) हार्डवेयर एक्चुएटर्स से लेकर फिजिकल AI तक **7-स्तरीय ह्यूमनॉइड सामान्य प्रौद्योगिकी स्टैक** को समेकित करती है।

---

## 1. चीन के ह्यूमनॉइड सामान्य मानक (`MIIT/TC8` · `HEIS 2026`)

Ministry of Industry and Information Technology (MIIT), SAMR/SAC, और **ह्यूमनॉइड रोबोट और एम्बॉडीड इंटेलिजेंस मानकीकरण तकनीकी समिति (`MIIT/TC8`)** के नेतृत्व में, चीन दुनिया का पहला फुल-स्टैक राष्ट्रीय ह्यूमनॉइड मानक कार्यक्रम लागू कर रहा है। **`HEIS 2026`** ढांचा छह स्तंभों में **2028 तक 100+ प्रमुख मानकों** का लक्ष्य रखता है:

1. **मूलभूत सामान्यता**: शब्दावली, अद्वितीय डिजिटल पहचानकर्ता और कोडिंग नियम
2. **मस्तिष्क-सदृश और बुद्धिमान कंप्यूटिंग**: सेरेब्रम/सेरेबेलम AI आर्किटेक्चर, प्रशिक्षण पाइपलाइन और डेटा जीवनचक्र
3. **अंग और घटक**: एकीकृत इलेक्ट्रिक जॉइंट्स, निपुण हाथ (dexterous hands), संरचनात्मक मॉड्यूल और इंटरफ़ेस
4. **पूर्ण मशीनें और प्रणालियाँ**: एकीकरण प्रोटोकॉल, पर्यावरणीय अनुकूलनशीलता और सिमुलेशन/फील्ड मूल्यांकन
5. **अनुप्रयोग परिदृश्य**: संरचित और अर्ध-संरचित परिनियोजन नियम (विनिर्माण, लॉजिस्टिक्स, देखभाल, सेवा)
6. **सुरक्षा और नैतिकता**: टकराव सुरक्षा, साइबर सुरक्षा, मशीन पहचान प्रकटीकरण और भावनात्मक निर्भरता सुरक्षा उपाय

| मानक | स्तर | दायरा | व्यावहारिक प्रभाव |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | राष्ट्रीय | सिमुलेशन परीक्षण प्लेटफॉर्म | भौतिक परिनियोजन से पहले वर्चुअल सत्यापन का मानकीकरण करता है |
| **`GB/T 48317` श्रृंखला** | राष्ट्रीय | ह्यूमनॉइड सामान्य, बोध, नियोजन, गति नियंत्रण और हेरफेर (manipulation) आवश्यकताएं | साझा सिस्टम-स्तरीय तकनीकी आधाररेखा |
| **`SJ/T 12353`** | उद्योग | भौतिक प्रशिक्षण स्थल निर्माण | डेटा-संग्रह सुविधा लेआउट (जैसे, Shanghai) का मानकीकरण करता है |
| **`SJ/T 12354`** | उद्योग | एम्बॉडीड AI प्रशिक्षण डेटा प्रबंधन | संग्रह, सफाई, लेबलिंग और जीवनचक्र सुरक्षा को नियंत्रित करता है |
| **`SJ/T 12355`** | उद्योग | **बुद्धिमत्ता ग्रेडिंग (`L0–L5`)** | 4-अक्षीय रडार प्रोफ़ाइल (बोध, निर्णय, निष्पादन, सहयोग) के माध्यम से L0 (प्रीसेट) से L5 (स्व-विकसित स्वायत्तता) का मूल्यांकन करता है |
| **`SJ/T 12356`** | उद्योग | एकीकृत इलेक्ट्रिक-ड्राइव जॉइंट्स | यांत्रिक/संचार इंटरफ़ेस, EMC और सुरक्षा परीक्षण विधियों में सामंजस्य स्थापित करता है |
| **`SJ/T 12357`** | उद्योग | बहु-उंगली निपुण हाथ | साझा ग्रिप बल, नियंत्रण इंटरफ़ेस, फीडबैक और पेलोड मेट्रिक्स को परिभाषित करता है |

आधिकारिक संदर्भ: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. चीन के ओपन-सोर्स ह्यूमनॉइड संदर्भ प्लेटफॉर्म

| प्लेटफॉर्म (संगठन / शहर) | प्रकार | प्रमुख ओपन रिपॉजिटरी | तकनीकी मुख्य बिंदु |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | राष्ट्रीय ओपन प्लेटफॉर्म (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | पूर्ण आकार के CAD/मैनुअल, **ROS-मुक्त हल्का C++ नियंत्रण** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | राष्ट्रीय ओपन प्लेटफॉर्म | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | इलेक्ट्रिक ह्यूमनॉइड URDF/दस्तावेज़, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` क्रॉस-एम्बॉडीमेंट VLA, **RoboMIND** बेंचमार्क |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | वाणिज्यिक ओपन-सोर्स स्टैक | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | पूर्ण BOM, STEP/CAD, असेंबली SOPs, **`AimRT`** C++ मिडलवेयर (ROS 2/gRPC/HTTP), `AgiBot World` ट्रैजेक्टरी कॉर्पस |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | वास्तविक अनुसंधान हार्डवेयर मानक | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | कम लागत वाले G1/H1/R1 प्लेटफॉर्म, CycloneDDS SDK और MuJoCo/IsaacLab प्रशिक्षण पाइपलाइनों के साथ |

---

## 3. वैश्विक सुरक्षा, नैतिकता और अंतर-संचालनीयता मानक

### 3.1 ह्यूमनॉइड्स के लिए पारंपरिक `STO` क्यों अपर्याप्त है
स्थैतिक रूप से स्थिर औद्योगिक आर्म्स या पहिएदार AMRs में, **`STO (Safe Torque Off)`** के माध्यम से मोटर टॉर्क को काटने से मशीन सुरक्षित रूप से रुक जाती है। 40–90 kg के **गतिशील रूप से स्थिर ह्यूमनॉइड** में, अचानक टॉर्क हटाने से अनियंत्रित पतन और गतिज प्रभाव का खतरा पैदा होता है। इसलिए **`ISO 25785-1`** जैसे उभरते मानक **सुरक्षित सक्रिय डैम्पिंग (Safe Active Damping)**, नियंत्रित घुटने टेकने/पार्किंग संक्रमण, **फॉल-ज़ोन पृथक्करण दूरी**, दोहरे एनकोडर और फेल-सेफ यांत्रिक ब्रेक पर जोर देते हैं।

| मानक / ढांचा | निकाय / क्षेत्र | स्थिति | मुख्य फोकस |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (वैश्विक) | प्रकाशित (2025) | अनुप्रयोग-सुरक्षा सिद्धांत, `ISO/TS 15066` कोबोट सीमाओं को समाहित करता है, साइबर सुरक्षा आवश्यकताएं जोड़ता है |
| **`ISO 25785-1`** | ISO/TC 299 (वैश्विक) | प्रारूप (CD) | गतिशील रूप से स्थिर औद्योगिक मोबाइल रोबोट (सक्रिय स्थिरता, फॉल ज़ोन, पतन के खतरे) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (वैश्विक) | प्रकाशित | नियंत्रण PL, कार्यात्मक सुरक्षा (SIL) और रोबोट साइबर सुरक्षा |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | प्रकाशित | US औद्योगिक रोबोट सुरक्षा और वाणिज्यिक AMR विद्युत/बैटरी/कार्यात्मक सुरक्षा |
| **Machinery Regulation `(EU) 2023/1230` और EU AI Act** | यूरोपीय संघ | जनवरी 2027 से अनिवार्य | AI सुरक्षा कार्यों और साइबर सुरक्षा के लिए अनिवार्य अनुरूपता मूल्यांकन |
| **`IEEE 1872 / 1872.1` और `7000` श्रृंखला** | IEEE SA (वैश्विक) | प्रकाशित | रोबोट कार्य प्रतिनिधित्व ऑन्टोलॉजी और नैतिक रूप से संरेखित सिस्टम डिज़ाइन |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | प्रकाशित | बहु-विक्रेता फ्लीट अंतर-संचालनीयता (दरवाजे, लिफ्ट, यातायात, चार्जिंग) |

---

## 4. 7-स्तरीय ह्यूमनॉइड मुख्य तकनीकी स्टैक

| स्तर | जिम्मेदारी | प्रमुख मानक / तकनीक | इस एटलस में ओपन-सोर्स उदाहरण |
| :---: | :--- | :--- | :--- |
| **L1. एक्चुएटर्स और मैकेनिकल** | टॉर्क घनत्व, बैकड्राइवेबिलिटी, इंटरफ़ेस | QDD, हार्मोनिक ड्राइव, प्लैनेटरी रोलर स्क्रू, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. रियल-टाइम फील्डबस और पावर** | 1 kHz+ नियतात्मक जॉइंट नियंत्रण लूप | **EtherCAT** (पूर्ण शरीर), **CAN-FD** (`ISO 11898-1`, हाथ/नोड्स), 48–72V बस | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. काइनेमैटिक और भौतिकी प्रारूप** | सिमुलेशन और डिजिटल ट्विन विवरण | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. रनटाइम मिडलवेयर** | इंटर-नोड मैसेजिंग और हार्डवेयर एब्स्ट्रैक्शन | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-मुक्त C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. लोकोमोशन और WBC** | संतुलन, प्रभाव पुनर्प्राप्ति, गति ट्रैकिंग | ZMP, Convex MPC + QP WBC, समानांतर RL sim-to-real, टेलीऑप/रीटारगेटिंग | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. फिजिकल AI / VLA** | विजन-लैंग्वेज निर्देशों से निरंतर क्रियाएं | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. लॉगिंग और डेटासेट प्रारूप** | मल्टीमॉडल रिकॉर्डिंग और क्रॉस-एम्बॉडीमेंट प्रशिक्षण | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
