# 00. Ringkasan Eksekutif dan Seni Bina

> Petikan (`as_of_date`): `2026-12-30` | Skop: data penyelidikan global, i18n 30 bahasa, Glob 3D interaktif dan peta heksagon Civilization

## 1. Visi

**Global Humanoid Map** menyepadukan ekosistem robotik humanoid global ke dalam satu atlas dunia interaktif yang menyokong **30 bahasa** (termasuk bahasa Arab, Ibrani, dan Parsi RTL). Setiap negara, hab bandar, universiti, OEM robot, pembekal, dan repositori sumber terbuka memaut silang enam trek bukti:

1. **Penyelidikan dan kertas kerja**: Penerbitan OpenAlex dan arXiv yang dipautkan kepada 600 institusi bergeolokasi (ROR + WGS84).
2. **Tindanan sumber terbuka**: Perkakasan, simulasi/RL, kawalan seluruh badan (WBC), model VLA, set data, dan repositori teleoperasi.
3. **Saiz pasaran dan katalog robot**: Ramalan institusi (Goldman Sachs, Morgan Stanley, TrendForce), penguraian BOM, dan 145 platform yang dijejaki.
4. **Aliran modal**: 101 pusingan pembiayaan, perjanjian M&A, IPO, dan dana panduan negeri berjumlah $33.5B yang dijejaki.
5. **Dasar dan piawaian**: Strategi kebangsaan dan piawaian keselamatan global termasuk `ISO 10218:2025` dan `ISO 25785-1`.
6. **Media dan berita langsung**: 564 artikel berita berbilang bahasa merentasi 195 penerbit serta 107 saluran, podcast, dan persidangan.

![Penyelidikan VLA dan manipulasi memacu lonjakan penerbitan 23x dari 2010 hingga 2026](visuals/02_research_surge_small_multiples.png)
*Sumber: Karya terindeks OpenAlex API (2010 hingga 2026), diagregatkan dalam `data/trends.json`.*

![Pembiayaan humanoid tahunan melonjak 32x dari 2023 hingga 2025 apabila China dan AS berkongsi kepimpinan](visuals/04_global_capital_and_leadership.png)
*Sumber: Penjejak pelaburan Global Humanoid Atlas (`data/investments.json`) dan metrik negara OpenAlex/Atlas (`data/countries.json`).*

## 2. Seni bina data

- Set data JSON kanonik dalam `data/*.json` berfungsi sebagai sumber kebenaran tunggal.
- Lapisan GeoJSON RFC 7946 dalam `data/geo/*.geojson` mengekod koordinat secara ketat sebagai `[lng, lat]`.
- `scripts/validate_data.py` menguatkuasakan kewajaran koordinat, integriti rujukan, dan kesempurnaan kunci 30 tempatan dalam CI sebelum setiap binaan GitHub Pages.
- `scripts/sync_web_assets.py` menggabungkan `data/`, `i18n/`, `docs/`, dan `docs/visuals/*.png` ke dalam `web/public/content/`.

## 3. Pengalaman peta dwi dan i18n 30 bahasa

- **Glob 3D Atlas (MapLibre GL JS v5)**: Lorekan koroplet gaya Google Trends, 128 hab bandar aktif, kad apung yang kaya, bingkai atmosfera, dan fotografi robot.
- **Peta Heksagon Civilization 4X (HTML5 Canvas)**: Diinspirasikan oleh `karpathy.ai/usaciv`, memetakan metrik penyelidikan sebenar, perkakasan, pembiayaan, dan sumber terbuka ke atas biom, sempadan wilayah, koridor perdagangan, daerah, dan keajaiban.
- **Penyetempatan 30 bahasa**: Kamus UI lengkap dalam `i18n/ui-messages-30lang.json`, nama negara setempat melalui `Intl.DisplayNames`, dan edisi penyelidikan berbilang bahasa (`ko`, `en`, `ja`, `zh-Hans`).
