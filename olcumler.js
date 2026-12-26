const olcumForm = document.getElementById("olcumForm");
const olcumListesi = document.getElementById("olcumListesi");

const alanlar = [
    { id: "kilo", ad: "Kilo", birim: "kg" },
    { id: "bel", ad: "Bel", birim: "cm" },
    { id: "gogus", ad: "Göğüs", birim: "cm" },
    { id: "sagKol", ad: "Sağ Kol", birim: "cm" },
    { id: "solKol", ad: "Sol Kol", birim: "cm" },
    { id: "sagBacak", ad: "Sağ Bacak", birim: "cm" },
    { id: "solBacak", ad: "Sol Bacak", birim: "cm" },
    { id: "kalca", ad: "Kalça", birim: "cm" },
    { id: "yagOrani", ad: "Yağ Oranı", birim: "%" }
];

let olcumler = JSON.parse(localStorage.getItem("bodylabOlcumler")) || [];

document.getElementById("olcumTarihi").value =
    new Date().toISOString().split("T")[0];

olcumForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const tarih = document.getElementById("olcumTarihi").value;

    if (!tarih) {
        alert("Lütfen ölçüm tarihini seç.");
        return;
    }

    const yeniOlcum = {
        id: Date.now(),
        tarih: tarih
    };

    let enAzBirDeger = false;

    alanlar.forEach(alan => {
        const deger = document.getElementById(alan.id).value;

        if (deger !== "") {
            yeniOlcum[alan.id] = Number(deger);
            enAzBirDeger = true;
        }
    });

    if (!enAzBirDeger) {
        alert("Lütfen en az bir ölçüm değeri gir.");
        return;
    }

    olcumler.push(yeniOlcum);

    localStorage.setItem("bodylabOlcumler", JSON.stringify(olcumler));

    if (window.bodyLabCloud) {
        window.bodyLabCloud.saveMeasurement(yeniOlcum)
            .catch(error => console.error("Bulut ölçüm kaydı başarısız:", error));
    }

    olcumForm.reset();

    document.getElementById("olcumTarihi").value =
        new Date().toISOString().split("T")[0];

    listeyiGuncelle();
});

function listeyiGuncelle() {
    olcumListesi.innerHTML = "";

    if (olcumler.length === 0) {
        olcumListesi.innerHTML =
            "<p>Henüz kayıtlı bir ölçümün bulunmuyor.</p>";
        return;
    }

    const siraliOlcumler = [...olcumler].sort(
        (a, b) => new Date(b.tarih) - new Date(a.tarih)
    );

    siraliOlcumler.forEach(olcum => {
        const kart = document.createElement("div");
        kart.className = "olcum-kaydi";

        const tarihBaslik = document.createElement("h4");
        tarihBaslik.textContent = new Date(olcum.tarih + "T00:00:00")
            .toLocaleDateString("tr-TR");

        kart.appendChild(tarihBaslik);

        alanlar.forEach(alan => {
            if (olcum[alan.id] !== undefined) {
                const satir = document.createElement("p");
                satir.textContent =
                    `${alan.ad}: ${olcum[alan.id]} ${alan.birim}`;
                kart.appendChild(satir);
            }
        });

        const silBtn = document.createElement("button");
        silBtn.textContent = "Kaydı Sil";
        silBtn.className = "olcum-sil-btn";

        silBtn.addEventListener("click", function () {
            olcumleriSil(olcum.id);
        });

        kart.appendChild(silBtn);
        olcumListesi.appendChild(kart);
    });
}

function olcumleriSil(id) {
    if (!confirm("Bu ölçüm kaydını silmek istediğine emin misin?")) {
        return;
    }

    const silinenOlcum = olcumler.find(olcum => olcum.id === id);

    olcumler = olcumler.filter(olcum => olcum.id !== id);

    localStorage.setItem("bodylabOlcumler", JSON.stringify(olcumler));

    if (silinenOlcum && window.bodyLabCloud) {
        window.bodyLabCloud.deleteMeasurementByDate(silinenOlcum.tarih)
            .catch(error => console.error("Bulut ölçüm silme başarısız:", error));
    }

    listeyiGuncelle();
}

listeyiGuncelle();

// =====================================
// GELİŞİM GRAFİKLERİ
// =====================================

const grafikler = {};

function grafikOlustur(canvasId, baslik, alanlar, birim) {
    const ctx = document.getElementById(canvasId);

    grafikler[canvasId] = new Chart(ctx, {
        type: "line",

        data: {
            labels: [],
            datasets: alanlar.map(alan => ({
                label: alan.ad,
                data: [],
                tension: 0.3,
                spanGaps: true
            }))
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#cccccc"
                    },
                    grid: {
                        color: "rgba(255,255,255,0.08)"
                    }
                },

                y: {
                    ticks: {
                        color: "#cccccc",
                        callback: value => value + " " + birim
                    },
                    grid: {
                        color: "rgba(255,255,255,0.08)"
                    }
                }
            }
        }
    });
}

grafikOlustur("kiloGrafigi", "Kilo", [
    { id: "kilo", ad: "Kilo" }
], "kg");

grafikOlustur("belGrafigi", "Bel", [
    { id: "bel", ad: "Bel" }
], "cm");

grafikOlustur("yagGrafigi", "Yağ Oranı", [
    { id: "yagOrani", ad: "Yağ Oranı" }
], "%");

grafikOlustur("kolGrafigi", "Kol", [
    { id: "sagKol", ad: "Sağ Kol" },
    { id: "solKol", ad: "Sol Kol" }
], "cm");

grafikOlustur("bacakGrafigi", "Bacak", [
    { id: "sagBacak", ad: "Sağ Bacak" },
    { id: "solBacak", ad: "Sol Bacak" }
], "cm");

grafikOlustur("govdeGrafigi", "Göğüs ve Kalça", [
    { id: "gogus", ad: "Göğüs" },
    { id: "kalca", ad: "Kalça" }
], "cm");


function grafikleriGuncelle() {
    const siraliOlcumler = [...olcumler].sort(
        (a, b) => new Date(a.tarih) - new Date(b.tarih)
    );

    Object.entries(grafikler).forEach(([canvasId, grafik]) => {

        grafik.data.labels = siraliOlcumler.map(olcum =>
            new Date(olcum.tarih + "T00:00:00").toLocaleDateString("tr-TR")
        );

        grafik.data.datasets.forEach(dataset => {

            const alan = {
                "Kilo": "kilo",
                "Bel": "bel",
                "Yağ Oranı": "yagOrani",
                "Sağ Kol": "sagKol",
                "Sol Kol": "solKol",
                "Sağ Bacak": "sagBacak",
                "Sol Bacak": "solBacak",
                "Göğüs": "gogus",
                "Kalça": "kalca"
            }[dataset.label];

            dataset.data = siraliOlcumler.map(olcum =>
                olcum[alan] ?? null
            );
        });

        grafik.update();
    });
}

grafikleriGuncelle();
