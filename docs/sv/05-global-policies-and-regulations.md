# 05. Globala policyer, säkerhets- och etikregleringar samt standarder för humanoid robotik

> Strukturerade data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 policyer, konsortier och internationella standarder)

## 1. Internationella säkerhetsstandarder (ISO/TC 299, Genève)

| Standard | Status | Huvudsaklig omfattning och relevans för humanoider |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Del 1 & 2) | **Publicerad (2025)** | Första fullständiga revideringen sedan 2011. Introducerar **applikationssäkerhetsprincipen** (Application-Safety Principle) som omfattar hela driftsättningscellen snarare än den fristående roboten, införlivar regler för kollaborativa robotar (`ISO/TS 15066`) och lägger till krav på cybersäkerhet för robotar. Amerikanskt antagande: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Utkast (CD)** | Åtgärdar luckan i standarderna för hjulförsedda AGV/AMR med ett särskilt regelverk för **dynamiskt stabila industriella mobila robotar** (tvåbenta, fyrbenta, balanserande humanoider). Definierar fallrisker vid strömbortfall, tillåtna kollisionskrafter och **dynamisk zonindelning** (Dynamic Zoning). |

## 2. Jämförelsematris för regionala policystrategier

| Land / Region | Flaggskeppspolicy eller myndighet | Styrningsmodell | Huvuddrag (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Kina (`CN`)** | MIIT Guidelines, Humanoid & Embodied AI Standards | Statsledd massproduktion och standarder | Mål på 100+ nationella standarder till 2028; **etiska regler (beständig märkning av maskinidentitet, obligatorisk avstängningsknapp för känsloimitation, skydd mot emotionellt beroende)** och exportkontroller för komponenter till benförsedd hårdvara. |
| **Sydkorea (`KR`)** | K-Humanoid Alliance (M.AX), Humanoid Safety Guidelines | Offentlig-privat konsortium | MOTIE-ledd koalition med 40+ partner från industri/akademi/forskning (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) som avsätter **KRW 1T+ fram till 2030**. Förbereder Koreas första säkerhetsriktlinje för samarbete med humanoider utan skyddsstängsel under 2026. |
| **USA (`US`)** | Marknadsledd + NSF/DARPA + reshoring | Privat riskkapital (VC) och dubbla användningsområden | Kommersialisering av grundmodeller driven av techjättar och startups, hemtagning av leveranskedjor (reshoring) och antagande av `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | F&U för samhällsutmaningar | Långsiktig F&U för AI-robotar (mål 2050) för samexistens mellan människa och robot i ett åldrande samhälle, med skydd av kärnstyrkor inom precisionsväxlar och sensorer. |
| **Europeiska unionen (`EU/BE`)** | Maskinförordningen `(EU) 2023/1230`, EU AI Act | Regulatorisk och människocentrerad | **Obligatorisk tillämpning inleds 20 januari 2027**. Kräver lagstadgad certifiering av AI-baserade säkerhetsfunktioner och cybersäkerhet; AI Omnibus effektiviserar bedömning av överensstämmelse för förkroppsligad högrisk-AI under maskinförordningen. |
| **Tyskland (`DE`)** | Robotics Institute Germany (RIG) | Distribuerat nationellt F&U-nätverk | Startfinansiering från BMBF på EUR 20M+ som förenar 14 institutioner inklusive TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer och Max Planck. |
| **Storbritannien (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Högrisk-, högutdelnings-F&U | Riktade anslag för taktil fingerfärdighet, genombrott inom lokomotion och kommersialiseringsnav. |
| **Frankrike (`FR`)** | France 2030 / PEPR Robotics | Teknisk suveränitet | Satsning förankrad i CNRS, Inria och CEA på energieffektiv förkroppsligad AI och ett suveränt europeiskt humanoid-ekosystem. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testbädd och interoperabilitet | Leder `Open-RMF`-standarder för multirobotflottor, driftsättningar inom sjukhus/logistik och integrering av arbetsplatssäkerhet med MOM. |
| **Indien (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Tillverkning och ekosystemtillväxt | Mål att bli globalt nav för Physical AI till 2030 genom att kombinera BIS-standarder, regulatoriska sandlådor och efterfrågan via offentlig upphandling. |
| **Saudiarabien och Förenade Arabemiraten (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Suveränt kapital och smarta städer | Storskaligt kapital (Prosperity7), forskning vid MBZUAI samt fälttestbäddar i NEOM och smarta städer. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Offentlig-privat F&U | Direkta offentliga kapitalinvesteringar (BDC, InBC) i kommersiella humanoidaktörer såsom Sanctuary AI. |
| **Australien (`AU`)** | National Robotics Strategy (DISR) | Fokus på fältrobotik | Gruv- och jordbruksrobotik för krävande miljöer parallellt med omställning av arbetsplatssäkerheten. |
| **Taiwan (`TW`)** | Halvledar- och smart maskinpolicy | Globalt komponentnav | AI-chip (TSMC) samt precisionslager, sensorer och tillverkningsinfrastruktur från Foxconn/Delta. |

## 3. Geopolitiska kontrollpunkter och exportkontroller

- **Tvådelad försörjningskedja**: Kinas kontroller av sällsynta jordartsmetaller för magneter, lågkostnadsaktuatorer och komponenter till benförsedd hårdvara kontra USA:s och allierades säkerhetskontroller av AI-beräkningskraft, simuleringsverktyg och avancerade sensorer.
- **Kartanvändning**: Filtrera `policies.json` efter `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) för att kontrastera starkt reglerade regioner (EU, CN, KR) med marknadsledda regioner (US, NO).
