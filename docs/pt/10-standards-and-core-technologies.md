# 10. Padrões Comuns de Humanoides, Plataformas Open-Source da China e Pilha Tecnológica Central

> `as_of_date`: `2026-12-30`
> Conjuntos de dados vinculados: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Este relatório consolida (1) os padrões nacionais e industriais de humanoides da China em 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) as principais plataformas de referência open-source de humanoides da China (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) normas internacionais de segurança e interoperabilidade (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) e (4) a **pilha tecnológica comum de humanoides em 7 camadas**, dos atuadores de hardware à IA Física.

---

## 1. Padrões Comuns de Humanoides da China (`MIIT/TC8` · `HEIS 2026`)

Liderada pelo Ministry of Industry and Information Technology (MIIT), pela SAMR/SAC e pelo **Comitê Técnico de Padronização de Robôs Humanoides e Inteligência Incorporada (`MIIT/TC8`)**, a China está executando o primeiro programa nacional full-stack de padrões para humanoides do mundo. A estrutura **`HEIS 2026`** tem como meta **100+ padrões principais até 2028** distribuídos em seis pilares:

1. **Aspectos Básicos Comuns**: terminologia, identificadores digitais únicos e regras de codificação
2. **Computação Inspirada no Cérebro e Inteligente**: arquiteturas de IA de cérebro/cerebelo, pipelines de treinamento e ciclo de vida de dados
3. **Membros e Componentes**: juntas elétricas integradas, mãos hábeis, módulos estruturais e interfaces
4. **Máquinas Completas e Sistemas**: protocolos de integração, adaptabilidade ambiental e avaliação em simulação/campo
5. **Cenários de Aplicação**: regras de implantação estruturadas e semiestruturadas (manufatura, logística, cuidados, serviços)
6. **Segurança e Ética**: segurança contra colisões, cibersegurança, divulgação da identidade da máquina e salvaguardas contra dependência emocional

| Norma | Nível | Escopo | Impacto Prático |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nacional | Plataformas de teste por simulação | Padroniza a validação virtual antes da implantação física |
| **Série `GB/T 48317`** | Nacional | Requisitos gerais de humanoides, percepção, planejamento, controle de movimento e manipulação | Linha de base técnica compartilhada em nível de sistema |
| **`SJ/T 12353`** | Setorial | Construção de instalações físicas de treinamento | Padroniza layouts de instalações de coleta de dados (ex.: Shanghai) |
| **`SJ/T 12354`** | Setorial | Gestão de dados de treinamento de IA incorporada | Rege coleta, limpeza, rotulagem e segurança do ciclo de vida |
| **`SJ/T 12355`** | Setorial | **Classificação de inteligência (`L0–L5`)** | Avalia de L0 (predefinido) a L5 (autonomia autoevolutiva) por meio de um perfil radar de 4 eixos (percepção, decisão, execução, colaboração) |
| **`SJ/T 12356`** | Setorial | Juntas integradas de acionamento elétrico | Harmoniza interfaces mecânicas/de comunicação, EMC e métodos de teste de segurança |
| **`SJ/T 12357`** | Setorial | Mãos hábeis com múltiplos dedos | Define métricas compartilhadas de força de preensão, interface de controle, feedback e carga útil |

Referências oficiais: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Plataformas de Referência Open-Source de Humanoides da China

| Plataforma (Org. / Cidade) | Tipo | Principais Repositórios Abertos | Destaques Técnicos |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Plataforma aberta nacional (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manuais em escala real, **controle C++ leve sem ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), RL no Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Plataforma aberta nacional | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/documentação de humanoide elétrico, **IsaacLab RL + sim-to-sim no MuJoCo**, VLA multi-incorporação `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Stack open-source comercial | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM completo, STEP/CAD, POPs de montagem, middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), corpus de trajetórias `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Padrão de fato de hardware para pesquisa | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Plataformas G1/H1/R1 de baixo custo combinadas com o SDK CycloneDDS e pipelines de treinamento no MuJoCo/IsaacLab |

---

## 3. Normas Globais de Segurança, Ética e Interoperabilidade

### 3.1 Por que o `STO` Tradicional Não Basta para Humanoides
Em braços industriais estaticamente estáveis ou AMRs com rodas, cortar o torque do motor via **`STO (Safe Torque Off)`** interrompe a máquina com segurança. Em um **humanoide dinamicamente estável** de 40–90 kg, a remoção abrupta do torque causa um colapso descontrolado e risco de impacto cinético. Por isso, normas emergentes como a **`ISO 25785-1`** enfatizam o **Amortecimento Ativo Seguro (Safe Active Damping)**, transições controladas de ajoelhamento/estacionamento, **distâncias de separação da zona de queda**, encoders duplos e freios mecânicos à prova de falhas.

| Norma / Estrutura | Órgão / Região | Status | Foco Principal |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Partes 1 e 2) | ISO/TC 299 (Global) | Publicada (2025) | Princípio de segurança na aplicação, absorve limites de cobots da `ISO/TS 15066`, adiciona requisitos de cibersegurança |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Rascunho (CD) | Robôs móveis industriais dinamicamente estáveis (estabilidade ativa, zonas de queda, riscos de colapso) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Publicada | PL de controle, segurança funcional (SIL) e cibersegurança de robôs |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (EUA) | Publicada | Segurança de robôs industriais nos EUA e segurança elétrica/de bateria/funcional de AMRs comerciais |
| **Regulamento de Máquinas `(EU) 2023/1230` e EU AI Act** | União Europeia | Obrigatória jan. 2027 | Avaliação de conformidade obrigatória para funções de segurança de IA e cibersegurança |
| **Série `IEEE 1872 / 1872.1` e `7000`** | IEEE SA (Global) | Publicada | Ontologias de representação de tarefas robóticas e design de sistemas eticamente alinhado |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapura) | Publicada | Interoperabilidade de frotas multifornecedor (portas, elevadores, tráfego, carregamento) |

---

## 4. Pilha Tecnológica Central de Humanoides em 7 Camadas

| Camada | Responsabilidade | Principais Normas / Tecnologias | Exemplos Open-Source Neste Atlas |
| :---: | :--- | :--- | :--- |
| **L1. Atuadores e Mecânica** | Densidade de torque, retroacionabilidade, interfaces | QDD, redutor harmônico, fuso de rolos planetários, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Barramento de Campo em Tempo Real e Energia** | Malhas determinísticas de controle de juntas de 1 kHz+ | **EtherCAT** (corpo inteiro), **CAN-FD** (`ISO 11898-1`, mãos/nós), barramento de 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Formatos Cinemáticos e de Física** | Descrições de simulação e gêmeos digitais | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware de Runtime** | Mensageria entre nós e abstração de hardware | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ sem ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomoção e WBC** | Equilíbrio, recuperação de impacto, rastreamento de movimento | ZMP, MPC Convexo + QP WBC, RL paralelo sim-to-real, teleoperação/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. IA Física / VLA** | Instruções de visão-linguagem para ações contínuas | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Formatos de Registro e Conjuntos de Dados** | Gravação multimodal e treinamento multi-incorporação | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
