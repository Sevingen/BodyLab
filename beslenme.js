// =====================================
// BESİN VERİTABANI
// Besin değerleri 100 gram / 100 ml içindir.
// Porsiyonlar yaklaşık değerlerdir.
// =====================================
// =====================================
// DOM ELEMANLARI
// =====================================

const yemekModal = document.getElementById("yemekModal");
const yemekArama = document.getElementById("yemekArama");
const aramaSonuclari = document.getElementById("yemekAramaSonuclari");
const yemekDetay = document.getElementById("yemekDetay");

const porsiyonTuru = document.getElementById("porsiyonTuru");
const porsiyonMiktari = document.getElementById("porsiyonMiktari");
const porsiyonGramBilgisi = document.getElementById("porsiyonGramBilgisi");

const seciliYemekAdi = document.getElementById("seciliYemekAdi");
const yemekBesinBilgisi = document.getElementById("yemekBesinBilgisi");

const oguneEkleBtn = document.getElementById("oguneEkleBtn");
const modalKapat = document.getElementById("modalKapat");

const oncekiGunBtn = document.getElementById("oncekiGunBtn");
const aktifTarihInput = document.getElementById("aktifTarihInput");
const sonrakiGunBtn = document.getElementById("sonrakiGunBtn");
const bugunBtn = document.getElementById("bugunBtn");

const varsayilanButonMetni = oguneEkleBtn ? oguneEkleBtn.textContent : "Öğüne Ekle";

let seciliYemek = null;
let seciliOgun = null;
let duzenlenenYiyecek = null;

// =====================================
// GÜNLÜK VERİLER VE TARİH YÖNETİMİ
// =====================================

const ogunler = {
    kahvalti: "kahvaltiListesi",
    ogle: "ogleListesi",
    aksam: "aksamListesi",
    ara: "araOgunListesi"
};

function bosGunKaydiOlustur() {
    return {
        kahvalti: [],
        ogle: [],
        aksam: [],
        ara: []
    };
}

function bugunTarihiGetir() {
    return new Date().toLocaleDateString("en-CA");
}

function tarihiKaydirStr(tarihStr, gunFarki) {
    const [yil, ay, gun] = tarihStr.split("-").map(Number);
    const d = new Date(yil, ay - 1, gun);
    d.setDate(d.getDate() + gunFarki);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const g = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${g}`;
}

function guvenliBeslenmeVerileriniOku() {
    try {
        const hamVeri = localStorage.getItem("bodylabBeslenmeGunlugu");

        if (!hamVeri) return {};

        const ayrisanVeri = JSON.parse(hamVeri);

        if (
            !ayrisanVeri ||
            typeof ayrisanVeri !== "object" ||
            Array.isArray(ayrisanVeri)
        ) {
            return {};
        }

        return ayrisanVeri;
    } catch (hata) {
        console.warn("Beslenme verileri okunamadı; bozuk JSON kullanılmadı.", hata);
        return {};
    }
}

const beslenmeVerileri = guvenliBeslenmeVerileriniOku();

let aktifTarih = bugunTarihiGetir();
const hashTarih = window.location.hash.replace("#", "");
if (/^\d{4}-\d{2}-\d{2}$/.test(hashTarih)) {
    aktifTarih = hashTarih;
}

function aktifKayitlariGetir(tarih = aktifTarih) {
    if (
        !beslenmeVerileri[tarih] ||
        typeof beslenmeVerileri[tarih] !== "object" ||
        Array.isArray(beslenmeVerileri[tarih])
    ) {
        beslenmeVerileri[tarih] = bosGunKaydiOlustur();
    }
    const kayit = beslenmeVerileri[tarih];
    Object.keys(ogunler).forEach(ogunKey => {
        if (!Array.isArray(kayit[ogunKey])) {
            kayit[ogunKey] = [];
        }
    });
    return kayit;
}

function verileriKaydet() {
    try {
        localStorage.setItem(
            "bodylabBeslenmeGunlugu",
            JSON.stringify(beslenmeVerileri)
        );

        if (window.bodyLabCloud) {
            window.bodyLabCloud
                .saveNutritionDay(
                    aktifTarih,
                    beslenmeVerileri[aktifTarih] || bosGunKaydiOlustur()
                )
                .catch(error => console.error("Bulut beslenme kaydı başarısız:", error));
        }
    } catch (hata) {
        console.warn("Beslenme verileri kaydedilemedi.", hata);
    }
}

function tarihiSenkronizeEt(yeniTarih) {
    if (!yeniTarih || !/^\d{4}-\d{2}-\d{2}$/.test(yeniTarih)) return;
    aktifTarih = yeniTarih;
    duzenlenenYiyecek = null;
    if (oguneEkleBtn) {
        oguneEkleBtn.textContent = varsayilanButonMetni;
    }
    if (aktifTarihInput) {
        aktifTarihInput.value = aktifTarih;
    }
    aktifKayitlariGetir(aktifTarih);
    ogunleriGoster();
    gunlukToplamlariGuncelle();
}

function tarihiKaydir(gunFarki) {
    tarihiSenkronizeEt(tarihiKaydirStr(aktifTarih, gunFarki));
}

if (oncekiGunBtn) {
    oncekiGunBtn.addEventListener("click", () => tarihiKaydir(-1));
}
if (sonrakiGunBtn) {
    sonrakiGunBtn.addEventListener("click", () => tarihiKaydir(1));
}
if (bugunBtn) {
    bugunBtn.addEventListener("click", () => tarihiSenkronizeEt(bugunTarihiGetir()));
}
if (aktifTarihInput) {
    aktifTarihInput.addEventListener("change", function () {
        if (this.value) {
            tarihiSenkronizeEt(this.value);
        } else {
            this.value = aktifTarih;
        }
    });
}

// =====================================
// PORSİYON SEÇENEKLERİ
// =====================================

function porsiyonSecenekleriniOlustur(besin) {

    porsiyonTuru.innerHTML = "";

    const porsiyonlar = besin.porsiyonlar || [];

    porsiyonlar.forEach((porsiyon, index) => {

        const option = document.createElement("option");

        option.value = index;
        option.textContent = porsiyon.ad;

        porsiyonTuru.appendChild(option);

    });

    const gramOption = document.createElement("option");

    gramOption.value = "gram";
    gramOption.textContent = besin.birim === "ml"
        ? "Mililitre (ml)"
        : "Gram (g)";

    porsiyonTuru.appendChild(gramOption);

    if (porsiyonlar.length > 0) {
        porsiyonTuru.value = "0";
        porsiyonMiktari.value = 1;
    } else {
        porsiyonTuru.value = "gram";
        porsiyonMiktari.value = 100;
    }

}

// =====================================
// SEÇİLEN MİKTARI HESAPLAMA
// =====================================

function secilenMiktariHesapla() {

    if (!seciliYemek) return 0;

    const adet = Number(porsiyonMiktari.value);

    if (!Number.isFinite(adet) || adet <= 0) return 0;

    if (porsiyonTuru.value === "gram") {
        return adet;
    }

    const porsiyonlar = seciliYemek.porsiyonlar || [];

    const secenek = porsiyonlar[Number(porsiyonTuru.value)];

    if (!secenek) return 0;

    return secenek.miktar * adet;

}

// =====================================
// MODAL AÇMA VE KAPATMA
// =====================================

document.querySelectorAll(".yemek-ekle-btn").forEach(btn => {

    btn.addEventListener("click", function () {

        duzenlenenYiyecek = null;
        if (oguneEkleBtn) {
            oguneEkleBtn.textContent = varsayilanButonMetni;
        }

        seciliOgun = this.dataset.ogun;

        yemekModal.style.display = "flex";

        yemekArama.value = "";
        porsiyonMiktari.value = 1;

        seciliYemek = null;

        yemekDetay.style.display = "none";
        aramaSonuclari.innerHTML = "";

        yemekArama.focus();

    });

});

function modalKapatFonksiyonu() {
    yemekModal.style.display = "none";
    duzenlenenYiyecek = null;
    if (oguneEkleBtn) {
        oguneEkleBtn.textContent = varsayilanButonMetni;
    }
}

modalKapat.addEventListener("click", modalKapatFonksiyonu);

yemekModal.addEventListener("click", function (e) {

    if (e.target === yemekModal) {
        modalKapatFonksiyonu();
    }

});

// =====================================
// YİYECEK ARAMA
// =====================================

yemekArama.addEventListener("input", function () {
    aramaSonuclari.style.display = "block";
    const arama = this.value
        .toLocaleLowerCase("tr-TR")
        .trim();

    aramaSonuclari.innerHTML = "";

    yemekDetay.style.display = "none";
    seciliYemek = null;

    if (arama.length === 0) return;

    const sonuclar = besinler.filter(besin =>
        besin.ad.toLocaleLowerCase("tr-TR").includes(arama)
    );

    if (sonuclar.length === 0) {

        aramaSonuclari.innerHTML =
            "<p>Aradığın yiyecek bulunamadı.</p>";

        return;

    }

    sonuclar.forEach(besin => {

        const sonuc = document.createElement("div");

        sonuc.className = "yemek-sonuc";
        sonuc.textContent = besin.ad;

        sonuc.addEventListener("click", function () {
            yemekSec(besin);
        });

        aramaSonuclari.appendChild(sonuc);

    });

});

// =====================================
// YİYECEK SEÇME
// =====================================

function yemekSec(besin) {

    seciliYemek = besin;

    seciliYemekAdi.textContent = besin.ad;

    aramaSonuclari.innerHTML = "";
    aramaSonuclari.style.display = "none";

    porsiyonSecenekleriniOlustur(besin);

    yemekDetay.style.display = "block";

    besinBilgileriniGoster();

}

// =====================================
// PORSİYON VE BESİN DEĞERLERİ
// =====================================

function besinBilgileriniGoster() {

    if (!seciliYemek) return;

    const miktar = secilenMiktariHesapla();

    if (miktar <= 0) {

        porsiyonGramBilgisi.textContent =
            "Lütfen geçerli bir miktar gir.";

        yemekBesinBilgisi.innerHTML = "";

        return;

    }

    const oran = miktar / 100;

    const kalori = seciliYemek.kalori * oran;
    const protein = seciliYemek.protein * oran;
    const karbonhidrat = seciliYemek.karbonhidrat * oran;
    const yag = seciliYemek.yag * oran;

    const birim = seciliYemek.birim === "ml" ? "ml" : "g";

    porsiyonGramBilgisi.textContent =
        `Toplam miktar: ${miktar.toFixed(1)} ${birim}`;

    yemekBesinBilgisi.innerHTML = `
        <p>Kalori: ${kalori.toFixed(1)} kcal</p>
        <p>Protein: ${protein.toFixed(1)} g</p>
        <p>Karbonhidrat: ${karbonhidrat.toFixed(1)} g</p>
        <p>Yağ: ${yag.toFixed(1)} g</p>
    `;

}

porsiyonTuru.addEventListener("change", function () {

    if (this.value === "gram") {
        porsiyonMiktari.value = 100;
    } else {
        porsiyonMiktari.value = 1;
    }

    besinBilgileriniGoster();

});

porsiyonMiktari.addEventListener("input", besinBilgileriniGoster);

// =====================================
// ÖĞÜNE YİYECEK EKLEME
// =====================================

oguneEkleBtn.addEventListener("click", function () {

    if (!seciliYemek || !seciliOgun) return;

    const miktar = secilenMiktariHesapla();

    if (!Number.isFinite(miktar) || miktar <= 0) {
        alert("Lütfen geçerli bir porsiyon miktarı gir.");
        return;
    }

    const oran = miktar / 100;
    const gram = miktar;

    const porsiyonlar = seciliYemek.porsiyonlar || [];

    const porsiyonAdi = porsiyonTuru.value === "gram"
        ? `${miktar} ${seciliYemek.birim || "g"}`
        : `${porsiyonMiktari.value} x ${porsiyonlar[Number(porsiyonTuru.value)].ad}`;

    const yeniVeriler = {
        ad: seciliYemek.ad,
        gram: gram,
        porsiyonGosterim: porsiyonAdi,
        porsiyonSecimi: porsiyonTuru.value === "gram"
            ? { tur: "gram", miktar: gram }
            : {
                tur: Number(porsiyonTuru.value),
                miktar: Number(porsiyonMiktari.value)
            },
        kalori: seciliYemek.kalori * oran,
        protein: seciliYemek.protein * oran,
        karbonhidrat: seciliYemek.karbonhidrat * oran,
        yag: seciliYemek.yag * oran
    };

    const gunlukKayit = aktifKayitlariGetir(aktifTarih);

    if (duzenlenenYiyecek) {

        Object.assign(duzenlenenYiyecek, yeniVeriler);

        duzenlenenYiyecek = null;

    } else {

        gunlukKayit[seciliOgun].push({
            id: Date.now() + Math.random(),
            ...yeniVeriler
        });

    }

    verileriKaydet();
    ogunleriGoster();
    gunlukToplamlariGuncelle();

    modalKapatFonksiyonu();

});

// =====================================
// ÖĞÜNLERİ EKRANA YAZDIRMA
// =====================================

function ogunleriGoster() {

    const gunlukKayit = aktifKayitlariGetir(aktifTarih);

    Object.entries(ogunler).forEach(([ogun, elementId]) => {

        const liste = document.getElementById(elementId);
        if (!liste) return;

        liste.innerHTML = "";

        gunlukKayit[ogun].forEach(yiyecek => {

            const satir = document.createElement("div");

            satir.className = "besin-satiri";

            const bilgi = document.createElement("div");

            const ad = document.createElement("strong");

            ad.textContent = yiyecek.ad;

            const detay = document.createElement("p");

            detay.textContent =
                `${yiyecek.porsiyonGosterim || `${yiyecek.gram} g`} · ${Number(yiyecek.kalori).toFixed(0)} kcal`;

            bilgi.append(ad, detay);

            const duzenleBtn = document.createElement("button");

            duzenleBtn.textContent = "Düzenle";
            duzenleBtn.className = "besin-duzenle-btn";

            duzenleBtn.addEventListener("click", function () {

                yiyecekDuzenle(ogun, yiyecek.id);

            });

            const silBtn = document.createElement("button");

            silBtn.textContent = "Sil";
            silBtn.className = "besin-sil-btn";

            silBtn.addEventListener("click", function () {

                yiyecekSil(ogun, yiyecek.id);

            });

            satir.append(bilgi, duzenleBtn, silBtn);

            liste.appendChild(satir);

        });

    });

}

// =====================================
// YİYECEK SİLME
// =====================================

function yiyecekSil(ogun, id) {

    const gunlukKayit = aktifKayitlariGetir(aktifTarih);

    gunlukKayit[ogun] =
        gunlukKayit[ogun].filter(yiyecek => yiyecek.id !== id);

    verileriKaydet();

    ogunleriGoster();

    gunlukToplamlariGuncelle();

}

// =====================================
// YİYECEK DÜZENLEME
// =====================================

function yiyecekDuzenle(ogun, id) {

    const gunlukKayit = aktifKayitlariGetir(aktifTarih);

    const yiyecek = gunlukKayit[ogun].find(
        item => item.id === id
    );

    if (!yiyecek) return;

    duzenlenenYiyecek = yiyecek;
    seciliOgun = ogun;

    const besin = besinler.find(
        item => item.ad === yiyecek.ad
    );

    if (!besin) {
        alert("Bu yiyeceğin besin bilgisi bulunamadı.");
        duzenlenenYiyecek = null;
        return;
    }

    seciliYemek = besin;

    yemekModal.style.display = "flex";

    yemekArama.value = "";
    aramaSonuclari.innerHTML = "";
    aramaSonuclari.style.display = "none";

    seciliYemekAdi.textContent = besin.ad;

    porsiyonSecenekleriniOlustur(besin);

    if (
        yiyecek.porsiyonSecimi &&
        (yiyecek.porsiyonSecimi.tur === "gram" ||
            (
                yiyecek.porsiyonSecimi.tur !== null &&
                yiyecek.porsiyonSecimi.tur !== "" &&
                Number.isInteger(Number(yiyecek.porsiyonSecimi.tur))
            ))
    ) {
        if (yiyecek.porsiyonSecimi.tur === "gram") {
            porsiyonTuru.value = "gram";
            porsiyonMiktari.value = yiyecek.porsiyonSecimi.miktar || yiyecek.gram;
        } else {
            const porsiyonIndex = Number(yiyecek.porsiyonSecimi.tur);

            if ((besin.porsiyonlar || [])[porsiyonIndex]) {
                porsiyonTuru.value = String(porsiyonIndex);
                porsiyonMiktari.value =
                    yiyecek.porsiyonSecimi.miktar > 0
                        ? yiyecek.porsiyonSecimi.miktar
                        : 1;
            } else {
                porsiyonTuru.value = "gram";
                porsiyonMiktari.value = yiyecek.gram;
            }
        }
    } else {
        let eskiPorsiyonBulundu = false;

        (besin.porsiyonlar || []).forEach((porsiyon, porsiyonIndex) => {
            if (eskiPorsiyonBulundu || !yiyecek.porsiyonGosterim) return;

            const ara = ` x ${porsiyon.ad}`;

            if (yiyecek.porsiyonGosterim.endsWith(ara)) {
                const adetMetni = yiyecek.porsiyonGosterim.slice(
                    0,
                    yiyecek.porsiyonGosterim.length - ara.length
                );
                const adet = Number(adetMetni);

                if (Number.isFinite(adet) && adet > 0) {
                    porsiyonTuru.value = String(porsiyonIndex);
                    porsiyonMiktari.value = adet;
                    eskiPorsiyonBulundu = true;
                }
            }
        });

        if (!eskiPorsiyonBulundu) {
            porsiyonTuru.value = "gram";
            porsiyonMiktari.value = yiyecek.gram;
        }
    }

    yemekDetay.style.display = "block";

    oguneEkleBtn.textContent = "Değişiklikleri Kaydet";

    besinBilgileriniGoster();

}

// =====================================
// GÜNLÜK KALORİ VE MAKRO HESABI
// =====================================

function gunlukToplamlariGuncelle() {

    const gunlukKayit = aktifKayitlariGetir(aktifTarih);

    let toplam = {
        kalori: 0,
        protein: 0,
        karbonhidrat: 0,
        yag: 0
    };

    Object.values(gunlukKayit).forEach(ogun => {

        ogun.forEach(yiyecek => {

            toplam.kalori += Number(yiyecek.kalori) || 0;
            toplam.protein += Number(yiyecek.protein) || 0;
            toplam.karbonhidrat += Number(yiyecek.karbonhidrat) || 0;
            toplam.yag += Number(yiyecek.yag) || 0;

        });

    });

    document.getElementById("alinanKalori").textContent =
        Math.round(toplam.kalori);

    document.getElementById("kalanKalori").textContent =
        2500 - Math.round(toplam.kalori);

    document.getElementById("alinanProtein").textContent =
        toplam.protein.toFixed(1);

    document.getElementById("alinanKarbonhidrat").textContent =
        toplam.karbonhidrat.toFixed(1);

    document.getElementById("alinanYag").textContent =
        toplam.yag.toFixed(1);

    document.getElementById("proteinCubuk").style.width =
        Math.min(toplam.protein / 150 * 100, 100) + "%";

    document.getElementById("karbonhidratCubuk").style.width =
        Math.min(toplam.karbonhidrat / 250 * 100, 100) + "%";

    document.getElementById("yagCubuk").style.width =
        Math.min(toplam.yag / 70 * 100, 100) + "%";

}

// =====================================
// SAYFA AÇILDIĞINDA
// =====================================

tarihiSenkronizeEt(aktifTarih);