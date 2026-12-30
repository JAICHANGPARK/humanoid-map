# 00. Ringkasan Eksekutif dan Arsitektur

> Cuplikan (`as_of_date`): `2026-12-30` | Cakupan: data riset global, i18n 30 bahasa, Globe 3D interaktif dan peta heksagonal Civilization

## 1. Visi

**Global Humanoid Map** mengintegrasikan ekosistem robotika humanoid global ke dalam satu atlas dunia interaktif yang mendukung **30 bahasa** (termasuk RTL bahasa Arab, Ibrani, dan Persia). Setiap negara, pusat kota, universitas, OEM robot, pemasok, dan repositori sumber terbuka saling terhubung melalui enam jalur bukti:

1. **Riset dan makalah**: Publikasi OpenAlex dan arXiv yang tertaut ke 600 institusi tergeolokasi (ROR + WGS84).
2. **Tumpukan sumber terbuka**: Perangkat keras, simulasi/RL, whole-body control (WBC), model VLA, set data, dan repositori teleoperasi.
3. **Ukuran pasar dan katalog robot**: Prakiraan institusional (Goldman Sachs, Morgan Stanley, TrendForce), pembongkaran BOM, dan 145 platform yang dilacak.
4. **Arus modal**: 101 putaran pendanaan, kesepakatan M&A, IPO, dan dana panduan pemerintah dengan total $33.5B yang dilacak.
5. **Kebijakan dan standar**: Strategi nasional serta standar keselamatan global termasuk `ISO 10218:2025` dan `ISO 25785-1`.
6. **Media dan berita terkini**: 564 artikel berita multibahasa dari 195 penerbit ditambah 107 kanal, siniar, dan konferensi.

![Riset VLA dan manipulasi mendorong lonjakan publikasi 23x dari 2010 hingga 2026](visuals/02_research_surge_small_multiples.png)
*Sumber: Karya terindeks OpenAlex API (2010 hingga 2026), diagregasi dalam `data/trends.json`.*

![Pendanaan humanoid tahunan melonjak 32x dari 2023 ke 2025 saat Tiongkok dan AS berbagi kepemimpinan](visuals/04_global_capital_and_leadership.png)
*Sumber: Pelacak investasi Global Humanoid Atlas (`data/investments.json`) dan metrik negara OpenAlex/Atlas (`data/countries.json`).*

## 2. Arsitektur data

- Set data JSON kanonis di `data/*.json` berfungsi sebagai sumber kebenaran tunggal.
- Lapisan GeoJSON RFC 7946 di `data/geo/*.geojson` secara ketat menyandikan koordinat sebagai `[lng, lat]`.
- `scripts/validate_data.py` menegakkan validitas koordinat, integritas referensial, dan kelengkapan kunci 30 lokal di CI sebelum setiap build GitHub Pages.
- `scripts/sync_web_assets.py` membundel `data/`, `i18n/`, `docs/`, dan `docs/visuals/*.png` ke dalam `web/public/content/`.

## 3. Pengalaman peta ganda dan i18n 30 bahasa

- **Atlas 3D Globe (MapLibre GL JS v5)**: Pewarnaan koroplet bergaya Google Trends, 128 pusat kota aktif, kartu layang informatif, tepian atmosfer, dan fotografi robot.
- **Civilization 4X Hex Map (HTML5 Canvas)**: Terinspirasi oleh `karpathy.ai/usaciv`, memetakan metrik riset, perangkat keras, pendanaan, dan sumber terbuka nyata ke dalam bioma, batas wilayah, koridor perdagangan, distrik, dan keajaiban.
- **Lokalisasi 30 bahasa**: Kamus UI lengkap di `i18n/ui-messages-30lang.json`, nama negara terlokalisasi melalui `Intl.DisplayNames`, dan edisi riset multibahasa (`ko`, `en`, `ja`, `zh-Hans`).
