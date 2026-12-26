from pathlib import Path
import re
import json

PROJE_KLASORU = Path(r"C:\Users\Bilgisayar\Desktop\Fitness-site")
RAPOR_YOLU = PROJE_KLASORU / "kod_haritasi_v2_raporu.txt"

HARIC_KLASORLER = {
    ".git", ".aider", ".continue", "__pycache__",
    "node_modules", "dist", "build"
}
HARIC_PARCALAR = ("yedek", "backup", "eski", ".min.", "how")


def haric_mi(yol: Path) -> bool:
    if any(parca in HARIC_KLASORLER for parca in yol.parts):
        return True
    ad = yol.name.lower()
    return any(p in ad for p in HARIC_PARCALAR)


def dosyalari_topla(kok: Path):
    html_ler, js_ler, css_ler = [], [], []
    for p in kok.rglob("*"):
        if not p.is_file() or haric_mi(p):
            continue
        if p.suffix.lower() == ".html":
            html_ler.append(p)
        elif p.suffix.lower() == ".js":
            js_ler.append(p)
        elif p.suffix.lower() == ".css":
            css_ler.append(p)
    return sorted(html_ler), sorted(js_ler), sorted(css_ler)


def metin_oku(yol: Path) -> str:
    for enc in ("utf-8", "utf-8-sig", "cp1254", "latin-1"):
        try:
            return yol.read_text(encoding=enc)
        except UnicodeDecodeError:
            continue
    return yol.read_text(encoding="utf-8", errors="replace")


def html_analiz(yol: Path, icerik: str):
    css_baglanti = re.findall(r'<link[^>]+href=["\']([^"\']+)["\']', icerik, re.I)
    script_baglanti = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', icerik, re.I)
    idler = sorted(set(re.findall(r'\bid=["\']([^"\']+)["\']', icerik)))
    classlar = sorted(set(re.findall(r'\bclass=["\']([^"\']+)["\']', icerik)))
    return {
        "css": css_baglanti,
        "js": script_baglanti,
        "cdn": [s for s in script_baglanti + css_baglanti if s.startswith(("http://", "https://"))],
        "idler": idler,
        "classlar": classlar,
    }


def js_analiz(yol: Path, icerik: str):
    fonksiyonlar = sorted(set(
        re.findall(r'\bfunction\s+([A-Za-z0-9_çğıöşüÇĞİÖŞÜ]+)\s*\(', icerik)
        + re.findall(r'\b(?:const|let|var)\s+([A-Za-z0-9_çğıöşüÇĞİÖŞÜ]+)\s*=\s*(?:async\s*)?\(', icerik)
    ))
    get_by_id = sorted(set(re.findall(r'getElementById\(["\']([^"\']+)["\']\)', icerik)))
    query_sel = sorted(set(re.findall(r'querySelector(?:All)?\(["\']([^"\']+)["\']\)', icerik)))
    ls_anahtar = sorted(set(re.findall(r'localStorage\.(?:getItem|setItem|removeItem)\(["\']([^"\']+)["\']\)', icerik)))

    dinamik_olusan = sorted(set(
        re.findall(r'createElement\(["\']([^"\']+)["\']\)', icerik)
        + re.findall(r'\.id\s*=\s*["\']([^"\']+)["\']', icerik)
    ))
    dinamik_sinyal = bool(re.search(r'\b(innerHTML|insertAdjacentHTML|createElement)\b', icerik))

    # Fonksiyon bazli kisa cagri ve DOM ozeti
    fonksiyon_detay = []
    for ad in fonksiyonlar:
        eslesme = re.search(rf'(?:function\s+{re.escape(ad)}\s*\([^)]*\)|{re.escape(ad)}\s*=\s*(?:async\s*)?\([^)]*\)\s*=>?)\s*\{{', icerik)
        if not eslesme:
            continue
        bas = eslesme.end()
        blok = icerik[bas:bas + 1200]
        cagrilar = sorted({
            c for c in re.findall(r'\b([A-Za-z0-9_]+)\s*\(', blok)
            if c in fonksiyonlar and c != ad
        })
        dom_erisim = sorted(set(re.findall(r'getElementById\(["\']([^"\']+)["\']\)', blok)))
        fonksiyon_detay.append((ad, cagrilar, dom_erisim))

    return {
        "fonksiyonlar": fonksiyonlar,
        "fonksiyon_detay": fonksiyon_detay,
        "get_by_id": get_by_id,
        "query_sel": query_sel,
        "localStorage": ls_anahtar,
        "dinamik_olusan": dinamik_olusan,
        "dinamik_sinyal": dinamik_sinyal,
    }


def main():
    html_ler, js_ler, css_ler = dosyalari_topla(PROJE_KLASORU)

    html_veri = {p.name: html_analiz(p, metin_oku(p)) for p in html_ler}
    js_veri = {p.name: js_analiz(p, metin_oku(p)) for p in js_ler}

    tum_html_idler = {i for v in html_veri.values() for i in v["idler"]}
    tum_dinamik_idler = {i for v in js_veri.values() for i in v["dinamik_olusan"]}

    kesin_hatalar = []
    olasi_durumlar = []

    for h_ad, v in html_veri.items():
        for src in v["js"]:
            if src.startswith(("http://", "https://")):
                continue
            hedef = Path(src).name
            if not (PROJE_KLASORU / src).exists() and hedef not in js_veri:
                kesin_hatalar.append(f"{h_ad} -> bulunamayan yerel JS: {src}")
        for href in v["css"]:
            if href.startswith(("http://", "https://")):
                continue
            hedef = Path(href).name
            if not (PROJE_KLASORU / href).exists() and hedef not in {p.name for p in css_ler}:
                kesin_hatalar.append(f"{h_ad} -> bulunamayan yerel CSS: {href}")

    for j_ad, v in js_veri.items():
        for gid in v["get_by_id"]:
            if gid not in tum_html_idler:
                if gid in tum_dinamik_idler or v["dinamik_sinyal"]:
                    olasi_durumlar.append(f"{j_ad} -> '{gid}' HTML'de yok (dinamik uretim veya null-guard olabilir)")
                else:
                    olasi_durumlar.append(f"{j_ad} -> '{gid}' HTML'de dogrudan bulunamadi")

    satirlar = [
        "KOD HARITASI V2 RAPORU",
        f"Proje: {PROJE_KLASORU}",
        f"Taranan dosya: {len(html_ler) + len(js_ler) + len(css_ler)} (HTML: {len(html_ler)}, JS: {len(js_ler)}, CSS: {len(css_ler)})",
        "",
        "=== 1. KESIN HATALAR ===",
        *(kesin_hatalar or ["Yok"]),
        "",
        "=== 2. OLASI DURUMLAR / DINAMIK KONTROLLER ===",
        *(olasi_durumlar or ["Yok"]),
        "",
        "=== 3. SAYFA BAGLANTI HARITASI ===",
    ]

    for h_ad, v in html_veri.items():
        satirlar.append(f"{h_ad}")
        for c in v["css"]:
            satirlar.append(f"  |-- CSS: {c}")
        for s in v["js"]:
            etiket = " (CDN)" if s.startswith(("http://", "https://")) else ""
            satirlar.append(f"  |-- JS: {s}{etiket}")
        satirlar.append(f"  |-- ID sayisi: {len(v['idler'])} | Class sayisi: {len(v['classlar'])}")

    satirlar.extend(["", "=== 4. LOCALSTORAGE HARITASI ==="])
    for j_ad, v in js_veri.items():
        if v["localStorage"]:
            satirlar.append(f"{j_ad}: {', '.join(v['localStorage'])}")

    satirlar.extend(["", "=== 5. FONKSIYON HARITASI ==="])
    for j_ad, v in js_veri.items():
        satirlar.append(f"[{j_ad}]")
        for ad, cagrilar, dom_erisim in v["fonksiyon_detay"]:
            satirlar.append(f"  - {ad} | cagirir: {cagrilar or '-'} | DOM: {dom_erisim or '-'}")

    RAPOR_YOLU.write_text("\n".join(satirlar), encoding="utf-8")
    print(f"ANALIZ TAMAMLANDI. Rapor: {RAPOR_YOLU}")
    print(f"Kesin hata: {len(kesin_hatalar)} | Olası durum: {len(olasi_durumlar)}")


if __name__ == "__main__":
    main()