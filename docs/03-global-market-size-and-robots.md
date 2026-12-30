# 03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그

> 구조화 데이터: [`data/robots.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/robots.json) (51개 플랫폼), [`data/countries.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/countries.json) (28개국)

## 1. 주요 기관별 시장 규모 전망 비교

| 조사 기관 | 기준 연도 | 시장 규모 전망 | 출하량 / 보급 전망 | 핵심 가정 및 드라이버 | 출처 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Goldman Sachs** (Base) | 2035 | **\$38B** (기존 \$6B 대비 6배 상향) | ~140만 대 (1.4M units) | BOM 원가 40% 조기 하락, 로봇 LLM 발전 | https://www.goldmansachs.com/ |
| **Goldman Sachs** (Blue-Sky) | 2035 | 최대 **\$205B** | 다산업 범용 상용화 시나리오 | 가사·돌봄 시장 조기 개화 | Goldman Sachs Research |
| **Morgan Stanley** | 2050 | **\$5T** (5조 달러) | 약 **10억 대** 운용 | 고령화·노동력 부족, 미·중 산업 육성 | https://www.morganstanley.com/ |
| **TrendForce / 업계 컨센서스** | 2025–2026 | 실매출 \$1B 미만 → 수만 대 양산 검증기 | 연간 5~9만 대 시범·초기 상업 출하 | 자동차·물류 파일럿 및 부품 표준화 | https://www.trendforce.com/ |

## 2. BOM 원가 하락 곡선 및 구조

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas hardware supply-chain synthesis (`data/supply_chain.json`, 91 tracked suppliers) and published OEM teardown estimates.*

- **단가 압축**: 과거 연구용 휴머노이드(\$150,000~\$250,000)에서 2024–2026년 양산형 플랫폼 기준 **\$12,000~\$30,000대**까지 진입 (예: Unitree G1 \$16,000+, EngineAI PM01 \$12,000, Tesla Optimus 목표 \$20,000~\$30,000, K-Bot \$8,999~\$15,000).
- **핵심 원가 비중 (추정 합의)**: 액추에이터(모터·감속기·볼/롤러 스크류·인코더)가 전체 BOM의 **약 50~60%**, 다자유도 덱스터러스 핸드와 촉각 센서가 **15~20%**, 온보드 AI 컴퓨팅·배터리·외장 프레임이 나머지를 차지.
- **폼팩터 전략 분화**: 험지·계단·범용성은 **2족보행(Bipedal)**, 2025–2027년 단기 공장/물류 ROI는 **휠드 휴머노이드(Wheeled Humanoid)**(Galbot G1, RB-Y1, HMND 01 Wheeled, AI Worker)가 빠르게 선점 중.

## 3. 대륙·국가별 주요 휴머노이드 로봇 디렉토리

### 북미 (US, CA)
- **미국**: Tesla `Optimus Gen 2/3` (Austin), Figure AI `Figure 02/03` (San Jose, BMW 파일럿, Helix VLA), Boston Dynamics `Electric Atlas` (Waltham, 현대차 공장 투입), Agility Robotics `Digit` (Tangent, GXO RaaS 상용화), Apptronik `Apollo` (Austin, Mercedes-Benz/DeepMind), K-Scale Labs `K-Bot`, UC Berkeley `Berkeley Humanoid / Lite` *(참조 4족: MIT Cheetah, Spot)*
- **캐나다**: Sanctuary AI `Phoenix` (Vancouver, Carbon AI, 유압/촉각 핸드)

### 동아시아 (CN, KR, JP, TW)
- **중국 (글로벌 출하량 1위 허브)**: Unitree `G1 / H1 / H1-2` (Hangzhou, Go2 참조), AgiBot `A2 / G1` (Shanghai), UBTECH `Walker S1 / S2` (Shenzhen, HKEX: 9880), Fourier `GR-1 / GR-2` (Shanghai), Galbot `G1` (Beijing, 휠드), RobotEra `STAR1 / L7 / Q5` (Beijing), LimX Dynamics `Oli / TRON 1` (Shenzhen), Booster Robotics `T1 / K1` (Beijing), EngineAI `SE01 / PM01 / T800` (Shenzhen), XPeng Robotics `IRON` (Guangzhou), Kepler `Forerunner K2` (Shanghai), 국가 혁신센터 `Qinglong (OpenLoong)` · `Tiangong (天工)`
- **한국**: Rainbow Robotics `RB-Y1` (Daejeon, 삼성전자 35% 자회사, HUBO 계보), ROBOTIS `AI Worker / AI Sapiens` (Seoul, 올리브영 물류 파일럿), WIRobotics `ALLEX` (Yongin, CES 2026), Holiday Robotics `Friday` (Seoul), AeiRobot `Alice 4 / M1` (Ansan, 조선·건설 파일럿) *(참조 치타로이드/4족: KAIST Hound, 서강대 Cheetaroid)*
- **일본**: Kawasaki Heavy Industries `Kaleido 8 / 9` (재난·산업), Toyota/TRI `Punyo / T-HR3` (소프트 버블 전신 매니퓰레이션), AIST `HRP-5P` (건설), Tokyo Robotics `Torobo` (토크 제어 연구용)
- **대만**: 완성품 OEM보다는 **TSMC AI 칩, Foxconn/Delta 액추에이터·베어링·센서 공급망 핵심 기지** 역할

### 유럽 (DE, NO, GB, FR, IT, ES, CH, PL)
- **독일**: NEURA Robotics `4NE-1` (Metzingen)
- **노르웨이**: 1X Technologies `NEO` (Moss, 가정용 텐던 구동, OpenAI 투자)
- **영국**: Humanoid `HMND 01` (London, Siemens/Schaeffler 파일럿), Engineered Arts `Ameca` (Falmouth, 표현형 안드로이드)
- **프랑스**: Pollen Robotics `Reachy 2` (Bordeaux, Hugging Face 생태계), Enchanted Tools `Mirokaï` (Paris, 볼 베이스 서비스)
- **이탈리아**: IIT `iCub / ergoCub / Centauro` (Genoa), Oversonic Robotics `RoBee`
- **스페인**: PAL Robotics `TALOS / Kangaroo / REEM-C` (Barcelona)
- **폴란드**: Clone Robotics `Clone Alpha / Protoclone` (Wroclaw, 인공근육 안드로이드)
- **스위스**: ANYbotics `ANYmal` *(4족 산업 점검 참조)* 및 정밀 감속기·모터(Maxon 등)

### 중동·남아시아 (IL, SA, IN)
- **이스라엘**: Mentee Robotics `MenteeBot` (Tel Aviv, 2026년 Mobileye \$900M 인수)
- **사우디아라비아**: QSS AI & Robots `Sara & Muhammad` (Riyadh, 아랍어/영어 양방향 안드로이드)
- **인도**: Muks Robotics `Spaceo M1` (Pune), Addverb Technologies `Humanoid R&D` (Noida, Reliance 투자)
