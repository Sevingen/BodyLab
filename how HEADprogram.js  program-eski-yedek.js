[1mdiff --git a/program.js b/program.js[m
[1mindex 80ec32b..24e2aa1 100644[m
[1m--- a/program.js[m
[1m+++ b/program.js[m
[36m@@ -1,114 +1,541 @@[m
[31m-document.addEventListener("DOMContentLoaded", () => {[m
[31m-  const form = document.querySelector("form.yazi-karti") || document.querySelector("form");[m
[31m-  const cinsiyetSec =[m
[31m-    document.getElementById("cinsiyet") ||[m
[31m-    document.getElementById("kullaniciCinsiyet") ||[m
[31m-    document.querySelector("[name='cinsiyet']");[m
[31m-  const kalcaAlani = document.getElementById("kalca-alani");[m
[31m-  const sonucKutusu = document.getElementById("sonuc");[m
[31m-[m
[31m-  function kalcaGorunurlugu() {[m
[31m-    if (!cinsiyetSec || !kalcaAlani) return;[m
[31m-    const deger = (cinsiyetSec.value || "").toLowerCase();[m
[31m-    kalcaAlani.style.display = deger === "kadın" || deger === "kadin" ? "block" : "none";[m
[31m-  }[m
[32m+[m[32m// Hareketi Değiştir Butonu Ekleme[m
[32m+[m[32m// Bu buton, kullanıcıya bir hareketi değiştirmeyi sağlar[m
[32m+[m[32m// Diğer hareketler, setler, tekrarlar ve program günleri aynı kalsın[m
[32m+[m[32m// Değiştirilen hareketler sayfa yenilendiğinde de korunsun[m
 [m
[31m-  function bmrHesapla(kiloKg, boyCm, yas, cinsiyet) {[m
[31m-    const temel = 10 * kiloKg + 6.25 * boyCm - 5 * yas;[m
[31m-    return cinsiyet === "erkek" ? temel + 5 : temel - 161;[m
[31m-  }[m
[32m+[m[32m// Hareketi Değiştir butonu için yeni bir div ekle[m
[32m+[m[32mconst hareketiDegistirDiv = document.createElement('div');[m
[32m+[m[32mhareketiDegistirDiv.className = 'hareketi-degistir-div';[m
[32m+[m[32mhareketiDegistirDiv.innerHTML = '<button class="hareketi-degistir-btn">Hareketi Değiştir</button>';[m
[32m+[m
[32m+[m[32m// Hareketi Değiştir butonu ile ilgili event listener ekle[m
[32m+[m[32mdocument.querySelectorAll('.gun-karti').forEach(gunKarti => {[m
[32m+[m[32m    gunKarti.appendChild(hareketiDegistirDiv);[m
[32m+[m[32m    gunKarti.querySelector('.hareketi-degistir-btn').addEventListener('click', () => {[m
[32m+[m[32m        // Seçilen hareketi değiştirme fonksiyonu çağrılır[m
[32m+[m[32m        const secilenHareket = gunKarti.querySelector('li');[m
[32m+[m[32m        const yeniHareket = prompt('Yeni hareket seçin:');[m
[32m+[m[32m        if (yeniHareket) {[m
[32m+[m[32m            secilenHareket.textContent = yeniHareket;[m
[32m+[m[32m        }[m
[32m+[m[32m    });[m
[32m+[m[32m});[m
[32m+[m
[32m+[m[32m// Değiştirilen hareketleri localStorage'a kaydet[m
[32m+[m[32mwindow.addEventListener('beforeunload', () => {[m
[32m+[m[32m    const tumKayitlar = JSON.parse(localStorage.getItem('tumKayitlar')) || [];[m
[32m+[m[32m    localStorage.setItem('tumKayitlar', JSON.stringify(tumKayitlar));[m
[32m+[m[32m});[m
[32m+[m
[32m+[m[32m// Sayfa yenilendiğinde localStorage'dan hareketleri geri yükle[m
[32m+[m[32mwindow.addEventListener('load', () => {[m
[32m+[m[32m    const tumKayitlar = JSON.parse(localStorage.getItem('tumKayitlar')) || [];[m
[32m+[m[32m    // Hareketleri ekrana bas[m
[32m+[m[32m    programiEkranaBas();[m
[32m+[m[32m});[m
[32m+[m
[32m+[m[32m// Hareketi Değiştir butonu için stil ekleme[m
[32m+[m[32mconst style = document.createElement('style');[m
[32m+[m[32mstyle.innerHTML = '.hareketi-degistir-div { margin-top: 10px; } .hareketi-degistir-btn { padding: 6px 12px; border-radius: 6px; background-color: #4ade80; color: #000000; border: none; cursor: pointer; } .hareketi-degistir-btn:hover { background-color: #2b7a48; }';[m
[32m+[m[32mdocument.head.appendChild(style);[m
[32m+[m
[32m+[m[32mconst gunSec = document.getElementById("antrenmanGun");[m
[32m+[m[32mconst hedefSec = document.getElementById("antrenmanHedef");[m
[32m+[m[32mconst stilSec = document.getElementById("antrenmanStil");[m
[32m+[m[32mconst cinsiyetSec = document.getElementById("kullaniciCinsiyet");[m
[32m+[m[32mconst ekipmanSec = document.getElementById("antrenmanEkipman");[m
[32m+[m[32mconst kadinProgramSec = document.getElementById("kadinProgram");[m
[32m+[m[32mconst oneriNotu = document.getElementById("stilOneriNotu");[m
[32m+[m
[32m+[m[32mconst STIL_BASLIKLARI = {[m
[32m+[m[32m    ppl: "Push / Pull / Legs",[m
[32m+[m[32m    upper_lower: "Upper / Lower",[m
[32m+[m[32m    full_body: "Full Body",[m
[32m+[m[32m    bro_split: "Bro Split"[m
[32m+[m[32m};[m
[32m+[m
[32m+[m[32mconst BUYUK_KASLAR = new Set(["gogus", "sirt", "quad", "hamstring", "kalca"]);[m
[32m+[m
[32m+[m[32mconst CINSIYET_KATSAYILARI = {[m
[32m+[m[32m    erkek: {[m
[32m+[m[32m        etiket: "Erkek",[m
[32m+[m[32m        carpanlar: {[m
[32m+[m[32m            gogus: 1.0,[m
[32m+[m[32m            sirt: 1.0,[m
[32m+[m[32m            omuz: 1.0,[m
[32m+[m[32m            biceps: 1.0,[m
[32m+[m[32m            triceps: 1.0,[m
[32m+[m[32m            quad: 1.0,[m
[32m+[m[32m            hamstring: 1.0,[m
[32m+[m[32m            kalca: 1.0,[m
[32m+[m[32m            baldir: 1.0,[m
[32m+[m[32m            karin: 1.0[m
[32m+[m[32m        },[m
[32m+[m[32m        altVucutHedef: 14[m
[32m+[m[32m    },[m
[32m+[m[32m    kadin_dengeli: {[m
[32m+[m[32m        etiket: "Kadın (Dengeli)",[m
[32m+[m[32m        carpanlar: {[m
[32m+[m[32m            gogus: 1.0,[m
[32m+[m[32m            sirt: 1.0,[m
[32m+[m[32m            omuz: 1.0,[m
[32m+[m[32m            biceps: 1.0,[m
[32m+[m[32m            triceps: 1.0,[m
[32m+[m[32m            quad: 1.0,[m
[32m+[m[32m            hamstring: 1.0,[m
[32m+[m[32m            kalca: 1.0,[m
[32m+[m[32m            baldir: 1.0,[m
[32m+[m[32m            karin: 1.0[m
[32m+[m[32m        },[m
[32m+[m[32m        altVucutHedef: 14[m
[32m+[m[32m    },[m
[32m+[m[32m    kadin_alt_vucut_odakli: {[m
[32m+[m[32m        etiket: "Kadın (Alt Vücut Odaklı)",[m
[32m+[m[32m        carpanlar: {[m
[32m+[m[32m            gogus: 0.45,[m
[32m+[m[32m            sirt: 1.0,[m
[32m+[m[32m            omuz: 0.95,[m
[32m+[m[32m            biceps: 0.75,[m
[32m+[m[32m            triceps: 0.75,[m
[32m+[m[32m            quad: 1.25,[m
[32m+[m[32m            hamstring: 1.25,[m
[32m+[m[32m            kalca: 1.4,[m
[32m+[m[32m            baldir: 1.15,[m
[32m+[m[32m            karin: 1.0[m
[32m+[m[32m        },[m
[32m+[m[32m        altVucutHedef: 16[m
[32m+[m[32m    }[m
[32m+[m[32m};[m
[32m+[m
[32m+[m[32mconst EKIPMAN_KATEGORILERI = {[m
[32m+[m[32m    ekipmansiz_ev: ["ekipmansiz"],[m
[32m+[m[32m    temel_ekipmanli_ev: ["ekipmansiz", "kettlebell", "resistance_band"],[m
[32m+[m[32m    tam_donanimli_spor_salonu: ["ekipmansiz", "kettlebell", "resistance_band", "barbell", "machine"][m
[32m+[m[32m};[m
[32m+[m
[32m+[m[32mfunction cinsiyetKuraliAL(cinsiyet, kadinProgram) {[m
[32m+[m[32m    if (cinsiyet === "kadin") {[m
[32m+[m[32m        if (kadinProgram === "dengeli") {[m
[32m+[m[32m            return CINSIYET_KATSAYILARI.kadin_dengeli;[m
[32m+[m[32m        } else if (kadinProgram === "alt_vucut_odakli") {[m
[32m+[m[32m            return CINSIYET_KATSAYILARI.kadin_alt_vucut_odakli;[m
[32m+[m[32m        }[m
[32m+[m[32m    }[m
[32m+[m[32m    return CINSIYET_KATSAYILARI.erkek;[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32mfunction onerilenStilBul(gun) {[m
[32m+[m[32m    if (gun <= 3) return "full_body";[m
[32m+[m[32m    if (gun === 4) return "upper_lower";[m
[32m+[m[32m    return "ppl";[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32mfunction stilSecenekleriniGuncelle() {[m
[32m+[m[32m    const gun = Number(gunSec?.value) || 4;[m
[32m+[m[32m    const onerilen = onerilenStilBul(gun);[m
[32m+[m
[32m+[m[32m    if (stilSec) {[m
[32m+[m[32m        for (const option of stilSec.options) {[m
[32m+[m[32m            let etiket = STIL_BASLIKLARI[option.value] || option.textContent;[m
[32m+[m
[32m+[m[32m      