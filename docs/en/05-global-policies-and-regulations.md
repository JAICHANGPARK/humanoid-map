# 05. Global Humanoid Robotics Policies, Safety & Ethics Regulations, and Standards

> Structured data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 policies, consortia, and international standards)

## 1. International Safety Standards (ISO/TC 299, Geneva)

| Standard | Status | Key Scope and Humanoid Relevance |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parts 1 & 2) | **Published (2025)** | First full revision since 2011. Introduces the **Application-Safety Principle** covering the entire deployment cell rather than the standalone robot, absorbs collaborative robot rules (`ISO/TS 15066`), and adds robot cybersecurity requirements. US adoption: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Draft (CD)** | Addresses the gap in wheeled AGV/AMR standards with a dedicated rulebook for **dynamically stable industrial mobile robots** (bipeds, quadrupeds, balancing humanoids). Defines collapse hazards on power loss, permissible collision forces, and **Dynamic Zoning**. |

## 2. Regional Policy Strategy Comparison Matrix

| Country / Region | Flagship Policy or Agency | Governance Model | Key Characteristics (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | MIIT Guidelines, Humanoid & Embodied AI Standards | State-led mass production & standards | Target of 100+ national standards by 2028; **ethics rules (persistent machine identity labeling, mandatory emotion-imitation off-switch, emotional dependency safeguards)** and export controls on legged hardware components. |
| **South Korea (`KR`)** | K-Humanoid Alliance (M.AX), Humanoid Safety Guidelines | Public-private consortium | MOTIE-led coalition of 40+ industry/academic/research partners (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) committing **KRW 1T+ through 2030**. Preparing Korea's first fenceless humanoid collaboration safety guideline in 2026. |
| **United States (`US`)** | Market-led + NSF/DARPA + reshoring | Private VC & dual-use | Big-tech and startup-driven commercialization of foundation models, supply chain reshoring, and `ANSI/A3 R15.06-2025` adoption. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | Societal-challenge R&D | Long-horizon AI robot R&D (2050 target) for human-robot coexistence in an aging society, protecting core strengths in precision reducers and sensors. |
| **European Union (`EU/BE`)** | Machinery Regulation `(EU) 2023/1230`, EU AI Act | Regulatory & human-centric | **Mandatory enforcement begins January 20, 2027**. Requires legal certification of AI-based safety functions and cybersecurity; AI Omnibus streamlines high-risk embodied AI conformity under the Machinery Regulation. |
| **Germany (`DE`)** | Robotics Institute Germany (RIG) | Distributed national R&D network | BMBF EUR 20M+ seed funding uniting 14 institutions including TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer, and Max Planck. |
| **United Kingdom (`GB`)** | ARIA (Robot Dexterity & Locomotion) | High-risk, high-reward R&D | Focused grants for tactile dexterity, locomotion breakthroughs, and commercialization hubs. |
| **France (`FR`)** | France 2030 / PEPR Robotics | Tech sovereignty | CNRS, Inria, and CEA-anchored effort on energy-efficient embodied AI and a sovereign European humanoid ecosystem. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testbed & interoperability | Leads `Open-RMF` multi-robot fleet standards, hospital/logistics deployments, and MOM workplace safety integration. |
| **India (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Manufacturing & ecosystem growth | 2030 global Physical AI hub target combining BIS standards, regulatory sandboxes, and public procurement demand. |
| **Saudi Arabia & UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Sovereign capital & smart cities | Large-scale capital (Prosperity7), MBZUAI research, and NEOM/smart-city field testbeds. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | Public-private R&D | Direct public-capital investment (BDC, InBC) into commercial humanoid players such as Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Field robotics focus | Harsh-environment mining and agricultural robotics alongside workplace safety transition. |
| **Taiwan (`TW`)** | Semiconductor & smart machinery policy | Global component hub | AI chips (TSMC) plus precision bearings, sensors, and Foxconn/Delta manufacturing infrastructure. |

## 3. Geopolitical & Export Control Checkpoints

- **Supply chain bifurcation**: China's controls on rare-earth magnets, low-cost actuators, and legged hardware components versus US and allied security controls on AI compute, simulation tools, and advanced sensors.
- **Map usage**: Filter `policies.json` by `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) to contrast high-regulation regions (EU, CN, KR) with market-led regions (US, NO).
