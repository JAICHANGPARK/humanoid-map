# 05. Políticas globales de robótica humanoide, regulaciones de seguridad y ética, y normas

> Datos estructurados: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 políticas, consorcios y normas internacionales)

## 1. Normas internacionales de seguridad (ISO/TC 299, Ginebra)

| Norma | Estado | Alcance clave y relevancia para humanoides |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Partes 1 y 2) | **Publicada (2025)** | Primera revisión completa desde 2011. Introduce el **principio de seguridad de la aplicación** que cubre toda la celda de despliegue en lugar del robot aislado, absorbe las reglas de robots colaborativos (`ISO/TS 15066`) y añade requisitos de ciberseguridad para robots. Adopción en EE. UU.: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Borrador (CD)** | Aborda la brecha en las normas para AGV/AMR sobre ruedas mediante un reglamento específico para **robots móviles industriales dinámicamente estables** (bípedos, cuadrúpedos, humanoides con equilibrio dinámico). Define riesgos de colapso ante pérdida de energía, fuerzas de colisión admisibles y **zonificación dinámica**. |

## 2. Matriz comparativa de estrategias políticas regionales

| País / Región | Política o agencia insignia | Modelo de gobernanza | Características clave (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | Directrices del MIIT, Normas de Humanoides e IA Encarnada | Producción masiva y estandarización dirigidas por el Estado | Objetivo de más de 100 normas nacionales para 2028; **reglas éticas (etiquetado persistente de identidad de máquina, interruptor obligatorio de desactivación de imitación emocional, salvaguardas contra la dependencia emocional)** y controles de exportación sobre componentes de hardware con patas. |
| **Corea del Sur (`KR`)** | K-Humanoid Alliance (M.AX), Directrices de Seguridad para Humanoides | Consorcio público-privado | Coalición liderada por MOTIE de más de 40 socios industriales, académicos y de investigación (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) que comprometen **más de KRW 1T hasta 2030**. Prepara para 2026 la primera directriz de seguridad de Corea para colaboración con humanoides sin cercas. |
| **Estados Unidos (`US`)** | Liderado por el mercado + NSF/DARPA + relocalización | Capital de riesgo privado y uso dual | Comercialización impulsada por grandes tecnológicas y startups de modelos fundacionales, relocalización de la cadena de suministro y adopción de `ANSI/A3 R15.06-2025`. |
| **Japón (`JP`)** | Moonshot Goal 3, NEDO | I+D orientada a desafíos sociales | I+D a largo plazo en robots con IA (horizonte 2050) para la coexistencia humano-robot en una sociedad envejecida, protegiendo fortalezas clave en reductores de precisión y sensores. |
| **Unión Europea (`EU/BE`)** | Reglamento de Máquinas `(EU) 2023/1230`, Ley de IA de la UE | Regulatorio y centrado en el ser humano | **La aplicación obligatoria comienza el 20 de enero de 2027**. Exige certificación legal de funciones de seguridad basadas en IA y ciberseguridad; el paquete AI Omnibus agiliza la evaluación de conformidad de IA encarnada de alto riesgo bajo el Reglamento de Máquinas. |
| **Alemania (`DE`)** | Robotics Institute Germany (RIG) | Red nacional distribuida de I+D | Financiación inicial del BMBF de más de EUR 20M que reúne a 14 instituciones, incluidas TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer y Max Planck. |
| **Reino Unido (`GB`)** | ARIA (Robot Dexterity & Locomotion) | I+D de alto riesgo y alto impacto | Subvenciones focalizadas en destreza táctil, avances en locomoción y centros de comercialización. |
| **Francia (`FR`)** | France 2030 / PEPR Robotics | Soberanía tecnológica | Esfuerzo anclado en CNRS, Inria y CEA sobre IA encarnada energéticamente eficiente y un ecosistema europeo soberano de humanoides. |
| **Singapur (`SG`)** | National Robotics Programme (NRP) | Bancos de pruebas e interoperabilidad | Lidera estándares de flotas multi-robot `Open-RMF`, despliegues hospitalarios y logísticos, e integración con seguridad laboral del MOM. |
| **India (`IN`)** | Estrategia Nacional de Robótica del MeitY e IndiaAI | Manufactura y crecimiento del ecosistema | Objetivo de convertirse en polo global de Physical AI para 2030 combinando normas BIS, entornos de prueba regulatorios y demanda mediante contratación pública. |
| **Arabia Saudita y EAU (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Capital soberano y ciudades inteligentes | Capital a gran escala (Prosperity7), investigación en MBZUAI y bancos de pruebas en campo en NEOM y ciudades inteligentes. |
| **Canadá (`CA`)** | Pan-Canadian AI Strategy | I+D público-privada | Inversión directa de capital público (BDC, InBC) en actores comerciales de humanoides como Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Enfoque en robótica de campo | Robótica minera y agrícola para entornos hostiles junto con la transición de seguridad en el lugar de trabajo. |
| **Taiwán (`TW`)** | Política de semiconductores y maquinaria inteligente | Polo global de componentes | Chips de IA (TSMC) más rodamientos de precisión, sensores e infraestructura de fabricación de Foxconn/Delta. |

## 3. Puntos de control geopolíticos y de control de exportaciones

- **Bifurcación de la cadena de suministro**: controles de China sobre imanes de tierras raras, actuadores de bajo costo y componentes de hardware con patas frente a controles de seguridad de EE. UU. y sus aliados sobre cómputo de IA, herramientas de simulación y sensores avanzados.
- **Uso en el mapa**: filtra `policies.json` por `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) para contrastar regiones de alta regulación (EU, CN, KR) con regiones lideradas por el mercado (US, NO).
