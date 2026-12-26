import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_PATH = "models/anatomi.glb";

const viewport = document.getElementById("anatomiViewport");
const loadingOverlay = document.getElementById("anatomiYukleniyor");
const loadingText = document.getElementById("anatomiYuklemeMetni");
const statusText = document.getElementById("anatomiDurum");
const frontButton = document.getElementById("onGorunumBtn");
const backButton = document.getElementById("arkaGorunumBtn");
const selectedMuscleName = document.getElementById("seciliKasAdi");
const selectedMuscleDescription = document.getElementById("seciliKasAciklama");
const clearSelectionButton = document.getElementById("secimiTemizleBtn");
const exerciseTrack = document.getElementById("egzersizKartlari");
const exerciseTitle = document.getElementById("egzersizBaslik");
const previousExerciseButton = document.getElementById("egzersizOncekiBtn");
const nextExerciseButton = document.getElementById("egzersizSonrakiBtn");
const muscleFilter = document.getElementById("egzersizKasFiltre");
const equipmentFilter = document.getElementById("egzersizEkipmanFiltre");
const scoreFilter = document.getElementById("egzersizPuanFiltre");
const catalogResult = document.getElementById("egzersizKatalogSonuc");
const catalogGrid = document.getElementById("egzersizKatalogGrid");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
camera.position.set(0, 1.2, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
viewport.insertBefore(renderer.domElement, loadingOverlay);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.rotateSpeed = 0.75;
controls.zoomSpeed = 1.1;
controls.panSpeed = 0.7;
controls.enablePan = false;
controls.screenSpacePanning = false;
controls.touches.ONE = THREE.TOUCH.ROTATE;
controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
controls.minDistance = 0.5;
controls.maxDistance = 100;
controls.target.set(0, 0, 0);
controls.update();

renderer.domElement.addEventListener("contextmenu", (event) => event.preventDefault());

scene.add(new THREE.HemisphereLight(0xe6fff0, 0x182117, 1.7));

const keyLight = new THREE.DirectionalLight(0xffffff, 2);
keyLight.position.set(4, 6, 5);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xaed8bd, 1);
fillLight.position.set(-5, 2, -4);
scene.add(fillLight);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let modelRoot = null;
let selectedMeshes = [];
let selectedMeshOriginalMaterials = new Map();
let initialCameraPosition = null;
let initialCameraTarget = null;

const muscleInfo = {
    "biceps_brachii": {
        name: "Biceps brachii",
        description: "Dirsek fleksiyonuna ve ön kolun supinasyonuna yardımcı olan ön kol kasıdır."
    },
    "brachialis": {
        name: "Brachialis",
        description: "Biceps brachii altında bulunan ve dirsek fleksiyonunda güçlü katkı sağlayan kas."
    },
    "brachioradialis": {
        name: "Brachioradialis",
        description: "Dirsek ve ön kol hareketlerinde çalışan, pazı-ön kol geçişinde yer alan kas."
    },
    "pectoralis": {
        name: "Pectoralis",
        description: "Göğüs bölgesinde kolun öne çekilmesi ve yaklaştırılmasına yardımcı olan kas grubu."
    },
    "deltoid": {
        name: "Deltoid",
        description: "Omuz eklemini saran ve kolu kaldırma, döndürme hareketlerine katkı veren kas."
    },
    "triceps_brachii": {
        name: "Triceps brachii",
        description: "Arka kol bölgesinde dirsek ekstansiyonundan sorumlu üç başlı kas."
    },
    "latissimus_dorsi": {
        name: "Latissimus dorsi",
        description: "Sırtın yan ve alt bölgesinde kolu geri çekme, içe döndürme ve aşağı çekmeye katkı veren kas."
    },
    "trapezius": {
        name: "Trapezius",
        description: "Boyun ve üst sırt bölgesindeki kürek kemiği hareketlerini destekleyen yüzeysel kas."
    },
    "gluteus": {
        name: "Gluteal kaslar",
        description: "Kalça ekstansiyonu, dışa rotasyon ve stabilizasyona katkı veren kalça kasları."
    },
    "quadriceps": {
        name: "Quadriceps",
        description: "Ön uyluk bölgesinde diz ekstansiyonundan sorumlu dört kaslı grup."
    },
    "hamstrings": {
        name: "Hamstrings",
        description: "Arka uyluk bölgesinde diz fleksiyonu ve kalça ekstansiyonuna katkı veren kas grubu."
    },
    "gastrocnemius": {
        name: "Gastroknemius",
        description: "Arka baldırın yüzeysel kası; ayak bileği plantar fleksiyonuna ve diz hareketlerine katkı sağlar."
    },
    "soleus": {
        name: "Soleus",
        description: "Gastroknemius altında bulunan baldır kasıdır; ayak bileğini plantar fleksiyona doğru çalıştırır."
    },
    "rectus_abdominis": {
        name: "Rectus abdominis",
        description: "Ön gövdeyi fleksiyona getiren ve gövde stabilitesine katkı veren orta çizgi kas grubu."
    },
    "obliques": {
        name: "Yan karın kasları",
        description: "Gövde rotasyonu, yan fleksiyon ve gövde stabilitesine katkı veren karın kasları."
    },
    "tibialis_anterior": {
        name: "Tibialis anterior",
        description: "Ayak bileği dorsi fleksiyonunu sağlayan ön bacak kası."
    }
};

function createExercise(id, name, score, reasons, sourceId = id, primary = "", secondary = "") {
    return { id, name, score, reasons, sourceId, primary, secondary };
}

const exerciseLibrary = {
    "biceps_brachii": [
        createExercise("barbell-curl", "Barbell Curl", 4.8, "Kas aktivasyonu: 1.4/1.5; Biyomekanik: 1.2/1.25; Araştırma desteği: 1.1/1.25; Uygulanabilirlik: 1.0/1", "barbell-curl"),
        createExercise("incline-dumbbell-curl", "Incline Dumbbell Curl", 4.6, "Uzamış biceps pozisyonu: 1.35/1.5; Kontrol: 1.2/1.25; Araştırma desteği: 1.05/1.25; Uygulanabilirlik: 1.0/1", "incline-dumbbell-curl"),
        createExercise("chin-up", "Chin-Up", 4.5, "Çok eklemli yük: 1.4/1.5; Mekanik gerilim: 1.15/1.25; Araştırma desteği: 1.0/1.25; Uygulanabilirlik: 0.95/1", "chin-up"),
        createExercise("hammer-curl", "Hammer Curl", 4.3, "Biceps ve ön kol katkısı: 1.25/1.5; Kontrol: 1.15/1.25; Araştırma desteği: 0.95/1.25; Uygulanabilirlik: 0.98/1", "hammer-curls"),
        createExercise("cross-body-hammer-curl", "Cross-Body Hammer Curl", 4.1, "Nötr tutuş kontrolü: 1.25/1.5; Mekanik: 1.1/1.25; Araştırma desteği: 0.9/1.25; Uygulanabilirlik: 0.85/1", "cross-body-hammer-curl")
    ],
    "brachialis": [
        createExercise("cross-body-hammer-curl", "Cross-Body Hammer Curl", 4.5, "Nötr tutuş: 1.35/1.5; Stabilite: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 1.0/1", "cross-body-hammer-curl"),
        createExercise("reverse-curl", "Reverse Curl", 4.3, "Brachialis/ön kol katılımı: 1.3/1.5; Biyomekanik: 1.15/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.9/1", "reverse-curl"),
        createExercise("hammer-curl", "Hammer Curl", 4.2, "Dirsek fleksiyonu: 1.25/1.5; Kontrol: 1.15/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.85/1", "hammer-curls")
    ],
    "brachioradialis": [
        createExercise("hammer-curl", "Hammer Curl", 4.7, "Nötr tutuş: 1.45/1.5; Mekanik: 1.2/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.0/1", "hammer-curls"),
        createExercise("reverse-curl", "Reverse Curl", 4.5, "Prona tutuş: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 1.0/1", "reverse-curl"),
        createExercise("cross-body-hammer-curl", "Cross-Body Hammer Curl", 4.2, "Ön kol kontrolü: 1.25/1.5; Mekanik: 1.15/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.85/1", "cross-body-hammer-curl")
    ],
    "pectoralis": [
        createExercise("bench-press", "Barbell Bench Press", 4.9, "Kas aktivasyonu: 1.45/1.5; Çok eklemli mekanik: 1.25/1.25; Araştırma desteği: 1.2/1.25; Uygulanabilirlik: 1.0/1", "bench-press"),
        createExercise("incline-bench-press", "Incline Bench Press", 4.7, "Üst göğüs aktivasyonu: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "incline-bench-press"),
        createExercise("push-up", "Push-Up", 4.5, "Göğüs ve gövde aktivasyonu: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 0.9/1", "push-up"),
        createExercise("diamond-push-up", "Diamond Push-Up", 4.3, "Dar göğüs/triceps kombinasyonu: 1.3/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.85/1", "diamond-push-up"),
        createExercise("chest-fly-low", "Cable Fly — Low to High", 4.2, "Uzatılmış göğüs yolu: 1.25/1.5; Biyomekanik: 1.1/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.85/1", "cable-fly-low-to-high")
    ],
    "deltoid": [
        createExercise("overhead-press", "Overhead Press", 4.8, "Omuz aktivasyonu: 1.45/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "overhead-press"),
        createExercise("lateral-raise", "Lateral Raise", 4.6, "Yan baş izolasyonu: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 1.0/1", "lateral-raises"),
        createExercise("prone-t-raise", "Prone T-Raise", 4.3, "Arka omuz kontrolü: 1.3/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.85/1", "prone-t-raise"),
        createExercise("plate-front-raise", "Plate Front Raise", 4.1, "Ön omuz odaklı yük: 1.25/1.5; Kontrol: 1.1/1.25; Destek: 0.9/1.25; Uygulanabilirlik: 0.85/1", "plate-front-raise")
    ],
    "triceps_brachii": [
        createExercise("close-grip-bench", "Close-Grip Bench Press", 4.8, "Aktivasyon: 1.45/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "close-grip-bench-press"),
        createExercise("dip", "Dips", 4.7, "Çok eklemli yük: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 1.0/1", "dips"),
        createExercise("overhead-extension", "Overhead Triceps Extension", 4.5, "Uzamış triceps pozisyonu: 1.35/1.5; Kontrol: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 1.0/1", "overhead-triceps-extension"),
        createExercise("pushdown", "Tricep Pushdown", 4.2, "Bölgesel izole çalışma: 1.25/1.5; Mekanik: 1.1/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.85/1", "tricep-pushdowns"),
        createExercise("bench-dip", "Bench Dip", 4.0, "Home-use hareketi: 1.2/1.5; Mekanik: 1.05/1.25; Destek: 0.9/1.25; Uygulanabilirlik: 0.85/1", "bench-dip")
    ],
    "latissimus_dorsi": [
        createExercise("pull-up", "Pull-Up", 4.9, "Çok eklemli aktivasyon: 1.45/1.5; Mekanik: 1.25/1.25; Destek: 1.2/1.25; Uygulanabilirlik: 1.0/1", "pull-up"),
        createExercise("barbell-row", "Barbell Bent-Over Row", 4.8, "Ağır yük: 1.4/1.5; Mekanik: 1.25/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "bent-over-row"),
        createExercise("lat-pulldown", "Lat Pulldown", 4.7, "Kontrollü gerilim: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 1.0/1", "lat-pulldown"),
        createExercise("meadows-row", "Meadows Row", 4.5, "Tek taraflı lat kontrolü: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.95/1", "meadows-row"),
        createExercise("close-grip-pulldown", "Close-Grip Lat Pulldown", 4.4, "Dar çekiş yolu: 1.3/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.95/1", "close-grip-lat-pulldown")
    ],
    "quadriceps": [
        createExercise("back-squat", "Barbell Back Squat", 4.9, "Yük ve uyluk aktivasyonu: 1.45/1.5; Mekanik: 1.25/1.25; Destek: 1.2/1.25; Uygulanabilirlik: 1.0/1", "squat"),
        createExercise("leg-press", "Leg Press", 4.7, "Stabil yük: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 0.95/1", "leg-press"),
        createExercise("bulgarian-split-squat", "Bulgarian Split Squat", 4.6, "Tek bacak kontrolü: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.0/1", "bulgarian-split-squat"),
        createExercise("step-up", "Step-Up", 4.5, "Tek bacak kontrolü: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "step-ups"),
        createExercise("leg-extension", "Leg Extension", 4.2, "Quadriceps izolasyonu: 1.3/1.5; Mekanik: 1.1/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.8/1", "leg-extension")
    ],
    "hamstrings": [
        createExercise("romanian-deadlift", "Romanian Deadlift", 4.8, "Kalça eklem gerilim: 1.45/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "romanian-deadlift"),
        createExercise("seated-leg-curl", "Seated Leg Curl", 4.6, "Uzamış hamstring pozisyonu: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.0/1", "seated-leg-curl"),
        createExercise("nordic-curl", "Nordic Hamstring Curl", 4.5, "Eksantrik kontrol: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "nordic-hamstring-curl"),
        createExercise("glute-ham-raise", "Glute-Ham Raise", 4.4, "Çok yönlü hamstring: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.9/1", "glute-ham-raise")
    ],
    "gluteus": [
        createExercise("hip-thrust", "Hip Thrust", 4.9, "Kalça ekstansiyon aktivasyonu: 1.45/1.5; Mekanik: 1.25/1.25; Destek: 1.2/1.25; Uygulanabilirlik: 1.0/1", "hip-thrusts"),
        createExercise("barbell-squat", "Barbell Back Squat", 4.7, "Kalça ve uyluk: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 0.95/1", "squat"),
        createExercise("bulgarian-split-squat", "Bulgarian Split Squat", 4.6, "Tek bacak kalça yükü: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.0/1", "bulgarian-split-squat"),
        createExercise("glute-bridge", "Glute Bridge", 4.5, "Kalça izole aktivasyonu: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "glute-bridge"),
        createExercise("step-up", "Step-Up", 4.4, "Fonksiyonel kalça aktivasyonu: 1.3/1.5; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.9/1", "step-ups")
    ],
    "rectus_abdominis": [
        createExercise("hanging-knee-raise", "Hanging Knee Raise", 4.7, "Göbek altı aktivasyonu: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 1.0/1", "hanging-knee-raise"),
        createExercise("dead-bug", "Dead Bug", 4.5, "Gövde kontrolü: 1.35/1.5; Mekanik: 1.2/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.9/1", "dead-bug"),
        createExercise("ab-wheel", "Ab Wheel Rollout", 4.4, "Gövde stabilizasyonu: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.9/1", "ab-wheel-rollout"),
        createExercise("reverse-crunch", "Reverse Crunch", 4.1, "Alt karın odaklı fleksiyon: 1.25/1.5; Mekanik: 1.1/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.8/1", "reverse-crunch"),
        createExercise("crunch", "Crunch", 3.9, "Spinal fleksiyon: 1.15/1.5; Mekanik: 1.05/1.25; Destek: 0.9/1.25; Uygulanabilirlik: 0.8/1", "crunches")
    ],
    "gastrocnemius": [
        createExercise("standing-calf-raise", "Standing Calf Raise", 4.7, "Baldır aktivasyonu: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 1.0/1", "standing-calf-raise-machine"),
        createExercise("leg-press-calf", "Leg Press Calf Raise", 4.4, "Dengeli yük: 1.35/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.9/1", "leg-press-calf-raise"),
        createExercise("single-leg-calf-raise", "Single-Leg Calf Raise", 4.3, "Tek bacak kontrolü: 1.3/1.5; Mekanik: 1.15/1.25; Destek: 1.0/1.25; Uygulanabilirlik: 0.85/1", "single-leg-calf-raise")
    ],
    "soleus": [
        createExercise("seated-calf-raise", "Seated Calf Raise", 4.8, "Soleus odaklı diz pozisyonu: 1.45/1.5; Mekanik: 1.2/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.0/1", "seated-calf-raise"),
        createExercise("seated-calf-raise-machine", "Seated Calf Raise Machine", 4.7, "Stabil oturma pozisyonu: 1.4/1.5; Mekanik: 1.2/1.25; Destek: 1.1/1.25; Uygulanabilirlik: 1.0/1", "seated-calf-raise-machine")
    ]
};

const expandedExerciseLibrary = {
    "biceps_brachii": [
        createExercise("alternating-dumbbell-curl", "Alternating Dumbbell Curl", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "alternating-dumbbell-curl", "Biceps brachii", "Brachialis, brachioradialis"),
        createExercise("band-bicep-curl", "Band Bicep Curl", 4.0, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.80/1", "band-bicep-curl", "Biceps brachii", "Brachialis"),
        createExercise("biceps-curl", "Biceps Curl", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "biceps-curl", "Biceps brachii", "Brachialis"),
        createExercise("cable-curl", "Cable Curl", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "cable-curl", "Biceps brachii", "Brachialis"),
        createExercise("concentration-curl", "Concentration Curl", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "concentration-curl", "Biceps brachii", "Brachialis"),
        createExercise("ez-bar-curl", "EZ-Bar Curl", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "ez-bar-curl", "Biceps brachii", "Brachialis"),
        createExercise("machine-preacher-curl", "Machine Preacher Curl", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "machine-preacher-curl", "Biceps brachii", "Brachialis"),
        createExercise("preacher-curl", "Preacher Curl", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 1.00/1", "preacher-curl", "Biceps brachii", "Brachialis"),
        createExercise("rope-hammer-curl", "Rope Hammer Curl", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "rope-hammer-curl", "Biceps brachii", "Brachialis, brachioradialis"),
        createExercise("seated-dumbbell-curl", "Seated Dumbbell Curl", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "seated-dumbbell-curl", "Biceps brachii", "Brachialis"),
        createExercise("single-arm-cable-curl", "Single Arm Cable Curl", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "single-arm-cable-curl", "Biceps brachii", "Brachialis"),
        createExercise("spider-curl", "Spider Curl", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "spider-curl", "Biceps brachii", "Brachialis"),
        createExercise("suspension-biceps-curl", "Suspension Biceps Curl", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.80/1", "suspension-biceps-curl", "Biceps brachii", "Core, brachialis"),
        createExercise("zottman-curl", "Zottman Curl", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "zottman-curl", "Biceps brachii", "Ön kol fleksörleri"),
        createExercise("backpack-biceps-curl", "Backpack Biceps Curl", 3.8, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 0.85/1.25; Uygulanabilirlik: 0.75/1", "backpack-biceps-curl", "Biceps brachii", "Brachialis")
    ],
    "pectoralis": [
        createExercise("archer-push-up", "Archer Push-Up", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "archer-push-up", "Pectoralis major", "Triceps, deltoid"),
        createExercise("band-chest-press", "Band Chest Press", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "band-chest-press", "Pectoralis major", "Triceps, deltoid"),
        createExercise("barbell-floor-press", "Barbell Floor Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "barbell-floor-press", "Pectoralis major", "Triceps"),
        createExercise("cable-crossover", "Cable Crossover", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "cable-crossover", "Pectoralis major", "Ön deltoid"),
        createExercise("cable-fly-high-to-low", "Cable Fly High to Low", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 1.00/1", "cable-fly-high-to-low", "Pectoralis major", "Ön deltoid"),
        createExercise("chest-press-machine", "Machine Chest Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "chest-press-machine", "Pectoralis major", "Triceps, deltoid"),
        createExercise("clap-push-up", "Clap Push-Up", 4.0, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.75/1", "clap-push-up", "Pectoralis major", "Triceps, deltoid"),
        createExercise("decline-bench-press", "Decline Bench Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "decline-bench-press", "Alt pectoralis", "Triceps, deltoid"),
        createExercise("decline-push-up", "Decline Push-Up", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "decline-push-up", "Üst pectoralis", "Triceps, deltoid"),
        createExercise("deficit-push-up", "Deficit Push-Up", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "deficit-push-up", "Pectoralis major", "Triceps"),
        createExercise("dumbbell-chest-press", "Dumbbell Chest Press", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "dumbbell-chest-press", "Pectoralis major", "Triceps, deltoid"),
        createExercise("dumbbell-fly", "Dumbbell Fly", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.95/1", "dumbbell-fly", "Pectoralis major", "Ön deltoid"),
        createExercise("dumbbell-squeeze-press", "Dumbbell Squeeze Press", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "dumbbell-squeeze-press", "Pectoralis major", "Triceps"),
        createExercise("incline-dumbbell-press", "Incline Dumbbell Press", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "incline-dumbbell-press", "Üst pectoralis", "Ön deltoid, triceps"),
        createExercise("incline-dumbbell-fly", "Incline Dumbbell Fly", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.95/1", "incline-dumbbell-fly", "Üst pectoralis", "Ön deltoid"),
        createExercise("pec-deck", "Pec Deck", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "pec-deck", "Pectoralis major", "Ön deltoid"),
        createExercise("smith-machine-bench-press", "Smith Machine Bench Press", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "smith-machine-bench-press", "Pectoralis major", "Triceps"),
        createExercise("wide-push-up", "Wide Push-Up", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.05/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "wide-push-up", "Pectoralis major", "Ön deltoid")
    ],
    "latissimus_dorsi": [
        createExercise("assisted-pull-up", "Assisted Pull-Up", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "assisted-pull-up", "Latissimus dorsi", "Biceps, rhomboidler"),
        createExercise("band-lat-pulldown", "Band Lat Pulldown", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "band-lat-pulldown", "Latissimus dorsi", "Biceps"),
        createExercise("band-row", "Resistance Band Row", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "band-row", "Latissimus dorsi", "Rhomboidler, biceps"),
        createExercise("chest-supported-dumbbell-row", "Chest-Supported Dumbbell Row", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "chest-supported-dumbbell-row", "Latissimus dorsi", "Rhomboidler, biceps"),
        createExercise("close-grip-lat-pulldown", "Close-Grip Lat Pulldown", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "close-grip-lat-pulldown", "Latissimus dorsi", "Biceps"),
        createExercise("dead-hang", "Dead Hang", 3.8, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 0.90/1.25; Uygulanabilirlik: 0.70/1", "dead-hang", "Latissimus dorsi", "Forearm, omuz"),
        createExercise("doorway-row", "Doorway Row", 4.0, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.05/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "doorway-row", "Latissimus dorsi", "Rhomboidler"),
        createExercise("dumbbell-pullover", "Dumbbell Pullover", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-pullover", "Latissimus dorsi", "Pectoralis, triceps"),
        createExercise("dumbbell-row", "Dumbbell Row", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "dumbbell-row", "Latissimus dorsi", "Rhomboidler, biceps"),
        createExercise("inverted-row", "Inverted Row", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "inverted-row", "Latissimus dorsi", "Rhomboidler, biceps"),
        createExercise("machine-high-row", "Machine High Row", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "machine-high-row", "Latissimus dorsi", "Rhomboidler"),
        createExercise("machine-pullover", "Machine Pullover", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "machine-pullover", "Latissimus dorsi", "Triceps, serratus"),
        createExercise("meadows-row", "Meadows Row", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "meadows-row", "Latissimus dorsi", "Rhomboidler"),
        createExercise("neutral-grip-pull-up", "Neutral Grip Pull-Up", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "neutral-grip-pull-up", "Latissimus dorsi", "Biceps"),
        createExercise("pendlay-row", "Pendlay Row", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "pendlay-row", "Latissimus dorsi", "Rhomboidler, erector spinae"),
        createExercise("seal-row", "Seal Row", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "seal-row", "Latissimus dorsi", "Rhomboidler"),
        createExercise("straight-arm-pulldown", "Straight-Arm Pulldown", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.95/1", "straight-arm-pulldown", "Latissimus dorsi", "Pectoralis, triceps"),
        createExercise("t-bar-row", "T-Bar Row", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "t-bar-row", "Latissimus dorsi", "Rhomboidler")
    ],
    "triceps_brachii": [
        createExercise("band-tricep-pushdown", "Band Tricep Pushdown", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "band-tricep-pushdown", "Triceps brachii", "Pectoralis, omuz"),
        createExercise("cable-triceps-kickback", "Cable Triceps Kickback", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "cable-triceps-kickback", "Triceps brachii", "Omuz sabitleyicileri"),
        createExercise("dumbbell-kickback", "Triceps Kickback", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-kickback", "Triceps brachii", "Omuz"),
        createExercise("dumbbell-skull-crusher", "Dumbbell Skull Crusher", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "dumbbell-skull-crusher", "Triceps brachii", "Omuz"),
        createExercise("machine-triceps-extension", "Machine Triceps Extension", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "machine-triceps-extension", "Triceps brachii", "Omuz"),
        createExercise("seated-dip-machine", "Seated Dip Machine", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "seated-dip-machine", "Triceps brachii", "Pectoralis, deltoid"),
        createExercise("skull-crushers", "Skull Crusher", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "skull-crushers", "Triceps brachii", "Omuz"),
        createExercise("suspension-triceps-extension", "Suspension Triceps Extension", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "suspension-triceps-extension", "Triceps brachii", "Core, omuz"),
        createExercise("cable-overhead-triceps-extension", "Cable Overhead Triceps Extension", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "cable-overhead-triceps-extension", "Triceps brachii", "Omuz"),
        createExercise("diamond-push-up", "Diamond Push-Up", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "diamond-push-up", "Triceps brachii", "Pectoralis"),
        createExercise("bench-dip", "Bench Dip", 4.0, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.80/1", "bench-dip", "Triceps brachii", "Pectoralis"),
        createExercise("assisted-dip-machine", "Assisted Dip", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "assisted-dip-machine", "Triceps brachii", "Pectoralis"),
        createExercise("dumbbell-floor-press", "Dumbbell Floor Press", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-floor-press", "Triceps brachii", "Pectoralis"),
        createExercise("decline-push-up", "Decline Push-Up", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "decline-push-up", "Triceps brachii", "Pectoralis"),
        createExercise("clap-push-up", "Clap Push-Up", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.85/1", "clap-push-up", "Triceps brachii", "Pectoralis")
    ],
    "deltoid": [
        createExercise("arnold-press", "Arnold Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "arnold-press", "Deltoidler", "Triceps, trapezius"),
        createExercise("band-lateral-raise", "Band Lateral Raise", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "band-lateral-raise", "Yan deltoid", "Trapezius"),
        createExercise("cable-front-raise", "Cable Front Raise", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "cable-front-raise", "Ön deltoid", "Trapezius"),
        createExercise("cable-lateral-raise", "Cable Lateral Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "cable-lateral-raise", "Yan deltoid", "Trapezius"),
        createExercise("dumbbell-shoulder-press", "Dumbbell Shoulder Press", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "dumbbell-shoulder-press", "Deltoidler", "Triceps"),
        createExercise("face-pulls", "Face Pull", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "face-pulls", "Arka deltoid", "Rhomboidler, rotator cuff"),
        createExercise("front-raises", "Front Raise", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "front-raises", "Ön deltoid", "Pectoralis"),
        createExercise("handstand-push-up", "Handstand Push-Up", 4.3, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "handstand-push-up", "Deltoidler", "Triceps"),
        createExercise("landmine-press", "Landmine Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "landmine-press", "Ön deltoid", "Pectoralis, triceps"),
        createExercise("lateral-raises", "Lateral Raise", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "lateral-raises", "Yan deltoid", "Trapezius"),
        createExercise("machine-lateral-raise", "Machine Lateral Raise", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "machine-lateral-raise", "Yan deltoid", "Trapezius"),
        createExercise("pike-push-up", "Pike Push-Up", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.95/1", "pike-push-up", "Deltoidler", "Triceps"),
        createExercise("rear-delt-fly", "Rear Delt Fly", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "rear-delt-fly", "Arka deltoid", "Rhomboidler"),
        createExercise("reverse-pec-deck", "Reverse Pec Deck", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "reverse-pec-deck", "Arka deltoid", "Rhomboidler"),
        createExercise("scap-push-ups", "Scap Push-Up", 3.9, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.70/1", "scap-push-ups", "Serratus anterior", "Deltoidler"),
        createExercise("shoulder-press-machine", "Machine Shoulder Press", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "shoulder-press-machine", "Deltoidler", "Triceps")
    ],
    "forearms": [
        createExercise("dumbbell-reverse-wrist-curl", "Dumbbell Reverse Wrist Curl", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-reverse-wrist-curl", "Ön kol ekstansörleri", "Brachioradialis"),
        createExercise("dumbbell-wrist-curl", "Dumbbell Wrist Curl", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-wrist-curl", "Ön kol fleksörleri", "Brachioradialis"),
        createExercise("plate-pinch-hold", "Plate Pinch Hold", 4.2, "Tutma kuvveti: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "plate-pinch-hold", "El içi, forearm", "Brachioradialis"),
        createExercise("reverse-wrist-curl", "Reverse Wrist Curl", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "reverse-wrist-curl", "Ön kol ekstansörleri", "Brachioradialis"),
        createExercise("towel-wring", "Towel Wring", 3.8, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.65/1", "towel-wring", "Ön kol", "Forearm, grip"),
        createExercise("wrist-curl", "Wrist Curl", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "wrist-curl", "Ön kol fleksörleri", "Brachioradialis"),
        createExercise("wrist-extensor-stretch", "Wrist Extensor Stretch", 3.5, "Mobilite: 1.05/1.50; Mekanik: 1.00/1.25; Destek: 0.85/1.25; Uygulanabilirlik: 0.60/1", "wrist-extensor-stretch", "Ön kol ekstansörleri", "Bilek"),
        createExercise("wrist-flexor-stretch", "Wrist Flexor Stretch", 3.5, "Mobilite: 1.05/1.50; Mekanik: 1.00/1.25; Destek: 0.85/1.25; Uygulanabilirlik: 0.60/1", "wrist-flexor-stretch", "Ön kol fleksörleri", "Bilek"),
        createExercise("wrist-roller", "Wrist Roller", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "wrist-roller", "Ön kol", "Brachioradialis")
    ],
    "rectus_abdominis": [
        createExercise("ab-wheel-rollout", "Ab Wheel Rollout", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "ab-wheel-rollout", "Rectus abdominis", "Obliques, serratus"),
        createExercise("bicycle-crunch", "Bicycle Crunch", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "bicycle-crunch", "Rectus abdominis", "Obliques"),
        createExercise("cable-crunch", "Cable Crunch", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "cable-crunch", "Rectus abdominis", "Obliques"),
        createExercise("captains-chair-knee-raise", "Captain's Chair Knee Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "captains-chair-knee-raise", "Alt rectus abdominis", "Hip flexors"),
        createExercise("dead-bug", "Dead Bug", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.95/1", "dead-bug", "Rectus abdominis", "Transversus abdominis"),
        createExercise("dragon-flag", "Dragon Flag", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "dragon-flag", "Rectus abdominis", "Hip flexors"),
        createExercise("hanging-knee-raise", "Hanging Knee Raise", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "hanging-knee-raise", "Alt rectus abdominis", "Hip flexors"),
        createExercise("hanging-leg-raise", "Hanging Leg Raise", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.05/1", "hanging-leg-raise", "Rectus abdominis", "Hip flexors"),
        createExercise("hollow-body-hold", "Hollow Body Hold", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "hollow-body-hold", "Rectus abdominis", "Hip flexors"),
        createExercise("leg-raises", "Leg Raise", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "leg-raises", "Alt rectus abdominis", "Hip flexors"),
        createExercise("plank", "Plank", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.80/1", "plank", "Rectus abdominis", "Obliques"),
        createExercise("reverse-crunch", "Reverse Crunch", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "reverse-crunch", "Alt rectus abdominis", "Hip flexors"),
        createExercise("russian-twists", "Russian Twist", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "russian-twists", "Rectus abdominis", "Obliques"),
        createExercise("sit-up", "Sit-Up", 3.9, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.70/1", "sit-up", "Rectus abdominis", "Hip flexors"),
        createExercise("stability-ball-rollout", "Stability Ball Rollout", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "stability-ball-rollout", "Rectus abdominis", "Obliques")
    ],
    "obliques": [
        createExercise("band-pallof-press", "Band Pallof Press", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.95/1", "band-pallof-press", "Obliques", "Rectus abdominis"),
        createExercise("cable-woodchopper", "Cable Woodchopper", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "cable-woodchopper", "Obliques", "Core"),
        createExercise("dumbbell-side-bend", "Dumbbell Side Bend", 3.9, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.70/1", "dumbbell-side-bend", "Obliques", "Quadratus lumborum"),
        createExercise("heel-taps", "Heel Taps", 4.0, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.70/1", "heel-taps", "Obliques", "Rectus abdominis"),
        createExercise("horizontal-cable-twist", "Horizontal Cable Twist", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "horizontal-cable-twist", "Obliques", "Core"),
        createExercise("kettlebell-windmill", "Kettlebell Windmill", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "kettlebell-windmill", "Obliques", "Shoulders"),
        createExercise("landmine-rotation", "Landmine Rotation", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "landmine-rotation", "Obliques", "Core"),
        createExercise("oblique-crunch", "Oblique Crunch", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "oblique-crunch", "Obliques", "Rectus abdominis"),
        createExercise("pallof-press", "Pallof Press", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.95/1", "pallof-press", "Obliques", "Core"),
        createExercise("side-plank", "Side Plank", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.90/1", "side-plank", "Obliques", "Gluteus medius"),
        createExercise("side-plank-hip-dip", "Side Plank Hip Dip", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "side-plank-hip-dip", "Obliques", "Gluteus medius"),
        createExercise("side-plank-leg-raise", "Side Plank Leg Raise", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "side-plank-leg-raise", "Obliques", "Gluteus medius"),
        createExercise("suitcase-carry", "Suitcase Carry", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "suitcase-carry", "Obliques", "Forearms, core"),
        createExercise("standing-twister", "Standing Twister", 3.8, "Kas aktivasyonu: 1.15/1.50; Mekanik: 1.05/1.25; Destek: 0.95/1.25; Uygulanabilirlik: 0.65/1", "standing-twister", "Obliques", "Core"),
        createExercise("windshield-wipers", "Windshield Wipers", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "windshield-wipers", "Obliques", "Core")
    ],
    "quadriceps": [
        createExercise("barbell-lunge", "Barbell Lunge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "barbell-lunge", "Quadriceps", "Gluteus, hamstrings"),
        createExercise("barbell-reverse-lunge", "Barbell Reverse Lunge", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "barbell-reverse-lunge", "Quadriceps", "Gluteus"),
        createExercise("barbell-step-up", "Barbell Step-Up", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "barbell-step-up", "Quadriceps", "Gluteus"),
        createExercise("belt-squat", "Belt Squat", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "belt-squat", "Quadriceps", "Gluteus"),
        createExercise("bodyweight-squat", "Bodyweight Squat", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "bodyweight-squat", "Quadriceps", "Gluteus"),
        createExercise("bulgarian-split-squat", "Bulgarian Split Squat", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.00/1", "bulgarian-split-squat", "Quadriceps", "Gluteus"),
        createExercise("dumbbell-lunge", "Dumbbell Lunge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "dumbbell-lunge", "Quadriceps", "Gluteus"),
        createExercise("front-squat", "Front Squat", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "front-squat", "Quadriceps", "Core, gluteus"),
        createExercise("goblet-squat", "Goblet Squat", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "goblet-squat", "Quadriceps", "Gluteus"),
        createExercise("hack-squat", "Hack Squat", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "hack-squat", "Quadriceps", "Gluteus"),
        createExercise("leg-extension", "Leg Extension", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.80/1", "leg-extension", "Quadriceps", "Hamstrings stabilizes"),
        createExercise("leg-press", "Leg Press", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "leg-press", "Quadriceps", "Gluteus"),
        createExercise("pistol-squat", "Pistol Squat", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "pistol-squat", "Quadriceps", "Gluteus"),
        createExercise("reverse-lunge", "Reverse Lunge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "reverse-lunge", "Quadriceps", "Gluteus"),
        createExercise("sissy-squat", "Sissy Squat", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "sissy-squat", "Quadriceps", "Hip flexors"),
        createExercise("step-ups", "Step-Up", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "step-ups", "Quadriceps", "Gluteus"),
        createExercise("squat", "Barbell Back Squat", 4.9, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.25/1.25; Destek: 1.20/1.25; Uygulanabilirlik: 1.00/1", "squat", "Quadriceps", "Gluteus, hamstrings")
    ],
    "hamstrings": [
        createExercise("band-lying-leg-curl", "Band Lying Leg Curl", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.75/1", "band-lying-leg-curl", "Hamstrings", "Gluteus"),
        createExercise("bodyweight-good-mornings", "Bodyweight Good Morning", 4.0, "Kas aktivasyonu: 1.20/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.70/1", "bodyweight-good-mornings", "Hamstrings", "Gluteus, erector spinae"),
        createExercise("cable-pull-through", "Cable Pull-Through", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "cable-pull-through", "Hamstrings", "Gluteus"),
        createExercise("dumbbell-deadlift", "Dumbbell Deadlift", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-deadlift", "Hamstrings", "Gluteus"),
        createExercise("dumbbell-romanian-deadlift", "Dumbbell Romanian Deadlift", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.95/1", "dumbbell-romanian-deadlift", "Hamstrings", "Gluteus"),
        createExercise("glute-ham-raise", "Glute-Ham Raise", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "glute-ham-raise", "Hamstrings", "Gluteus"),
        createExercise("good-morning", "Good Morning", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.90/1", "good-morning", "Hamstrings", "Gluteus"),
        createExercise("nordic-hamstring-curl", "Nordic Hamstring Curl", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.00/1", "nordic-hamstring-curl", "Hamstrings", "Gluteus"),
        createExercise("romanian-deadlift", "Romanian Deadlift", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.00/1", "romanian-deadlift", "Hamstrings", "Gluteus"),
        createExercise("seated-leg-curl", "Seated Leg Curl", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "seated-leg-curl", "Hamstrings", "Gastrocnemius"),
        createExercise("single-leg-romanian-deadlift", "Single-Leg Romanian Deadlift", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "single-leg-romanian-deadlift", "Hamstrings", "Gluteus"),
        createExercise("sliding-hamstring-curl", "Sliding Hamstring Curl", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "sliding-hamstring-curl", "Hamstrings", "Core"),
        createExercise("stability-ball-hamstring-curl", "Stability Ball Hamstring Curl", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "stability-ball-hamstring-curl", "Hamstrings", "Core"),
        createExercise("standing-hamstring-curl", "Standing Hamstring Curl", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "standing-hamstring-curl", "Hamstrings", "Gastrocnemius"),
        createExercise("standing-leg-curl-machine", "Standing Leg Curl Machine", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.20/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "standing-leg-curl-machine", "Hamstrings", "Gastrocnemius"),
        createExercise("suspension-hamstring-curl", "Suspension Hamstring Curl", 4.2, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "suspension-hamstring-curl", "Hamstrings", "Core")
    ],
    "gluteus": [
        createExercise("banded-glute-bridge", "Banded Glute Bridge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "banded-glute-bridge", "Gluteus maximus", "Hamstrings"),
        createExercise("barbell-glute-bridge", "Barbell Glute Bridge", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "barbell-glute-bridge", "Gluteus maximus", "Hamstrings"),
        createExercise("barbell-lunge", "Barbell Lunge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "barbell-lunge", "Gluteus", "Quadriceps"),
        createExercise("bulgarian-split-squat", "Bulgarian Split Squat", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "bulgarian-split-squat", "Gluteus", "Quadriceps"),
        createExercise("cable-kickback", "Cable Glute Kickback", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "cable-kickback", "Gluteus maximus", "Core"),
        createExercise("cable-pull-through", "Cable Pull-Through", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "cable-pull-through", "Gluteus", "Hamstrings"),
        createExercise("dumbbell-hip-thrust", "Dumbbell Hip Thrust", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "dumbbell-hip-thrust", "Gluteus maximus", "Hamstrings"),
        createExercise("glute-bridge", "Glute Bridge", 4.6, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 0.95/1", "glute-bridge", "Gluteus maximus", "Hamstrings"),
        createExercise("hip-thrust-machine", "Hip Thrust Machine", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "hip-thrust-machine", "Gluteus maximus", "Hamstrings"),
        createExercise("hip-thrusts", "Hip Thrust", 4.9, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.25/1.25; Destek: 1.20/1.25; Uygulanabilirlik: 1.00/1", "hip-thrusts", "Gluteus maximus", "Hamstrings"),
        createExercise("machine-glute-kickback", "Machine Glute Kickback", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "machine-glute-kickback", "Gluteus maximus", "Core"),
        createExercise("reverse-hyperextension", "Reverse Hyperextension", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.85/1", "reverse-hyperextension", "Gluteus maximus", "Hamstrings"),
        createExercise("single-leg-glute-bridge", "Single-Leg Glute Bridge", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "single-leg-glute-bridge", "Gluteus maximus", "Hamstrings"),
        createExercise("smith-machine-hip-thrust", "Smith Machine Hip Thrust", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "smith-machine-hip-thrust", "Gluteus maximus", "Hamstrings"),
        createExercise("step-ups", "Step-Up", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "step-ups", "Gluteus", "Quadriceps"),
        createExercise("sumo-squat", "Sumo Squat", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "sumo-squat", "Gluteus", "Quadriceps")
    ],
    "gastrocnemius": [
        createExercise("dumbbell-calf-raise", "Dumbbell Calf Raise", 4.3, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "dumbbell-calf-raise", "Gastrocnemius", "Soleus"),
        createExercise("calf-raises", "Calf Raise", 4.4, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.90/1", "calf-raises", "Gastrocnemius", "Soleus"),
        createExercise("jump-rope", "Jump Rope", 4.2, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.85/1", "jump-rope", "Gastrocnemius", "Soleus"),
        createExercise("leg-press-calf-raise", "Leg Press Calf Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "leg-press-calf-raise", "Gastrocnemius", "Soleus"),
        createExercise("single-leg-calf-raise", "Single-Leg Calf Raise", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 1.00/1", "single-leg-calf-raise", "Gastrocnemius", "Soleus"),
        createExercise("smith-machine-calf-raise", "Smith Machine Calf Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "smith-machine-calf-raise", "Gastrocnemius", "Soleus"),
        createExercise("standing-calf-raise-machine", "Standing Calf Raise Machine", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "standing-calf-raise-machine", "Gastrocnemius", "Soleus")
    ],
    "soleus": [
        createExercise("seated-calf-raise", "Seated Calf Raise", 4.8, "Kas aktivasyonu: 1.45/1.50; Mekanik: 1.20/1.25; Destek: 1.15/1.25; Uygulanabilirlik: 1.00/1", "seated-calf-raise", "Soleus", "Gastrocnemius"),
        createExercise("seated-calf-raise-machine", "Seated Calf Raise Machine", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "seated-calf-raise-machine", "Soleus", "Gastrocnemius")
    ],
    "tibialis_anterior": [
        createExercise("tibialis-raise-machine", "Tibialis Raise Machine", 4.6, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "tibialis-raise-machine", "Tibialis anterior", "Ekstensör kaslar"),
        createExercise("wall-tibialis-raise", "Wall Tibialis Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "wall-tibialis-raise", "Tibialis anterior", "Ekstensör kaslar")
    ],
    "trapezius": [
        createExercise("face-pulls", "Face Pull", 4.7, "Kas aktivasyonu: 1.40/1.50; Mekanik: 1.20/1.25; Destek: 1.10/1.25; Uygulanabilirlik: 1.00/1", "face-pulls", "Trapezius", "Arka deltoid"),
        createExercise("prone-t-raise", "Prone T-Raise", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "prone-t-raise", "Orta alt trapezius", "Arka deltoid"),
        createExercise("prone-w-raise", "Prone W-Raise", 4.4, "Kas aktivasyonu: 1.30/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.90/1", "prone-w-raise", "Trapezius", "Rhomboidler"),
        createExercise("rear-delt-fly", "Rear Delt Fly", 4.5, "Kas aktivasyonu: 1.35/1.50; Mekanik: 1.15/1.25; Destek: 1.05/1.25; Uygulanabilirlik: 0.95/1", "rear-delt-fly", "Trapezius", "Arka deltoid"),
        createExercise("reverse-snow-angels", "Reverse Snow Angels", 4.1, "Kas aktivasyonu: 1.25/1.50; Mekanik: 1.10/1.25; Destek: 1.00/1.25; Uygulanabilirlik: 0.80/1", "reverse-snow-angels", "Trapezius", "Arka deltoid")
    ]
};

for (const [group, exercises] of Object.entries(expandedExerciseLibrary)) {
    const existing = exerciseLibrary[group] || [];
    const merged = new Map();
    existing.forEach((exercise) => merged.set(exercise.sourceId || exercise.id, exercise));
    exercises.forEach((exercise) => merged.set(exercise.sourceId || exercise.id, exercise));
    exerciseLibrary[group] = Array.from(merged.values());
}

const exercisesWithoutStartEndFrames = new Set([
    "dead-hang",
    "plate-pinch-hold",
    "wrist-extensor-stretch",
    "wrist-flexor-stretch",
    "hollow-body-hold",
    "plank",
    "dumbbell-side-bend",
    "side-plank"
]);

function inferEquipment(exercise) {
    const text = `${exercise.name || ""} ${exercise.sourceId || ""}`.toLocaleLowerCase("tr-TR");

    if (text.includes("machine") || text.includes("machine ") ||
        text.includes("pec deck") || text.includes("leg press") ||
        text.includes("lat pulldown") || text.includes("seated leg curl") ||
        text.includes("standing leg curl") || text.includes("calf raise machine") ||
        text.includes("tibialis")) return "machine";
    if (text.includes("cable") || text.includes("pulldown") ||
        text.includes("pushdown") || text.includes("face pull")) return "cable";
    if (text.includes("band") || text.includes("pallof") && text.includes("band")) return "band";
    if (text.includes("dumbbell") || text.includes("dumbell")) return "dumbbell";
    if (text.includes("barbell") || text.includes("ez-bar") || text.includes("smith machine")) return "barbell";
    if (text.includes("push-up") || text.includes("squat") ||
        text.includes("plank") || text.includes("crunch") || text.includes("pull-up") ||
        text.includes("dip") || text.includes("lunge") || text.includes("dead bug") ||
        text.includes("step-up") || text.includes("glute bridge") ||
        text.includes("curl") || text.includes("raise") || text.includes("row")) {
        if (!text.includes("dumbbell") && !text.includes("barbell") &&
            !text.includes("cable") && !text.includes("machine") &&
            !text.includes("band")) return "bodyweight";
    }
    return "other";
}

const muscleFilterLabels = {
    all: "Tüm kas grupları",
    pectoralis: "Göğüs",
    latissimus_dorsi: "Sırt",
    deltoid: "Omuz",
    biceps_brachii: "Biceps",
    triceps_brachii: "Triceps",
    brachialis: "Brachialis",
    brachioradialis: "Brachioradialis",
    forearms: "Ön kol",
    rectus_abdominis: "Karın",
    obliques: "Yan karın",
    quadriceps: "Quadriceps",
    hamstrings: "Hamstring",
    gluteus: "Kalça",
    gastrocnemius: "Gastroknemius",
    soleus: "Soleus",
    tibialis_anterior: "Tibialis anterior",
    trapezius: "Trapezius"
};

const exerciseCatalogMap = new Map();

Object.entries(exerciseLibrary).forEach(([group, exercises]) => {
    exercises.forEach((exercise) => {
        const key = exercise.sourceId || exercise.id;
        const existing = exerciseCatalogMap.get(key);
        if (!existing || exercise.score > existing.score) {
            exerciseCatalogMap.set(key, {
                ...exercise,
                group,
                equipment: inferEquipment(exercise),
                primary: exercise.primary || muscleFilterLabels[group] || "Seçili kas grubu"
            });
        }
    });
});

const exerciseCatalog = Array.from(exerciseCatalogMap.values());

function createCatalogCard(exercise) {
    const card = document.createElement("article");
    card.className = "egzersiz-karti";
    const groupName = muscleFilterLabels[exercise.group] || exercise.group;
    const equipmentName = {
        bodyweight: "Vücut ağırlığı",
        dumbbell: "Dambıl",
        barbell: "Halter",
        machine: "Makine",
        cable: "Kablo",
        band: "Egzersiz bandı",
        other: "Diğer"
    }[exercise.equipment];

    card.innerHTML = `
        <div class="egzersiz-karti-ust">
            <span class="egzersiz-sira">${renderStars(exercise.score).replaceAll("★", "★").replaceAll("☆", "☆")}</span>
            <span class="egzersiz-yildiz"><strong>${exercise.score.toFixed(1)} / 5</strong></span>
        </div>
        ${exercise.sourceId && !exercisesWithoutStartEndFrames.has(exercise.sourceId) ? `
            <div class="egzersiz-gorsel" aria-label="${exercise.name} başlangıç ve bitiş hareketi">
                <img src="exercise-images/${exercise.sourceId}/start.webp" alt="${exercise.name} başlangıç pozisyonu" loading="lazy">
                <img src="exercise-images/${exercise.sourceId}/end.webp" alt="${exercise.name} bitiş pozisyonu" loading="lazy">
            </div>
        ` : `
            <div class="egzersiz-gorsel-yok">Kaynak depoda başlangıç/bitiş görsel çifti bulunamadı.</div>
        `}
        <h3>${exercise.name}</h3>
        <p class="egzersiz-hedef"><strong>Kas grubu:</strong> ${groupName}<br><strong>Ekipman:</strong> ${equipmentName}</p>
        <p class="egzersiz-hedef"><strong>Hedef:</strong> ${exercise.primary || groupName}<br><strong>Yardımcı:</strong> ${exercise.secondary || "Bilgisi belirtilen yardımcı kaslar"}</p>
        <p class="egzersiz-puan-aciklama">${exercise.reasons}</p>
    `;
    return card;
}

function renderExerciseCatalog() {
    if (!catalogGrid) return;

    const selectedGroup = muscleFilter?.value || "all";
    const selectedEquipment = equipmentFilter?.value || "all";
    const selectedSort = scoreFilter?.value || "desc";

    let exercises = exerciseCatalog.filter((exercise) => {
        const groupMatches = selectedGroup === "all" || exercise.group === selectedGroup;
        const equipmentMatches = selectedEquipment === "all" || exercise.equipment === selectedEquipment;
        return groupMatches && equipmentMatches;
    });

    exercises = exercises.slice();
    if (selectedSort === "desc") exercises.sort((a, b) => b.score - a.score);
    if (selectedSort === "asc") exercises.sort((a, b) => a.score - b.score);
    if (selectedSort === "name") exercises.sort((a, b) => a.name.localeCompare(b.name, "tr"));

    catalogGrid.innerHTML = "";
    exercises.forEach((exercise) => catalogGrid.appendChild(createCatalogCard(exercise)));
    if (catalogResult) {
        catalogResult.textContent = `${exercises.length} egzersiz listeleniyor`;
    }
}

if (muscleFilter) {
    Object.entries(muscleFilterLabels).forEach(([value, label]) => {
        if (value === "all") return;
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        muscleFilter.appendChild(option);
    });
}

muscleFilter?.addEventListener("change", renderExerciseCatalog);
equipmentFilter?.addEventListener("change", renderExerciseCatalog);
scoreFilter?.addEventListener("change", renderExerciseCatalog);

document.querySelectorAll(".kutuphane-sekme").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".kutuphane-sekme").forEach((item) => {
            item.classList.toggle("aktif", item === tab);
        });
        document.querySelectorAll(".kutuphane-bolum").forEach((section) => {
            section.classList.toggle(
                "aktif",
                section.dataset.kutuphaneBolum === tab.dataset.kutuphaneBolum
            );
        });
        if (tab.dataset.kutuphaneBolum === "katalog") {
            renderExerciseCatalog();
        }
        if (window.ResizeObserver && tab.dataset.kutuphaneBolum === "3d") {
            window.dispatchEvent(new Event("resize"));
        }
    });
});

if (window.location.hash === "#egzersizKutuphane" || window.location.hash === "#katalog") {
    const catalogTab = document.querySelector('[data-kutuphane-bolum="katalog"]');
    catalogTab?.click();
}
renderExerciseCatalog();

function normalizeMuscleName(name) {
    return String(name || "")
        .toLowerCase()
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getMuscleGroup(objectName) {
    const name = normalizeMuscleName(objectName);

    if (name.includes("biceps") && name.includes("brachii")) return "biceps_brachii";
    if (name.includes("brachialis")) return "brachialis";
    if (name.includes("brachioradialis")) return "brachioradialis";
    if (name.includes("forearm") || name.includes("flexor") || name.includes("pronator") || name.includes("supinator")) return "forearms";
    if (name.includes("triceps") && name.includes("brachii")) return "triceps_brachii";
    if (name.includes("pectoralis")) return "pectoralis";
    if (name.includes("deltoid")) return "deltoid";
    if (name.includes("latissimus") && name.includes("dorsi")) return "latissimus_dorsi";
    if (name.includes("trapezius")) return "trapezius";
    if (name.includes("gluteus")) return "gluteus";
    if (name.includes("quadriceps") || name.includes("rectus femoris") || name.includes("vastus")) return "quadriceps";
    if (name.includes("hamstring") || name.includes("biceps femoris") || name.includes("semitendinosus") || name.includes("semimembranosus")) return "hamstrings";
    if (name.includes("gastrocnemius")) return "gastrocnemius";
    if (name.includes("soleus")) return "soleus";
    if (name.includes("rectus abdominis")) return "rectus_abdominis";
    if (name.includes("oblique") || name.includes("transversus abdominis")) return "obliques";
    if (name.includes("tibialis") && name.includes("anterior")) return "tibialis_anterior";

    return null;
}

function getModelMeshName(object) {
    return object.userData?.name ||
        object.userData?.muscleName ||
        object.userData?.displayName ||
        object.name ||
        "";
}

function resizeRenderer() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(viewport);
resizeRenderer();

function setLoading(message) {
    loadingText.textContent = message;
    loadingOverlay.classList.remove("gizli");
}

function hideLoading(message) {
    loadingText.textContent = message;
    requestAnimationFrame(() => loadingOverlay.classList.add("gizli"));
}

function setModelControlsEnabled(enabled) {
    frontButton.disabled = !enabled;
    backButton.disabled = !enabled;
    controls.enabled = enabled;
}

function fitModelToCamera(root, frontView = true) {
    root.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(root);
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxSize = Math.max(size.x, size.y, size.z);
    const distance = Math.max(maxSize / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))), maxSize * 1.25);

    controls.target.copy(center);
    camera.position.set(center.x, center.y, frontView ? center.z + distance : center.z - distance);
    camera.up.set(0, 1, 0);
    camera.near = Math.max(distance / 100, 0.001);
    camera.far = Math.max(distance * 100, 1000);
    camera.lookAt(center);
    camera.updateProjectionMatrix();

    controls.minDistance = Math.max(maxSize * 0.35, 0.1);
    controls.maxDistance = Math.max(maxSize * 8, distance * 2);
    controls.update();

    initialCameraPosition = camera.position.clone();
    initialCameraTarget = controls.target.clone();
}

function setView(front) {
    if (!modelRoot) return;
    const box = new THREE.Box3().setFromObject(modelRoot);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxSize = Math.max(size.x, size.y, size.z);
    const distance = Math.max(maxSize / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))), maxSize * 1.25);

    controls.target.copy(center);
    camera.position.set(center.x, center.y, front ? center.z + distance : center.z - distance);
    camera.up.set(0, 1, 0);
    camera.lookAt(center);
    controls.update();

    frontButton.classList.toggle("aktif", front);
    backButton.classList.toggle("aktif", !front);
}

function renderStars(score) {
    const fullStars = Math.floor(score);
    const halfStar = score - fullStars >= 0.5;
    return `${"★".repeat(fullStars)}${halfStar ? "✦" : ""}${"☆".repeat(5 - fullStars - (halfStar ? 1 : 0))}`;
}

function renderExercises(group) {
    exerciseTrack.innerHTML = "";
    const exercises = (exerciseLibrary[group] || [])
        .slice()
        .sort((a, b) => b.score - a.score);

    if (!exercises.length) {
        exerciseTrack.innerHTML =
            '<article class="egzersiz-karti bos-kart"><h3>Henüz sıralı egzersiz kaydı yok</h3><p>Bu kas için güvenilir karşılaştırma verisi bulunmadan kesin öneri sunulmuyor.</p></article>';
        return;
    }

    exercises.forEach((exercise) => {
        const card = document.createElement("article");
        card.className = "egzersiz-karti";
        card.innerHTML = `
            <div class="egzersiz-karti-ust">
                <span class="egzersiz-sira">${exercises.indexOf(exercise) + 1}</span>
                <span class="egzersiz-yildiz" aria-label="${exercise.score} üzerinden 5">${renderStars(exercise.score)} <strong>${exercise.score.toFixed(1)}</strong></span>
            </div>
            ${exercise.sourceId && !exercisesWithoutStartEndFrames.has(exercise.sourceId) ? `
                <div class="egzersiz-gorsel" aria-label="${exercise.name} başlangıç ve bitiş hareketi">
                    <img src="exercise-images/${exercise.sourceId}/start.webp" alt="${exercise.name} başlangıç pozisyonu" loading="lazy">
                    <img src="exercise-images/${exercise.sourceId}/end.webp" alt="${exercise.name} bitiş pozisyonu" loading="lazy">
                </div>
            ` : `
                <div class="egzersiz-gorsel-yok">Kaynak depoda başlangıç/bitiş görsel çifti bulunamadı.</div>
            `}
            <h3>${exercise.name}</h3>
            <p class="egzersiz-hedef"><strong>Hedef:</strong> ${exercise.primary || "Seçili kas grubu"}<br><strong>Yardımcı:</strong> ${exercise.secondary || "Kas aktivasyonu gruba göre değişebilir"}</p>
            <p class="egzersiz-puan-aciklama">${exercise.reasons}</p>
            <p class="egzersiz-not">Bu sıralama genel bir başlangıç rehberidir; bireysel yaralanma ve eklem durumu etkili olabilir.</p>
        `;
        exerciseTrack.appendChild(card);
    });

    exerciseTrack.scrollTo({ left: 0, behavior: "smooth" });
}

function clearSelection() {
    selectedMeshes.forEach((mesh) => {
        const original = selectedMeshOriginalMaterials.get(mesh);
        if (original) mesh.material = original;
    });
    selectedMeshes = [];
    selectedMeshOriginalMaterials.clear();

    selectedMuscleName.textContent = "Bir kas seçin";
    selectedMuscleDescription.textContent = "Model üzerindeki bir kasın parçasına tıklayın.";
    clearSelectionButton.disabled = true;
    exerciseTitle.textContent = "Seçili kas için egzersizler";
    exerciseTrack.innerHTML =
        '<article class="egzersiz-karti bos-kart"><h3>Seçim bekleniyor</h3><p>Egzersiz sıralaması için önce modelden bir kas seçin.</p></article>';

    if (initialCameraPosition && initialCameraTarget) {
        controls.target.copy(initialCameraTarget);
        camera.position.copy(initialCameraPosition);
        camera.up.set(0, 1, 0);
        camera.lookAt(initialCameraTarget);
        controls.update();
    }
}

function highlightMeshes(meshes) {
    selectedMeshes.forEach((mesh) => {
        const original = selectedMeshOriginalMaterials.get(mesh);
        if (original) mesh.material = original;
    });
    selectedMeshes = meshes;
    selectedMeshOriginalMaterials.clear();

    meshes.forEach((mesh) => {
        selectedMeshOriginalMaterials.set(mesh, mesh.material);
        if (Array.isArray(mesh.material)) {
            mesh.material = mesh.material.map((material) => {
                const highlighted = material.clone();
                if (highlighted.emissive) {
                    highlighted.emissive.setHex(0x6adf8a);
                    highlighted.emissiveIntensity = 0.45;
                }
                return highlighted;
            });
        } else {
            const highlighted = mesh.material.clone();
            if (highlighted.emissive) {
                highlighted.emissive.setHex(0x6adf8a);
                highlighted.emissiveIntensity = 0.45;
            }
            mesh.material = highlighted;
        }
    });
}

function focusMeshes(meshes, clickedPoint) {
    const box = new THREE.Box3();
    meshes.forEach((mesh) => box.expandByObject(mesh));
    if (box.isEmpty()) return;

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxSize = Math.max(size.x, size.y, size.z);
    const distance = Math.max(maxSize * 3.2, 0.5);

    const currentDirection = camera.position.clone().sub(clickedPoint || center);
    if (currentDirection.lengthSq() < 0.0001) {
        currentDirection.set(0, 0, 1);
    } else {
        currentDirection.normalize();
    }

    controls.target.copy(center);
    camera.position.copy(center).add(currentDirection.multiplyScalar(distance));
    camera.up.set(0, 1, 0);
    camera.lookAt(center);
    controls.update();
}

function selectMuscleGroup(group, clickedPoint) {
    if (!modelRoot || !group) return;

    const meshes = [];
    modelRoot.traverse((object) => {
        if (!object.isMesh) return;
        const name = getModelMeshName(object);
        if (getMuscleGroup(name) === group) meshes.push(object);
    });

    if (!meshes.length) {
        statusText.textContent = "Bu kas grubuna ait mesh bulunamadı.";
        return;
    }

    highlightMeshes(meshes);
    focusMeshes(meshes, clickedPoint);

    const info = muscleInfo[group];
    selectedMuscleName.textContent = info?.name || group;
    selectedMuscleDescription.textContent = info?.description || "Seçilen kas grubu modelde eşleştirildi.";
    clearSelectionButton.disabled = false;
    exerciseTitle.textContent = `${info?.name || group} — egzersiz sıralaması`;
    renderExercises(group);
    statusText.textContent = `${meshes.length} mesh seçildi.`;
}

frontButton.addEventListener("click", () => setView(true));
backButton.addEventListener("click", () => setView(false));
clearSelectionButton.addEventListener("click", clearSelection);

renderer.domElement.addEventListener("pointerup", (event) => {
    if (event.button !== 0 || !modelRoot) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(modelRoot, true);

    for (const hit of hits) {
        const name = getModelMeshName(hit.object);
        const group = getMuscleGroup(name);
        if (group) {
            selectMuscleGroup(group, hit.point);
            return;
        }
    }
});

function scrollExercises(direction) {
    const card = exerciseTrack.querySelector(".egzersiz-karti");
    if (!card) return;
    const gap = 14;
    exerciseTrack.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
}

previousExerciseButton.addEventListener("click", () => scrollExercises(-1));
nextExerciseButton.addEventListener("click", () => scrollExercises(1));

exerciseTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollExercises(1);
    }
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollExercises(-1);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.target === exerciseTrack || exerciseTrack.contains(event.target)) return;
    if (event.key === "ArrowRight") scrollExercises(1);
    if (event.key === "ArrowLeft") scrollExercises(-1);
});

function loadAnatomyModel() {
    setLoading("Gerçek 3D anatomi modeli yükleniyor...");
    setModelControlsEnabled(false);
    const loader = new GLTFLoader();
    loader.load(
        MODEL_PATH,
        (gltf) => {
            modelRoot = gltf.scene;
            modelRoot.traverse((object) => {
                if (!object.isMesh) return;
                object.castShadow = true;
                object.receiveShadow = true;
            });
            scene.add(modelRoot);
            fitModelToCamera(modelRoot, true);
            setModelControlsEnabled(true);
            setView(true);
            statusText.textContent = "Gerçek GLB modeli yüklendi.";
            hideLoading("Gerçek GLB modeli yüklendi.");
        },
        (progress) => {
            if (progress.total > 0) {
                const percent = Math.round((progress.loaded / progress.total) * 100);
                loadingText.textContent = `3D model yükleniyor... %${percent}`;
            }
        },
        (error) => {
            modelRoot = null;
            setModelControlsEnabled(false);
            statusText.textContent = `Model yüklenemedi: ${MODEL_PATH} bulunamadı veya okunamadı.`;
            setLoading("Anatomi modeli yüklenemedi. models/anatomi.glb dosyasını kontrol edin.");
            console.warn("GLB yüklenemedi:", error);
        }
    );
}

clearSelection();
loadAnatomyModel();

function animate() {
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();
