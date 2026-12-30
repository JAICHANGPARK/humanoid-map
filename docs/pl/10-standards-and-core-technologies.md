# 10. Wspólne standardy robotów humanoidalnych, chińskie platformy open-source i główny stos technologiczny

> `as_of_date`: `2026-12-30`
> Powiązane zbiory danych: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Niniejszy raport zestawia: (1) chińskie krajowe i branżowe standardy dla robotów humanoidalnych na rok 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) flagowe chińskie referencyjne platformy humanoidalne open-source (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) międzynarodowe normy bezpieczeństwa i interoperacyjności (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) oraz (4) **7-warstwowy wspólny stos technologiczny robotów humanoidalnych** od sprzętowych siłowników po Physical AI.

---

## 1. Chińskie wspólne standardy robotów humanoidalnych (`MIIT/TC8` · `HEIS 2026`)

Pod kierownictwem Ministerstwa Przemysłu i Technologii Informacyjnych (MIIT), SAMR/SAC oraz **Komitetu Technicznego ds. Standaryzacji Robotów Humanoidalnych i Inteligencji Ucieleśnionej (`MIIT/TC8`)** Chiny realizują pierwszy na świecie kompleksowy krajowy program standardów dla robotów humanoidalnych. Ramy **`HEIS 2026`** zakładają opracowanie **ponad 100 kluczowych standardów do 2028 roku** w sześciu filarach:

1. **Podstawy wspólne**: terminologia, unikalne identyfikatory cyfrowe oraz zasady kodowania
2. **Obliczenia inspirowane mózgiem i inteligentne**: architektury AI typu mózg/móżdżek, potoki treningowe oraz cykl życia danych
3. **Kończyny i komponenty**: zintegrowane przeguby elektryczne, dłonie zręcznościowe, moduły strukturalne oraz interfejsy
4. **Kompletne maszyny i systemy**: protokoły integracji, adaptacja do środowiska oraz ewaluacja symulacyjna i terenowa
5. **Scenariusze zastosowań**: reguły wdrożeń w środowiskach ustrukturyzowanych i częściowo ustrukturyzowanych (produkcja, logistyka, opieka, usługi)
6. **Bezpieczeństwo i etyka**: bezpieczeństwo kolizyjne, cyberbezpieczeństwo, ujawnianie tożsamości maszyny oraz zabezpieczenia przed uzależnieniem emocjonalnym

| Standard | Poziom | Zakres | Praktyczny wpływ |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Krajowy | Platformy testów symulacyjnych | Standaryzuje wirtualną walidację przed wdrożeniem fizycznym |
| Seria **`GB/T 48317`** | Krajowy | Ogólne wymagania dla humanoidów oraz wymagania w zakresie percepcji, planowania, sterowania ruchem i manipulacji | Wspólny punkt odniesienia na poziomie systemowym |
| **`SJ/T 12353`** | Branżowy | Budowa fizycznych ośrodków treningowych | Standaryzuje układ placówek do zbierania danych (np. Szanghaj) |
| **`SJ/T 12354`** | Branżowy | Zarządzanie danymi treningowymi dla ucieleśnionej AI | Reguluje zbieranie, czyszczenie, etykietowanie i bezpieczeństwo cyklu życia danych |
| **`SJ/T 12355`** | Branżowy | **Klasyfikacja inteligencji (`L0–L5`)** | Ocenia poziomy od L0 (zaprogramowany) do L5 (samorozwijająca się autonomia) za pomocą 4-osiowego profilu radarowego (percepcja, decyzje, wykonanie, współpraca) |
| **`SJ/T 12356`** | Branżowy | Zintegrowane przeguby z napędem elektrycznym | Harmonizuje interfejsy mechaniczne/komunikacyjne, EMC oraz metody testów bezpieczeństwa |
| **`SJ/T 12357`** | Branżowy | Wielopalczaste dłonie zręcznościowe | Definiuje wspólne metryki siły chwytu, interfejsu sterowania, sprzężenia zwrotnego i udźwigu |

Oficjalne źródła: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Chińskie referencyjne platformy humanoidalne open-source

| Platforma (Org. / Miasto) | Typ | Kluczowe repozytoria otwarte | Najważniejsze cechy techniczne |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Krajowa platforma otwarta (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Pełnowymiarowe pliki CAD/instrukcje, **lekkie sterowanie w C++ bez ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), uczenie ze wzmocnieniem (RL) w Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Krajowa platforma otwarta | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Dokumentacja i URDF elektrycznego humanoida, **IsaacLab RL + transfer sim-to-sim w MuJoCo**, model VLA międzyplatformowy `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Komercyjny stos open-source | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Pełny BOM, STEP/CAD, procedury montażowe SOP, oprogramowanie pośredniczące C++ **`AimRT`** (ROS 2/gRPC/HTTP), korpus trajektorii `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Standard sprzętowy de facto dla badań | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Niskokosztowe platformy G1/H1/R1 połączone z CycloneDDS SDK oraz potokami treningowymi MuJoCo/IsaacLab |

---

## 3. Globalne standardy bezpieczeństwa, etyki i interoperacyjności

### 3.1 Dlaczego tradycyjne `STO` nie wystarcza w przypadku robotów humanoidalnych
W statycznie stabilnych ramionach przemysłowych lub kołowych robotach AMR odcięcie momentu obrotowego silnika poprzez **`STO (Safe Torque Off)`** bezpiecznie zatrzymuje maszynę. W przypadku **dynamicznie stabilnego humanoida** o masie 40–90 kg nagłe odjęcie momentu powoduje niekontrolowany upadek oraz zagrożenie uderzeniem kinetycznym. Powstające normy, takie jak **`ISO 25785-1`**, kładą dlatego nacisk na **bezpieczne aktywne tłumienie (Safe Active Damping)**, kontrolowane przejścia do pozycji klęczącej/parkowania, **odległości separacji strefy upadku**, podwójne enkodery oraz niezawodne hamulce mechaniczne (fail-safe).

| Standard / Ramy | Organ / Region | Status | Główny obszar |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (części 1 i 2) | ISO/TC 299 (Globalny) | Opublikowany (2025) | Zasady bezpieczeństwa aplikacji, wchłania limity dla kobotów z `ISO/TS 15066`, dodaje wymagania cyberbezpieczeństwa |
| **`ISO 25785-1`** | ISO/TC 299 (Globalny) | Projekt (CD) | Dynamicznie stabilne przemysłowe roboty mobilne (aktywna stabilność, strefy upadku, zagrożenia przewróceniem) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globalny) | Opublikowany | Poziomy zapewnienia bezpieczeństwa sterowania (PL), bezpieczeństwo funkcjonalne (SIL) i cyberbezpieczeństwo robotów |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (USA) | Opublikowany | Amerykańskie bezpieczeństwo robotów przemysłowych oraz bezpieczeństwo elektryczne, akumulatorowe i funkcjonalne komercyjnych robotów AMR |
| **Rozporządzenie maszynowe `(EU) 2023/1230` i EU AI Act** | Unia Europejska | Obowiązkowe od sty 2027 | Obowiązkowa ocena zgodności dla funkcji bezpieczeństwa opartych na AI oraz cyberbezpieczeństwa |
| **Seria `IEEE 1872 / 1872.1` i `7000`** | IEEE SA (Globalny) | Opublikowany | Ontologie reprezentacji zadań robotów oraz projektowanie systemów zgodne z etyką |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapur) | Opublikowany | Interoperacyjność flot wielu dostawców (drzwi, windy, ruch, ładowanie) |

---

## 4. 7-warstwowy główny stos technologiczny robotów humanoidalnych

| Warstwa | Odpowiedzialność | Kluczowe standardy / technologie | Przykłady open-source w tym atlasie |
| :---: | :--- | :--- | :--- |
| **L1. Siłowniki i mechanika** | Gęstość momentu obrotowego, podatność wsteczna (backdrivability), interfejsy | QDD, przekładnie falowe (harmonic drive), planetarne śruby rolkowe, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Magistrala czasu rzeczywistego i zasilanie** | Deterministyczne pętle sterowania przegubami 1 kHz+ | **EtherCAT** (całe ciało), **CAN-FD** (`ISO 11898-1`, dłonie/węzły), szyna 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Formaty kinematyczne i fizyczne** | Opisy do symulacji i cyfrowych bliźniaków | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Oprogramowanie pośredniczące (Runtime Middleware)** | Komunikacja między węzłami i abstrakcja sprzętu | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ bez ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomocja i sterowanie całym ciałem (WBC)** | Równowaga, odzyskiwanie stabilności po uderzeniu, śledzenie ruchu | ZMP, wypukłe MPC + QP WBC, równoległe RL sim-to-real, teleoperacja/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Przekładanie poleceń wizyjno-językowych na ciągłe akcje | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Rejestrowanie i formaty zbiorów danych** | Zapis multimodalny i trening międzyplatformowy | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
