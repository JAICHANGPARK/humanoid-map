# 01. Küresel Araştırma Görünümü ve Makale Eşlemesi

> Kaynaklar: [OpenAlex API](https://help.openalex.org/) (CC0) ve [arXiv API](https://info.arxiv.org/help/api/index.html). Anlık görüntü tarihi: `2026-12-30`.

![VLA ve manipülasyon araştırmaları 2010'dan 2026'ya yayınlarda 23x artış sağladı](visuals/02_research_surge_small_multiples.png)
*Kaynaklar: OpenAlex API yıllık dizinli çalışmalar (2010 - 2026), `data/trends.json` içinde toplulaştırılmıştır.*

## 1. Ülkelere göre araştırma çıktısı (OpenAlex, 2020 - 2026)

Çin (`CN`) ve Amerika Birleşik Devletleri (`US`) açık ara küresel ilk ikiyi oluştururken, onları Avrupa (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Doğu Asya (`JP`, `KR`, `HK`, `SG`), Kanada, Hindistan ve Avustralya izlemektedir.

| Sıra | Ülke | İnsansı makaleler | Lokomosyon (`T10879`) | Manipülasyon (`T10653`) | VLA / AI | Eşlenen kurumlar |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Çin (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Amerika Birleşik Devletleri (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Birleşik Krallık (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Almanya (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Japonya (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Güney Kore (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Kurumsal bağlılık eşleme metodolojisi

Atlas, doğrulanmış OpenAlex ROR tanımlayıcıları ve WGS84 koordinatları (`data/institutions.json`, `data/geo/institutions.geojson`) kullanarak **600 üniversite ve araştırma laboratuvarını** eşlemektedir. Toplam dizinli makale kataloğu **2,959 tekilleştirilmiş çalışma** (`31` seçilmiş dönüm noktası, `982` OpenAlex, `1,946` arXiv) içermekte olup **1,991 makale doğrudan eşlenen kurumlara bağlanmıştır**.

## 3. Paradigma evrimi (2018 - 2026)

1. **Model tabanlı kontrol (ZMP, MPC, WBC)** dinamik denge ve iki ayaklı donanım temellerini oluşturdu.
2. **Sim-to-real RL**, düşük maliyetle çevik dört ayaklı ve iki ayaklı lokomosyonun önünü açtı (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **VLA temel modelleri (2023 kırılma noktası)** görmeyi, dili ve sürekli robot eylemlerini birleştirerek yayınlarda **22.9x artış** (`2,285` çalışmadan yılda `52,413` çalışmaya) sağladı.
