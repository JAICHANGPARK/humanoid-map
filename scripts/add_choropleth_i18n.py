#!/usr/bin/env python3
"""Append choropleth & city-hub UI keys for all 30 locales into ui-messages-30lang.json."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATH = ROOT / "i18n" / "ui-messages-30lang.json"

NEW_KEYS = {
    "color_by": {
        "en": "Map shading", "ko": "지도 색상 기준", "zh-Hans": "地图着色指标", "zh-Hant": "地圖著色指標",
        "ja": "地図の色分け", "de": "Kartenfärbung", "fr": "Coloration", "es": "Sombreado",
        "pt": "Cor do mapa", "it": "Colorazione", "nl": "Kaartkleuring", "sv": "Kartfärg",
        "no": "Kartfarge", "da": "Kortfarve", "fi": "Karttaväritys", "pl": "Kolorowanie mapy",
        "cs": "Barva mapy", "ru": "Цвет карты", "uk": "Колір карти", "tr": "Harita rengi",
        "ar": "تلوين الخريطة", "he": "צביעת המפה", "fa": "رنگ‌بندی نقشه", "hi": "मानचित्र रंग",
        "bn": "মানচিত্রের রঙ", "vi": "Tô màu bản đồ", "th": "สีบนแผนที่", "id": "Warna peta",
        "ms": "Warna peta", "fil": "Kulay ng mapa",
    },
    "metric_activity": {
        "en": "Activity index", "ko": "활성도 지수", "zh-Hans": "活跃度指数", "zh-Hant": "活躍度指數",
        "ja": "活発度指数", "de": "Aktivitätsindex", "fr": "Indice d'activité", "es": "Índice de actividad",
        "pt": "Índice de atividade", "it": "Indice di attività", "nl": "Activiteitsindex", "sv": "Aktivitetsindex",
        "no": "Aktivitetsindeks", "da": "Aktivitetsindeks", "fi": "Aktiivisuusindeksi", "pl": "Indeks aktywności",
        "cs": "Index aktivity", "ru": "Индекс активности", "uk": "Індекс активності", "tr": "Etkinlik endeksi",
        "ar": "مؤشر النشاط", "he": "מדד פעילות", "fa": "شاخص فعالیت", "hi": "सक्रियता सूचकांक",
        "bn": "সক্রিয়তা সূচক", "vi": "Chỉ số hoạt động", "th": "ดัชนีความคึกคัก", "id": "Indeks aktivitas",
        "ms": "Indeks aktiviti", "fil": "Indeks ng aktibidad",
    },
    "layer_cities": {
        "en": "Active cities", "ko": "주요 도시 허브", "zh-Hans": "活跃城市", "zh-Hant": "活躍城市",
        "ja": "主要都市ハブ", "de": "Aktive Städte", "fr": "Villes actives", "es": "Ciudades activas",
        "pt": "Cidades ativas", "it": "Città attive", "nl": "Actieve steden", "sv": "Aktiva städer",
        "no": "Aktive byer", "da": "Aktive byer", "fi": "Aktiiviset kaupungit", "pl": "Aktywne miasta",
        "cs": "Aktivní města", "ru": "Активные города", "uk": "Активні міста", "tr": "Aktif şehirler",
        "ar": "المدن النشطة", "he": "ערים פעילות", "fa": "شهرهای فعال", "hi": "सक्रिय शहर",
        "bn": "সক্রিয় শহর", "vi": "Thành phố sôi động", "th": "เมืองหลัก", "id": "Kota aktif",
        "ms": "Bandar aktif", "fil": "Aktibong lungsod",
    },
    "activity_index": {
        "en": "Activity index", "ko": "활성도 지수", "zh-Hans": "活跃度指数", "zh-Hant": "活躍度指數",
        "ja": "活発度指数", "de": "Aktivitätsindex", "fr": "Indice d'activité", "es": "Índice de actividad",
        "pt": "Índice de atividade", "it": "Indice di attività", "nl": "Activiteitsindex", "sv": "Aktivitetsindex",
        "no": "Aktivitetsindeks", "da": "Aktivitetsindeks", "fi": "Aktiivisuusindeksi", "pl": "Indeks aktywności",
        "cs": "Index aktivity", "ru": "Индекс активности", "uk": "Індекс активності", "tr": "Etkinlik endeksi",
        "ar": "مؤشر النشاط", "he": "מדד פעילות", "fa": "شاخص فعالیت", "hi": "सक्रियता सूचकांक",
        "bn": "সক্রিয়তা সূচক", "vi": "Chỉ số hoạt động", "th": "ดัชนีความคึกคัก", "id": "Indeks aktivitas",
        "ms": "Indeks aktiviti", "fil": "Indeks ng aktibidad",
    },
    "click_for_details": {
        "en": "Click for full profile", "ko": "클릭하여 상세 보기", "zh-Hans": "点击查看完整档案", "zh-Hant": "點擊查看完整檔案",
        "ja": "クリックで詳細を表示", "de": "Für Details klicken", "fr": "Cliquer pour les détails", "es": "Clic para ver perfil",
        "pt": "Clique para detalhes", "it": "Clicca per dettagli", "nl": "Klik voor details", "sv": "Klicka för detaljer",
        "no": "Klikk for detaljer", "da": "Klik for detaljer", "fi": "Klikkaa lisätietoihin", "pl": "Kliknij po szczegóły",
        "cs": "Klikněte pro profil", "ru": "Нажмите для подробностей", "uk": "Натисніть для деталей", "tr": "Detay için tıklayın",
        "ar": "انقر لعرض التفاصيل", "he": "לחץ לפרטים מלאים", "fa": "برای جزئیات کلیک کنید", "hi": "विवरण के लिए क्लिक करें",
        "bn": "বিস্তারিত দেখতে ক্লিক করুন", "vi": "Nhấp để xem chi tiết", "th": "คลิกเพื่อดูรายละเอียด", "id": "Klik untuk detail",
        "ms": "Klik untuk butiran", "fil": "I-click para sa detalye",
    },
    "low": {
        "en": "Low", "ko": "낮음", "zh-Hans": "低", "zh-Hant": "低",
        "ja": "低", "de": "Niedrig", "fr": "Faible", "es": "Bajo",
        "pt": "Baixo", "it": "Basso", "nl": "Laag", "sv": "Låg",
        "no": "Lav", "da": "Lav", "fi": "Matala", "pl": "Niski",
        "cs": "Nízký", "ru": "Низкий", "uk": "Низький", "tr": "Düşük",
        "ar": "منخفض", "he": "נמוך", "fa": "کم", "hi": "कम",
        "bn": "কম", "vi": "Thấp", "th": "ต่ำ", "id": "Rendah",
        "ms": "Rendah", "fil": "Mababa",
    },
    "high": {
        "en": "High", "ko": "높음", "zh-Hans": "高", "zh-Hant": "高",
        "ja": "高", "de": "Hoch", "fr": "Élevé", "es": "Alto",
        "pt": "Alto", "it": "Alto", "nl": "Hoog", "sv": "Hög",
        "no": "Høy", "da": "Høj", "fi": "Korkea", "pl": "Wysoki",
        "cs": "Vysoký", "ru": "Высокий", "uk": "Високий", "tr": "Yüksek",
        "ar": "مرتفع", "he": "גבוה", "fa": "زیاد", "hi": "उच्च",
        "bn": "বেশি", "vi": "Cao", "th": "สูง", "id": "Tinggi",
        "ms": "Tinggi", "fil": "Mataas",
    },
    "no_data": {
        "en": "No tracked data", "ko": "집계 데이터 없음", "zh-Hans": "暂无统计数据", "zh-Hant": "暫無統計資料",
        "ja": "集計データなし", "de": "Keine Daten erfasst", "fr": "Aucune donnée suivie", "es": "Sin datos registrados",
        "pt": "Sem dados registrados", "it": "Nessun dato rilevato", "nl": "Geen gegevens", "sv": "Inga data",
        "no": "Ingen data", "da": "Ingen data", "fi": "Ei tietoja", "pl": "Brak danych",
        "cs": "Žádná data", "ru": "Нет данных", "uk": "Немає даних", "tr": "Veri yok",
        "ar": "لا توجد بيانات مرصودة", "he": "אין נתונים במעקב", "fa": "داده‌ای ثبت نشده", "hi": "कोई डेटा नहीं",
        "bn": "কোনো তথ্য নেই", "vi": "Chưa có dữ liệu", "th": "ไม่มีข้อมูล", "id": "Belum ada data",
        "ms": "Tiada data", "fil": "Walang datos",
    },
    "city_hub": {
        "en": "City hub", "ko": "도시 허브", "zh-Hans": "城市枢纽", "zh-Hant": "城市樞紐",
        "ja": "都市ハブ", "de": "Stadt-Hub", "fr": "Pôle urbain", "es": "Polo urbano",
        "pt": "Polo urbano", "it": "Hub urbano", "nl": "Stedelijke hub", "sv": "Stadshub",
        "no": "Byknutepunkt", "da": "Byhub", "fi": "Kaupunkikeskus", "pl": "Hub miejski",
        "cs": "Městský hub", "ru": "Городской хаб", "uk": "Міський хаб", "tr": "Şehir merkezi",
        "ar": "مركز حضري", "he": "מוקד עירוני", "fa": "قطب شهری", "hi": "शहरी केंद्र",
        "bn": "শহরের কেন্দ্র", "vi": "Trung tâm đô thị", "th": "ศูนย์กลางเมือง", "id": "Pusat kota",
        "ms": "Hab bandar", "fil": "Sentro ng lungsod",
    },
    "key_entities": {
        "en": "Key organizations", "ko": "주요 기관·기업", "zh-Hans": "主要机构与企业", "zh-Hant": "主要機構與企業",
        "ja": "主要機関・企業", "de": "Wichtige Organisationen", "fr": "Acteurs clés", "es": "Organizaciones clave",
        "pt": "Principais organizações", "it": "Organizzazioni chiave", "nl": "Belangrijke organisaties", "sv": "Nyckelorganisationer",
        "no": "Viktige aktører", "da": "Centrale aktører", "fi": "Keskeiset toimijat", "pl": "Kluczowe organizacje",
        "cs": "Klíčové organizace", "ru": "Ключевые организации", "uk": "Ключові організації", "tr": "Önemli kuruluşlar",
        "ar": "أبرز الجهات", "he": "ארגונים מרכזיים", "fa": "نهادهای کلیدی", "hi": "प्रमुख संगठन",
        "bn": "প্রধান সংস্থা", "vi": "Tổ chức tiêu biểu", "th": "องค์กรสำคัญ", "id": "Organisasi utama",
        "ms": "Organisasi utama", "fil": "Pangunahing organisasyon",
    },
}

data = json.loads(PATH.read_text(encoding="utf-8"))
locales = data["locales"]
for key, vals in NEW_KEYS.items():
    for loc in locales:
        assert vals.get(loc, "").strip(), f"Missing {key}.{loc}"
    data["messages"][key] = vals

data["key_count"] = len(data["messages"])
PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Updated {PATH}: {data['key_count']} keys x {len(locales)} locales.")
