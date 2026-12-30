# 10. Estándares comunes de humanoides, plataformas de código abierto de China y pila tecnológica principal

> `as_of_date`: `2026-12-30`
> Conjuntos de datos vinculados: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Este informe consolida (1) los estándares nacionales e industriales de humanoides de China en 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) las plataformas de referencia de código abierto insignia de China para humanoides (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) los estándares internacionales de seguridad e interoperabilidad (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) y (4) la **pila tecnológica común de humanoides de 7 capas**, desde los actuadores de hardware hasta la IA física (Physical AI).

---

## 1. Estándares comunes de humanoides de China (`MIIT/TC8` · `HEIS 2026`)

Liderada por el Ministerio de Industria y Tecnología de la Información (MIIT), SAMR/SAC y el **Comité Técnico de Normalización de Robots Humanoides e Inteligencia Incorporada (`MIIT/TC8`)**, China está ejecutando el primer programa nacional de estándares de pila completa para humanoides del mundo. El marco **`HEIS 2026`** tiene como objetivo **más de 100 estándares clave para 2028** en seis pilares:

1. **Aspectos básicos comunes**: terminología, identificadores digitales únicos y reglas de codificación
2. **Computación inteligente y similar al cerebro**: arquitecturas de IA de cerebro/cerebelo, flujos de entrenamiento y ciclo de vida de los datos
3. **Extremidades y componentes**: articulaciones eléctricas integradas, manos diestras, módulos estructurales e interfaces
4. **Máquinas y sistemas completos**: protocolos de integración, adaptabilidad ambiental y evaluación en simulación y en campo
5. **Escenarios de aplicación**: reglas de despliegue estructuradas y semiestructuradas (manufactura, logística, cuidados, servicios)
6. **Seguridad y ética**: seguridad ante colisiones, ciberseguridad, divulgación de la identidad de la máquina y salvaguardas contra la dependencia emocional

| Estándar | Nivel | Alcance | Impacto práctico |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nacional | Plataformas de pruebas de simulación | Estandariza la validación virtual previa al despliegue físico |
| **Serie `GB/T 48317`** | Nacional | Requisitos generales, de percepción, planificación, control de movimiento y manipulación para humanoides | Línea base técnica compartida a nivel de sistema |
| **`SJ/T 12353`** | Industrial | Construcción de instalaciones físicas de entrenamiento | Estandariza la disposición de instalaciones de recolección de datos (p. ej., Shanghái) |
| **`SJ/T 12354`** | Industrial | Gestión de datos de entrenamiento de IA incorporada | Rige la recolección, limpieza, etiquetado y seguridad del ciclo de vida |
| **`SJ/T 12355`** | Industrial | **Clasificación de inteligencia (`L0–L5`)** | Evalúa desde L0 (predefinido) hasta L5 (autonomía autoevolutiva) mediante un perfil de radar de 4 ejes (percepción, decisión, ejecución, colaboración) |
| **`SJ/T 12356`** | Industrial | Articulaciones de accionamiento eléctrico integradas | Armoniza interfaces mecánicas/de comunicación, CEM y métodos de prueba de seguridad |
| **`SJ/T 12357`** | Industrial | Manos diestras con múltiples dedos | Define métricas compartidas de fuerza de agarre, interfaz de control, retroalimentación y carga útil |

Referencias oficiales: [Consejo de Estado de China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Plataformas de referencia de humanoides de código abierto de China

| Plataforma (Org. / Ciudad) | Tipo | Repositorios abiertos clave | Aspectos técnicos destacados |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Plataforma abierta nacional (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manuales a escala real, **control en C++ ligero sin ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), RL en Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Plataforma abierta nacional | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/documentación de humanoide eléctrico, **RL en IsaacLab + sim-to-sim en MuJoCo**, VLA multiencarnación `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Pila comercial de código abierto | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM completo, STEP/CAD, SOP de ensamblaje, middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), corpus de trayectorias `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Estándar de facto de hardware para investigación | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Plataformas de bajo costo G1/H1/R1 combinadas con SDK CycloneDDS y flujos de entrenamiento MuJoCo/IsaacLab |

---

## 3. Estándares globales de seguridad, ética e interoperabilidad

### 3.1 Por qué el `STO` tradicional resulta insuficiente para los humanoides
En brazos industriales estáticamente estables o robots móviles autónomos (AMR) con ruedas, cortar el par motor mediante **`STO (Safe Torque Off)`** detiene la máquina de forma segura. En un **humanoide dinámicamente estable** de 40–90 kg, la retirada abrupta del par provoca un colapso incontrolado y un riesgo de impacto cinético. Por ello, estándares emergentes como **`ISO 25785-1`** hacen énfasis en el **amortiguamiento activo seguro (Safe Active Damping)**, transiciones controladas de arrodillado/estacionamiento, **distancias de separación de zona de caída**, codificadores duales y frenos mecánicos a prueba de fallos.

| Estándar / Marco | Organismo / Región | Estado | Enfoque principal |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Partes 1 y 2) | ISO/TC 299 (Global) | Publicado (2025) | Principio de seguridad en la aplicación, absorbe los límites para cobots de `ISO/TS 15066`, añade requisitos de ciberseguridad |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Borrador (CD) | Robots móviles industriales dinámicamente estables (estabilidad activa, zonas de caída, riesgos de colapso) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Publicado | Nivel de rendimiento (PL) de control, seguridad funcional (SIL) y ciberseguridad robótica |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (EE. UU.) | Publicado | Seguridad de robots industriales en EE. UU. y seguridad eléctrica/de baterías/funcional de AMR comerciales |
| **Reglamento de Máquinas `(EU) 2023/1230` y Ley de IA de la UE** | Unión Europea | Obligatorio ene. 2027 | Evaluación de conformidad obligatoria para funciones de seguridad con IA y ciberseguridad |
| **Series `IEEE 1872 / 1872.1` y `7000`** | IEEE SA (Global) | Publicado | Ontologías de representación de tareas robóticas y diseño de sistemas éticamente alineado |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapur) | Publicado | Interoperabilidad de flotas multimarca (puertas, ascensores, tráfico, carga) |

---

## 4. Pila técnica principal de humanoides de 7 capas

| Capa | Responsabilidad | Estándares / Tecnologías clave | Ejemplos de código abierto en este atlas |
| :---: | :--- | :--- | :--- |
| **L1. Actuadores y mecánica** | Densidad de par, retroaccionabilidad (backdrivability), interfaces | QDD, reductor armónico, husillo de rodillos planetarios, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Bus de campo en tiempo real y potencia** | Lazos de control articular deterministas de 1 kHz+ | **EtherCAT** (cuerpo completo), **CAN-FD** (`ISO 11898-1`, manos/nodos), bus de 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Formatos cinemáticos y físicos** | Descripciones de simulación y gemelos digitales | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware de ejecución** | Mensajería entre nodos y abstracción de hardware | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ sin ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomoción y WBC** | Equilibrio, recuperación ante impactos, seguimiento de movimiento | ZMP, MPC convexo + WBC por QP, RL paralelo sim-to-real, teleoperación/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. IA física / VLA** | Instrucciones de visión-lenguaje a acciones continuas | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Registro y formatos de conjuntos de datos** | Grabación multimodal y entrenamiento multiencarnación | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
