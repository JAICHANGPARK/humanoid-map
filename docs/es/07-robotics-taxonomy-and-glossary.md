# 07. Taxonomía de robótica, humanoides y Cheetaroid y estrategia de glosario en 30 idiomas

> Datos estructurados: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 términos fundamentales), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 configuraciones regionales x 35+ claves principales)

## 1. Taxonomía de factores de forma en robótica

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Industrial / Cobot"]
  R --> MOB["Móvil / AMR / Manipulador móvil"]
  R --> LEG["Con patas y bioinspirado"]
  R --> WEAR["Exoesqueleto / Robot blando"]

  LEG --> HUM["Robot humanoide"]
  LEG --> QUAD["Robot cuadrúpedo"]
  LEG --> HEX["Hexápodo"]

  HUM --> BIP["Humanoide bípedo (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoide sobre ruedas (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androide / Ginoide (Ameca, Sara)"]
  HUM --> CEN["Robot centauro (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (cuadrúpedo de alta velocidad inspirado en guepardo:\nlinaje Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Términos fundamentales comúnmente confundidos

| Término | ¿Norma ISO? | Definición principal | Ejemplos representativos |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Mecanismo actuado capaz de locomoción o manipulación autónoma en el mundo físico | Abarca todas las categorías de robots |
| **Robótica** | `ISO 8373:2021` | Ciencia, ingeniería e industria que combina mecánica, electrónica, control e IA | Todo el campo académico e industrial |
| **IA encarnada (Embodied AI)** | No estándar (investigación/políticas) | IA que aprende mediante la interacción física con un entorno a través de un cuerpo (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | No estándar (industria) | Modelos del mundo e IA fundacional para robótica que capturan leyes físicas y dinámica | NVIDIA Cosmos, GR00T |
| **Humanoide** | `ISO 8373` / `25785-1` | Robot con una **morfología funcional similar a la humana** (cabeza, torso, dos brazos, piernas o ruedas) | Optimus, Atlas, Unitree G1, Figure |
| **Androide** | No estándar (uso común) | Subclase de humanoide diseñada para parecerse estrechamente a la piel, expresiones y apariencia humanas | Ameca, Clone Alpha, Sara |
| **Ginoide** | No estándar (uso común) | Androide con apariencia humana femenina | Androides sociales y de exhibición |
| **Humanoide sobre ruedas** | No estándar (industria) | Torso superior humanoide combinado con una base omnidireccional con ruedas para ROI industrial a corto plazo | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Cuadrúpedo** | `ISO 25785-1` (CD) | Robot caminante dinámico de cuatro patas | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **No estándar (término regional/de linaje)** | Véase la sección dedicada más abajo | Sogang Cheetaroid, linaje MIT Cheetah |

## 3. Por qué importa "Cheetaroid" en un mapa de humanoides

1. **Origen preciso del término**:
   - **Cheetaroid** es más conocido en Corea del Sur como el nombre de un proyecto de robot cuadrúpedo de alta velocidad bioinspirado para respuesta ante desastres, liderado por el **equipo del Prof. Kyoungchul Kong en la Universidad de Sogang**.
   - En el ámbito divulgativo, también se usa de manera informal para agrupar el linaje de cuadrúpedos de alta velocidad inspirados en el guepardo, incluidos **MIT Cheetah** (Prof. Sangbae Kim) y **KAIST Hound** (Prof. Hae-Won Park). Al **no ser un término estándar ISO**, la interfaz web lo marca como término regional/de linaje y lo vincula a su clase padre (`Quadruped Robot`).
2. **Precursor tecnológico de los humanoides eléctricos modernos**:
   - Los actuadores de **accionamiento cuasi directo (QDD)** y el **MPC convexo** iniciados por el linaje MIT Cheetah, junto con los flujos masivamente paralelos de **RL Sim-to-Real** de ETH ANYmal y KAIST Hound, hicieron posible de forma directa el rápido auge de los humanoides bípedos eléctricos modernos como Unitree H1/G1, Berkeley Humanoid y Digit.
   - En consecuencia, `data/robots.json` etiqueta las plataformas cuadrúpedas representativas con `form_factor: "quadruped_cheetahroid"` para que los usuarios puedan activarlas o desactivarlas por separado en el mapa.

## 4. Directrices de localización en 30 idiomas

- **Traducción nativa + acrónimo original**: acrónimos internacionales como `VLA`, `QDD`, `Sim2Real` y `WBC` se muestran con texto nativo junto a `(VLA)` para que tanto desarrolladores como lectores generales puedan consultarlos rápidamente (por ejemplo, coreano `비전-언어-행동 모델 (VLA)`, árabe `نموذج الرؤية واللغة والفعل (VLA)`).
- **Preservar notas de contexto regional**: conceptos culturalmente específicos como `具身智能 (Embodied AI)` de China y `치타로이드 (Cheetaroid)` de Corea conservan un campo `regional_note` en todas las vistas localizadas de la UI.
- **Verificación RTL**: las vistas en árabe (`ar`), hebreo (`he`) y persa (`fa`) aplican `<bdi>` o CSS `unicode-bidi: isolate` para que los acrónimos mixtos (`(VLA)`, `(QDD)`) y los números nunca rompan el diseño bidireccional.
