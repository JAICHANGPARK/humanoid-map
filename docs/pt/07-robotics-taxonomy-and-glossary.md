# 07. Taxonomia de Robótica, Humanoides e Cheetaroid e Estratégia de Glossário em 30 Idiomas

> Dados estruturados: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 termos principais), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 localidades x 35+ chaves principais)

## 1. Taxonomia de Fatores de Forma em Robótica

```mermaid
flowchart TD
  R["Robô (ISO 8373:2021)"] --> IND["Industrial / Cobot"]
  R --> MOB["Móvel / AMR / Manipulador Móvel"]
  R --> LEG["Com Pernas e Bioinspirado"]
  R --> WEAR["Exoesqueleto / Robô Macio"]

  LEG --> HUM["Robô Humanoide"]
  LEG --> QUAD["Robô Quadrúpede"]
  LEG --> HEX["Hexápode"]

  HUM --> BIP["Humanoide Bípede (Atlas, Optimus, G1)"]
  HUM --> WHL["Humanoide sobre Rodas (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androide / Ginoide (Ameca, Sara)"]
  HUM --> CEN["Robô Centauro (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Quadrúpede de alta velocidade inspirado em guepardo:\nSogang Cheetaroid, MIT Cheetah, linhagem KAIST Hound)"]
```

## 2. Termos Centrais Frequentemente Confundidos

| Termo | Norma ISO? | Definição Central | Exemplos Representativos |
| :--- | :---: | :--- | :--- |
| **Robô** | `ISO 8373:2021` | Mecanismo atuado capaz de locomoção ou manipulação autônoma no mundo físico | Abrange todas as categorias de robôs |
| **Robótica** | `ISO 8373:2021` | Ciência, engenharia e indústria que combinam mecânica, eletrônica, controle e IA | Todo o campo acadêmico e industrial |
| **IA Incorporada (Embodied AI)** | Não padronizado (pesquisa/política) | IA que aprende por meio da interação física com o ambiente através de um corpo (China: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **IA Física (Physical AI)** | Não padronizado (indústria) | Modelos de mundo e IA de fundação para robôs que capturam leis físicas e dinâmica | NVIDIA Cosmos, GR00T |
| **Humanoide** | `ISO 8373` / `25785-1` | Robô com **morfologia funcional semelhante à humana** (cabeça, tronco, dois braços, pernas ou rodas) | Optimus, Atlas, Unitree G1, Figure |
| **Androide** | Não padronizado (uso comum) | Subclasse humanoide projetada para se assemelhar de perto à pele, às expressões e à aparência humanas | Ameca, Clone Alpha, Sara |
| **Ginoide** | Não padronizado (uso comum) | Androide com aparência humana feminina | Androides sociais/de exibição |
| **Humanoide sobre Rodas** | Não padronizado (indústria) | Tronco superior humanoide acoplado a uma base omnidirecional sobre rodas para ROI fabril de curto prazo | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadrúpede** | `ISO 25785-1` (CD) | Robô de quatro pernas com caminhada dinâmica | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Não padronizado (termo regional/de linhagem)** | Consulte a seção dedicada abaixo | Sogang Cheetaroid, linhagem MIT Cheetah |

## 3. Por Que "Cheetaroid" Importa em um Mapa de Humanoides

1. **Origem precisa do termo**:
   - **Cheetaroid** é mais conhecido na Coreia do Sul como o nome de um projeto de robô quadrúpede de alta velocidade, bioinspirado e voltado à resposta a desastres, liderado pela **equipe do Prof. Kyoungchul Kong na Universidade Sogang**.
   - Em discussões populares, também é usado informalmente para agrupar a linhagem de quadrúpedes de alta velocidade inspirados em guepardos, incluindo o **MIT Cheetah** (Prof. Sangbae Kim) e o **KAIST Hound** (Prof. Hae-Won Park). Por **não ser um termo padrão ISO**, a interface web o marca como termo regional/de linhagem e o vincula à sua classe pai (`Quadruped Robot`).
2. **Precursor tecnológico dos humanoides elétricos modernos**:
   - Os atuadores **Quasi-Direct Drive (QDD)** e o **MPC Convexo (Convex MPC)**, pioneiros na linhagem MIT Cheetah, juntamente com pipelines massivamente paralelos de **RL Sim-to-Real** do ETH ANYmal e do KAIST Hound, possibilitaram diretamente a rápida ascensão de humanoides bípedes elétricos modernos como Unitree H1/G1, Berkeley Humanoid e Digit.
   - Assim, `data/robots.json` marca plataformas quadrúpedes representativas com `form_factor: "quadruped_cheetahroid"` para que os usuários possam alterná-las separadamente no mapa.

## 4. Diretrizes de Localização em 30 Idiomas

- **Tradução nativa + sigla original**: siglas internacionais como `VLA`, `QDD`, `Sim2Real` e `WBC` são renderizadas com texto nativo acompanhado de `(VLA)` para que tanto desenvolvedores quanto leitores gerais possam ler rapidamente (por exemplo, em coreano `비전-언어-행동 모델 (VLA)` e em árabe `نموذج الرؤية واللغة والفعل (VLA)`).
- **Preservação de notas de contexto regional**: conceitos culturalmente específicos, como `具身智能 (Embodied AI)` da China e `치타로이드 (Cheetaroid)` da Coreia, mantêm uma `regional_note` nas visualizações localizadas da interface.
- **Verificação de RTL**: visualizações em árabe (`ar`), hebraico (`he`) e persa (`fa`) aplicam `<bdi>` ou CSS `unicode-bidi: isolate` para que siglas mistas (`(VLA)`, `(QDD)`) e números nunca quebrem o layout bidirecional.
