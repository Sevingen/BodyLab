
from pathlib import Path
from crewai import Agent, Task, Crew, LLM

# =====================================
# PROJE AYARLARI
# =====================================

PROJE_KLASORU = Path(
    r"C:\Users\Bilgisayar\Desktop\Fitness-site"
)

MAX_DOSYA_BOYUTU = 10000
MAX_TOPLAM_BOYUT = 60000

# Yedek ve gereksiz dosyaları analiz dışında tut
HARIC_TUT = [
    "yedek",
    ".son-hali",
    "test_ollama.py"
]

# =====================================
# PROJE DOSYALARINI OKU
# =====================================

def proje_dosyalarini_oku():

    desteklenen_uzantilar = [
        ".html",
        ".css",
        ".js"
    ]

    dosya_icerikleri = []
    toplam_boyut = 0

    dosyalar = sorted(PROJE_KLASORU.iterdir())

    for dosya in dosyalar:

        if not dosya.is_file():
            continue

        if dosya.suffix.lower() not in desteklenen_uzantilar:
            continue

        if any(
            kelime in dosya.name.lower()
            for kelime in HARIC_TUT
        ):
            continue

        try:
            icerik = dosya.read_text(
                encoding="utf-8",
                errors="replace"
            )

            icerik = icerik[:MAX_DOSYA_BOYUTU]

            if toplam_boyut + len(icerik) > MAX_TOPLAM_BOYUT:
                print(f"Boyut sınırı nedeniyle atlandı: {dosya.name}")
                continue

            dosya_metni = f"""
=====================================
DOSYA: {dosya.name}
=====================================

{icerik}

"""

            dosya_icerikleri.append(dosya_metni)
            toplam_boyut += len(icerik)

            print(f"Okundu: {dosya.name}")

        except Exception as hata:
            print(f"Okuma hatası: {dosya.name} - {hata}")

    return "\n".join(dosya_icerikleri)


# =====================================
# OLLAMA BAĞLANTISI
# =====================================

llm = LLM(
    model="ollama/qwen2.5-coder:14b",
    base_url="http://localhost:11434",
    temperature=0.2,
    context_window_size=32768
)

# =====================================
# PROJE DOSYALARINI AL
# =====================================

print("\nProje dosyaları okunuyor...\n")

proje_icerigi = proje_dosyalarini_oku()

if not proje_icerigi.strip():
    raise Exception("Analiz edilecek proje dosyası bulunamadı!")

print("\nDosyalar başarıyla okundu.")
print("Yapay zekâ analizine başlanıyor...\n")


# =====================================
# YAZILIM AJANI
# =====================================

agent = Agent(
    role="Kıdemli Full Stack Web Geliştirici",
    goal="Fitness web projesinin mevcut mimarisini anlamak ve analiz etmek",
    backstory="""
    HTML, CSS ve JavaScript konusunda uzman,
    deneyimli bir yazılım geliştiricisin.

    Sana verilen mevcut kodları dikkatlice incelemelisin.
    Olmayan özellikleri varmış gibi anlatmamalısın.
    Tahminlerini gerçek bilgilerden ayırmalısın.
    """,
    llm=llm,
    verbose=True,
    allow_delegation=False
)


# =====================================
# ANALİZ GÖREVİ
# =====================================

task = Task(
    description=f"""
    Aşağıda gerçek bir fitness web sitesinin kaynak kodları bulunuyor.

    Bu kodları dikkatlice incele.

    İSTENEN ANALİZ:

    1. Projenin genel amacını açıkla.
    2. Her HTML dosyasının görevini açıkla.
    3. JavaScript dosyalarının görevlerini açıkla.
    4. CSS dosyasının tasarımdaki rolünü açıkla.
    5. HTML ve JavaScript dosyaları arasındaki bağlantıları tespit et.
    6. localStorage kullanımlarını ve saklanan verileri belirle.
    7. Projenin mevcut özelliklerini listele.
    8. Kod yapısındaki sorunları ve eksiklikleri belirt.
    9. Geliştirme için öncelik sırasına göre öneriler sun.

    ÖNEMLİ KURALLAR:

    - Sadece sana verilen kaynak kodlarına dayan.
    - Kodda bulunmayan özellikleri uydurma.
    - Bir dosyanın içeriği eksikse bunu belirt.
    - Mevcut mimariyi değiştirmeyi önerme; önce analiz et.
    - Hiçbir dosyayı değiştirme veya silme.

    Sonucu Türkçe ve başlıklar halinde hazırla.

    =====================================
    PROJE KAYNAK KODLARI
    =====================================

    {proje_icerigi}
    """,
    expected_output="""
    Projenin mevcut yapısını, özelliklerini,
    dosya bağlantılarını, eksikliklerini ve
    geliştirme önerilerini içeren kapsamlı Türkçe analiz raporu.
    """,
    agent=agent
)


# =====================================
# CREW
# =====================================

crew = Crew(
    agents=[agent],
    tasks=[task],
    verbose=True
)

result = crew.kickoff()


# =====================================
# SONUÇ
# =====================================

print("\n")
print("=" * 60)
print("FITNESS SITE ANALİZİ TAMAMLANDI")
print("=" * 60)

print(result)

# Raporu dosyaya kaydet
rapor_yolu = PROJE_KLASORU / "proje-analiz-raporu.txt"

rapor_yolu.write_text(
    str(result),
    encoding="utf-8"
)

print(f"\nRapor kaydedildi: {rapor_yolu}")
