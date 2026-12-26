from pathlib import Path
from datetime import datetime
import shutil
import subprocess
import tempfile
import traceback
from crewai import LLM

# ============================================================
# AYARLAR
# ============================================================

PROJE_KLASORU = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site")
YEDEK_KLASORU = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site-AJAN-YEDEKLER")

RAPOR_DOSYASI = PROJE_KLASORU / "ajan_analiz_raporu.txt"
KOD_HARITASI_RAPORU = PROJE_KLASORU / "kod_haritasi_v2_raporu.txt"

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
    temperature=0.1,
    num_predict=8192,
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
# KOD HARİTASI V2 RAPORUNU OKU
# ============================================================

def kod_haritasi_raporunu_oku(limit=8000):
    if not KOD_HARITASI_RAPORU.exists():
        return "Kod haritasi v2 raporu bulunamadi."

    icerik = KOD_HARITASI_RAPORU.read_text(encoding="utf-8", errors="replace")
    if len(icerik) > limit:
        return icerik[:limit] + "\n[Kod haritasi raporu kisaltildi.]"
    return icerik


# ============================================================
# ÇIKTI TEMİZLİĞİ VE DOĞRULAMA KAPILARI
# ============================================================

def kod_blogunu_temizle(ham_metin):
    metin = ham_metin.strip()
    satirlar = metin.splitlines()

    if satirlar and satirlar[0].strip().lower() in {
        "```", "```javascript", "```js", "```html", "```css", "javascript", "js", "html", "css"
    }:
        satirlar = satirlar[1:]

    if satirlar and satirlar[-1].strip() == "```":
        satirlar = satirlar[:-1]

    return "\n".join(satirlar).strip()


def js_sozdizimi_gecerli_mi(icerik):
    try:
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as gecici:
            gecici.write(icerik)
            gecici_yol = Path(gecici.name)

        try:
            sonuc = subprocess.run(
                ["node", "--check", str(gecici_yol)],
                capture_output=True,
                text=True,
                timeout=15,
            )
            if sonuc.returncode != 0:
                print("JS sözdizimi hatası (node --check):")
                print(sonuc.stderr.strip() or sonuc.stdout.strip())
                return False
            return True
        finally:
            gecici_yol.unlink(missing_ok=True)
    except FileNotFoundError:
        print("UYARI: 'node' bulunamadı, JS sözdizimi kontrolü atlandı.")
        return True
    except Exception as hata:
        print(f"UYARI: node --check çalıştırılamadı: {hata}")
        return True


def cikti_guvenli_mi(hedef_dosya, mevcut_kod, yeni_kod):
    yasak_ifadeler = (
        "Bu JavaScript kodu",
        "```",
        "İşte kodun ana işlevleri",
        "Açıklama:",
    )
    if any(ifade in yeni_kod for ifade in yasak_ifadeler):
        print("ENGEL: Çıktı kod yerine markdown veya açıklama metni içeriyor.")
        return False

    if len(mevcut_kod) > 500 and len(yeni_kod) < len(mevcut_kod) * 0.65:
        print(
            f"ENGEL: Çıktı çok kısa ({len(yeni_kod)} / {len(mevcut_kod)} karakter). "
            "Kırpılmış olabileceği için yazma iptal edildi."
        )
        return False

    if Path(hedef_dosya).suffix.lower() == ".js":
        if not js_sozdizimi_gecerli_mi(yeni_kod):
            return False

    return True


# ============================================================
# YEDEKLEME VE GÜVENLİ YAZMA (ONAYLI)
# ============================================================

def dosya_yedekle(goreli_yol_str, oturum_damgasi):
    kaynak = PROJE_KLASORU / goreli_yol_str
    if not kaynak.exists():
        return None

    hedef = YEDEK_KLASORU / oturum_damgasi / goreli_yol_str
    hedef.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(kaynak, hedef)
    return hedef


def onayli_dosya_yaz(goreli_yol_str, yeni_icerik, oturum_damgasi):
    hedef = (PROJE_KLASORU / goreli_yol_str).resolve()
    kok = PROJE_KLASORU.resolve()

    if kok not in hedef.parents and hedef != kok:
        print(f"Güvenlik engeli: Proje dışı yol reddedildi -> {goreli_yol_str}")
        return False

    print(f"\nHedef dosya: {goreli_yol_str} ({len(yeni_icerik)} karakter)")
    onay = input("Bu dosyayı yedekleyip güncellemek istiyor musun? (e/h): ").strip().lower()
    if onay != "e":
        print("Değişiklik iptal edildi.")
        return False

    yedek = dosya_yedekle(goreli_yol_str, oturum_damgasi)
    if yedek:
        print(f"Yedek alındı: {yedek}")

    hedef.parent.mkdir(parents=True, exist_ok=True)
    hedef.write_text(yeni_icerik, encoding="utf-8")
    print(f"Güncellendi: {hedef}")
    return True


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
    harita_ozeti = kod_haritasi_raporunu_oku()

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
        "otomatik test sonucu değildir.",
        "\n--- DETERMINİSTİK KOD HARİTASI V2 ÖZETİ ---\n" + harita_ozeti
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

    kisa_ozetler = "\n\n".join(dosya_ozetleri)
    if len(kisa_ozetler) > 22000:
        kisa_ozetler = kisa_ozetler[:22000] + "\n[Özetler uzunluk sınırı nedeniyle kısaltıldı.]"

    genel_istem = f"""
Sen kıdemli bir yazılım mimarısın. Türkçe cevap ver.
Aşağıdaki deterministik kod haritası ve dosya analizlerini kullanarak projenin genel mimarisini açıkla.

Şu başlıkları kullan:
1. Projenin genel yapısı
2. HTML-CSS-JavaScript dosya bağlantıları
3. localStorage ve veri akışı (yalnızca raporlarda kanıt varsa)
4. Tespit edilen somut sorunlar
5. Eksik incelenen veya belirsiz kalan noktalar
6. Öncelik sırasına göre geliştirme önerileri

Sadece aşağıdaki verilere dayan. Kod haritasında kesin hata yoksa uydurma.

KOD HARİTASI V2:
{harita_ozeti}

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
# KULLANICI KOMUTU (PLAN + OPSİYONEL ONAYLI YAZMA)
# ============================================================

def dar_baglam_dosya_guncelle(oturum_damgasi):
    print("\n" + "=" * 60)
    print("DAR BAĞLAM AJAN MODU (HIZLI / ODAKLI)")
    print("=" * 60)

    hedef_dosya = input("Hedef dosya (örn. beslenme.html veya beslenme.js): ").strip()
    if not hedef_dosya:
        print("Dosya adı girilmedi.")
        return

    kaynak = PROJE_KLASORU / hedef_dosya
    if not kaynak.exists():
        print(f"Dosya bulunamadı: {kaynak}")
        return

    komut = input("İstek: ").strip()
    if not komut:
        print("Komut girilmedi.")
        return

    mevcut_kod = kaynak.read_text(encoding="utf-8", errors="replace")
    harita_ozeti = kod_haritasi_raporunu_oku(limit=2500)

    istem = f"""
Sen {hedef_dosya} dosyasini guncelleyen yerel bir kodlama ajanisin.
Kurallar:
- Vanilla HTML/CSS/JS mimarisini koru.
- localStorage anahtari 'bodylabBeslenmeGunlugu' ve ogun yapisi (kahvalti, ogle, aksam, ara) bozulmasin.
- Aciklama, yorum veya markdown ``` blogu yazma; yalnizca dosyanin TAM guncellenmis icerigini dondur.
- Mevcut satirlari kirpma veya silme.

KOD HARITASI OZETI:
{harita_ozeti}

ISTEK:
{komut}

MEVCUT KOD ({hedef_dosya}):
{mevcut_kod}
"""
    try:
        ham_cevap = yapay_zekaya_sor(istem)
        yeni_kod = kod_blogunu_temizle(ham_cevap)

        if not cikti_guvenli_mi(hedef_dosya, mevcut_kod, yeni_kod):
            print("Güncelleme yazılmadı (mevcut dosya korundu).")
            return

        onayli_dosya_yaz(hedef_dosya, yeni_kod, oturum_damgasi)
    except Exception as hata:
        print(f"Güncelleme başarısız: {hata}")

# ============================================================
# PROGRAM BAŞLANGICI
# ============================================================

if __name__ == "__main__":
    print("=" * 60)
    print("FITNESS SITE - YEREL KOD ANALİZ AJANI")
    print("=" * 60)

    if not PROJE_KLASORU.exists():
        raise FileNotFoundError(f"Proje klasörü bulunamadı: {PROJE_KLASORU}")

    oturum_damgasi = datetime.now().strftime("%Y%m%d_%H%M%S")

    try:
        print("\nQwen bağlantısı kontrol ediliyor...")
        test = yapay_zekaya_sor("Sadece 'Bağlantı başarılı' yaz.")
        print("Qwen:", test)

        while True:
            dar_baglam_dosya_guncelle(oturum_damgasi)
            devam = input("\nBaşka bir dosya güncelleyelim mi? (e/h): ").strip().lower()
            if devam != "e":
                break

    except KeyboardInterrupt:
        print("\nİşlem kullanıcı tarafından durduruldu.")
    except Exception:
        print("\nBEKLENMEYEN HATA:")
        print(traceback.format_exc())
        print("\nHata ayrıntıları ekrana yazdırıldı.")