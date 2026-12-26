from pathlib import Path
from datetime import datetime
import shutil
import traceback
from crewai import LLM

# ============================================================
# AYARLAR
# ============================================================

PROJE_KLASORU = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site")
YEDEK_KLASORU = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site-AJAN-YEDEKLER")

RAPOR_DOSYASI = PROJE_KLASORU / "ajan_analiz_raporu.txt"

DESTEKLENEN_UZANTILAR = {".html", ".css", ".js"}
HARIC_KLASORLER = {
    ".git", ".aider", ".continue", "__pycache__",
    "node_modules", "dist", "build"
}
HARIC_DOSYA_PARCALARI = (
    "yedek", "backup", "eski", ".min.", "how "
)

PARCA_BOYUTU = 6000
MAKS_ANALIZ_CEVABI = 2200

llm = LLM(
    model="ollama/qwen2.5-coder:14b",
    base_url="http://localhost:11434",
    temperature=0.2
)


# ============================================================
# DOSYALARI BUL
# ============================================================

def proje_dosyalarini_listele():
    dosyalar = []

    for dosya in PROJE_KLASORU.rglob("*"):
        if not dosya.is_file():
            continue

        goreli = dosya.relative_to(PROJE_KLASORU)
        if any(parca in HARIC_KLASORLER for parca in goreli.parts):
            continue

        if dosya.suffix.lower() not in DESTEKLENEN_UZANTILAR:
            continue

        ad = dosya.name.lower()
        if any(parca in ad for parca in HARIC_DOSYA_PARCALARI):
            continue

        dosyalar.append(dosya)

    return sorted(dosyalar)


# ============================================================
# DOSYAYI SATIR SINIRLARINI KORUYARAK PARÇALA
# ============================================================

def dosyayi_parcalara_bol(icerik, limit=PARCA_BOYUTU):
    satirlar = icerik.splitlines(keepends=True)
    parcalar = []
    mevcut = ""

    for satir in satirlar:
        if len(mevcut) + len(satir) > limit and mevcut:
            parcalar.append(mevcut)
            mevcut = ""

        # Tek bir satır limitten uzunsa kendi başına bir parça olur.
        if len(satir) > limit:
            if mevcut:
                parcalar.append(mevcut)
                mevcut = ""
            for baslangic in range(0, len(satir), limit):
                parcalar.append(satir[baslangic:baslangic + limit])
        else:
            mevcut += satir

    if mevcut:
        parcalar.append(mevcut)

    return parcalar or [""]


# ============================================================
# QWEN'E SOR
# ============================================================

def yapay_zekaya_sor(metin):
    cevap = llm.call(
        messages=[{"role": "user", "content": metin}]
    )
    return str(cevap).strip()


# ============================================================
# RAPORU GÜVENLİ ŞEKİLDE KAYDET
# ============================================================

def raporu_kaydet(icerik):
    RAPOR_DOSYASI.write_text(icerik, encoding="utf-8")


# ============================================================
# TEK DOSYAYI ANALİZ ET
# ============================================================

def dosyayi_analiz_et(dosya, rapor):
    goreli_yol = dosya.relative_to(PROJE_KLASORU)

    try:
        icerik = dosya.read_text(encoding="utf-8", errors="replace")
    except Exception as hata:
        mesaj = f"\n\nDOSYA OKUNAMADI: {goreli_yol}\nHata: {hata}\n"
        rapor.append(mesaj)
        raporu_kaydet("\n".join(rapor))
        return f"{goreli_yol}: Dosya okunamadı."

    parcalar = dosyayi_parcalara_bol(icerik)
    parca_analizleri = []

    print(f"\nANALİZ EDİLİYOR: {goreli_yol} ({len(parcalar)} parça)")

    for sira, parca in enumerate(parcalar, start=1):
        print(f"  Parça {sira}/{len(parcalar)} gönderiliyor...")

        istem = f"""
Sen deneyimli bir yazılım geliştiricisisin. Türkçe cevap ver.

İncelenen dosya: {goreli_yol}
Dosya parçası: {sira}/{len(parcalar)}

Yalnızca aşağıda verilen gerçek koda dayan.
Kodda görmediğin özellikleri veya hataları uydurma.
Bu parçanın görevini, önemli fonksiyon/değişkenlerini,
diğer dosyalarla olası bağlantılarını ve tespit edilebilen
somut sorunları kısa ve teknik biçimde açıkla.
Parça tek başına kesin karar vermeye yetmiyorsa bunu belirt.
En fazla 180 kelime kullan.

GERÇEK KOD:
{parca}
"""
        try:
            sonuc = yapay_zekaya_sor(istem)
            parca_analizleri.append(f"PARÇA {sira}:\n{sonuc[:MAKS_ANALIZ_CEVABI]}")
        except Exception as hata:
            parca_analizleri.append(f"PARÇA {sira}: Yapay zekâ hatası: {hata}")

    # Aynı dosyanın parça notlarını tek, kısa dosya özetine dönüştür.
    birlestirme_istemi = f"""
Aşağıdaki notlar aynı dosyanın farklı parçalarından çıkarılmıştır.
Bunları tek bir dosya raporunda birleştir. Türkçe yaz.
Kesin olmayan bağlantıları kesinmiş gibi sunma.
Gerçek hata ile geliştirme önerisini birbirinden ayır.
Dosyanın bütününün görülmediği yerlerde bunu belirt.
En fazla 350 kelime kullan.

DOSYA: {goreli_yol}

PARÇA NOTLARI:
{chr(10).join(parca_analizleri)}
"""
    try:
        dosya_ozeti = yapay_zekaya_sor(birlestirme_istemi)
    except Exception as hata:
        dosya_ozeti = "Dosya özeti oluşturulamadı: " + str(hata)
        dosya_ozeti += "\n\n" + "\n\n".join(parca_analizleri)

    rapor.append(
        f"\n\n{'=' * 65}\nDOSYA: {goreli_yol}\n{'=' * 65}\n{dosya_ozeti}"
    )
    raporu_kaydet("\n".join(rapor))

    return f"{goreli_yol}\n{dosya_ozeti}"


# ============================================================
# TÜM PROJEYİ ANALİZ ET
# ============================================================

def projeyi_analiz_et():
    dosyalar = proje_dosyalarini_listele()

    if not dosyalar:
        print("Analiz edilecek HTML, CSS veya JS dosyası bulunamadı.")
        return []

    print(f"\nBulunan kaynak dosyası: {len(dosyalar)}")
    print("Dosyalar parça parça okunacak. Bu işlem zaman alabilir.\n")

    rapor = [
        "FITNESS-SITE PROJE ANALİZ RAPORU",
        f"Oluşturulma: {datetime.now().strftime('%d.%m.%Y %H:%M:%S')}",
        f"Proje klasörü: {PROJE_KLASORU}",
        f"Bulunan kaynak dosyası: {len(dosyalar)}",
        "\nNot: Bu rapor yapay zekânın kaynak kodu incelemesidir; "
        "otomatik test sonucu değildir."
    ]
    raporu_kaydet("\n".join(rapor))

    dosya_ozetleri = []

    for dosya in dosyalar:
        try:
            ozet = dosyayi_analiz_et(dosya, rapor)
            dosya_ozetleri.append(ozet)
        except Exception:
            hata = traceback.format_exc()
            rapor.append(
                f"\nDOSYA ANALİZİNDE BEKLENMEYEN HATA: {dosya.name}\n{hata}"
            )
            raporu_kaydet("\n".join(rapor))
            print(f"Hata oluştu, diğer dosyalara geçiliyor: {dosya.name}")

    print("\nDosya bazlı inceleme tamamlandı. Genel rapor hazırlanıyor...")

    # Son sentez için özetlerin boyutunu sınırla.
    kisa_ozetler = "\n\n".join(dosya_ozetleri)
    if len(kisa_ozetler) > 24000:
        kisa_ozetler = kisa_ozetler[:24000] + "\n[Özetler uzunluk sınırı nedeniyle kısaltıldı.]"

    genel_istem = f"""
Sen kıdemli bir yazılım mimarısın. Türkçe cevap ver.
Aşağıdaki dosya analizlerini kullanarak projenin genel mimarisini açıkla.

Şu başlıkları kullan:
1. Projenin genel yapısı
2. HTML-CSS-JavaScript dosya bağlantıları
3. localStorage ve veri akışı (yalnızca raporlarda kanıt varsa)
4. Tespit edilen somut sorunlar
5. Eksik incelenen veya belirsiz kalan noktalar
6. Öncelik sırasına göre geliştirme önerileri

Sadece aşağıdaki analiz notlarına dayan. Kaynak kodunda doğrulanmayan
bir şeyi kesin bilgi gibi yazma. Dosya raporları birbiriyle çelişirse
bunu belirt.

DOSYA ANALİZLERİ:
{kisa_ozetler}
"""
    try:
        genel_rapor = yapay_zekaya_sor(genel_istem)
    except Exception as hata:
        genel_rapor = f"Genel proje özeti oluşturulamadı: {hata}"

    rapor.append(
        f"\n\n{'#' * 65}\nGENEL PROJE DEĞERLENDİRMESİ\n{'#' * 65}\n{genel_rapor}"
    )
    raporu_kaydet("\n".join(rapor))

    print("\nANALİZ TAMAMLANDI.")
    print(f"Rapor kaydedildi:\n{RAPOR_DOSYASI}")

    return dosya_ozetleri


# ============================================================
# KULLANICI KOMUTU
# ============================================================

def kullanici_komutu_al(dosya_ozetleri):
    print("\n" + "=" * 60)
    print("YEREL KODLAMA AJANI")
    print("=" * 60)
    print("Not: Bu aşama yalnızca öneri/analiz üretir; dosya değiştirmez.")

    komut = input("\nNe yapmamı istiyorsun? ").strip()
    if not komut:
        print("Komut girilmedi.")
        return

    ozetler = "\n\n".join(dosya_ozetleri)
    if len(ozetler) > 24000:
        ozetler = ozetler[:24000] + "\n[Özetler kısaltıldı.]"

    istem = f"""
Sen Fitness-site projesinde çalışan kıdemli bir yazılım geliştiricisin.
Kullanıcının isteğini aşağıdaki kaynak kodu analiz raporlarına dayanarak yanıtla.

Kullanıcı isteği:
{komut}

Kurallar:
- Dosyaları gerçekten görmediğin halde kodlarını biliyormuş gibi davranma.
- Hangi dosyada ne yapılması gerektiğini açıkça belirt.
- Değişiklik yapma ve kodu diske yazma.
- Gerekirse uygulanabilir kod önerisi ver.
- Türkçe cevap ver.

DOSYA ANALİZLERİ:
{ozetler}
"""
    try:
        cevap = yapay_zekaya_sor(istem)
        print("\nAJANIN CEVABI:\n")
        print(cevap)
    except Exception as hata:
        print(f"Yapay zekâ isteği başarısız: {hata}")


# ============================================================
# PROGRAM BAŞLANGICI
# ============================================================

if __name__ == "__main__":
    print("=" * 60)
    print("FITNESS SITE - YEREL KOD ANALİZ AJANI")
    print("=" * 60)

    if not PROJE_KLASORU.exists():
        raise FileNotFoundError(f"Proje klasörü bulunamadı: {PROJE_KLASORU}")

    try:
        print("\nQwen bağlantısı kontrol ediliyor...")
        test = yapay_zekaya_sor("Sadece 'Bağlantı başarılı' yaz.")
        print("Qwen:", test)

        analizler = projeyi_analiz_et()

        if analizler:
            kullanici_komutu_al(analizler)

    except KeyboardInterrupt:
        print("\nİşlem kullanıcı tarafından durduruldu.")
    except Exception:
        print("\nBEKLENMEYEN HATA:")
        print(traceback.format_exc())
        print("\nHata ayrıntıları ekrana yazdırıldı.")
