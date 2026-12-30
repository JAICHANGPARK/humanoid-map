# 00. Yönetici Özeti ve Mimari

> Anlık görüntü (`as_of_date`): `2026-12-30` | Kapsam: küresel araştırma verileri, 30 dilli i18n, etkileşimli 3B Küre ve Civilization altıgen haritası

## 1. Vizyon

**Global Humanoid Map**, küresel insansı robotik ekosistemini **30 dili** (Arapça, İbranice ve Farsça RTL dahil) destekleyen tek bir etkileşimli dünya atlası üzerinde birleştirir. Her ülke, şehir merkezi, üniversite, robot OEM'i, tedarikçi ve açık kaynaklı depo altı kanıt izini birbirine bağlar:

1. **Araştırma ve makaleler**: 600 coğrafi konumlu kuruma (ROR + WGS84) bağlanan OpenAlex ve arXiv yayınları.
2. **Açık kaynak yığını**: Donanım, simülasyon/RL, tüm vücut kontrolü (WBC), VLA modelleri, veri kümeleri ve teleoperasyon depoları.
3. **Pazar büyüklüğü ve robot kataloğu**: Kurumsal tahminler (Goldman Sachs, Morgan Stanley, TrendForce), BOM maliyet analizi ve izlenen 145 platform.
4. **Sermaye akışları**: Toplam $33.5B tutarında izlenen 101 finansman turu, M&A anlaşması, halka arz (IPO) ve devlet yönlendirme fonu.
5. **Politikalar ve standartlar**: Ulusal stratejiler ile `ISO 10218:2025` ve `ISO 25785-1` dahil küresel güvenlik standartları.
6. **Medya ve canlı haberler**: 195 yayıncıdan 564 çok dilli haber makalesi ile 107 kanal, podcast ve konferans.

![VLA ve manipülasyon araştırmaları 2010'dan 2026'ya yayınlarda 23x artış sağladı](visuals/02_research_surge_small_multiples.png)
*Kaynaklar: OpenAlex API dizinli çalışmalar (2010 - 2026), `data/trends.json` içinde toplulaştırılmıştır.*

![Çin ve ABD liderliği paylaşırken yıllık insansı robot finansmanı 2023'ten 2025'e 32x sıçradı](visuals/04_global_capital_and_leadership.png)
*Kaynaklar: Global Humanoid Atlas yatırım izleyicisi (`data/investments.json`) ve OpenAlex/Atlas ülke metrikleri (`data/countries.json`).*

## 2. Veri mimarisi

- `data/*.json` içindeki kanonik JSON veri kümeleri tek doğruluk kaynağı olarak görev yapar.
- `data/geo/*.geojson` içindeki RFC 7946 GeoJSON katmanları koordinatları kesin olarak `[lng, lat]` biçiminde kodlar.
- `scripts/validate_data.py`, her GitHub Pages derlemesinden önce CI'da koordinat tutarlılığını, başvurusal bütünlüğü ve 30 yerel ayar anahtar eksiksizliğini zorunlu kılar.
- `scripts/sync_web_assets.py`, `data/`, `i18n/`, `docs/` ve `docs/visuals/*.png` varlıklarını `web/public/content/` içine paketler.

## 3. Çift harita deneyimi ve 30 dilli i18n

- **Atlas 3B Küre (MapLibre GL JS v5)**: Google Trends tarzı koroplet gölgelendirme, 128 aktif şehir merkezi, zengin üzerine gelme kartları, atmosferik kenar halkası ve robot fotoğrafları.
- **Civilization 4X Altıgen Haritası (HTML5 Canvas)**: `karpathy.ai/usaciv` çalışmasından esinlenerek gerçek araştırma, donanım, finansman ve açık kaynak metriklerini biyomlara, bölge sınırlarına, ticaret koridorlarına, bölgelere ve harikalara eşler.
- **30 dilli yerelleştirme**: `i18n/ui-messages-30lang.json` içinde tam kullanıcı arayüzü sözlüğü, `Intl.DisplayNames` aracılığıyla yerelleştirilmiş ülke adları ve çok dilli araştırma sürümleri (`ko`, `en`, `ja`, `zh-Hans`).
