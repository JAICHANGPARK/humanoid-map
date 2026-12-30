# 05. Políticas Globais, Regulamentações de Segurança e Ética e Normas para Robótica Humanoide

> Dados estruturados: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 políticas, consórcios e normas internacionais)

## 1. Normas Internacionais de Segurança (ISO/TC 299, Genebra)

| Norma | Status | Escopo Principal e Relevância para Humanoides |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Partes 1 e 2) | **Publicada (2025)** | Primeira revisão completa desde 2011. Introduz o **Princípio de Segurança da Aplicação (Application-Safety Principle)** cobrindo toda a célula de implantação em vez do robô isolado, incorpora as regras de robôs colaborativos (`ISO/TS 15066`) e adiciona requisitos de cibersegurança para robôs. Adoção nos EUA: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Minuta (CD)** | Preenche a lacuna nas normas de AGV/AMR sobre rodas com um conjunto dedicado de regras para **robôs móveis industriais dinamicamente estáveis** (bípedes, quadrúpedes, humanoides com equilíbrio dinâmico). Define riscos de colapso em perda de energia, forças de colisão admissíveis e **Zoneamento Dinâmico (Dynamic Zoning)**. |

## 2. Matriz Comparativa de Estratégias Políticas Regionais

| País / Região | Política Principal ou Agência | Modelo de Governança | Características Principais (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | Diretrizes do MIIT, Normas de Humanoides e IA Incorporada | Produção em massa e normalização lideradas pelo Estado | Meta de 100+ normas nacionais até 2028; **regras éticas (rotulagem persistente de identidade de máquina, botão de desligamento obrigatório de imitação emocional, salvaguardas contra dependência emocional)** e controles de exportação sobre componentes de hardware com pernas. |
| **Coreia do Sul (`KR`)** | K-Humanoid Alliance (M.AX), Diretrizes de Segurança para Humanoides | Consórcio público-privado | Coalizão liderada pelo MOTIE com 40+ parceiros da indústria, academia e pesquisa (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) comprometendo **KRW 1T+ até 2030**. Preparação da primeira diretriz de segurança da Coreia para colaboração com humanoides sem grades em 2026. |
| **Estados Unidos (`US`)** | Liderado pelo mercado + NSF/DARPA + reshoring | Capital de risco privado e uso dual | Comercialização de modelos de fundação impulsionada por big techs e startups, internalização de cadeias de suprimentos (reshoring) e adoção da norma `ANSI/A3 R15.06-2025`. |
| **Japão (`JP`)** | Moonshot Goal 3, NEDO | P&D para desafios sociais | P&D de longo prazo em robôs com IA (meta de 2050) para coexistência humano-robô em uma sociedade em envelhecimento, protegendo competências centrais em redutores de precisão e sensores. |
| **União Europeia (`EU/BE`)** | Regulamento de Máquinas `(EU) 2023/1230`, EU AI Act | Regulatório e centrado no ser humano | **A aplicação obrigatória começa em 20 de janeiro de 2027**. Exige certificação legal de funções de segurança baseadas em IA e cibersegurança; o AI Omnibus simplifica a conformidade de IA incorporada de alto risco sob o Regulamento de Máquinas. |
| **Alemanha (`DE`)** | Robotics Institute Germany (RIG) | Rede nacional distribuída de P&D | Financiamento inicial do BMBF de EUR 20M+ reunindo 14 instituições, incluindo TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer e Max Planck. |
| **Reino Unido (`GB`)** | ARIA (Destreza e Locomoção Robótica) | P&D de alto risco e alto retorno | Subsídios direcionados para destreza tátil, avanços em locomoção e polos de comercialização. |
| **França (`FR`)** | France 2030 / PEPR Robotics | Soberania tecnológica | Esforço ancorado no CNRS, Inria e CEA focado em IA incorporada energeticamente eficiente e em um ecossistema humanoide europeu soberano. |
| **Singapura (`SG`)** | National Robotics Programme (NRP) | Campos de teste e interoperabilidade | Lidera normas de frotas multirrobô `Open-RMF`, implantações hospitalares e logísticas e integração com a segurança no trabalho do MOM. |
| **Índia (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Manufatura e crescimento do ecossistema | Meta de tornar-se polo global de IA Física até 2030 combinando normas BIS, sandboxes regulatórios e demanda de compras públicas. |
| **Arábia Saudita e EAU (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Capital soberano e cidades inteligentes | Capital em grande escala (Prosperity7), pesquisa na MBZUAI e campos de teste em operação no NEOM e em cidades inteligentes. |
| **Canadá (`CA`)** | Pan-Canadian AI Strategy | P&D público-privado | Investimento direto de capital público (BDC, InBC) em empresas comerciais de humanoides como a Sanctuary AI. |
| **Austrália (`AU`)** | National Robotics Strategy (DISR) | Foco em robótica de campo | Robótica para mineração e agricultura em ambientes severos, juntamente com a transição de segurança no ambiente de trabalho. |
| **Taiwan (`TW`)** | Política de semicondutores e máquinas inteligentes | Polo global de componentes | Chips de IA (TSMC) somados a rolamentos de precisão, sensores e infraestrutura de manufatura da Foxconn/Delta. |

## 3. Pontos de Verificação Geopolíticos e de Controle de Exportação

- **Bifurcação da cadeia de suprimentos**: controles da China sobre ímãs de terras raras, atuadores de baixo custo e componentes de hardware com pernas versus controles de segurança dos EUA e aliados sobre computação de IA, ferramentas de simulação e sensores avançados.
- **Uso no mapa**: filtre `policies.json` por `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) para contrastar regiões de alta regulamentação (EU, CN, KR) com regiões orientadas ao mercado (US, NO).
