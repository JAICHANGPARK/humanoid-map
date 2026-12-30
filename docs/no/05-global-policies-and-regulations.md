# 05. Globale retningslinjer, sikkerhets- og etikkforskrifter og standarder for humanoid robotikk

> Strukturerte data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 retningslinjer, konsortier og internasjonale standarder)

## 1. Internasjonale sikkerhetsstandarder (ISO/TC 299, Genève)

| Standard | Status | Hovedomfang og relevans for humanoider |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Del 1 og 2) | **Publisert (2025)** | Første fullstendige revisjon siden 2011. Introduserer **applikasjonssikkerhetsprinsippet** som dekker hele utrullingscellen snarere enn den frittstående roboten, absorberer regler for samarbeidende roboter (`ISO/TS 15066`), og legger til krav til cybersikkerhet for roboter. Amerikansk innføring: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Utkast (CD)** | Adresserer gapet i standarder for hjulgående AGV/AMR med et eget regelverk for **dynamisk stabile industrielle mobile roboter** (tobeinte, firbeinte, balanserende humanoider). Definerer kollapsfarer ved strømbrudd, tillatte kollisjonskrefter og **dynamisk sonering**. |

## 2. Sammenligningsmatrise for regionale policystrategier

| Land / region | Flaggskippolicy eller etat | Styringsmodell | Viktigste kjennetegn (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Kina (`CN`)** | MIIT-retningslinjer, standarder for humanoider og Embodied AI | Statsledet masseproduksjon og standarder | Mål om 100+ nasjonale standarder innen 2028; **etiske regler (vedvarende maskinidentitetsmerking, obligatorisk av-bryter for følelsesimitasjon, vern mot emosjonell avhengighet)** og eksportkontroll på komponenter til beindrevne maskinvareplattformer. |
| **Sør-Korea (`KR`)** | K-Humanoid Alliance (M.AX), retningslinjer for sikkerhet ved humanoider | Offentlig-privat konsortium | MOTIE-ledet koalisjon av 40+ partnere fra industri, akademia og forskning (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) som forplikter **KRW 1T+ frem mot 2030**. Forbereder Koreas første gjerdeløse sikkerhetsretningslinje for samarbeid med humanoider i 2026. |
| **USA (`US`)** | Markedsledet + NSF/DARPA + hjemflytting av produksjon | Privat VC og flerbruk (dual-use) | Kommersialisering av grunnmodeller drevet av teknologigiganter og oppstartsbedrifter, hjemflytting av leverandørkjeder og innføring av `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | Samfunnsutfordringsdrevet FoU | Langsiktig FoU på AI-roboter (mål for 2050) for sameksistens mellom mennesker og roboter i et aldrende samfunn, samtidig som kjernestyrker innen presisjonsreduksjonsgir og sensorer beskyttes. |
| **Den europeiske union (`EU/BE`)** | Maskinforordningen `(EU) 2023/1230`, EU AI Act | Regulatorisk og menneskesentrert | **Obligatorisk håndheving starter 20. januar 2027**. Krever juridisk sertifisering av AI-baserte sikkerhetsfunksjoner og cybersikkerhet; AI Omnibus effektiviserer samsvarsvurdering for høyrisiko Embodied AI under Maskinforordningen. |
| **Tyskland (`DE`)** | Robotics Institute Germany (RIG) | Distribuert nasjonalt FoU-nettverk | BMBF EUR 20M+ såkornfinansiering som forener 14 institusjoner, inkludert TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer og Max Planck. |
| **Storbritannia (`GB`)** | ARIA (Robot Dexterity & Locomotion) | FoU med høy risiko og høy gevinst | Målrettede tilskudd for taktil fingerferdighet, gjennombrudd innen lokomosjon og kommersialiseringsknutepunkter. |
| **Frankrike (`FR`)** | France 2030 / PEPR Robotics | Teknologisk suverenitet | Satsing forankret i CNRS, Inria og CEA på energieffektiv Embodied AI og et suverent europeisk økosystem for humanoider. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testarena og interoperabilitet | Leder `Open-RMF`-standarder for flåter av flere roboter, utrulling i sykehus og logistikk, samt integrasjon med MOMs arbeidsplassikkerhet. |
| **India (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Produksjon og økosystemvekst | Mål om å bli globalt knutepunkt for Physical AI innen 2030, som kombinerer BIS-standarder, regulatoriske sandkasser og offentlig anskaffelsesetterspørsel. |
| **Saudi-Arabia og De forente arabiske emirater (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Suveren kapital og smarte byer | Storskala kapital (Prosperity7), forskning ved MBZUAI og felttestarenaer i NEOM og smarte byer. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | Offentlig-privat FoU | Direkte offentlige kapitalinvesteringer (BDC, InBC) i kommersielle humanoidaktører som Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Fokus på feltrobotikk | Robotikk for krevende miljøer innen gruvedrift og landbruk samt overgang til arbeidsplassikkerhet. |
| **Taiwan (`TW`)** | Politikk for halvledere og smarte maskiner | Globalt komponentknutepunkt | AI-brikker (TSMC) samt presisjonslagre, sensorer og produksjonsinfrastruktur fra Foxconn/Delta. |

## 3. Geopolitiske sjekkpunkter og eksportkontroll

- **Todeling av leverandørkjeden**: Kinas kontroll over sjeldne jordartsmagneter, lavkostnadsaktuatorer og komponenter til beindrevne maskinvareplattformer kontra amerikanske og allierte sikkerhetskontroller på AI-regnekraft, simuleringsverktøy og avanserte sensorer.
- **Kartbruk**: Filtrer `policies.json` etter `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) for å kontrastere høyt regulerte regioner (EU, CN, KR) med markedsledede regioner (US, NO).
