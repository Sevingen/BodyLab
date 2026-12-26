document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form.yazi-karti") || document.querySelector("form");
  const cinsiyetSec =
    document.getElementById("cinsiyet") ||
    document.getElementById("kullaniciCinsiyet") ||
    document.querySelector("[name='cinsiyet']");
  const kalcaAlani = document.getElementById("kalca-alani");
  const sonucKutusu = document.getElementById("sonuc");
 const aktiviteSec = document.getElementById("aktivite");

  function kalcaGorunurlugu() {
    if (!cinsiyetSec || !kalcaAlani) return;
    const deger = (cinsiyetSec.value || "").toLowerCase();
    kalcaAlani.style.display = deger === "kadın" || deger === "kadin" ? "block" : "none";
  }

  function bmrHesapla(kiloKg, boyCm, yas, cinsiyet) {
    const temel = 10 * kiloKg + 6.25 * boyCm - 5 * yas;
    return cinsiyet === "erkek" ? temel + 5 : temel - 161;
  }

  if (cinsiyetSec) {
    cinsiyetSec.addEventListener("change", kalcaGorunurlugu);
  }
  kalcaGorunurlugu();

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const cinsiyetRaw = (cinsiyetSec?.value || "").toLowerCase();
    const cinsiyet = cinsiyetRaw === "kadin" ? "kadın" : cinsiyetRaw;

    const boy = Number(document.getElementById("boy")?.value);
    const kilo = Number(document.getElementById("kilo")?.value);
    const boyun = Number(document.getElementById("boyun")?.value);
    const bel = Number(document.getElementById("bel")?.value);
    const kalca = Number(document.getElementById("kalca")?.value);
    const yasEl = document.getElementById("yas") || document.getElementById("yaş");
    const yas = Number(yasEl?.value);
 
    if (!boy || !kilo || !boyun || !bel || (cinsiyet === "kadın" && !kalca)) {
      if (sonucKutusu) {
        sonucKutusu.textContent = "Lütfen gerekli tüm bilgileri eksiksiz gir.";
      }
      return;
    }

    if (!Number.isFinite(yas) || yas < 10 || yas > 110) {
      if (sonucKutusu) {
        sonucKutusu.innerHTML = "<p>Lütfen 10 ile 110 arasında geçerli bir yaş gir.</p>";
      }
      return;
    }

    if (cinsiyet === "erkek" && bel <= boyun) {
      if (sonucKutusu) {
        sonucKutusu.textContent = "Bel ölçüsü boyun ölçüsünden büyük olmalıdır.";
      }
      return;
    }

    if (cinsiyet === "kadın" && bel + kalca <= boyun) {
      if (sonucKutusu) {
        sonucKutusu.textContent = "Bel ve kalça toplamı boyun ölçüsünden büyük olmalıdır.";
      }
      return;
    }

  const bmr = Math.round(bmrHesapla(kilo, boy, yas, cinsiyet));
  const aktiviteCarpani = Number(aktiviteSec.value);
  const tdee = Math.round(bmr * aktiviteCarpani);
    const boyMetre = boy / 100;
    const bmi = kilo / (boyMetre * boyMetre);

    let yagOrani;
    if (cinsiyet === "erkek") {
      yagOrani =
        495 /
          (1.0324 -
            0.19077 * Math.log10(bel - boyun) +
            0.15456 * Math.log10(boy)) -
        450;
    } else {
      yagOrani =
        495 /
          (1.29579 -
            0.35004 * Math.log10(bel + kalca - boyun) +
            0.221 * Math.log10(boy)) -
        450;
    }

    let kategori = "";
    if (cinsiyet === "erkek") {
      if (yagOrani < 6) kategori = "Yaşam için esansiyel";
      else if (yagOrani <= 13) kategori = "Sporcu";
      else if (yagOrani <= 17) kategori = "Fit";
      else if (yagOrani <= 24) kategori = "Ortalama";
      else kategori = "Çok yağlı veya obez";
    } else {
      if (yagOrani < 14) kategori = "Yaşam için esansiyel";
      else if (yagOrani <= 20) kategori = "Sporcu";
      else if (yagOrani <= 24) kategori = "Fit";
      else if (yagOrani <= 31) kategori = "Ortalama";
      else kategori = "Çok yağlı veya obez";
    }

    if (sonucKutusu) {
      sonucKutusu.innerHTML =
        "<strong>BMI:</strong> " + bmi.toFixed(1) + "<br>" +
        "<strong>Tahmini Yağ Oranı:</strong> %" + yagOrani.toFixed(1) + "<br>" +
        "<strong>ACE Sınıfı:</strong> " + kategori + "<br>" +
        "<strong>BMR:</strong> " + bmr + " kcal/gün<br>" +
"<strong>Aktiviteye Göre Günlük Kalori İhtiyacı:</strong> " + tdee + " kcal/gün";
    }
  });
});