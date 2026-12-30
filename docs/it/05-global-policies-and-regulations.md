# 05. Politiche globali per la robotica umanoide, normative su sicurezza ed etica e standard

> Dati strutturati: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 politiche, consorzi e standard internazionali)

## 1. Standard internazionali di sicurezza (ISO/TC 299, Ginevra)

| Standard | Stato | Ambito principale e rilevanza per gli umanoidi |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parti 1 e 2) | **Pubblicato (2025)** | Prima revisione completa dal 2011. Introduce il **Principio di sicurezza dell'applicazione**, che copre l'intera cella operativa anziché il singolo robot isolato, assorbe le regole per i robot collaborativi (`ISO/TS 15066`) e aggiunge requisiti di cybersicurezza per i robot. Adozione USA: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Bozza (CD)** | Colma la lacuna negli standard per AGV/AMR su ruote con un regolamento dedicato ai **robot mobili industriali dinamicamente stabili** (bipedi, quadrupedi, umanoidi in equilibrio). Definisce i pericoli di collasso in caso di perdita di alimentazione, le forze di collisione ammissibili e lo **Dynamic Zoning** (zonizzazione dinamica). |

## 2. Matrice comparativa delle strategie politiche regionali

| Paese / Regione | Politica o agenzia di riferimento | Modello di governance | Caratteristiche principali (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Cina (`CN`)** | Linee guida MIIT, Standard per umanoidi ed Embodied AI | Produzione di massa e standard a guida statale | Obiettivo di 100+ standard nazionali entro il 2028; **regole etiche (etichettatura persistente dell'identità macchina, interruttore obbligatorio per disattivare l'imitazione delle emozioni, tutele contro la dipendenza emotiva)** e controlli sulle esportazioni per componenti hardware con zampe. |
| **Corea del Sud (`KR`)** | K-Humanoid Alliance (M.AX), Linee guida sulla sicurezza degli umanoidi | Consorzio pubblico-privato | Coalizione guidata dal MOTIE di 40+ partner tra industria, università e ricerca (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) con un impegno di **KRW 1T+ fino al 2030**. Preparazione nel 2026 della prima linea guida coreana per la collaborazione sicura con umanoidi senza barriere fisiche. |
| **Stati Uniti (`US`)** | Guidato dal mercato + NSF/DARPA + reshoring | VC privato e duplice uso | Commercializzazione guidata da big tech e startup di modelli fondazionali, reshoring della catena di fornitura e adozione di `ANSI/A3 R15.06-2025`. |
| **Giappone (`JP`)** | Moonshot Goal 3, NEDO | R&S per sfide sociali | R&S su robot AI a lungo orizzonte (obiettivo 2050) per la coesistenza uomo-robot in una società che invecchia, proteggendo i punti di forza nei riduttori di precisione e nei sensori. |
| **Unione Europea (`EU/BE`)** | Regolamento Macchine `(EU) 2023/1230`, EU AI Act | Regolatorio e antropocentrico | **Applicazione obbligatoria a partire dal 20 gennaio 2027**. Richiede la certificazione legale delle funzioni di sicurezza basate su AI e della cybersicurezza; l'AI Omnibus semplifica la conformità dell'Embodied AI ad alto rischio nell'ambito del Regolamento Macchine. |
| **Germania (`DE`)** | Robotics Institute Germany (RIG) | Rete nazionale distribuita di R&S | Finanziamento iniziale BMBF di EUR 20M+ che riunisce 14 istituzioni tra cui TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer e Max Planck. |
| **Regno Unito (`GB`)** | ARIA (Robot Dexterity & Locomotion) | R&S ad alto rischio e alto rendimento | Sovvenzioni mirate per destrezza tattile, innovazioni nella locomozione e hub di commercializzazione. |
| **Francia (`FR`)** | France 2030 / PEPR Robotics | Sovranità tecnologica | Sforzo ancorato a CNRS, Inria e CEA su Embodied AI ad alta efficienza energetica e su un ecosistema europeo sovrano per gli umanoidi. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testbed e interoperabilità | Guida gli standard multi-robot per flotte `Open-RMF`, i test ospedalieri e logistici e l'integrazione con la sicurezza sul lavoro del MOM. |
| **India (`IN`)** | Strategia nazionale per la robotica MeitY e IndiaAI | Crescita manifatturiera e dell'ecosistema | Obiettivo 2030 di diventare hub globale della Physical AI combinando standard BIS, sandbox regolatorie e domanda degli appalti pubblici. |
| **Arabia Saudita ed EAU (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Capitale sovrano e smart city | Capitali su larga scala (Prosperity7), ricerca MBZUAI e testbed sul campo a NEOM e nelle smart city. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | R&S pubblico-privata | Investimenti diretti di capitale pubblico (BDC, InBC) in operatori commerciali di umanoidi come Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Focus sulla robotica da campo | Robotica mineraria e agricola per ambienti estremi insieme alla transizione della sicurezza sul lavoro. |
| **Taiwan (`TW`)** | Politica per semiconduttori e macchinari intelligenti | Hub globale di componenti | Chip AI (TSMC) più cuscinetti di precisione, sensori e infrastruttura produttiva Foxconn/Delta. |

## 3. Punti di controllo geopolitici e sui controlli alle esportazioni

- **Biforcazione della catena di fornitura**: i controlli della Cina sui magneti in terre rare, sugli attuatori a basso costo e sui componenti hardware con zampe rispetto ai controlli di sicurezza degli Stati Uniti e dei paesi alleati su potenza di calcolo AI, strumenti di simulazione e sensori avanzati.
- **Uso della mappa**: filtra `policies.json` per `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) per mettere a confronto le regioni ad alta regolamentazione (EU, CN, KR) con quelle guidate dal mercato (US, NO).
