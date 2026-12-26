from pathlib import Path
import re
from html.parser import HTMLParser

PROJE = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site")
CIKTI = PROJE / "kod_haritasi_raporu.txt"

HARIC_KLASORLER = {
    ".git", ".aider", ".continue",
    "__pycache__", "node_modules",
    "dist", "build"
}

HARIC_KELIMELER = {
    "yedek", "backup", "eski", "how "
}


def dosyalari_bul():
    bulunanlar = []

    for dosya in PROJE.rglob("*"):
        if not dosya.is_file():
            continue

        if any(parca in HARIC_KLASORLER for parca in dosya.parts):
            continue

        if dosya.suffix.lower() not in {".html", ".js", ".css"}:
            continue

        if any(kelime in dosya.name.lower()
               for kelime in HARIC_KELIMELER):
            continue

        bulunanlar.append(dosya)

    return sorted(bulunanlar)


class HTMLHaritaci(HTMLParser):

    def __init__(self):
        super().__init__()
        self.scriptler = []
        self.cssler = []
        self.idler = set()
        self.siniflar = set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)

        if tag == "script" and a.get("src"):
            self.scriptler.append(a["src"])

        if tag == "link" and a.get("href"):
            if "stylesheet" in a.get("rel", "").lower():
                self.cssler.append(a["href"])

        if a.get("id"):
            self.idler.add(a["id"])

        if a.get("class"):
            self.siniflar.update(a["class"].split())


def javascript_analiz(kod):
    fonksiyonlar = re.findall(
        r"(?:function\s+([a-zA-Z_$][\w$]*)|"
        r"(?:const|let|var)\s+([a-zA-Z_$][\w$]*)\s*=\s*(?:async\s*)?\(?[^=]*?\)?\s*=>)",
        kod
    )

    fonksiyonlar = sorted({
        a or b for a, b in fonksiyonlar if a or b
    })

    id_secicileri = sorted(set(re.findall(
        r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)",
        kod
    )))

    query_idler = sorted(set(re.findall(
        r"querySelector(?:All)?\(\s*['\"]#([\w-]+)",
        kod
    )))

    query_siniflar = sorted(set(re.findall(
        r"querySelector(?:All)?\(\s*['\"]\.([\w-]+)",
        kod
    )))

    depolama = sorted(set(re.findall(
        r"localStorage\.(?:getItem|setItem|removeItem)\(\s*['\"]([^'\"]+)",
        kod
    )))

    return {
        "fonksiyonlar": fonksiyonlar,
        "id_secicileri": sorted(set(id_secicileri + query_idler)),
        "sinif_secicileri": query_siniflar,
        "localstorage": depolama
    }


def rapor_yaz():
    dosyalar = dosyalari_bul()
    icerikler = {}
    satirlar = []

    satirlar.append("FITNESS SITE - KANITA DAYALI KOD HARITASI")
    satirlar.append("=" * 60)

    for dosya in dosyalar:
        try:
            kod = dosya.read_text(encoding="utf-8-sig")
            icerikler[dosya.name] = kod
        except Exception as hata:
            satirlar.append(f"\nOKUNAMADI: {dosya.name} - {hata}")

    # HTML bağlantıları ve elemanları
    html_haritalari = {}

    for dosya in dosyalar:
        if dosya.suffix.lower() != ".html":
            continue

        parser = HTMLHaritaci()

        try:
            parser.feed(icerikler[dosya.name])
        except Exception as hata:
            satirlar.append(f"\nHTML HATA: {dosya.name}: {hata}")

        html_haritalari[dosya.name] = parser

        satirlar.append(f"\n\nHTML DOSYASI: {dosya.name}")
        satirlar.append("-" * 50)
        satirlar.append(f"JavaScript dosyaları: {parser.scriptler}")
        satirlar.append(f"CSS dosyaları: {parser.cssler}")
        satirlar.append(f"HTML ID sayısı: {len(parser.idler)}")
        satirlar.append(f"HTML sınıf sayısı: {len(parser.siniflar)}")

    # JavaScript analizleri
    js_haritalari = {}

    for dosya in dosyalar:
        if dosya.suffix.lower() != ".js":
            continue

        analiz = javascript_analiz(icerikler[dosya.name])
        js_haritalari[dosya.name] = analiz

        satirlar.append(f"\n\nJAVASCRIPT DOSYASI: {dosya.name}")
        satirlar.append("-" * 50)
        satirlar.append(f"Fonksiyonlar: {analiz['fonksiyonlar']}")
        satirlar.append(f"ID seçicileri: {analiz['id_secicileri']}")
        satirlar.append(f"Sınıf seçicileri: {analiz['sinif_secicileri']}")
        satirlar.append(f"localStorage anahtarları: {analiz['localstorage']}")

    # HTML - JavaScript bağlantı kontrolü
    satirlar.append("\n\nHTML - JAVASCRIPT BAĞLANTI KONTROLÜ")
    satirlar.append("=" * 60)

    for html_adi, parser in html_haritalari.items():
        satirlar.append(f"\n{html_adi}")

        for kaynak in parser.scriptler:
            temiz = kaynak.split("?")[0].split("#")[0]
            hedef = (PROJE / temiz).resolve()

            if hedef.exists():
                satirlar.append(f"  BULUNDU: {kaynak}")
            else:
                satirlar.append(f"  BULUNAMADI: {kaynak}")

    # HTML - JavaScript ID karşılaştırması
    satirlar.append("\n\nHTML - JAVASCRIPT ID KONTROLÜ")
    satirlar.append("=" * 60)

    for js_adi, analiz in js_haritalari.items():
        satirlar.append(f"\nJS: {js_adi}")

        kullanan_sayfalar = []

        for html_adi, parser in html_haritalari.items():
            if js_adi in parser.scriptler:
                kullanan_sayfalar.append((html_adi, parser))

        if not kullanan_sayfalar:
            satirlar.append("  HTML bağlantısı bulunamadı.")
            continue

        for html_adi, parser in kullanan_sayfalar:
            eksikler = (
                set(analiz["id_secicileri"]) - parser.idler
            )

            satirlar.append(f"  HTML: {html_adi}")
            satirlar.append(
                f"  HTML'de bulunamayan ID'ler: {sorted(eksikler)}"
            )

    # Genel dosya listesi
    satirlar.append("\n\nTARANAN DOSYALAR")
    satirlar.append("=" * 60)

    for dosya in dosyalar:
        satirlar.append(
            f"{dosya.name} ({len(icerikler.get(dosya.name, ''))} karakter)"
        )

    CIKTI.write_text("\n".join(satirlar), encoding="utf-8")

    print("\nANALİZ TAMAMLANDI.")
    print(f"Taranan dosya: {len(dosyalar)}")
    print(f"Rapor: {CIKTI}")


if __name__ == "__main__":
    rapor_yaz()