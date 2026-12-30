# 12. Hardware, Onboard Compute & Factory Deployments Deep Dive (2025–2026)

> Snapshot date (`as_of_date`): `2026-12-30`  
> Linked datasets: `data/robots.json` (153), `data/companies.json` (94), `data/supply_chain.json` (94), `data/deployments.json` (22), `data/opensource.json` (310), `data/policies.json` (72)

Between 2025 and 2026, humanoid robotics crossed from lab demonstrations into **onboard AI silicon standardization, vertically integrated BOM supply chains, multi-shift factory deployments, and dual safety/AI regulation**. This report consolidates verified data across all six layers.

---

## 1. Onboard Compute Silicon Landscape (CPU / GPU / AI SoC)

Across **153** tracked robot platforms, **93** have verified onboard compute disclosures and **41** disclose peak AI compute ratings (TOPS or FP4 TFLOPS). Undisclosed models (60) remain explicitly marked `undisclosed`.

| Silicon family | Platforms | Representative chips / modules | CPU & memory | Peak compute | Example robots |
| :--- | ---: | :--- | :--- | :--- | :--- |
| **NVIDIA Jetson / IGX Thor** | 9 | Blackwell T5000 / IGX Thor | 14-core Arm Neoverse-V3AE, 128 GB LPDDR5X | **2,070 FP4 TFLOPS** | 1X NEO / NEO Gamma, Agility Digit 5, Unitree H2, Tiangong / Ultra, MagicBot, TII Humanoid |
| **NVIDIA Jetson Orin** | 32 | AGX Orin 64GB / Orin NX 16GB | 8–12 core Arm Cortex-A78AE (some paired with x86 host) | **67–275 INT8 TOPS** | Unitree G1/H1/Go2/B2, AgiBot A2/X2, UBTECH Walker S1/S2, Fourier GR-2, Galbot G1, Hexagon AEON, ROBOTIS AI Worker, Noetix N2 |
| **NVIDIA RTX / Discrete GPU** | 10 | Dual RTX Embedded / Discrete GPU | Industrial x86 multi-core (dual PC) | Up to 1,500 TOPS (Dobot Atom Max) | Figure 01/02/03, Boston Dynamics Electric Atlas, Apptronik Apollo, Sanctuary Phoenix, Rainbow RB-Y1, Oversonic RoBee |
| **Custom ASIC / NPU** | 6 | Tesla FSD HW4, 3x XPeng Turing, NEURON AI | Custom ARM + neural accelerators | XPeng **2,250 TOPS**, Kepler 100 TOPS | Tesla Optimus, XPeng IRON, NEURA 4NE-1, Kepler K2, Astribot S1, Xiaomi CyberOne |
| **x86 / RT Linux PC** | 29 | Dual Intel Core i7 / Xeon / i3 / Atom | Ubuntu PREEMPT_RT + EtherCAT | CPU real-time loops | PAL TALOS/TIAGo Pro, LimX OLI/TRON 1, Pollen Reachy 2, NASA Valkyrie, SNU TOCABI, HRP-5P |
| **ARM / Embedded SoC** | 7 | Rockchip RK3588, Qualcomm QCS8550, custom RISC | 8-core ARM / embedded | 6–48 TOPS class | Unitree R1, AgiBot X1, Pudu D9, Spot, ToddlerBot, ASIMO, QRIO |

---

## 2. Core Mechanical, Sensing & Battery BOM

1. **Actuators & Precision Reducers (~55% of BOM)**: Planetary roller screws (Tesla Optimus, XPeng IRON, Kepler K2), strain-wave harmonic drives (Harmonic Drive Systems, Leaderdrive, Laifual Drive), and QDD actuators (Unitree, LimX, RobotEra, Booster, Noetix).
2. **Dexterous Hands & Tactile/F/T Sensing (~18%)**: Hand dexterity standardized around `11–22 DoF/hand` (Optimus, 1X NEO, XPeng IRON at 22 DoF; Figure 03 at 16 DoF tactile; Clone Alpha at 27 DoF biomimetic). Six-axis F/T sensors (ATI Industrial Automation/Novanta, Bota Systems) and tactile skin expand across wrists and fingertips.
3. **Battery & Continuous Operation (~17% combined with compute/sensors)**: Typical packs range `0.72–2.5 kWh` for `2–6 hr` runtime (Kepler K2 `2.33 kWh / 8 hr`, Astribot S1 `2.5 kWh / 4–6 hr`, Figure 03 `2.3 kWh / 5 hr`, 1X NEO `842 Wh / 4 hr`), with automated hot-swap stations (UBTECH Walker S2, Tiangong, Hexagon AEON 1-min swap) and early solid-state packs (EngineAI T800, XPeng IRON 2026). Key cell suppliers include CATL, BYD Electronics/FinDreams, Samsung SDI, and EVE Energy.

---

## 3. Pricing Tiers & RaaS Unit Economics

Among **51** robots with disclosed numeric USD pricing:
- **Entry / Education (< \$15k)**: Noetix Bumi/N2 (\$1.4k–\$5.7k), Unitree R1 (\$4.9k–\$5.9k), EngineAI SA01 (~\$5.3k), Berkeley Humanoid BOM (\$5k–\$15k), EngineAI PM01 (\$12k–\$13.2k), Unitree G1 (\$13.5k+).
- **Developer / Home Target (\$15k–\$50k)**: 1X NEO (~\$20k target), Tesla Optimus (\$20k–\$30k target), LimX TRON 1 (\$15k–\$25k), Unitree H2, AgiBot X2.
- **Commercial / Lab (\$50k–\$100k+)**: Fourier GR-2, Galbot G1, Rainbow RB-Y1, ROBOTIS AI Worker, NEURA 4NE-1, Tiangong, Ameca.
- **Enterprise RaaS (undisclosed CapEx)**: Figure 03 at BMW (~\$25/robot-hr commercial model), Agility Digit (GXO/Schaeffler), Apptronik Apollo, Hexagon AEON.

---

## 4. Verified Real-World Deployments (`data/deployments.json`, 22 Sites)

| Customer | Sector | Site | Robot (OEM) | Status | Verified metrics / task |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BMW Group** | Automotive | US Spartanburg | Figure 02/03 (Figure AI) | Commercial | 1,250+ hrs, 90,000+ sheet-metal parts, 30,000+ BMW X3 units supported |
| **BMW Group** | Automotive | DE Leipzig | AEON (Hexagon Robotics) | Active pilot | BMW's first European humanoid pilot (Dec 2025–2026), battery/component logistics |
| **Mercedes-Benz** | Automotive | DE Berlin | Apollo (Apptronik) | Active pilot | Intralogistics kitting and inspection |
| **Hyundai Motor Group** | Automotive | US Savannah (HMGMA) | Atlas Electric (Boston Dynamics) | Training center | \$2.1B robotics CapEx commitment targeting multi-thousand rollout |
| **GXO Logistics** | Logistics | US Flowery Branch | Digit (Agility Robotics) | Commercial | 100,000+ commercial totes moved under multi-year RaaS |
| **Amazon** | Logistics | US Sumner | Digit (Agility Robotics) | Active pilot | Empty tote recycling in fulfillment centers |
| **Schaeffler Group** | Industrial | US Cheraw | Digit (Agility Robotics) | Commercial | Stamping press tending & 25-lb bearing basket transport |
| **BYD** | Automotive | CN Shenzhen/Changsha | Walker S1/S2 (UBTECH) | Commercial | EV line sorting, autonomous battery swap, multi-hundred-million RMB pipeline |
| **NIO / Zeekr / Foxconn** | Auto / Elec | CN Hefei / Ningbo / Shenzhen | Walker S1 (UBTECH) | Active pilot | Quality inspection, swarm sorting, 3C precision handling |
| **Taichung VGH** | Healthcare | TW Taichung | Nurabot (Foxconn) | Active pilot | Clinical ward medication & lab sample delivery |
| **Longcheer** | Electronics | CN Shanghai | AgiBot A2/G1 (AgiBot) | Commercial | ODM electronics line material handling & kitting |
| **Magna International** | Automotive | CA Aurora | Phoenix (Sanctuary AI) | Active pilot | Automotive component handling & Carbon AI teleop pipeline |
| **ADT / Everguard** | Industrial | US Sunnyvale | EVE (1X Technologies) | Commercial | 140+ commercial security patrol units deployed |

See `data/deployments.json` and the **Robots** tab for all 22 verified deployment records.

---

## 5. Simulation, Synthetic Data & Benchmark Stack (`data/opensource.json`, 310 Repos)

- **GPU-parallel simulators**: `isaac-sim/IsaacLab`, `mujocolab/mjlab` (MuJoCo-Warp), `google-deepmind/mujoco_playground`, `Genesis`.
- **Whole-body control (WBC)**: `NVlabs/GR00T-WholeBodyControl`, `unitreerobotics/unitree_rl_lab`, `OpenLoong/Dyn-Control`, `TienKung-Lab`.
- **Synthetic data generation**: `NVlabs/mimicgen`, `NVlabs/dexmimicgen`, `robocasa/robocasa`.
- **Cross-embodiment datasets**: `Open X-Embodiment`, `AgiBot-World`, `huggingface/lerobot`.
- **Standard benchmarks**: `carlosferrazza/humanoid-bench`, `StanfordVL/BEHAVIOR-1K`, `simpler-env/SimplerEnv`, `mees/calvin`, `ManiSkill`.

---

## 6. Global Safety & AI Dual Regulation (2025–2027)

- **ISO 10218:2025** (Feb 2025): Replaces 2011 editions, merges ISO/TS 15066 into Part 2, and introduces mandatory industrial cybersecurity requirements.
- **ISO/CD 25785-1**: Emerging standard for actively stabilized bipedal/humanoid and dynamically balanced mobile robots.
- **EU Machinery Regulation (EU) 2023/1230** (enforceable Jan 20, 2027) **+ EU AI Act**: Dual compliance for CE marking plus high-risk embodied AI transparency and data governance.
- **China MIIT/TC8 HEIS 2026 & SJ/T 12355**: Roadmap for 100+ standards by 2028 covering intelligence grading (`L0–L5`), integrated electric joints, dexterous hands, and safety/ethics.

---

## 7. Official References

- NVIDIA Isaac Lab & GR00T: https://developer.nvidia.com/isaac
- Hexagon Robotics (AEON): https://hexagon.com/company/divisions/robotics
- BMW Group PressClub: https://www.press.bmwgroup.com/
- Figure AI: https://www.figure.ai/
- Agility Robotics & GXO: https://agilityrobotics.com/ , https://gxo.com/
- UBTECH Robotics: https://www.ubtrobot.com/
- ISO Standards: https://www.iso.org/
- GitHub Repositories: https://github.com/NVlabs/GR00T-WholeBodyControl , https://github.com/mujocolab/mjlab , https://github.com/NVlabs/mimicgen , https://github.com/NVlabs/dexmimicgen , https://github.com/mees/calvin , https://github.com/carlosferrazza/humanoid-bench , https://github.com/StanfordVL/BEHAVIOR-1K
