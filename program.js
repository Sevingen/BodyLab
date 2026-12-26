// =====================================
// DOM ELEMANLARI
// =====================================

const gunSec = document.getElementById("antrenmanGun");
const hedefSec = document.getElementById("antrenmanHedef");
const stilSec = document.getElementById("antrenmanStil");
const cinsiyetSec = document.getElementById("kullaniciCinsiyet");
const ekipmanSec = document.getElementById("antrenmanEkipman");

const kadinProgramSec =
    document.getElementById("kadinProgram") ||
    document.querySelector("[name='kadinProgram']");

const kadinProgramSecimi = document.getElementById("kadinProgramSecimi");
const oneriNotu = document.getElementById("stilOneriNotu");

const programOlusturBtn = document.getElementById("programOlusturBtn");
const programEkrani = document.getElementById("programEkrani");
const programCikti = document.getElementById("programCikti");


// =====================================
// GENEL AYARLAR
// =====================================

const STIL_BASLIKLARI = {
    ppl: "Push / Pull / Legs",
    upper_lower: "Upper / Lower",
    full_body: "Full Body",
    bro_split: "Bro Split"
};

const BUYUK_KASLAR = new Set([
    "gogus",
    "sirt",
    "quad",
    "hamstring",
    "kalca"
]);

const KAS_ISIMLERI = {
    gogus: "Göğüs",
    sirt: "Sırt",
    omuz: "Omuz",
    biceps: "Biceps",
    triceps: "Triceps",
    quad: "Quadriceps",
    hamstring: "Hamstring",
    kalca: "Kalça",
    baldir: "Baldır",
    karin: "Karın"
};

const CINSIYET_KATSAYILARI = {
    erkek: {
        etiket: "Erkek",
        carpanlar: {
            gogus: 1,
            sirt: 1,
            omuz: 1,
            biceps: 1,
            triceps: 1,
            quad: 1,
            hamstring: 1,
            kalca: 1,
            baldir: 1,
            karin: 1
        },
        altVucutHedef: 14
    },

    kadin_dengeli: {
        etiket: "Kadın (Dengeli)",
        carpanlar: {
            gogus: 1,
            sirt: 1,
            omuz: 1,
            biceps: 1,
            triceps: 1,
            quad: 1,
            hamstring: 1,
            kalca: 1,
            baldir: 1,
            karin: 1
        },
        altVucutHedef: 14
    },

    kadin_alt_vucut_odakli: {
        etiket: "Kadın (Alt Vücut Odaklı)",
        carpanlar: {
            gogus: 0.45,
            sirt: 1,
            omuz: 0.95,
            biceps: 0.75,
            triceps: 0.75,
            quad: 1.25,
            hamstring: 1.25,
            kalca: 1.4,
            baldir: 1.15,
            karin: 1
        },
        altVucutHedef: 16
    }
};

const EKIPMAN_KATEGORILERI = {
    ekipmansiz_ev: [
        "ekipmansiz"
    ],

    temel_ekipmanli_ev: [
        "ekipmansiz",
        "kettlebell",
        "resistance_band"
    ],

    tam_donanimli_spor_salonu: [
        "ekipmansiz",
        "kettlebell",
        "resistance_band",
        "dumbbell",
        "barbell",
        "machine",
        "cable",
        "parallel_bars",
        "assisted_machine",
        "t_bar",
        "ab_wheel"
    ]
};


// =====================================
// CİNSİYET VE PROGRAM AYARLARI
// =====================================

function cinsiyetKuraliAL(cinsiyet, kadinProgram) {
    if (cinsiyet === "kadin") {
        if (kadinProgram === "dengeli") {
            return CINSIYET_KATSAYILARI.kadin_dengeli;
        }

        if (kadinProgram === "alt_vucut_odakli") {
            return CINSIYET_KATSAYILARI.kadin_alt_vucut_odakli;
        }
    }

    return CINSIYET_KATSAYILARI.erkek;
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
                etiket = "Bro Split (Not recommended)";
            } else if (option.value === onerilen) {
                etiket = `${STIL_BASLIKLARI[option.value]} (Önerilen)`;
            } else {
                etiket = STIL_BASLIKLARI[option.value] || option.textContent;
            }

            option.textContent = etiket;
        }
    }

    if (!oneriNotu) return;

    const seciliStil = stilSec?.value || onerilen;

    if (seciliStil === "bro_split") {
        oneriNotu.textContent =
            "Bro Split düşük haftalık sıklık verir; yalnızca tercih için açık.";
    } else if (gun <= 3 && seciliStil === "full_body") {
        oneriNotu.textContent =
            "3 gün için en dengeli seçim Full Body: her kas grubunu haftada 2-3 kez uyarır.";
    } else if (gun === 4 && seciliStil === "upper_lower") {
        oneriNotu.textContent =
            "4 gün için en dengeli seçim Upper/Lower: kasları haftada 2 kez uyarır.";
    } else if (gun === 4 && seciliStil === "ppl") {
        oneriNotu.textContent =
            "4 günde PPL uyarlanabilir; genel denge için Upper/Lower bir adım önde.";
    } else if (gun >= 5 && seciliStil === "ppl") {
        oneriNotu.textContent = `${gun} gün için en uygun seçim PPL.`;
    } else if (gun >= 5 && seciliStil === "upper_lower") {
        oneriNotu.textContent =
            `${gun} günde Upper/Lower çalışır; fazla günü eksik bölgelere ayırabilirsin.`;
    } else {
        oneriNotu.textContent =
            `${gun} gün için önerilen stil: ${STIL_BASLIKLARI[onerilen]}.`;
    }
}

gunSec?.addEventListener("change", stilSecenekleriniGuncelle);
stilSec?.addEventListener("change", stilSecenekleriniGuncelle);

stilSecenekleriniGuncelle();


// =====================================
// HAREKET HAVUZU
// =====================================

const HAREKET_HAVUZU = [

    // GÖĞÜS
    { id: "bench_press", ad: "Barbell Bench Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "barbell", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
    { id: "db_bench", ad: "Dumbbell Bench Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
    { id: "machine_chest", ad: "Machine Chest Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
    { id: "incline_press", ad: "Incline Barbell Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "barbell", kalip: "egimli_itis", zorluk: "orta", tur: "compound" },
    { id: "incline_db", ad: "Incline Dumbbell Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "egimli_itis", zorluk: "orta", tur: "compound" },
    { id: "machine_fly", ad: "Machine Fly (Pec Deck)", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "fly", zorluk: "hafif", tur: "isolation" },
    { id: "cable_fly_low", ad: "Cable Fly (Alttan Yukarı)", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "fly", zorluk: "hafif", tur: "isolation" },
    { id: "cable_fly_high", ad: "Cable Fly (Üstten Aşağı)", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "fly", zorluk: "hafif", tur: "isolation" },
    { id: "pushup", ad: "Push-Up", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "ekipmansiz", kalip: "sinav", zorluk: "orta", tur: "compound" },
    { id: "chest_dip", ad: "Chest Dips", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "parallel_bars", kalip: "dips", zorluk: "zor", tur: "compound" },

    // SIRT
    { id: "lat_pulldown", ad: "Lat Pulldown", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "dikey_cekis", zorluk: "orta", tur: "compound" },
    { id: "close_pulldown", ad: "Close-Grip Pulldown", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "dikey_cekis", zorluk: "orta", tur: "compound" },
    { id: "pull_up", ad: "Pull-Up", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "parallel_bars", kalip: "dikey_cekis", zorluk: "zor", tur: "compound" },
    { id: "assisted_pullup", ad: "Assisted Pull-Up", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "assisted_machine", kalip: "dikey_cekis", zorluk: "orta", tur: "compound" },
    { id: "barbell_row", ad: "Barbell Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "barbell", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "chest_supp_row", ad: "Chest-Supported Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "seated_cable_row", ad: "Seated Cable Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "cable", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "one_arm_row", ad: "One-Arm Dumbbell Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "dumbbell", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "t_bar_row", ad: "T-Bar Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "t_bar", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "machine_row", ad: "Machine Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
    { id: "straight_arm", ad: "Straight-Arm Pulldown", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "pullover", zorluk: "hafif", tur: "isolation" },
    { id: "rope_pullover", ad: "Rope Pullover", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "cable", kalip: "pullover", zorluk: "hafif", tur: "isolation" },

    // OMUZ
    { id: "overhead_press", ad: "Overhead Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "barbell", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
    { id: "db_shoulder", ad: "Dumbbell Shoulder Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
    { id: "machine_shoulder", ad: "Machine Shoulder Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
    { id: "db_lateral", ad: "Dumbbell Lateral Raise", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "yan_omuz", zorluk: "hafif", tur: "isolation" },
    { id: "cable_lateral", ad: "Cable Lateral Raise", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "yan_omuz", zorluk: "hafif", tur: "isolation" },
    { id: "rear_delt_fly", ad: "Rear Delt Cable Fly", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "arka_omuz", zorluk: "hafif", tur: "isolation" },
    { id: "reverse_pec_deck", ad: "Reverse Pec Deck", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "arka_omuz", zorluk: "hafif", tur: "isolation" },
    { id: "face_pull", ad: "Face Pull", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "arka_omuz", zorluk: "hafif", tur: "isolation" },

    // BICEPS
    { id: "barbell_curl", ad: "Barbell Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "barbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
    { id: "db_curl", ad: "Dumbbell Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
    { id: "cable_curl", ad: "Cable Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "cable", kalip: "curl", zorluk: "orta", tur: "isolation" },
    { id: "incline_curl", ad: "Incline Dumbbell Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "gerilmis_curl", zorluk: "orta", tur: "isolation" },
    { id: "preacher_curl", ad: "Preacher Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "machine", kalip: "gerilmis_curl", zorluk: "orta", tur: "isolation" },
    { id: "hammer_curl", ad: "Hammer Curl", kas: "biceps", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "hammer", zorluk: "orta", tur: "isolation" },

    // TRICEPS
    { id: "rope_pushdown", ad: "Rope Pushdown", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "cable", kalip: "pushdown", zorluk: "orta", tur: "isolation" },
    { id: "bar_pushdown", ad: "Bar Pushdown", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "cable", kalip: "pushdown", zorluk: "orta", tur: "isolation" },
    { id: "overhead_cable", ad: "Overhead Cable Extension", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "cable", kalip: "overhead", zorluk: "orta", tur: "isolation" },
    { id: "overhead_db", ad: "Overhead Dumbbell Extension", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "overhead", zorluk: "orta", tur: "isolation" },
    { id: "skull_crusher", ad: "Skull Crusher", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "machine", kalip: "skull", zorluk: "orta", tur: "isolation" },
    { id: "close_grip_bench", ad: "Close-Grip Bench Press", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "barbell", kalip: "itis_triceps", zorluk: "orta", tur: "compound" },
    { id: "triceps_dip", ad: "Triceps Dips", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "parallel_bars", kalip: "itis_triceps", zorluk: "zor", tur: "compound" },

    // QUAD
    { id: "back_squat", ad: "Barbell Back Squat", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "barbell", kalip: "squat", zorluk: "orta", tur: "compound" },
    { id: "front_squat", ad: "Front Squat", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "barbell", kalip: "squat", zorluk: "orta", tur: "compound" },
    { id: "hack_squat", ad: "Hack Squat", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "machine", kalip: "squat", zorluk: "orta", tur: "compound" },
    { id: "smith_squat", ad: "Smith Machine Squat", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "machine", kalip: "squat", zorluk: "orta", tur: "compound" },
    { id: "leg_press", ad: "Leg Press", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "machine", kalip: "leg_press", zorluk: "orta", tur: "compound" },
    { id: "bulgarian_split", ad: "Bulgarian Split Squat", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "dumbbell", kalip: "tek_bacak", zorluk: "orta", tur: "compound" },
    { id: "walking_lunge", ad: "Walking Lunge", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "dumbbell", kalip: "tek_bacak", zorluk: "orta", tur: "compound" },
    { id: "step_up", ad: "Dumbbell Step-Up", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "dumbbell", kalip: "tek_bacak", zorluk: "orta", tur: "compound" },
    { id: "leg_extension", ad: "Leg Extension", kas: "quad", yardimciKaslar: ["gluteus", "hamstring"], ekipman: "machine", kalip: "leg_extension", zorluk: "orta", tur: "isolation" },

    // HAMSTRING
    { id: "romanian_dl", ad: "Romanian Deadlift", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "barbell", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
    { id: "stiff_leg_dl", ad: "Stiff-Leg Deadlift", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "barbell", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
    { id: "good_morning", ad: "Good Morning", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "barbell", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
    { id: "back_extension", ad: "45° Back Extension", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
    { id: "lying_leg_curl", ad: "Lying Leg Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "leg_curl", zorluk: "orta", tur: "isolation" },
    { id: "seated_leg_curl", ad: "Seated Leg Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "leg_curl", zorluk: "orta", tur: "isolation" },

    // KALÇA
    { id: "hip_thrust", ad: "Barbell Hip Thrust", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "barbell", kalip: "kalca_itis", zorluk: "orta", tur: "compound" },
    { id: "glute_bridge", ad: "Glute Bridge", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "ekipmansiz", kalip: "kalca_itis", zorluk: "hafif", tur: "compound" },
    { id: "cable_kickback", ad: "Cable Glute Kickback", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "cable", kalip: "kickback", zorluk: "hafif", tur: "isolation" },
    { id: "hip_abduction", ad: "Hip Abduction Machine", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "machine", kalip: "abduksiyon", zorluk: "hafif", tur: "isolation" },

    // BALDIR
    { id: "standing_calf", ad: "Standing Calf Raise", kas: "baldir", yardimciKaslar: ["quad"], ekipman: "ekipmansiz", kalip: "ayakta_baldir", zorluk: "hafif", tur: "isolation" },
    { id: "smith_calf", ad: "Smith Machine Calf Raise", kas: "baldir", yardimciKaslar: ["quad"], ekipman: "machine", kalip: "ayakta_baldir", zorluk: "hafif", tur: "isolation" },
    { id: "seated_calf", ad: "Seated Calf Raise", kas: "baldir", yardimciKaslar: ["quad"], ekipman: "machine", kalip: "oturarak_baldir", zorluk: "hafif", tur: "isolation" },
    { id: "leg_press_calf", ad: "Leg Press Calf Raise", kas: "baldir", yardimciKaslar: ["quad"], ekipman: "machine", kalip: "pres_baldir", zorluk: "hafif", tur: "isolation" },

    // KARIN
    { id: "cable_crunch", ad: "Cable Crunch", kas: "karin", yardimciKaslar: ["quad"], ekipman: "cable", kalip: "crunch", zorluk: "hafif", tur: "isolation" },
    { id: "hanging_leg_raise", ad: "Hanging Leg Raise", kas: "karin", yardimciKaslar: ["quad"], ekipman: "parallel_bars", kalip: "bacak_kaldirma", zorluk: "zor", tur: "isolation" },
    { id: "ab_wheel", ad: "Ab Wheel Rollout", kas: "karin", yardimciKaslar: ["quad"], ekipman: "ab_wheel", kalip: "rollout", zorluk: "zor", tur: "isolation" },
    { id: "plank", ad: "Plank", kas: "karin", yardimciKaslar: ["quad"], ekipman: "ekipmansiz", kalip: "statik", zorluk: "hafif", tur: "isolation" },

    // GÖĞÜS - YENİ
{ id: "decline_db_press", ad: "Decline Dumbbell Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
{ id: "decline_barbell_press", ad: "Decline Barbell Bench Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "barbell", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
{ id: "smith_incline_press", ad: "Smith Machine Incline Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "egimli_itis", zorluk: "orta", tur: "compound" },
{ id: "cable_chest_press", ad: "Standing Cable Chest Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
{ id: "single_arm_cable_fly", ad: "Single-Arm Cable Fly", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "cable", kalip: "fly", zorluk: "orta", tur: "isolation" },
{ id: "db_squeeze_press", ad: "Dumbbell Squeeze Press", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "yatay_itis", zorluk: "orta", tur: "compound" },
{ id: "incline_pushup", ad: "Incline Push-Up", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "ekipmansiz", kalip: "sinav", zorluk: "hafif", tur: "compound" },
{ id: "decline_pushup", ad: "Decline Push-Up", kas: "gogus", yardimciKaslar: ["triceps"], ekipman: "ekipmansiz", kalip: "sinav", zorluk: "zor", tur: "compound" },

// SIRT - YENİ
{ id: "chin_up", ad: "Chin-Up", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "parallel_bars", kalip: "dikey_cekis", zorluk: "zor", tur: "compound" },
{ id: "neutral_grip_pullup", ad: "Neutral-Grip Pull-Up", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "parallel_bars", kalip: "dikey_cekis", zorluk: "zor", tur: "compound" },
{ id: "single_arm_lat_pulldown", ad: "Single-Arm Lat Pulldown", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "cable", kalip: "dikey_cekis", zorluk: "orta", tur: "compound" },
{ id: "wide_grip_pulldown", ad: "Wide-Grip Lat Pulldown", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "machine", kalip: "dikey_cekis", zorluk: "orta", tur: "compound" },
{ id: "reverse_grip_row", ad: "Reverse-Grip Barbell Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "barbell", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
{ id: "pendlay_row", ad: "Pendlay Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "barbell", kalip: "yatay_cekis", zorluk: "zor", tur: "compound" },
{ id: "single_arm_cable_row", ad: "Single-Arm Cable Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "cable", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
{ id: "inverted_row", ad: "Inverted Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "parallel_bars", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
{ id: "meadows_row", ad: "Meadows Row", kas: "sirt", yardimciKaslar: ["biceps"], ekipman: "barbell", kalip: "yatay_cekis", zorluk: "orta", tur: "compound" },
{ id: "dumbbell_pullover", ad: "Dumbbell Pullover", kas: "sirt", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "pullover", zorluk: "orta", tur: "isolation" },

// OMUZ - YENİ
{ id: "arnold_press", ad: "Arnold Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
{ id: "landmine_press", ad: "Landmine Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "barbell", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
{ id: "seated_db_press", ad: "Seated Dumbbell Shoulder Press", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "omuz_itis", zorluk: "orta", tur: "compound" },
{ id: "db_front_raise", ad: "Dumbbell Front Raise", kas: "omuz", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "on_omuz", zorluk: "hafif", tur: "isolation" },
{ id: "cable_front_raise", ad: "Cable Front Raise", kas: "omuz", yardimciKaslar: ["gogus"], ekipman: "cable", kalip: "on_omuz", zorluk: "hafif", tur: "isolation" },
{ id: "leaning_lateral_raise", ad: "Leaning Dumbbell Lateral Raise", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "dumbbell", kalip: "yan_omuz", zorluk: "orta", tur: "isolation" },
{ id: "machine_lateral_raise", ad: "Machine Lateral Raise", kas: "omuz", yardimciKaslar: ["triceps"], ekipman: "machine", kalip: "yan_omuz", zorluk: "hafif", tur: "isolation" },
{ id: "bent_over_db_raise", ad: "Bent-Over Dumbbell Reverse Fly", kas: "omuz", yardimciKaslar: ["sirt"], ekipman: "dumbbell", kalip: "arka_omuz", zorluk: "hafif", tur: "isolation" },
{ id: "cable_upright_row", ad: "Cable Upright Row", kas: "omuz", yardimciKaslar: ["sirt"], ekipman: "cable", kalip: "yan_omuz", zorluk: "orta", tur: "compound" },
{ id: "barbell_upright_row", ad: "Barbell Upright Row", kas: "omuz", yardimciKaslar: ["sirt"], ekipman: "barbell", kalip: "yan_omuz", zorluk: "orta", tur: "compound" },


// BICEPS - YENİ
{ id: "ez_bar_curl", ad: "EZ-Bar Curl", kas: "biceps", yardimciKaslar: [], ekipman: "barbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
{ id: "concentration_curl", ad: "Concentration Curl", kas: "biceps", yardimciKaslar: [], ekipman: "dumbbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
{ id: "cross_body_hammer", ad: "Cross-Body Hammer Curl", kas: "biceps", yardimciKaslar: [], ekipman: "dumbbell", kalip: "hammer", zorluk: "orta", tur: "isolation" },
{ id: "reverse_curl", ad: "Reverse EZ-Bar Curl", kas: "biceps", yardimciKaslar: [], ekipman: "barbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
{ id: "spider_curl", ad: "Spider Curl", kas: "biceps", yardimciKaslar: [], ekipman: "dumbbell", kalip: "gerilmis_curl", zorluk: "orta", tur: "isolation" },
{ id: "bayesian_curl", ad: "Bayesian Cable Curl", kas: "biceps", yardimciKaslar: [], ekipman: "cable", kalip: "gerilmis_curl", zorluk: "orta", tur: "isolation" },
{ id: "zottman_curl", ad: "Zottman Curl", kas: "biceps", yardimciKaslar: [], ekipman: "dumbbell", kalip: "curl", zorluk: "orta", tur: "isolation" },
{ id: "single_arm_preacher", ad: "Single-Arm Preacher Curl", kas: "biceps", yardimciKaslar: [], ekipman: "machine", kalip: "gerilmis_curl", zorluk: "orta", tur: "isolation" },


// TRICEPS - YENİ
{ id: "ez_skull_crusher", ad: "EZ-Bar Skull Crusher", kas: "triceps", yardimciKaslar: [], ekipman: "barbell", kalip: "skull", zorluk: "orta", tur: "isolation" },
{ id: "jm_press", ad: "JM Press", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "barbell", kalip: "itis_triceps", zorluk: "zor", tur: "compound" },
{ id: "single_arm_pushdown", ad: "Single-Arm Cable Pushdown", kas: "triceps", yardimciKaslar: [], ekipman: "cable", kalip: "pushdown", zorluk: "orta", tur: "isolation" },
{ id: "reverse_grip_pushdown", ad: "Reverse-Grip Pushdown", kas: "triceps", yardimciKaslar: [], ekipman: "cable", kalip: "pushdown", zorluk: "orta", tur: "isolation" },
{ id: "cross_body_extension", ad: "Cross-Body Cable Triceps Extension", kas: "triceps", yardimciKaslar: [], ekipman: "cable", kalip: "overhead", zorluk: "orta", tur: "isolation" },
{ id: "db_kickback", ad: "Dumbbell Triceps Kickback", kas: "triceps", yardimciKaslar: [], ekipman: "dumbbell", kalip: "kickback", zorluk: "hafif", tur: "isolation" },
{ id: "tate_press", ad: "Tate Press", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "dumbbell", kalip: "itis_triceps", zorluk: "orta", tur: "compound" },
{ id: "bench_dip", ad: "Bench Dips", kas: "triceps", yardimciKaslar: ["gogus"], ekipman: "ekipmansiz", kalip: "itis_triceps", zorluk: "orta", tur: "compound" },


// QUAD - YENİ
{ id: "goblet_squat", ad: "Goblet Squat", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "squat", zorluk: "hafif", tur: "compound" },
{ id: "sumo_squat", ad: "Sumo Squat", kas: "quad", yardimciKaslar: ["kalca"], ekipman: "dumbbell", kalip: "squat", zorluk: "orta", tur: "compound" },
{ id: "cyclist_squat", ad: "Cyclist Squat", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "squat", zorluk: "orta", tur: "compound" },
{ id: "sissy_squat", ad: "Sissy Squat", kas: "quad", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "squat", zorluk: "zor", tur: "compound" },
{ id: "reverse_lunge", ad: "Reverse Lunge", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "tek_bacak", zorluk: "orta", tur: "compound" },
{ id: "front_foot_elevated_split", ad: "Front-Foot Elevated Split Squat", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "tek_bacak", zorluk: "orta", tur: "compound" },
{ id: "single_leg_press", ad: "Single-Leg Leg Press", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "leg_press", zorluk: "orta", tur: "compound" },
{ id: "heel_elevated_squat", ad: "Heel-Elevated Squat", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "ekipmansiz", kalip: "squat", zorluk: "orta", tur: "compound" },
{ id: "wall_sit", ad: "Wall Sit", kas: "quad", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "statik", zorluk: "hafif", tur: "isolation" },
{ id: "spanish_squat", ad: "Spanish Squat", kas: "quad", yardimciKaslar: ["gluteus"], ekipman: "ekipmansiz", kalip: "squat", zorluk: "orta", tur: "compound" },


// HAMSTRING - YENİ
{ id: "nordic_curl", ad: "Nordic Hamstring Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "ekipmansiz", kalip: "leg_curl", zorluk: "zor", tur: "isolation" },
{ id: "single_leg_rdl", ad: "Single-Leg Romanian Deadlift", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
{ id: "db_rdl", ad: "Dumbbell Romanian Deadlift", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "dumbbell", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
{ id: "single_leg_curl", ad: "Single-Leg Seated Leg Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "leg_curl", zorluk: "orta", tur: "isolation" },
{ id: "standing_leg_curl", ad: "Standing Leg Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "machine", kalip: "leg_curl", zorluk: "orta", tur: "isolation" },
{ id: "cable_pull_through", ad: "Cable Pull-Through", kas: "hamstring", yardimciKaslar: ["kalca"], ekipman: "cable", kalip: "kalca_mentese", zorluk: "orta", tur: "compound" },
{ id: "glute_ham_raise", ad: "Glute-Ham Raise", kas: "hamstring", yardimciKaslar: ["kalca"], ekipman: "machine", kalip: "leg_curl", zorluk: "zor", tur: "compound" },
{ id: "slider_leg_curl", ad: "Sliding Leg Curl", kas: "hamstring", yardimciKaslar: ["gluteus"], ekipman: "ekipmansiz", kalip: "leg_curl", zorluk: "orta", tur: "isolation" },


// KALÇA - YENİ
{ id: "single_leg_hip_thrust", ad: "Single-Leg Hip Thrust", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "ekipmansiz", kalip: "kalca_itis", zorluk: "orta", tur: "compound" },
{ id: "db_hip_thrust", ad: "Dumbbell Hip Thrust", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "dumbbell", kalip: "kalca_itis", zorluk: "orta", tur: "compound" },
{ id: "frog_pump", ad: "Frog Pumps", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "ekipmansiz", kalip: "kalca_itis", zorluk: "hafif", tur: "isolation" },
{ id: "cable_hip_abduction", ad: "Cable Hip Abduction", kas: "kalca", yardimciKaslar: [], ekipman: "cable", kalip: "abduksiyon", zorluk: "hafif", tur: "isolation" },
{ id: "cable_hip_adduction", ad: "Cable Hip Adduction", kas: "kalca", yardimciKaslar: [], ekipman: "cable", kalip: "adduksiyon", zorluk: "hafif", tur: "isolation" },
{ id: "donkey_kick", ad: "Donkey Kicks", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "ekipmansiz", kalip: "kickback", zorluk: "hafif", tur: "isolation" },
{ id: "fire_hydrant", ad: "Fire Hydrant", kas: "kalca", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "abduksiyon", zorluk: "hafif", tur: "isolation" },
{ id: "single_leg_glute_bridge", ad: "Single-Leg Glute Bridge", kas: "kalca", yardimciKaslar: ["hamstring"], ekipman: "ekipmansiz", kalip: "kalca_itis", zorluk: "orta", tur: "compound" },


// BALDIR - YENİ
{ id: "donkey_calf_raise", ad: "Donkey Calf Raise", kas: "baldir", yardimciKaslar: [], ekipman: "machine", kalip: "ayakta_baldir", zorluk: "orta", tur: "isolation" },
{ id: "single_leg_calf_raise", ad: "Single-Leg Calf Raise", kas: "baldir", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "ayakta_baldir", zorluk: "orta", tur: "isolation" },
{ id: "db_calf_raise", ad: "Dumbbell Calf Raise", kas: "baldir", yardimciKaslar: [], ekipman: "dumbbell", kalip: "ayakta_baldir", zorluk: "hafif", tur: "isolation" },
{ id: "seated_db_calf", ad: "Dumbbell Seated Calf Raise", kas: "baldir", yardimciKaslar: [], ekipman: "dumbbell", kalip: "oturarak_baldir", zorluk: "hafif", tur: "isolation" },
{ id: "tibialis_raise", ad: "Tibialis Raise", kas: "baldir", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "ayakta_baldir", zorluk: "hafif", tur: "isolation" },
{ id: "single_leg_press_calf", ad: "Single-Leg Leg Press Calf Raise", kas: "baldir", yardimciKaslar: [], ekipman: "machine", kalip: "pres_baldir", zorluk: "orta", tur: "isolation" },


// KARIN - YENİ
{ id: "reverse_crunch", ad: "Reverse Crunch", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "crunch", zorluk: "hafif", tur: "isolation" },
{ id: "bicycle_crunch", ad: "Bicycle Crunch", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "crunch", zorluk: "orta", tur: "isolation" },
{ id: "russian_twist", ad: "Russian Twist", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "rotasyon", zorluk: "orta", tur: "isolation" },
{ id: "side_plank", ad: "Side Plank", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "statik", zorluk: "orta", tur: "isolation" },
{ id: "dead_bug", ad: "Dead Bug", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "statik", zorluk: "hafif", tur: "isolation" },
{ id: "bird_dog", ad: "Bird Dog", kas: "karin", yardimciKaslar: ["sirt"], ekipman: "ekipmansiz", kalip: "statik", zorluk: "hafif", tur: "isolation" },
{ id: "mountain_climber", ad: "Mountain Climbers", kas: "karin", yardimciKaslar: ["quad"], ekipman: "ekipmansiz", kalip: "dinamik", zorluk: "orta", tur: "compound" },
{ id: "v_up", ad: "V-Up", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "crunch", zorluk: "zor", tur: "isolation" },
{ id: "toe_touch_crunch", ad: "Toe Touch Crunch", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "crunch", zorluk: "orta", tur: "isolation" },
{ id: "decline_situp", ad: "Decline Sit-Up", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "crunch", zorluk: "orta", tur: "isolation" },
{ id: "weighted_situp", ad: "Weighted Sit-Up", kas: "karin", yardimciKaslar: [], ekipman: "dumbbell", kalip: "crunch", zorluk: "orta", tur: "isolation" },
{ id: "pallof_press", ad: "Pallof Press", kas: "karin", yardimciKaslar: [], ekipman: "cable", kalip: "anti_rotasyon", zorluk: "orta", tur: "isolation" },
{ id: "woodchopper", ad: "Cable Woodchopper", kas: "karin", yardimciKaslar: [], ekipman: "cable", kalip: "rotasyon", zorluk: "orta", tur: "isolation" },
{ id: "hollow_body_hold", ad: "Hollow Body Hold", kas: "karin", yardimciKaslar: [], ekipman: "ekipmansiz", kalip: "statik", zorluk: "orta", tur: "isolation" },


];


// =====================================
// GÜN ŞABLONLARI
// =====================================

const GUN_SABLONLARI = {
    push: [
        "yatay_itis", "egimli_itis", "omuz_itis",
        "fly", "yan_omuz", "pushdown", "overhead"
    ],

    pull: [
        "dikey_cekis", "yatay_cekis", "yatay_cekis",
        "arka_omuz", "pullover", "curl", "hammer"
    ],

    legs: [
        "squat", "kalca_mentese", "leg_press",
        "kalca_itis", "leg_curl", "leg_extension",
        "ayakta_baldir", "crunch"
    ],

    upper: [
        "yatay_itis", "yatay_cekis", "omuz_itis",
        "dikey_cekis", "fly", "yan_omuz", "curl", "pushdown"
    ],

    lower: [
        "squat", "kalca_mentese", "tek_bacak",
        "kalca_itis", "leg_curl", "oturarak_baldir",
        "bacak_kaldirma"
    ],

    full_body: [
        "squat", "yatay_itis", "yatay_cekis",
        "kalca_mentese", "omuz_itis", "dikey_cekis",
        "fly", "crunch", "curl", "pushdown"
    ],

    gogus: [
        "yatay_itis", "egimli_itis", "yatay_itis",
        "fly", "dips"
    ],

    sirt: [
        "dikey_cekis", "yatay_cekis", "yatay_cekis",
        "dikey_cekis", "pullover"
    ],

    omuz: [
        "omuz_itis", "yan_omuz", "arka_omuz",
        "yan_omuz", "arka_omuz"
    ],

    kol: [
        "itis_triceps", "curl", "overhead",
        "gerilmis_curl", "pushdown", "hammer"
    ],

    bacak: [
        "squat", "kalca_mentese", "leg_press",
        "kalca_itis", "leg_extension", "ayakta_baldir"
    ]
};


function gunHareketleriniSec(gunKey, ekipmanKategorisi, kadinProgram = "dengeli") {
    const sablon = GUN_SABLONLARI[gunKey];

    if (!sablon) {
        console.error("GUN_SABLONLARI içinde bu anahtar yok:", gunKey);
        return [];
    }

    const ekipmanlar = EKIPMAN_KATEGORILERI[ekipmanKategorisi] || [];

    const secilenler = [];
    const secilecekKaliplar = [...sablon];

    if (kadinProgram === "alt_vucut_odakli") {
        const ekHareketler = {
            full_body: ["kalca_itis", "tek_bacak", "leg_extension"],
            lower: ["kalca_itis", "tek_bacak", "leg_extension"],
            legs: ["kalca_itis", "tek_bacak", "leg_extension"],
            bacak: ["kalca_itis", "tek_bacak", "leg_extension"]
        };

        if (ekHareketler[gunKey]) {
            secilecekKaliplar.push(...ekHareketler[gunKey]);
        }
    }

    secilecekKaliplar.forEach(kalip => {
        const adaylar = HAREKET_HAVUZU.filter(h =>
            h.kalip === kalip &&
            !secilenler.includes(h) &&
            ekipmanlar.includes(h.ekipman)
        );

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


// =====================================
// HEDEF KURALLARI
// =====================================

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

    const pplAdlari = {
        push: "Push",
        pull: "Pull",
        legs: "Legs"
    };

    return Array.from({ length: gun }, (_, i) => {
        const key = pplSirasi[i % pplSirasi.length];

        return {
            baslik: `Gün ${i + 1} — ${pplAdlari[key]}`,
            havuzKey: key
        };
    });
}


// =====================================
// SET DAĞILIMI
// =====================================

function haftalikHedefSet(kas, kural, cinsiyetKurali) {
    const baz = BUYUK_KASLAR.has(kas)
        ? kural.buyukKasHaftalik
        : kural.kucukKasHaftalik;

    const carpan = cinsiyetKurali.carpanlar[kas] ?? 1;

    if (cinsiyetKurali.etiket.startsWith("Kadın")) {
        if (kas === "kalca" || kas === "hamstring" || kas === "quad") {
            return Math.max(
                12,
                Math.round(cinsiyetKurali.altVucutHedef * carpan * 0.85)
            );
        }

        if (kas === "gogus") {
            return Math.max(2, Math.round(baz * carpan));
        }
    }

    return Math.max(4, Math.round(baz * carpan));
}


function setleriDagit(hareketKayitlari, kural, cinsiyetKurali) {
    const kasGruplari = new Map();

    hareketKayitlari.forEach(item => {
        if (!item?.hareket?.kas) return;

        const kas = item.hareket.kas;

        if (!kasGruplari.has(kas)) {
            kasGruplari.set(kas, []);
        }

        kasGruplari.get(kas).push(item);
    });

    for (const [kas, items] of kasGruplari.entries()) {
        const toplamHedef = haftalikHedefSet(
            kas,
            kural,
            cinsiyetKurali
        );

        if (!items.length) continue;

        const maxSet = item =>
            item.hareket.tur === "compound" ? 4 : 3;

        items.forEach(item => {
            item.setSayisi = 1;
        });

        let dagitilacak = toplamHedef - items.length;

        const sirali = [...items].sort((a, b) => {
            const wa = a.hareket.tur === "compound" ? 2 : 1;
            const wb = b.hareket.tur === "compound" ? 2 : 1;

            return wb - wa;
        });

        while (dagitilacak > 0) {
            let dagitildi = false;

            for (const item of sirali) {
                if (dagitilacak <= 0) break;

                if (item.setSayisi < maxSet(item)) {
                    item.setSayisi++;
                    dagitilacak--;
                    dagitildi = true;
                }
            }

            if (!dagitildi) break;
        }
    }
}


// =====================================
// AKTİF PROGRAM VE KAYIT SİSTEMİ
// =====================================

let aktifProgramVerileri = null;
let aktifProgramAyarlari = null;


function programiKaydet() {
    if (!aktifProgramVerileri || !aktifProgramAyarlari) return;

    const kayit = {
        gunVerileri: aktifProgramVerileri.map(gun => ({
            baslik: gun.baslik,
            havuzKey: gun.havuzKey,
            gunIndex: gun.gunIndex,

            kayitlar: gun.kayitlar.map(kayit => ({
                hareketId: kayit.hareket.id,
                setSayisi: kayit.setSayisi
            }))
        })),

        ayarlar: {
            gun: gunSec?.value,
            stil: stilSec?.value,
            hedef: hedefSec?.value,
            cinsiyet: cinsiyetSec?.value,
            ekipman: ekipmanSec?.value,
            kadinProgram: kadinProgramSec?.value
        }
    };

    try {
        localStorage.setItem(
            "bodyLabAktifProgram",
            JSON.stringify(kayit)
        );
    } catch (error) {
        console.error("Program kaydedilemedi:", error);
    }
}


// =====================================
// MODAL TASARIMI
// =====================================

function modalStiliniEkle() {
    if (document.getElementById("hareketModalStilleri")) return;

    const style = document.createElement("style");
    style.id = "hareketModalStilleri";

    style.textContent = `
        .hareket-modal {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0, 0, 0, 0.78);
            backdrop-filter: blur(7px);
        }

        .hareket-modal-icerik {
            width: min(540px, 100%);
            max-height: 85vh;
            overflow-y: auto;
            padding: 25px;
            border-radius: 18px;
            background: #171b24;
            color: #f1f5f9;
            border: 1px solid #303847;
            box-shadow: 0 20px 70px rgba(0,0,0,.5);
        }

        .hareket-modal-baslik {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 12px;
        }

        .hareket-modal-baslik h3 {
            margin: 0;
            color: #f8fafc;
            font-size: 21px;
        }

        .modal-kapat {
            width: 36px;
            height: 36px;
            border: 0;
            border-radius: 9px;
            background: #303847;
            color: white;
            font-size: 25px;
            cursor: pointer;
        }

        .hareket-modal-icerik p {
            color: #aeb8c7;
            margin-bottom: 20px;
        }

        .alternatif-hareketler {
            display: grid;
            grid-template-columns: 1fr;
            gap: 10px;
        }

        .alternatif-hareket-karti {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 7px;
            width: 100%;
            padding: 15px;
            border: 1px solid #354052;
            border-radius: 12px;
            background: #222936;
            color: #f8fafc;
            text-align: left;
            cursor: pointer;
            transition: .2s ease;
        }

        .alternatif-hareket-karti:hover {
            border-color: #4ade80;
            background: #293b35;
            transform: translateY(-2px);
        }

        .alternatif-hareket-karti strong {
            font-size: 15px;
        }

        .alternatif-hareket-karti span {
            color: #aeb8c7;
            font-size: 12px;
        }

        /* HAREKET KARTLARI */

       /* HAREKET KARTLARI */

#programEkrani .hareket-karti {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    width: 100%;
    padding: 15px 16px;
    margin-bottom: 0;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.10);
    border-radius: 0;
    background: transparent;
    cursor: pointer;
    transition: background .2s ease;
    list-style: none;
}

#programEkrani .hareket-karti:last-child {
    border-bottom: none;
}

#programEkrani .hareket-karti:hover {
    border-color: rgba(255, 255, 255, 0.10);
    background: rgba(255, 255, 255, 0.035);
    transform: none;
}

#programEkrani .hareket-bilgileri {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
}

#programEkrani .hareket-bilgileri strong {
    color: #f8fafc;
    font-size: 15px;
}

#programEkrani .hareket-detay {
    color: #aeb8c7;
    font-size: 13px;
}

#programEkrani .hareket-degistir-simge {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 34px;
    width: 34px;
    height: 34px;
    border: 1px solid #3d7655;
    border-radius: 9px;
    background: #1d3829;
    color: #86efac;
    font-size: 20px;
    transition: .2s ease;
    pointer-events: none;
}

#programEkrani .hareket-karti:hover .hareket-degistir-simge {
    background: #28543a;
    transform: rotate(45deg);
}

#programEkrani .hareket-karti-aciklama {
    display: block;
    color: #86efac;
    font-size: 11px;
    margin-top: 2px;
    opacity: .8;
}

        @media (max-width: 600px) {
            .hareket-modal-icerik {
                padding: 18px;
            }

            #programEkrani .hareket-karti {
                padding: 13px;
                gap: 10px;
            }

            #programEkrani .hareket-bilgileri strong {
                font-size: 14px;
            }

            #programEkrani .hareket-detay {
                font-size: 12px;
            }
        }
    `;

    document.head.appendChild(style);
}


// =====================================
// HAREKET DEĞİŞTİRME MODALI
// =====================================

function hareketDegistirmeModaliniAc(gunIndex, hareketIndex) {
    const kayit =
        aktifProgramVerileri?.[gunIndex]?.kayitlar?.[hareketIndex];

    if (!kayit) return;

    const mevcutHareket = kayit.hareket;

    const ekipman =
        ekipmanSec?.value || "tam_donanimli_spor_salonu";

    const uygunEkipmanlar =
        EKIPMAN_KATEGORILERI[ekipman] || [];

    const uygunAlternatifler = HAREKET_HAVUZU.filter(hareket =>
        hareket.id !== mevcutHareket.id &&
        hareket.kas === mevcutHareket.kas &&
        hareket.kalip === mevcutHareket.kalip &&
        uygunEkipmanlar.includes(hareket.ekipman)
    );

    if (uygunAlternatifler.length === 0) {
        alert("Bu hareket için uygun alternatif bulunamadı.");
        return;
    }

    modalStiliniEkle();

    const modal = document.createElement("div");
    modal.className = "hareket-modal";

    modal.innerHTML = `
        <div class="hareket-modal-icerik">
            <div class="hareket-modal-baslik">
                <h3>Hareketini Değiştir</h3>
                <button type="button" class="modal-kapat" aria-label="Kapat">&times;</button>
            </div>

            <p>
                <strong>${mevcutHareket.ad}</strong> yerine
                kullanmak istediğin hareketi seç.
            </p>

            <div class="alternatif-hareketler">
                ${uygunAlternatifler.map((hareket, index) => `
                    <button
                        type="button"
                        class="alternatif-hareket-karti"
                        data-index="${index}"
                    >
                        <strong>${hareket.ad}</strong>
                        <span>Ekipman: ${hareket.ekipman}</span>
                    </button>
                `).join("")}
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const modalKapat = () => modal.remove();

    modal.querySelector(".modal-kapat").addEventListener("click", modalKapat);

    modal.addEventListener("click", e => {
        if (e.target === modal) {
            modalKapat();
        }
    });

    const escapeDinleyicisi = e => {
        if (e.key === "Escape") {
            modalKapat();
            document.removeEventListener("keydown", escapeDinleyicisi);
        }
    };

    document.addEventListener("keydown", escapeDinleyicisi);

    modal.querySelectorAll(".alternatif-hareket-karti").forEach(btn => {
        btn.addEventListener("click", () => {
            const secilenIndex = Number(btn.dataset.index);
            const yeniHareket = uygunAlternatifler[secilenIndex];

            if (!yeniHareket) return;

            // Yalnızca hareket değişir.
            // Set sayısı ve diğer hareketler korunur.
            kayit.hareket = yeniHareket;

            programiKaydet();
            modalKapat();

            document.removeEventListener("keydown", escapeDinleyicisi);

            programiEkranaBas(false, true);
        });
    });
}


// =====================================
// PROGRAMI EKRANA BASMA
// =====================================

function programiEkranaBas(karistir = false, mevcutProgramiKoru = false) {
    if (!programCikti) {
        console.error("programCikti elementi bulunamadı.");
        return;
    }

    const gun = Number(gunSec?.value) || 4;
    const stil = stilSec?.value || "upper_lower";
    const hedef = hedefSec?.value || "kas_gelisimi";
    const cinsiyet = cinsiyetSec?.value || "erkek";
    const ekipman =
        ekipmanSec?.value || "tam_donanimli_spor_salonu";

    const kadinProgram = kadinProgramSec?.value || "dengeli";

    const kural = mevcutProgramiKoru
        ? aktifProgramAyarlari?.kural || hedefKuraliAL(hedef)
        : hedefKuraliAL(hedef);

    const cinsiyetKurali = mevcutProgramiKoru
        ? aktifProgramAyarlari?.cinsiyetKurali ||
          cinsiyetKuraliAL(cinsiyet, kadinProgram)
        : cinsiyetKuraliAL(cinsiyet, kadinProgram);

    // YENİ PROGRAM OLUŞTUR
    if (!mevcutProgramiKoru) {
        const gunler = gunDongusuOlustur(gun, stil);

        aktifProgramVerileri = gunler.map((g, gunIndex) => {
            const secilen = gunHareketleriniSec(
                g.havuzKey,
                ekipman,
                cinsiyet === "kadin" ? kadinProgram : "dengeli"
            );

            const havuz = hareketleriKaristir(
                secilen.length
                    ? secilen
                    : HAREKET_HAVUZU.filter(h =>
                        (EKIPMAN_KATEGORILERI[ekipman] || [])
                            .includes(h.ekipman)
                    ).slice(0, 6),
                karistir
            );

            return {
                ...g,
                gunIndex,
                kayitlar: havuz.map(hareket => ({
                    gunIndex,
                    hareket,
                    setSayisi: 1
                }))
            };
        });

        aktifProgramAyarlari = {
            kural,
            cinsiyetKurali
        };

        const tumKayitlar =
            aktifProgramVerileri.flatMap(d => d.kayitlar);

        setleriDagit(
            tumKayitlar,
            kural,
            cinsiyetKurali
        );
    }

    if (!aktifProgramVerileri) return;

    // HTML OLUŞTURMA

    let html = `
        <div class="program-ozet">
            <h3>${kural.baslik} — ${cinsiyetKurali.etiket}</h3>

            <p>
                <strong>Haftalık Hacim:</strong>
                ${kural.haftalikSet}
            </p>

            <p>
                <strong>Not:</strong>
                ${kural.not}
            </p>
        </div>
    `;

    const kasToplam = {};

    for (const d of aktifProgramVerileri) {
        html += `
            <div class="gun-karti">
                <h4>${d.baslik}</h4>
                <ul>
        `;

        for (
            let hareketIndex = 0;
            hareketIndex < d.kayitlar.length;
            hareketIndex++
        ) {
            const k = d.kayitlar[hareketIndex];

            if (!k.hareket) continue;

            if (
                !Number.isFinite(Number(k.setSayisi)) ||
                Number(k.setSayisi) < 1
            ) {
                k.setSayisi = 1;
            }

            const anaMi = k.hareket.tur === "compound";

            const tekrar = anaMi
                ? kural.anaTekrar
                : kural.yardimciTekrar;

            const dinlenme = anaMi
                ? kural.anaDinlenme
                : kural.yardimciDinlenme;

            const setSayisi = Number(k.setSayisi);

            kasToplam[k.hareket.kas] =
                (kasToplam[k.hareket.kas] || 0) + setSayisi;

            html += `
                <li
                    class="hareket-karti"
                    data-gun-index="${d.gunIndex}"
                    data-hareket-index="${hareketIndex}"
                    tabindex="0"
                    role="button"
                    aria-label="${k.hareket.ad} hareketini değiştirmek için tıkla"
                    title="Hareketi değiştirmek için tıkla"
                >
                    <div class="hareket-bilgileri">

                        <strong>${k.hareket.ad}</strong>

                        <span class="hareket-detay">
                            ${setSayisi} set × ${tekrar}
                            | Dinlenme: ${dinlenme}
                        </span>

                        <span class="hareket-karti-aciklama">
                            Değiştirmek için tıkla
                        </span>

                    </div>

                    <span class="hareket-degistir-simge" aria-hidden="true">
                        ↻
                    </span>
                </li>
            `;
        }

        html += `
                </ul>
            </div>
        `;
    }

    // HAFTALIK KAS HACMİ

    const ozetSatiri = Object.entries(kasToplam)
        .map(([kas, set]) => {
            const kasAdi = KAS_ISIMLERI[kas] || kas;

            return `
                <div class="kas-ozet-satiri">
                    <span>${kasAdi}</span>
                    <strong>${set} set</strong>
                </div>
            `;
        })
        .join("");

    html += `
        <div class="kas-ozeti">

            <h4>Haftalık Kas Setleri</h4>

            <div class="kas-ozet-listesi">
                ${ozetSatiri || "<p>Kas hacmi hesaplanamadı.</p>"}
            </div>

        </div>

        <div class="aksiyon-bar">

            <button type="button" id="programYenileBtn">
                Programı Değiştir
            </button>

            <button type="button" id="programYazdirBtn">
                Çıktı Al
            </button>

        </div>
    `;

    // EKRANA BAS

    programCikti.innerHTML = html;

    // PROGRAMI YENİLE

    programCikti
        .querySelector("#programYenileBtn")
        ?.addEventListener("click", () => {
            programiEkranaBas(true);
        });

    // YAZDIR

    programCikti
        .querySelector("#programYazdirBtn")
        ?.addEventListener("click", () => {
            window.print();
        });

    // HAREKET KARTINA TIKLAYINCA DEĞİŞTİRME MODALINI AÇ

    programCikti
        .querySelectorAll(".hareket-karti")
        .forEach(kart => {

            const modalAc = () => {
                hareketDegistirmeModaliniAc(
                    Number(kart.dataset.gunIndex),
                    Number(kart.dataset.hareketIndex)
                );
            };

            kart.addEventListener("click", modalAc);

            kart.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    modalAc();
                }
            });
        });

    // PROGRAMI KAYDET

    programiKaydet();

    if (programEkrani) {
        programEkrani.style.display = "block";
    }
}


// =====================================
// KADIN PROGRAMI SEÇİMİ
// =====================================

function guncelleKadinProgramSecimi() {
    const cinsiyet = cinsiyetSec?.value || "erkek";

    if (kadinProgramSecimi) {
        kadinProgramSecimi.style.display =
            cinsiyet === "kadin" ? "block" : "none";
    }
}

cinsiyetSec?.addEventListener(
    "change",
    guncelleKadinProgramSecimi
);

guncelleKadinProgramSecimi();


// =====================================
// KAYITLI PROGRAMI GERİ YÜKLEME
// =====================================

function kayitliProgramiYukle() {
    let kayitliProgram;

    try {
        kayitliProgram = JSON.parse(
            localStorage.getItem("bodyLabAktifProgram")
        );
    } catch (error) {
        console.error("Kayıtlı program okunamadı:", error);
        return;
    }

    if (!kayitliProgram || !kayitliProgram.ayarlar) return;

    const ayarlar = kayitliProgram.ayarlar;

    if (gunSec) gunSec.value = ayarlar.gun;
    if (stilSec) stilSec.value = ayarlar.stil;
    if (hedefSec) hedefSec.value = ayarlar.hedef;
    if (cinsiyetSec) cinsiyetSec.value = ayarlar.cinsiyet;
    if (ekipmanSec) ekipmanSec.value = ayarlar.ekipman;

    if (kadinProgramSec) {
        kadinProgramSec.value = ayarlar.kadinProgram;
    }

    guncelleKadinProgramSecimi();
    stilSecenekleriniGuncelle();

    if (!Array.isArray(kayitliProgram.gunVerileri)) return;

    aktifProgramVerileri = kayitliProgram.gunVerileri.map(
        (gun, gunIndex) => ({
            ...gun,

            gunIndex,

            kayitlar: (gun.kayitlar || [])
                .map(kayit => ({
                    gunIndex,

                    hareket: HAREKET_HAVUZU.find(
                        h => h.id === kayit.hareketId
                    ),

                    setSayisi: Number(kayit.setSayisi) || 1
                }))
                .filter(kayit => kayit.hareket)
        })
    );

    aktifProgramAyarlari = {
        kural: hedefKuraliAL(ayarlar.hedef),

        cinsiyetKurali: cinsiyetKuraliAL(
            ayarlar.cinsiyet,
            ayarlar.kadinProgram
        )
    };

    if (aktifProgramVerileri.length > 0) {
        programiEkranaBas(false, true);
    }
}


// =====================================
// SAYFA BAŞLANGICI
// =====================================

programOlusturBtn?.addEventListener("click", () => {
    localStorage.removeItem("bodyLabAcikKayitliProgramId");
    programiEkranaBas(false);
});

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        kayitliProgramiYukle
    );
} else {
    kayitliProgramiYukle();
}

const antrenmaniHesabaKaydetBtn =
    document.getElementById("antrenmaniHesabaKaydetBtn");

antrenmaniHesabaKaydetBtn?.addEventListener("click", async () => {
    const getSession = window.bodyLabAuth?.getSession;
    let session = null;

    if (getSession) {
        try {
            session = await getSession();
        } catch (error) {
            console.error("Oturum kontrol edilemedi:", error);
        }
    }

    if (!session?.user) {
        window.location.assign("account.html#giris");
        return;
    }

    if (!window.bodyLabCloud) {
        alert("Hesap kayıt modülü henüz kullanıma hazır değil.");
        return;
    }

    let kayit;
    try {
        kayit = JSON.parse(localStorage.getItem("bodyLabAktifProgram"));
    } catch (error) {
        console.error("Aktif program okunamadı:", error);
        return;
    }

    if (!kayit) {
        alert("Önce bir antrenman oluşturun.");
        return;
    }

    const varsayilanAd =
        `${kayit.ayarlar?.gun || ""} Gün ${kayit.ayarlar?.hedef || "Antrenman"}`.trim();
    const programName = varsayilanAd;

    const acikKayitId =
        localStorage.getItem("bodyLabAcikKayitliProgramId");

    let result;
    if (acikKayitId) {
        result = await window.bodyLabCloud.updateSavedProgram(
            acikKayitId,
            programName,
            kayit
        );
    } else {
        result = await window.bodyLabCloud.saveSavedProgram(
            programName,
            kayit
        );
        if (result.data?.id) {
            localStorage.setItem(
                "bodyLabAcikKayitliProgramId",
                result.data.id
            );
        }
    }

    const bildirim = document.getElementById("programKayitBildirim");
    if (result.error) {
        const errorText = String(result.error.message || "");
        if (errorText.includes("saved_programs") || errorText.toLowerCase().includes("relation")) {
            if (bildirim) {
                bildirim.textContent = "Kaydedilemedi: Supabase SQL dosyasındaki program tablosu henüz uygulanmamış.";
                bildirim.className = "program-kayit-bildirim hata";
            }
        } else {
            if (bildirim) {
                bildirim.textContent = `Kaydedilemedi: ${errorText}`;
                bildirim.className = "program-kayit-bildirim hata";
            }
        }
        return;
    }

    if (bildirim) {
        bildirim.textContent = "Antrenman hesabınıza kaydedildi.";
        bildirim.className = "program-kayit-bildirim basari";
    }
});


// =====================================
// SCROLL EFEKTİ
// =====================================

window.addEventListener("scroll", () => {
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const oran = maxScroll > 0
        ? window.scrollY / maxScroll
        : 0;

    const pingPong = 1 - Math.abs(oran * 2 - 1);

    document.documentElement.style.setProperty(
        "--curl-progress",
        pingPong.toFixed(3)
    );
}, { passive: true });