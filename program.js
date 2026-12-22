const gunSec = document.getElementById("antrenmanGun");
const hedefSec = document.getElementById("antrenmanHedef");
const stilSec = document.getElementById("antrenmanStil");
const cinsiyetSec = document.getElementById("kullaniciCinsiyet");
const oneriNotu = document.getElementById("stilOneriNotu");

const STIL_BASLIKLARI = {
    ppl: "Push / Pull / Legs",
    upper_lower: "Upper / Lower",
    full_body: "Full Body",
    bro_split: "Bro Split"
};

const BUYUK_KASLAR = new Set(["gogus", "sirt", "quad", "hamstring", "kalca"]);

const CINSIYET_KATSAYILARI = {
    erkek: {
        etiket: "Erkek",
        carpanlar: {
            gogus: 1.0,
            sirt: 1.0,
            omuz: 1.0,
            biceps: 1.0,
            triceps: 1.0,
            quad: 1.0,
            hamstring: 1.0,
            kalca: 1.0,
            baldir: 1.0,
            karin: 1.0
        },
        altVucutHedef: 14
    },
    kadin: {
        etiket: "Kadın (Alt Vücut Odaklı)",
        carpanlar: {
            gogus: 0.45,
            sirt: 1.0,
            omuz: 0.95,
            biceps: 0.75,
            triceps: 0.75,
            quad: 1.25,
            hamstring: 1.25,
            kalca: 1.4,
            baldir: 1.15,
            karin: 1.0
        },
        altVucutHedef: 16
    }
};

function cinsiyetKuraliAL(cinsiyet) {
    return CINSIYET_KATSAYILARI[cinsiyet] || CINSIYET_KATSAYILARI.erkek;
}

function onerilenStilBul(gun) {
    if (gun <= 3) return "full_body";
    if (gun === 4) return "upper_lower";
    return "ppl";
}

function stilSecenekleriniGuncelle() {
    const gun = Number(gunSec?.value) || 4;
    const onerilen = onerilenStilBul(gun);

    if (stilSec) {
        for (const option of stilSec.options) {
            let etiket = STIL_BASLIKLARI[option.value] || option.textContent;

            if (option.value === "bro_split") {
                etiket += " (Not recommended)";
            } else if (option.value === onerilen) {
                etiket += " (Önerilen)";
            }

            option.textContent = etiket;
        }
    }

    if (!oneriNotu) return;

    const seciliStil = stilSec?.value || onerilen;
    if (seciliStil === "bro_split") {
        oneriNotu.textContent = "Bro Split düşük haftalık sıklık verir; yalnızca tercih için açık.";
    } else if (gun <= 3 && seciliStil === "full_body") {
        oneriNotu.textContent = "3 gün için en dengeli seçim Full Body: her kas grubunu haftada 2-3 kez uyarır.";
    } else if (gun === 4 && seciliStil === "upper_lower") {
        oneriNotu.textContent = "4 gün için en dengeli seçim Upper/Lower: kasları haftada 2 kez uyarır, toparlanmayı korur.";
    } else if (gun === 4 && seciliStil === "ppl") {
        oneriNotu.textContent = "4 günde PPL uyarlanabilir (dönen haftalık döngüyle); ama genel denge için Upper/Lower bir adım önde.";
    } else if (gun >= 5 && seciliStil === "ppl") {
        oneriNotu.textContent = `${gun} gün için en uygun seçim PPL: hacmi günlere yayar ve kas grubu başına sıklığı korur.`;
    } else if (gun >= 5 && seciliStil === "upper_lower") {
        oneriNotu.textContent = `${gun} günde Upper/Lower çalışır; fazla günü eksik bölge, zayıf kas veya hafif kondisyona ayırabilirsin.`;
    } else {
        oneriNotu.textContent = `${gun} gün için önerilen stil: ${STIL_BASLIKLARI[onerilen]}.`;
    }
}

gunSec?.addEventListener("change", stilSecenekleriniGuncelle);
stilSec?.addEventListener("change", stilSecenekleriniGuncelle);
stilSecenekleriniGuncelle();

const programOlusturBtn = document.getElementById("programOlusturBtn");
const programEkrani = document.getElementById("programEkrani");
const programCikti = document.getElementById("programCikti");
const programYazdirBtn = document.getElementById("programYazdirBtn");
const programYenileBtn = document.getElementById("programYenileBtn");

const HAREKET_HAVUZU = [
  // ===== GÖĞÜS =====
  { id: "bench_press",       ad: "Barbell Bench Press",        kas: "gogus", kalip: "yatay_itis",  tur: "ana" },
  { id: "db_bench",          ad: "Dumbbell Bench Press",       kas: "gogus", kalip: "yatay_itis",  tur: "ana" },
  { id: "machine_chest",     ad: "Machine Chest Press",        kas: "gogus", kalip: "yatay_itis",  tur: "ana" },
  { id: "incline_press",     ad: "Incline Barbell Press",      kas: "gogus", kalip: "egimli_itis", tur: "ana" },
  { id: "incline_db",        ad: "Incline Dumbbell Press",     kas: "gogus", kalip: "egimli_itis", tur: "ana" },
  { id: "machine_fly",       ad: "Machine Fly (Pec Deck)",     kas: "gogus", kalip: "fly",         tur: "yardimci" },
  { id: "cable_fly_low",     ad: "Cable Fly (Alttan Yukarı)",  kas: "gogus", kalip: "fly",         tur: "yardimci" },
  { id: "cable_fly_high",    ad: "Cable Fly (Üstten Aşağı)",   kas: "gogus", kalip: "fly",         tur: "yardimci" },
  { id: "pushup",            ad: "Push-Up",                    kas: "gogus", kalip: "sinav",       tur: "yardimci" },
  { id: "chest_dip",         ad: "Chest Dips",                 kas: "gogus", kalip: "dips",        tur: "yardimci" },

  // ===== SIRT =====
  { id: "lat_pulldown",      ad: "Lat Pulldown",               kas: "sirt", kalip: "dikey_cekis",  tur: "ana" },
  { id: "close_pulldown",    ad: "Close-Grip Pulldown",        kas: "sirt", kalip: "dikey_cekis",  tur: "ana" },
  { id: "pull_up",           ad: "Pull-Up",                    kas: "sirt", kalip: "dikey_cekis",  tur: "ana" },
  { id: "assisted_pullup",   ad: "Assisted Pull-Up",           kas: "sirt", kalip: "dikey_cekis",  tur: "ana" },
  { id: "barbell_row",       ad: "Barbell Row",                kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "chest_supp_row",    ad: "Chest-Supported Row",        kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "seated_cable_row",  ad: "Seated Cable Row",           kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "one_arm_row",       ad: "One-Arm Dumbbell Row",       kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "t_bar_row",         ad: "T-Bar Row",                  kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "machine_row",       ad: "Machine Row",                kas: "sirt", kalip: "yatay_cekis",  tur: "ana" },
  { id: "straight_arm",      ad: "Straight-Arm Pulldown",      kas: "sirt", kalip: "pullover",     tur: "yardimci" },
  { id: "rope_pullover",     ad: "Rope Pullover",              kas: "sirt", kalip: "pullover",     tur: "yardimci" },

  // ===== OMUZ =====
  { id: "overhead_press",    ad: "Overhead Press",             kas: "omuz", kalip: "omuz_itis",    tur: "ana" },
  { id: "db_shoulder",       ad: "Dumbbell Shoulder Press",    kas: "omuz", kalip: "omuz_itis",    tur: "ana" },
  { id: "machine_shoulder",  ad: "Machine Shoulder Press",     kas: "omuz", kalip: "omuz_itis",    tur: "ana" },
  { id: "db_lateral",        ad: "Dumbbell Lateral Raise",     kas: "omuz", kalip: "yan_omuz",     tur: "yardimci" },
  { id: "cable_lateral",     ad: "Cable Lateral Raise",        kas: "omuz", kalip: "yan_omuz",     tur: "yardimci" },
  { id: "rear_delt_fly",     ad: "Rear Delt Cable Fly",        kas: "omuz", kalip: "arka_omuz",    tur: "yardimci" },
  { id: "reverse_pec_deck",  ad: "Reverse Pec Deck",           kas: "omuz", kalip: "arka_omuz",    tur: "yardimci" },
  { id: "face_pull",         ad: "Face Pull",                  kas: "omuz", kalip: "arka_omuz",    tur: "yardimci" },

  // ===== BİCEPS =====
  { id: "barbell_curl",      ad: "Barbell Curl",               kas: "biceps", kalip: "curl",        tur: "yardimci" },
  { id: "db_curl",           ad: "Dumbbell Curl",              kas: "biceps", kalip: "curl",        tur: "yardimci" },
  { id: "cable_curl",        ad: "Cable Curl",                 kas: "biceps", kalip: "curl",        tur: "yardimci" },
  { id: "incline_curl",      ad: "Incline Dumbbell Curl",      kas: "biceps", kalip: "gerilmis_curl", tur: "yardimci" },
  { id: "preacher_curl",     ad: "Preacher Curl",              kas: "biceps", kalip: "gerilmis_curl", tur: "yardimci" },
  { id: "hammer_curl",       ad: "Hammer Curl",                kas: "biceps", kalip: "hammer",      tur: "yardimci" },

  // ===== TRİCEPS =====
  { id: "rope_pushdown",     ad: "Rope Pushdown",              kas: "triceps", kalip: "pushdown",     tur: "yardimci" },
  { id: "bar_pushdown",      ad: "Bar Pushdown",               kas: "triceps", kalip: "pushdown",     tur: "yardimci" },
  { id: "overhead_cable",    ad: "Overhead Cable Extension",   kas: "triceps", kalip: "overhead",     tur: "yardimci" },
  { id: "overhead_db",       ad: "Overhead Dumbbell Extension", kas: "triceps", kalip: "overhead",    tur: "yardimci" },
  { id: "skull_crusher",     ad: "Skull Crusher",              kas: "triceps", kalip: "skull",        tur: "yardimci" },
  { id: "close_grip_bench",  ad: "Close-Grip Bench Press",     kas: "triceps", kalip: "itis_triceps", tur: "ana" },
  { id: "triceps_dip",       ad: "Triceps Dips",               kas: "triceps", kalip: "itis_triceps", tur: "ana" },

  // ===== QUAD =====
  { id: "back_squat",        ad: "Barbell Back Squat",         kas: "quad", kalip: "squat",         tur: "ana" },
  { id: "front_squat",       ad: "Front Squat",                kas: "quad", kalip: "squat",         tur: "ana" },
  { id: "hack_squat",        ad: "Hack Squat",                 kas: "quad", kalip: "squat",         tur: "ana" },
  { id: "smith_squat",       ad: "Smith Machine Squat",        kas: "quad", kalip: "squat",         tur: "ana" },
  { id: "leg_press",         ad: "Leg Press",                  kas: "quad", kalip: "leg_press",     tur: "ana" },
  { id: "bulgarian_split",   ad: "Bulgarian Split Squat",      kas: "quad", kalip: "tek_bacak",     tur: "ana" },
  { id: "walking_lunge",     ad: "Walking Lunge",              kas: "quad", kalip: "tek_bacak",     tur: "yardimci" },
  { id: "step_up",           ad: "Dumbbell Step-Up",           kas: "quad", kalip: "tek_bacak",     tur: "yardimci" },
  { id: "leg_extension",     ad: "Leg Extension",              kas: "quad", kalip: "leg_extension", tur: "yardimci" },

  // ===== HAMSTRING =====
  { id: "romanian_dl",       ad: "Romanian Deadlift",          kas: "hamstring", kalip: "kalca_mentese", tur: "ana" },
  { id: "stiff_leg_dl",      ad: "Stiff-Leg Deadlift",         kas: "hamstring", kalip: "kalca_mentese", tur: "ana" },
  { id: "good_morning",      ad: "Good Morning",               kas: "hamstring", kalip: "kalca_mentese", tur: "yardimci" },
  { id: "back_extension",    ad: "45° Back Extension",         kas: "hamstring", kalip: "kalca_mentese", tur: "yardimci" },
  { id: "lying_leg_curl",    ad: "Lying Leg Curl",             kas: "hamstring", kalip: "leg_curl",      tur: "yardimci" },
  { id: "seated_leg_curl",   ad: "Seated Leg Curl",            kas: "hamstring", kalip: "leg_curl",      tur: "yardimci" },

  // ===== KALÇA =====
  { id: "hip_thrust",        ad: "Barbell Hip Thrust",         kas: "kalca", kalip: "kalca_itis", tur: "ana" },
  { id: "glute_bridge",      ad: "Glute Bridge",               kas: "kalca", kalip: "kalca_itis", tur: "yardimci" },
  { id: "cable_kickback",    ad: "Cable Glute Kickback",       kas: "kalca", kalip: "kickback",   tur: "yardimci" },
  { id: "hip_abduction",     ad: "Hip Abduction Machine",      kas: "kalca", kalip: "abduksiyon", tur: "yardimci" },

  // ===== BALDIR =====
  { id: "standing_calf",     ad: "Standing Calf Raise",        kas: "baldir", kalip: "ayakta_baldir",   tur: "yardimci" },
  { id: "smith_calf",        ad: "Smith Machine Calf Raise",   kas: "baldir", kalip: "ayakta_baldir",   tur: "yardimci" },
  { id: "seated_calf",       ad: "Seated Calf Raise",          kas: "baldir", kalip: "oturarak_baldir", tur: "yardimci" },
  { id: "leg_press_calf",    ad: "Leg Press Calf Raise",       kas: "baldir", kalip: "pres_baldir",     tur: "yardimci" },

  // ===== KARIN =====
  { id: "cable_crunch",      ad: "Cable Crunch",               kas: "karin", kalip: "crunch",         tur: "yardimci" },
  { id: "hanging_leg_raise", ad: "Hanging Leg Raise",          kas: "karin", kalip: "bacak_kaldirma", tur: "yardimci" },
  { id: "ab_wheel",          ad: "Ab Wheel Rollout",           kas: "karin", kalip: "rollout",        tur: "yardimci" },
  { id: "plank",             ad: "Plank",                      kas: "karin", kalip: "statik",         tur: "yardimci" }
];

const GUN_SABLONLARI = {
  push:  ["yatay_itis", "egimli_itis", "omuz_itis", "fly", "yan_omuz", "pushdown", "overhead"],
  pull:  ["dikey_cekis", "yatay_cekis", "yatay_cekis", "arka_omuz", "pullover", "curl", "hammer"],
  legs:  ["squat", "kalca_mentese", "leg_press", "kalca_itis", "leg_curl", "leg_extension", "ayakta_baldir", "crunch"],

  upper: ["yatay_itis", "yatay_cekis", "omuz_itis", "dikey_cekis", "fly", "yan_omuz", "curl", "pushdown"],
  lower: ["squat", "kalca_mentese", "tek_bacak", "kalca_itis", "leg_curl", "oturarak_baldir", "bacak_kaldirma"],

  full_body: ["squat", "yatay_itis", "yatay_cekis", "kalca_mentese", "omuz_itis", "dikey_cekis", "fly", "crunch"],

  gogus: ["yatay_itis", "egimli_itis", "yatay_itis", "fly", "dips"],
  sirt:  ["dikey_cekis", "yatay_cekis", "yatay_cekis", "dikey_cekis", "pullover"],
  omuz:  ["omuz_itis", "yan_omuz", "arka_omuz", "yan_omuz", "arka_omuz"],
  kol:   ["itis_triceps", "curl", "overhead", "gerilmis_curl", "pushdown", "hammer"],
  bacak: ["squat", "kalca_mentese", "leg_press", "kalca_itis", "leg_curl", "leg_extension", "ayakta_baldir"]
};

function gunHareketleriniSec(gunKey) {
  const sablon = GUN_SABLONLARI[gunKey];
  if (!sablon) {
    console.error("GUN_SABLONLARI içinde bu anahtar yok:", gunKey);
    return [];
  }

  const secilenler = [];
  sablon.forEach(function (kalip) {
    const adaylar = HAREKET_HAVUZU.filter(function (h) {
      return h.kalip === kalip && !secilenler.includes(h);
    });
    if (adaylar.length > 0) {
      secilenler.push(hareketleriKaristir(adaylar, true)[0]);
    }
  });
  return secilenler;
}

function hareketleriKaristir(liste, karistir = false) {
    if (!Array.isArray(liste)) return [];
    const kopya = [...liste];
    if (!karistir) return kopya;
    for (let i = kopya.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
    }
    return kopya;
}

function hedefKuraliAL(hedef) {
    if (hedef === "cut_koruma") {
        return {
            baslik: "Güç Koruyarak Kilo Verme",
            haftalikSet: "8–12 set (kas grubu başı)",
            anaTekrar: "4–6 tekrar (yükü koru)",
            yardimciTekrar: "8–12 tekrar",
            anaDinlenme: "2.5–3 dk",
            yardimciDinlenme: "60–90 sn",
            not: "Ağırlıkları düşürme; toplam seti ve gereksiz tükenişi kıs.",
            buyukKasHaftalik: 10,
            kucukKasHaftalik: 6
        };
    }

    return {
        baslik: "Kas Gelişimi (Haftalık Hacim Dengeli)",
        haftalikSet: "12–15 set (büyük kas) / 6–10 set (küçük kas)",
        anaTekrar: "4–8 tekrar",
        yardimciTekrar: "6–10 tekrar",
        anaDinlenme: "2.5–3 dk",
        yardimciDinlenme: "60–90 sn",
        not: "Büyük kas gruplarında haftalık 12–15 set hedefine ağır ve kontrollü odaklan.",
        buyukKasHaftalik: 14,
        kucukKasHaftalik: 8
    };
}

function gunDongusuOlustur(gun, stil) {
    if (stil === "full_body") {
        return Array.from({ length: gun }, (_, i) => ({
            baslik: `Gün ${i + 1} — Full Body`,
            havuzKey: "full_body"
        }));
    }

    if (stil === "upper_lower") {
        const sirali = ["upper", "lower"];
        return Array.from({ length: gun }, (_, i) => {
            const key = sirali[i % sirali.length];
            return {
                baslik: `Gün ${i + 1} — ${key === "upper" ? "Upper Body" : "Lower Body"}`,
                havuzKey: key
            };
        });
    }

    if (stil === "bro_split") {
        const bolgeler = [
            { baslik: "Göğüs", key: "gogus" },
            { baslik: "Sırt", key: "sirt" },
            { baslik: "Omuz", key: "omuz" },
            { baslik: "Bacak", key: "bacak" },
            { baslik: "Kol", key: "kol" },
            { baslik: "Ekstra / Kondisyon", key: "full_body" }
        ];
        return Array.from({ length: gun }, (_, i) => {
            const b = bolgeler[i % bolgeler.length];
            return {
                baslik: `Gün ${i + 1} — ${b.baslik}`,
                havuzKey: b.key
            };
        });
    }

    const pplSirasi = ["push", "pull", "legs"];
    const pplAdlari = { push: "Push", pull: "Pull", legs: "Legs" };
    return Array.from({ length: gun }, (_, i) => {
        const key = pplSirasi[i % pplSirasi.length];
        return {
            baslik: `Gün ${i + 1} — ${pplAdlari[key]}`,
            havuzKey: key
        };
    });
}

function haftalikHedefSet(kas, kural, cinsiyetKurali) {
    const baz = BUYUK_KASLAR.has(kas) ? kural.buyukKasHaftalik : kural.kucukKasHaftalik;
    const carpan = cinsiyetKurali.carpanlar[kas] ?? 1;

    if (cinsiyetKurali.etiket.startsWith("Kadın")) {
        if (kas === "kalca" || kas === "hamstring" || kas === "quad") {
            return Math.max(12, Math.round(cinsiyetKurali.altVucutHedef * carpan * 0.85));
        }
        if (kas === "gogus") {
            return Math.max(2, Math.round(baz * carpan));
        }
    }

    return Math.max(4, Math.round(baz * carpan));
}

function setleriDagit(hareketKayitlari, kural, cinsiyetKurali) {
    const kasGruplari = new Map();

    for (const item of hareketKayitlari) {
        const kas = item.hareket.kas;
        if (!kasGruplari.has(kas)) kasGruplari.set(kas, []);
        kasGruplari.get(kas).push(item);
    }

    for (const [kas, items] of kasGruplari.entries()) {
        const toplamHedef = haftalikHedefSet(kas, kural, cinsiyetKurali);
        const adet = items.length;
        if (adet === 0) continue;

        const maxSet = (item) => (item.hareket.tur === "ana" ? 4 : 3);
        const tabanSet = Math.min(2, Math.floor(toplamHedef / adet));

        let kalan = toplamHedef;
        items.forEach(item => {
            item.setSayisi = Math.min(maxSet(item), Math.max(1, tabanSet));
            kalan -= item.setSayisi;
        });

        const sirali = [...items].sort((a, b) => {
            const wa = a.hareket.tur === "ana" ? 2 : 1;
            const wb = b.hareket.tur === "ana" ? 2 : 1;
            return wb - wa;
        });

        let tur = 0;
        while (kalan > 0 && tur < 20) {
            let dagitildi = false;
            for (const item of sirali) {
                if (kalan <= 0) break;
                if (item.setSayisi < maxSet(item)) {
                    item.setSayisi += 1;
                    kalan -= 1;
                    dagitildi = true;
                }
            }
            if (!dagitildi) break;
            tur++;
        }
    }
}

function programiEkranaBas(karistir = false) {
    if (!programCikti) return;

    const gun = Number(gunSec?.value) || 4;
    const stil = stilSec?.value || "upper_lower";
    const hedef = hedefSec?.value || "kas_gelisimi";
    const cinsiyet = cinsiyetSec?.value || "erkek";

    const kural = hedefKuraliAL(hedef);
    const cinsiyetKurali = cinsiyetKuraliAL(cinsiyet);
    const gunler = gunDongusuOlustur(gun, stil);

    const gunVerileri = gunler.map((g, gunIndex) => {
        const secilen = gunHareketleriniSec(g.havuzKey);
        const havuz = hareketleriKaristir(
            secilen.length ? secilen : HAREKET_HAVUZU.slice(0, 6),
            karistir
        );
        return {
            ...g,
            gunIndex,
            kayitlar: havuz.map(hareket => ({ gunIndex, hareket, setSayisi: 3 }))
        };
    });

    const tumKayitlar = gunVerileri.flatMap(d => d.kayitlar);
    setleriDagit(tumKayitlar, kural, cinsiyetKurali);

    let html = `
        <div class="program-ozet">
            <h3>${kural.baslik} — ${cinsiyetKurali.etiket}</h3>
            <p><strong>Haftalık Hacim:</strong> ${kural.haftalikSet} | <strong>Not:</strong> ${kural.not}</p>
        </div>
    `;

    const kasToplam = {};

    for (const d of gunVerileri) {
        html += `<div class="gun-karti"><h4>${d.baslik}</h4><ul>`;
        for (const k of d.kayitlar) {
            const anaMi = k.hareket.tur === "ana";
            const tekrar = anaMi ? kural.anaTekrar : kural.yardimciTekrar;
            const dinlenme = anaMi ? kural.anaDinlenme : kural.yardimciDinlenme;
            kasToplam[k.hareket.kas] = (kasToplam[k.hareket.kas] || 0) + k.setSayisi;
            html += `<li><strong>${k.hareket.ad}</strong> — ${k.setSayisi} set × ${tekrar} (${dinlenme} dinlenme)</li>`;
        }
        html += `</ul></div>`;
    }

    const ozetSatiri = Object.entries(kasToplam)
        .map(([kas, set]) => `${kas}: ${set}`)
        .join(" | ");

    html += `<div class="kas-ozeti"><strong>Haftalık Kas Setleri:</strong> ${ozetSatiri}</div>`;

    programCikti.innerHTML = html;
    if (programEkrani) programEkrani.style.display = "block";
}

programOlusturBtn?.addEventListener("click", () => programiEkranaBas(false));
programYenileBtn?.addEventListener("click", () => programiEkranaBas(true));
programYazdirBtn?.addEventListener("click", () => window.print());

// fallback js //
window.addEventListener("scroll", () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const oran = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const pingPong = 1 - Math.abs(oran * 2 - 1); // 0 -> 1 -> 0
  document.documentElement.style.setProperty("--curl-progress", pingPong.toFixed(3));
}, { passive: true });
