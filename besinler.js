const besinler = [
    {
        ad: "Yumurta",
        kalori: 143, protein: 12.6, karbonhidrat: 0.7, yag: 9.5,
        porsiyonlar: [
            { ad: "Küçük (S)", miktar: 38 },
            { ad: "Orta (M)", miktar: 44 },
            { ad: "Büyük (L)", miktar: 50 },
            { ad: "Çok Büyük (XL)", miktar: 56 }
        ]
    },
    {
        ad: "Tavuk Göğsü",
        kalori: 120, protein: 22.5, karbonhidrat: 0, yag: 2.6,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Hindi Göğsü",
        kalori: 114, protein: 24, karbonhidrat: 0, yag: 1.5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Dana Eti",
        kalori: 217, protein: 26, karbonhidrat: 0, yag: 12,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Somon",
        kalori: 208, protein: 20, karbonhidrat: 0, yag: 13,
        porsiyonlar: [
            { ad: "Küçük dilim", miktar: 100 },
            { ad: "Orta dilim", miktar: 150 },
            { ad: "Büyük dilim", miktar: 200 }
        ]
    },
    {
        ad: "Ton Balığı",
        kalori: 116, protein: 25.5, karbonhidrat: 0, yag: 0.8,
        porsiyonlar: [
            { ad: "Yarım küçük kutu", miktar: 60 },
            { ad: "1 küçük kutu (süzülmüş)", miktar: 120 },
            { ad: "Büyük porsiyon", miktar: 160 }
        ]
    },
    {
        ad: "Pirinç (Pişmiş)",
        kalori: 130, protein: 2.7, karbonhidrat: 28, yag: 0.3,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 15 },
            { ad: "Yarım su bardağı", miktar: 79 },
            { ad: "1 su bardağı", miktar: 158 },
            { ad: "1 porsiyon", miktar: 150 }
        ]
    },
    {
        ad: "Bulgur (Pişmiş)",
        kalori: 83, protein: 3.1, karbonhidrat: 18.6, yag: 0.2,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 15 },
            { ad: "Yarım su bardağı", miktar: 90 },
            { ad: "1 su bardağı", miktar: 180 },
            { ad: "1 porsiyon", miktar: 150 }
        ]
    },
    {
        ad: "Yulaf",
        kalori: 389, protein: 16.9, karbonhidrat: 66.3, yag: 6.9,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 10 },
            { ad: "3 yemek kaşığı", miktar: 30 },
            { ad: "1 çay bardağı", miktar: 40 },
            { ad: "1 su bardağı", miktar: 80 }
        ]
    },
    {
        ad: "Makarna (Pişmiş)",
        kalori: 158, protein: 5.8, karbonhidrat: 30.9, yag: 0.9,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 15 },
            { ad: "Küçük porsiyon", miktar: 120 },
            { ad: "Orta porsiyon", miktar: 180 },
            { ad: "Büyük porsiyon", miktar: 250 }
        ]
    },
    {
        ad: "Patates (Haşlanmış)",
        kalori: 87, protein: 1.9, karbonhidrat: 20.1, yag: 0.1,
        porsiyonlar: [
            { ad: "Küçük patates", miktar: 100 },
            { ad: "Orta patates", miktar: 150 },
            { ad: "Büyük patates", miktar: 200 }
        ]
    },
    {
        ad: "Tam Buğday Ekmeği",
        kalori: 247, protein: 13, karbonhidrat: 41, yag: 4.2,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 60 },
            { ad: "1 kalın dilim", miktar: 40 }
        ]
    },
    {
        ad: "Beyaz Ekmek",
        kalori: 265, protein: 9, karbonhidrat: 49, yag: 3.2,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 60 },
            { ad: "1 kalın dilim", miktar: 40 }
        ]
    },
    {
        ad: "Süt",
        kalori: 61, protein: 3.2, karbonhidrat: 4.8, yag: 3.3,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 kupa", miktar: 250 }
        ]
    },
    {
        ad: "Yoğurt",
        kalori: 61, protein: 3.5, karbonhidrat: 4.7, yag: 3.3,
        porsiyonlar: [
            { ad: "2 yemek kaşığı", miktar: 60 },
            { ad: "1 küçük kase", miktar: 150 },
            { ad: "1 büyük kase", miktar: 250 }
        ]
    },
    {
        ad: "Lor Peyniri",
        kalori: 98, protein: 11, karbonhidrat: 3.4, yag: 4.3,
        porsiyonlar: [
            { ad: "2 yemek kaşığı", miktar: 40 },
            { ad: "Yarım kase", miktar: 100 },
            { ad: "1 kase", miktar: 200 }
        ]
    },
    {
        ad: "Beyaz Peynir",
        kalori: 264, protein: 14.2, karbonhidrat: 3.2, yag: 21.3,
        porsiyonlar: [
            { ad: "1 ince dilim", miktar: 20 },
            { ad: "1 kalın dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 50 }
        ]
    },
    {
        ad: "Kaşar Peyniri",
        kalori: 404, protein: 25, karbonhidrat: 1.3, yag: 33,
        porsiyonlar: [
            { ad: "1 ince dilim", miktar: 20 },
            { ad: "1 kalın dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 50 }
        ]
    },
    {
        ad: "Muz",
        kalori: 89, protein: 1.1, karbonhidrat: 22.8, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 118 },
            { ad: "Büyük", miktar: 136 }
        ]
    },
    {
        ad: "Elma",
        kalori: 52, protein: 0.3, karbonhidrat: 13.8, yag: 0.2,
        porsiyonlar: [
            { ad: "Küçük", miktar: 150 },
            { ad: "Orta", miktar: 180 },
            { ad: "Büyük", miktar: 220 }
        ]
    },
    {
        ad: "Portakal",
        kalori: 47, protein: 0.9, karbonhidrat: 11.8, yag: 0.1,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 130 },
            { ad: "Büyük", miktar: 180 }
        ]
    },
    {
        ad: "Badem",
        kalori: 579, protein: 21.2, karbonhidrat: 21.6, yag: 49.9,
        porsiyonlar: [
            { ad: "5 adet", miktar: 6 },
            { ad: "10 adet", miktar: 12 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Ceviz",
        kalori: 654, protein: 15.2, karbonhidrat: 13.7, yag: 65.2,
        porsiyonlar: [
            { ad: "1 tam ceviz içi", miktar: 5 },
            { ad: "3 tam ceviz içi", miktar: 15 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Fıstık Ezmesi",
        kalori: 588, protein: 25, karbonhidrat: 20, yag: 50,
        porsiyonlar: [
            { ad: "1 tatlı kaşığı", miktar: 10 },
            { ad: "1 yemek kaşığı", miktar: 16 },
            { ad: "2 yemek kaşığı", miktar: 32 }
        ]
    },
    {
        ad: "Zeytinyağı",
        kalori: 884, protein: 0, karbonhidrat: 0, yag: 100,
        porsiyonlar: [
            { ad: "1 çay kaşığı", miktar: 5 },
            { ad: "1 tatlı kaşığı", miktar: 10 },
            { ad: "1 yemek kaşığı", miktar: 15 }
        ]
    },
    {
        ad: "Domates",
        kalori: 18, protein: 0.9, karbonhidrat: 3.9, yag: 0.2,
        porsiyonlar: [
            { ad: "Küçük", miktar: 70 },
            { ad: "Orta", miktar: 120 },
            { ad: "Büyük", miktar: 180 }
        ]
    },
    {
        ad: "Salatalık",
        kalori: 15, protein: 0.7, karbonhidrat: 3.6, yag: 0.1,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 150 },
            { ad: "Büyük", miktar: 200 }
        ]
    },
    {
        ad: "Brokoli",
        kalori: 34, protein: 2.8, karbonhidrat: 6.6, yag: 0.4,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    }
];

const ekBesinler = [
    {
        ad: "Dana Kıyma (Pişmiş)",
        kalori: 250, protein: 26, karbonhidrat: 0, yag: 15,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Dana Biftek",
        kalori: 217, protein: 26, karbonhidrat: 0, yag: 12,
        porsiyonlar: [
            { ad: "Küçük dilim", miktar: 100 },
            { ad: "Orta dilim", miktar: 150 },
            { ad: "Büyük dilim", miktar: 200 }
        ]
    },
    {
        ad: "Dana Köfte",
        kalori: 250, protein: 17, karbonhidrat: 8, yag: 17,
        porsiyonlar: [
            { ad: "1 adet", miktar: 30 },
            { ad: "3 adet", miktar: 90 },
            { ad: "5 adet", miktar: 150 }
        ]
    },
    {
        ad: "Hindi Füme",
        kalori: 110, protein: 20, karbonhidrat: 2, yag: 2,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 15 },
            { ad: "3 dilim", miktar: 45 },
            { ad: "5 dilim", miktar: 75 }
        ]
    },
    {
        ad: "Sucuk",
        kalori: 450, protein: 24, karbonhidrat: 2, yag: 38,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 10 },
            { ad: "3 dilim", miktar: 30 },
            { ad: "5 dilim", miktar: 50 }
        ]
    },
    {
        ad: "Pastırma",
        kalori: 250, protein: 35, karbonhidrat: 1, yag: 11,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 10 },
            { ad: "3 dilim", miktar: 30 },
            { ad: "5 dilim", miktar: 50 }
        ]
    },
    {
        ad: "Levrek",
        kalori: 124, protein: 24, karbonhidrat: 0, yag: 2.6,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 120 },
            { ad: "Orta porsiyon", miktar: 180 },
            { ad: "Büyük porsiyon", miktar: 250 }
        ]
    },
    {
        ad: "Çipura",
        kalori: 128, protein: 20, karbonhidrat: 0, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 120 },
            { ad: "Orta porsiyon", miktar: 180 },
            { ad: "Büyük porsiyon", miktar: 250 }
        ]
    },
    {
        ad: "Alabalık",
        kalori: 148, protein: 20, karbonhidrat: 0, yag: 7,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 120 },
            { ad: "Orta porsiyon", miktar: 180 },
            { ad: "Büyük porsiyon", miktar: 250 }
        ]
    },
    {
        ad: "Karides",
        kalori: 99, protein: 24, karbonhidrat: 0.2, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Mercimek (Haşlanmış)",
        kalori: 116, protein: 9, karbonhidrat: 20, yag: 0.4,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 porsiyon", miktar: 180 }
        ]
    },
    {
        ad: "Nohut (Haşlanmış)",
        kalori: 164, protein: 8.9, karbonhidrat: 27.4, yag: 2.6,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 82 },
            { ad: "1 su bardağı", miktar: 164 },
            { ad: "1 porsiyon", miktar: 180 }
        ]
    },
    {
        ad: "Kuru Fasulye (Haşlanmış)",
        kalori: 127, protein: 8.7, karbonhidrat: 22.8, yag: 0.5,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 90 },
            { ad: "1 su bardağı", miktar: 180 },
            { ad: "1 porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Barbunya (Haşlanmış)",
        kalori: 127, protein: 8.7, karbonhidrat: 22.8, yag: 0.5,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 90 },
            { ad: "1 su bardağı", miktar: 180 },
            { ad: "1 porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Bezelye (Haşlanmış)",
        kalori: 84, protein: 5.4, karbonhidrat: 15, yag: 0.2,
        porsiyonlar: [
            { ad: "3 yemek kaşığı", miktar: 45 },
            { ad: "Yarım su bardağı", miktar: 80 },
            { ad: "1 su bardağı", miktar: 160 }
        ]
    },
    {
        ad: "Ispanak",
        kalori: 23, protein: 2.9, karbonhidrat: 3.6, yag: 0.4,
        porsiyonlar: [
            { ad: "1 avuç", miktar: 30 },
            { ad: "1 kase", miktar: 100 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Kabak",
        kalori: 17, protein: 1.2, karbonhidrat: 3.1, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Havuç",
        kalori: 41, protein: 0.9, karbonhidrat: 9.6, yag: 0.2,
        porsiyonlar: [
            { ad: "Küçük", miktar: 50 },
            { ad: "Orta", miktar: 70 },
            { ad: "Büyük", miktar: 100 }
        ]
    },
    {
        ad: "Karnabahar",
        kalori: 25, protein: 1.9, karbonhidrat: 5, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Mantar",
        kalori: 22, protein: 3.1, karbonhidrat: 3.3, yag: 0.3,
        porsiyonlar: [
            { ad: "5 adet", miktar: 75 },
            { ad: "10 adet", miktar: 150 },
            { ad: "1 kase", miktar: 200 }
        ]
    },
    {
        ad: "Marul",
        kalori: 15, protein: 1.4, karbonhidrat: 2.9, yag: 0.2,
        porsiyonlar: [
            { ad: "2 yaprak", miktar: 20 },
            { ad: "1 kase", miktar: 50 },
            { ad: "Büyük kase", miktar: 100 }
        ]
    },
    {
        ad: "Kırmızı Biber",
        kalori: 31, protein: 1, karbonhidrat: 6, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük", miktar: 75 },
            { ad: "Orta", miktar: 120 },
            { ad: "Büyük", miktar: 160 }
        ]
    },
    {
        ad: "Soğan",
        kalori: 40, protein: 1.1, karbonhidrat: 9.3, yag: 0.1,
        porsiyonlar: [
            { ad: "Küçük", miktar: 50 },
            { ad: "Orta", miktar: 100 },
            { ad: "Büyük", miktar: 150 }
        ]
    },
    {
        ad: "Sarımsak",
        kalori: 149, protein: 6.4, karbonhidrat: 33, yag: 0.5,
        porsiyonlar: [
            { ad: "1 diş", miktar: 3 },
            { ad: "3 diş", miktar: 9 },
            { ad: "5 diş", miktar: 15 }
        ]
    },
    {
        ad: "Mısır (Haşlanmış)",
        kalori: 96, protein: 3.4, karbonhidrat: 21, yag: 1.5,
        porsiyonlar: [
            { ad: "Yarım koçan", miktar: 75 },
            { ad: "1 koçan", miktar: 150 },
            { ad: "1 kase tane", miktar: 160 }
        ]
    },
    {
        ad: "Patlıcan",
        kalori: 25, protein: 1, karbonhidrat: 6, yag: 0.2,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Çilek",
        kalori: 32, protein: 0.7, karbonhidrat: 7.7, yag: 0.3,
        porsiyonlar: [
            { ad: "5 adet", miktar: 60 },
            { ad: "10 adet", miktar: 120 },
            { ad: "1 kase", miktar: 150 }
        ]
    },
    {
        ad: "Kivi",
        kalori: 61, protein: 1.1, karbonhidrat: 14.7, yag: 0.5,
        porsiyonlar: [
            { ad: "1 küçük", miktar: 60 },
            { ad: "1 orta", miktar: 75 },
            { ad: "1 büyük", miktar: 100 }
        ]
    },
    {
        ad: "Armut",
        kalori: 57, protein: 0.4, karbonhidrat: 15, yag: 0.1,
        porsiyonlar: [
            { ad: "Küçük", miktar: 130 },
            { ad: "Orta", miktar: 170 },
            { ad: "Büyük", miktar: 220 }
        ]
    },
    {
        ad: "Karpuz",
        kalori: 30, protein: 0.6, karbonhidrat: 7.6, yag: 0.2,
        porsiyonlar: [
            { ad: "1 ince dilim", miktar: 150 },
            { ad: "1 orta dilim", miktar: 250 },
            { ad: "1 büyük dilim", miktar: 350 }
        ]
    },
    {
        ad: "Kavun",
        kalori: 34, protein: 0.8, karbonhidrat: 8.2, yag: 0.2,
        porsiyonlar: [
            { ad: "1 ince dilim", miktar: 100 },
            { ad: "1 orta dilim", miktar: 180 },
            { ad: "1 büyük dilim", miktar: 250 }
        ]
    },
    {
        ad: "Ananas",
        kalori: 50, protein: 0.5, karbonhidrat: 13.1, yag: 0.1,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 80 },
            { ad: "2 dilim", miktar: 160 },
            { ad: "1 kase", miktar: 165 }
        ]
    },
    {
        ad: "Üzüm",
        kalori: 69, protein: 0.7, karbonhidrat: 18.1, yag: 0.2,
        porsiyonlar: [
            { ad: "10 adet", miktar: 50 },
            { ad: "20 adet", miktar: 100 },
            { ad: "1 küçük kase", miktar: 150 }
        ]
    },
    {
        ad: "Avokado",
        kalori: 160, protein: 2, karbonhidrat: 8.5, yag: 14.7,
        porsiyonlar: [
            { ad: "Çeyrek", miktar: 50 },
            { ad: "Yarım", miktar: 75 },
            { ad: "1 adet", miktar: 150 }
        ]
    },
    {
        ad: "Fındık",
        kalori: 628, protein: 15, karbonhidrat: 17, yag: 61,
        porsiyonlar: [
            { ad: "5 adet", miktar: 7 },
            { ad: "10 adet", miktar: 14 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Kaju",
        kalori: 553, protein: 18.2, karbonhidrat: 30.2, yag: 43.8,
        porsiyonlar: [
            { ad: "5 adet", miktar: 8 },
            { ad: "10 adet", miktar: 16 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Antep Fıstığı",
        kalori: 562, protein: 20.2, karbonhidrat: 27.2, yag: 45.3,
        porsiyonlar: [
            { ad: "10 adet", miktar: 6 },
            { ad: "20 adet", miktar: 12 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Kabak Çekirdeği",
        kalori: 559, protein: 30.2, karbonhidrat: 10.7, yag: 49,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 10 },
            { ad: "2 yemek kaşığı", miktar: 20 },
            { ad: "1 avuç", miktar: 30 }
        ]
    },
    {
        ad: "Chia Tohumu",
        kalori: 486, protein: 16.5, karbonhidrat: 42.1, yag: 30.7,
        porsiyonlar: [
            { ad: "1 tatlı kaşığı", miktar: 5 },
            { ad: "1 yemek kaşığı", miktar: 12 },
            { ad: "2 yemek kaşığı", miktar: 24 }
        ]
    },
    {
        ad: "Bal",
        kalori: 304, protein: 0.3, karbonhidrat: 82.4, yag: 0,
        porsiyonlar: [
            { ad: "1 çay kaşığı", miktar: 7 },
            { ad: "1 tatlı kaşığı", miktar: 10 },
            { ad: "1 yemek kaşığı", miktar: 21 }
        ]
    },
    {
        ad: "Reçel",
        kalori: 250, protein: 0.4, karbonhidrat: 65, yag: 0.1,
        porsiyonlar: [
            { ad: "1 tatlı kaşığı", miktar: 10 },
            { ad: "1 yemek kaşığı", miktar: 20 },
            { ad: "2 yemek kaşığı", miktar: 40 }
        ]
    },
    {
        ad: "Tereyağı",
        kalori: 717, protein: 0.9, karbonhidrat: 0.1, yag: 81,
        porsiyonlar: [
            { ad: "1 çay kaşığı", miktar: 5 },
            { ad: "1 tatlı kaşığı", miktar: 10 },
            { ad: "1 yemek kaşığı", miktar: 14 }
        ]
    },
    {
        ad: "Kefir",
        kalori: 55, protein: 3.3, karbonhidrat: 4.8, yag: 2.5,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 şişe", miktar: 250 }
        ]
    },
    {
        ad: "Ayran",
        kalori: 35, protein: 2, karbonhidrat: 3, yag: 1.5,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 büyük bardak", miktar: 300 }
        ]
    },
    {
        ad: "Protein Tozu",
        kalori: 400, protein: 80, karbonhidrat: 8, yag: 6,
        porsiyonlar: [
            { ad: "Yarım ölçek", miktar: 15 },
            { ad: "1 ölçek", miktar: 30 },
            { ad: "1.5 ölçek", miktar: 45 }
        ]
    },
    {
        ad: "Menemen",
        kalori: 100, protein: 5, karbonhidrat: 4, yag: 7,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Omlet",
        kalori: 154, protein: 11, karbonhidrat: 1, yag: 11,
        porsiyonlar: [
            { ad: "1 yumurtalı", miktar: 70 },
            { ad: "2 yumurtalı", miktar: 140 },
            { ad: "3 yumurtalı", miktar: 210 }
        ]
    },
    {
        ad: "Mercimek Çorbası",
        kalori: 60, protein: 3.5, karbonhidrat: 8, yag: 1.5,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Ezogelin Çorbası",
        kalori: 65, protein: 3, karbonhidrat: 10, yag: 1.5,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Yayla Çorbası",
        kalori: 70, protein: 3, karbonhidrat: 9, yag: 2.5,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Tarhana Çorbası",
        kalori: 75, protein: 3, karbonhidrat: 11, yag: 2,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Kuru Fasulye (Yemek)",
        kalori: 140, protein: 8, karbonhidrat: 17, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Nohut Yemeği",
        kalori: 150, protein: 7, karbonhidrat: 20, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Etli Sebze Yemeği",
        kalori: 110, protein: 8, karbonhidrat: 7, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Tavuk Sote",
        kalori: 135, protein: 17, karbonhidrat: 4, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Karnıyarık",
        kalori: 150, protein: 8, karbonhidrat: 8, yag: 9,
        porsiyonlar: [
            { ad: "Yarım adet", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "2 adet", miktar: 400 }
        ]
    },
    {
        ad: "İmam Bayıldı",
        kalori: 120, protein: 2, karbonhidrat: 10, yag: 8,
        porsiyonlar: [
            { ad: "Yarım adet", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "2 adet", miktar: 400 }
        ]
    },
    {
        ad: "Biber Dolması",
        kalori: 130, protein: 3, karbonhidrat: 18, yag: 5,
        porsiyonlar: [
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 },
            { ad: "3 adet", miktar: 450 }
        ]
    },
    {
        ad: "Yaprak Sarma",
        kalori: 170, protein: 3, karbonhidrat: 20, yag: 8,
        porsiyonlar: [
            { ad: "3 adet", miktar: 60 },
            { ad: "5 adet", miktar: 100 },
            { ad: "10 adet", miktar: 200 }
        ]
    },
    {
        ad: "Kısır",
        kalori: 150, protein: 4, karbonhidrat: 25, yag: 4,
        porsiyonlar: [
            { ad: "3 yemek kaşığı", miktar: 75 },
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Büyük kase", miktar: 250 }
        ]
    },
    {
        ad: "Mercimek Köftesi",
        kalori: 160, protein: 6, karbonhidrat: 25, yag: 4,
        porsiyonlar: [
            { ad: "2 adet", miktar: 50 },
            { ad: "4 adet", miktar: 100 },
            { ad: "6 adet", miktar: 150 }
        ]
    },
    {
        ad: "İçli Köfte",
        kalori: 220, protein: 9, karbonhidrat: 25, yag: 9,
        porsiyonlar: [
            { ad: "1 adet", miktar: 100 },
            { ad: "2 adet", miktar: 200 },
            { ad: "3 adet", miktar: 300 }
        ]
    },
    {
        ad: "Lahmacun",
        kalori: 250, protein: 10, karbonhidrat: 30, yag: 10,
        porsiyonlar: [
            { ad: "Yarım", miktar: 75 },
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 }
        ]
    },
    {
        ad: "Pide (Kıymalı)",
        kalori: 270, protein: 11, karbonhidrat: 32, yag: 11,
        porsiyonlar: [
            { ad: "Çeyrek", miktar: 75 },
            { ad: "Yarım", miktar: 150 },
            { ad: "1 porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Mantı",
        kalori: 180, protein: 8, karbonhidrat: 25, yag: 6,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "İskender Kebap",
        kalori: 250, protein: 14, karbonhidrat: 18, yag: 13,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 200 },
            { ad: "Orta porsiyon", miktar: 300 },
            { ad: "Büyük porsiyon", miktar: 400 }
        ]
    },
    {
        ad: "Tavuk Döner",
        kalori: 190, protein: 20, karbonhidrat: 8, yag: 9,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Pilav Üstü Tavuk",
        kalori: 170, protein: 12, karbonhidrat: 22, yag: 4,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 200 },
            { ad: "Orta porsiyon", miktar: 300 },
            { ad: "Büyük porsiyon", miktar: 400 }
        ]
    },
    {
        ad: "Patates Kızartması",
        kalori: 312, protein: 3.4, karbonhidrat: 41, yag: 15,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 80 },
            { ad: "Orta porsiyon", miktar: 120 },
            { ad: "Büyük porsiyon", miktar: 180 }
        ]
    },
    {
        ad: "Pizza (Karışık)",
        kalori: 266, protein: 11, karbonhidrat: 33, yag: 10,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Hamburger",
        kalori: 250, protein: 13, karbonhidrat: 30, yag: 9,
        porsiyonlar: [
            { ad: "Küçük", miktar: 150 },
            { ad: "Orta", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Kuzu Eti",
        kalori: 294, protein: 25, karbonhidrat: 0, yag: 21,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Kuzu Pirzola",
        kalori: 280, protein: 25, karbonhidrat: 0, yag: 20,
        porsiyonlar: [
            { ad: "1 adet", miktar: 50 },
            { ad: "3 adet", miktar: 150 },
            { ad: "5 adet", miktar: 250 }
        ]
    },
    {
        ad: "Dana Antrikot",
        kalori: 250, protein: 26, karbonhidrat: 0, yag: 17,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Dana Bonfile",
        kalori: 180, protein: 29, karbonhidrat: 0, yag: 7,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Dana Ciğer",
        kalori: 175, protein: 26, karbonhidrat: 5, yag: 5,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Dana Sosis",
        kalori: 290, protein: 12, karbonhidrat: 3, yag: 25,
        porsiyonlar: [
            { ad: "1 adet", miktar: 50 },
            { ad: "2 adet", miktar: 100 },
            { ad: "3 adet", miktar: 150 }
        ]
    },
    {
        ad: "Salam",
        kalori: 330, protein: 15, karbonhidrat: 2, yag: 29,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 15 },
            { ad: "3 dilim", miktar: 45 },
            { ad: "5 dilim", miktar: 75 }
        ]
    },
    {
        ad: "Tavuk But",
        kalori: 209, protein: 26, karbonhidrat: 0, yag: 11,
        porsiyonlar: [
            { ad: "1 küçük", miktar: 100 },
            { ad: "1 orta", miktar: 150 },
            { ad: "1 büyük", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Kanat",
        kalori: 203, protein: 30, karbonhidrat: 0, yag: 9,
        porsiyonlar: [
            { ad: "2 adet", miktar: 70 },
            { ad: "4 adet", miktar: 140 },
            { ad: "6 adet", miktar: 210 }
        ]
    },
    {
        ad: "Hindi Eti",
        kalori: 135, protein: 29, karbonhidrat: 0, yag: 2,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Uskumru",
        kalori: 205, protein: 19, karbonhidrat: 0, yag: 14,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Sardalya",
        kalori: 208, protein: 25, karbonhidrat: 0, yag: 11,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Hamsi",
        kalori: 131, protein: 20, karbonhidrat: 0, yag: 5,
        porsiyonlar: [
            { ad: "1 porsiyon", miktar: 100 },
            { ad: "1 büyük porsiyon", miktar: 150 },
            { ad: "2 porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Mezgit",
        kalori: 90, protein: 18, karbonhidrat: 0, yag: 1,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Kalamar",
        kalori: 92, protein: 16, karbonhidrat: 3, yag: 1.4,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Midye",
        kalori: 86, protein: 12, karbonhidrat: 4, yag: 2,
        porsiyonlar: [
            { ad: "5 adet", miktar: 50 },
            { ad: "10 adet", miktar: 100 },
            { ad: "15 adet", miktar: 150 }
        ]
    },
    {
        ad: "Yengeç",
        kalori: 97, protein: 19, karbonhidrat: 0, yag: 2,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Kırmızı Lahana",
        kalori: 31, protein: 1.4, karbonhidrat: 7.4, yag: 0.2,
        porsiyonlar: [
            { ad: "1 kase", miktar: 80 },
            { ad: "1 büyük kase", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Beyaz Lahana",
        kalori: 25, protein: 1.3, karbonhidrat: 5.8, yag: 0.1,
        porsiyonlar: [
            { ad: "1 kase", miktar: 80 },
            { ad: "1 büyük kase", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Pırasa",
        kalori: 61, protein: 1.5, karbonhidrat: 14, yag: 0.3,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Bamya",
        kalori: 33, protein: 1.9, karbonhidrat: 7.5, yag: 0.2,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Kereviz",
        kalori: 42, protein: 1.5, karbonhidrat: 9.2, yag: 0.3,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Kırmızı Pancar",
        kalori: 43, protein: 1.6, karbonhidrat: 9.6, yag: 0.2,
        porsiyonlar: [
            { ad: "1 küçük", miktar: 80 },
            { ad: "1 orta", miktar: 120 },
            { ad: "1 büyük", miktar: 180 }
        ]
    },
    {
        ad: "Kuşkonmaz",
        kalori: 20, protein: 2.2, karbonhidrat: 3.9, yag: 0.1,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Brüksel Lahanası",
        kalori: 43, protein: 3.4, karbonhidrat: 9, yag: 0.3,
        porsiyonlar: [
            { ad: "5 adet", miktar: 80 },
            { ad: "10 adet", miktar: 160 },
            { ad: "15 adet", miktar: 240 }
        ]
    },
    {
        ad: "Roka",
        kalori: 25, protein: 2.6, karbonhidrat: 3.7, yag: 0.7,
        porsiyonlar: [
            { ad: "1 avuç", miktar: 20 },
            { ad: "1 kase", miktar: 50 },
            { ad: "100 g", miktar: 100 }
        ]
    },
    {
        ad: "Maydanoz",
        kalori: 36, protein: 3, karbonhidrat: 6.3, yag: 0.8,
        porsiyonlar: [
            { ad: "1 tutam", miktar: 10 },
            { ad: "1 avuç", miktar: 30 },
            { ad: "1 kase", miktar: 60 }
        ]
    },
    {
        ad: "Taze Fasulye",
        kalori: 31, protein: 1.8, karbonhidrat: 7, yag: 0.2,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Turp",
        kalori: 16, protein: 0.7, karbonhidrat: 3.4, yag: 0.1,
        porsiyonlar: [
            { ad: "1 küçük", miktar: 30 },
            { ad: "1 orta", miktar: 60 },
            { ad: "1 büyük", miktar: 100 }
        ]
    },
    {
        ad: "Şeftali",
        kalori: 39, protein: 0.9, karbonhidrat: 9.5, yag: 0.3,
        porsiyonlar: [
            { ad: "Küçük", miktar: 100 },
            { ad: "Orta", miktar: 150 },
            { ad: "Büyük", miktar: 200 }
        ]
    },
    {
        ad: "Kayısı",
        kalori: 48, protein: 1.4, karbonhidrat: 11, yag: 0.4,
        porsiyonlar: [
            { ad: "2 adet", miktar: 70 },
            { ad: "4 adet", miktar: 140 },
            { ad: "6 adet", miktar: 210 }
        ]
    },
    {
        ad: "Erik",
        kalori: 46, protein: 0.7, karbonhidrat: 11.4, yag: 0.3,
        porsiyonlar: [
            { ad: "3 adet", miktar: 90 },
            { ad: "5 adet", miktar: 150 },
            { ad: "8 adet", miktar: 240 }
        ]
    },
    {
        ad: "Nar",
        kalori: 83, protein: 1.7, karbonhidrat: 18.7, yag: 1.2,
        porsiyonlar: [
            { ad: "Yarım", miktar: 90 },
            { ad: "1 adet", miktar: 180 },
            { ad: "1 kase", miktar: 170 }
        ]
    },
    {
        ad: "Mandalina",
        kalori: 53, protein: 0.8, karbonhidrat: 13.3, yag: 0.3,
        porsiyonlar: [
            { ad: "1 küçük", miktar: 75 },
            { ad: "1 orta", miktar: 90 },
            { ad: "2 adet", miktar: 180 }
        ]
    },
    {
        ad: "Greyfurt",
        kalori: 42, protein: 0.8, karbonhidrat: 10.7, yag: 0.1,
        porsiyonlar: [
            { ad: "Yarım", miktar: 120 },
            { ad: "1 adet", miktar: 240 },
            { ad: "1 büyük", miktar: 300 }
        ]
    },
    {
        ad: "Mango",
        kalori: 60, protein: 0.8, karbonhidrat: 15, yag: 0.4,
        porsiyonlar: [
            { ad: "Yarım", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "1 kase", miktar: 165 }
        ]
    },
    {
        ad: "Papaya",
        kalori: 43, protein: 0.5, karbonhidrat: 11, yag: 0.3,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Hurma",
        kalori: 282, protein: 2.5, karbonhidrat: 75, yag: 0.4,
        porsiyonlar: [
            { ad: "1 adet", miktar: 8 },
            { ad: "3 adet", miktar: 24 },
            { ad: "5 adet", miktar: 40 }
        ]
    },
    {
        ad: "Kuru Kayısı",
        kalori: 241, protein: 3.4, karbonhidrat: 63, yag: 0.5,
        porsiyonlar: [
            { ad: "3 adet", miktar: 25 },
            { ad: "5 adet", miktar: 40 },
            { ad: "1 avuç", miktar: 50 }
        ]
    },
    {
        ad: "Kuru Üzüm",
        kalori: 299, protein: 3.1, karbonhidrat: 79, yag: 0.5,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 10 },
            { ad: "2 yemek kaşığı", miktar: 20 },
            { ad: "1 avuç", miktar: 40 }
        ]
    },
    {
        ad: "Hindistan Cevizi",
        kalori: 354, protein: 3.3, karbonhidrat: 15, yag: 33.5,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 10 },
            { ad: "50 g", miktar: 50 },
            { ad: "100 g", miktar: 100 }
        ]
    },
    {
        ad: "Süzme Yoğurt",
        kalori: 97, protein: 9, karbonhidrat: 4, yag: 5,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 100 },
            { ad: "Orta kase", miktar: 150 },
            { ad: "Büyük kase", miktar: 250 }
        ]
    },
    {
        ad: "Skyr",
        kalori: 63, protein: 11, karbonhidrat: 4, yag: 0.2,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "1 kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Mozzarella",
        kalori: 280, protein: 28, karbonhidrat: 3, yag: 17,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 25 },
            { ad: "2 dilim", miktar: 50 },
            { ad: "100 g", miktar: 100 }
        ]
    },
    {
        ad: "Parmesan",
        kalori: 431, protein: 38, karbonhidrat: 4, yag: 29,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 10 },
            { ad: "2 yemek kaşığı", miktar: 20 },
            { ad: "50 g", miktar: 50 }
        ]
    },
    {
        ad: "Keçi Peyniri",
        kalori: 364, protein: 22, karbonhidrat: 2, yag: 30,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 25 },
            { ad: "2 dilim", miktar: 50 },
            { ad: "100 g", miktar: 100 }
        ]
    },
    {
        ad: "Labne",
        kalori: 250, protein: 6, karbonhidrat: 5, yag: 23,
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 20 },
            { ad: "2 yemek kaşığı", miktar: 40 },
            { ad: "100 g", miktar: 100 }
        ]
    },
    {
        ad: "Krema",
        kalori: 340, protein: 2.5, karbonhidrat: 3, yag: 35,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 yemek kaşığı", miktar: 15 },
            { ad: "50 ml", miktar: 50 },
            { ad: "100 ml", miktar: 100 }
        ]
    },
    {
        ad: "Basmati Pirinç (Pişmiş)",
        kalori: 121, protein: 3.5, karbonhidrat: 25, yag: 0.4,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 80 },
            { ad: "1 su bardağı", miktar: 160 },
            { ad: "1 porsiyon", miktar: 150 }
        ]
    },
    {
        ad: "Kinoa (Pişmiş)",
        kalori: 120, protein: 4.4, karbonhidrat: 21.3, yag: 1.9,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 90 },
            { ad: "1 su bardağı", miktar: 185 },
            { ad: "1 porsiyon", miktar: 150 }
        ]
    },
    {
        ad: "Karabuğday (Pişmiş)",
        kalori: 92, protein: 3.4, karbonhidrat: 20, yag: 0.6,
        porsiyonlar: [
            { ad: "Yarım su bardağı", miktar: 85 },
            { ad: "1 su bardağı", miktar: 170 },
            { ad: "1 porsiyon", miktar: 150 }
        ]
    },
    {
        ad: "Çavdar Ekmeği",
        kalori: 259, protein: 8.5, karbonhidrat: 48, yag: 3.3,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 60 },
            { ad: "3 dilim", miktar: 90 }
        ]
    },
    {
        ad: "Kepekli Ekmek",
        kalori: 250, protein: 9, karbonhidrat: 45, yag: 3.5,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 30 },
            { ad: "2 dilim", miktar: 60 },
            { ad: "3 dilim", miktar: 90 }
        ]
    },
    {
        ad: "Bazlama",
        kalori: 270, protein: 8, karbonhidrat: 53, yag: 2,
        porsiyonlar: [
            { ad: "Çeyrek", miktar: 40 },
            { ad: "Yarım", miktar: 80 },
            { ad: "1 adet", miktar: 160 }
        ]
    },
    {
        ad: "Lavaş",
        kalori: 275, protein: 9, karbonhidrat: 55, yag: 2,
        porsiyonlar: [
            { ad: "Yarım", miktar: 30 },
            { ad: "1 adet", miktar: 60 },
            { ad: "2 adet", miktar: 120 }
        ]
    },
    {
        ad: "Simit",
        kalori: 350, protein: 10, karbonhidrat: 65, yag: 5,
        porsiyonlar: [
            { ad: "Yarım", miktar: 50 },
            { ad: "1 adet", miktar: 100 },
            { ad: "1.5 adet", miktar: 150 }
        ]
    },
    {
        ad: "Poğaça",
        kalori: 350, protein: 8, karbonhidrat: 40, yag: 18,
        porsiyonlar: [
            { ad: "Yarım", miktar: 35 },
            { ad: "1 adet", miktar: 70 },
            { ad: "2 adet", miktar: 140 }
        ]
    },
    {
        ad: "Açma",
        kalori: 380, protein: 8, karbonhidrat: 45, yag: 19,
        porsiyonlar: [
            { ad: "Yarım", miktar: 35 },
            { ad: "1 adet", miktar: 70 },
            { ad: "2 adet", miktar: 140 }
        ]
    },
    {
        ad: "Su Böreği",
        kalori: 280, protein: 9, karbonhidrat: 30, yag: 14,
        porsiyonlar: [
            { ad: "Küçük dilim", miktar: 100 },
            { ad: "Orta dilim", miktar: 150 },
            { ad: "Büyük dilim", miktar: 200 }
        ]
    },
    {
        ad: "Gözleme (Peynirli)",
        kalori: 270, protein: 10, karbonhidrat: 35, yag: 10,
        porsiyonlar: [
            { ad: "Yarım", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "1.5 adet", miktar: 300 }
        ]
    },
    {
        ad: "Adana Kebap",
        kalori: 250, protein: 18, karbonhidrat: 2, yag: 19,
        porsiyonlar: [
            { ad: "Yarım porsiyon", miktar: 100 },
            { ad: "1 porsiyon", miktar: 200 },
            { ad: "1.5 porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Urfa Kebap",
        kalori: 240, protein: 19, karbonhidrat: 2, yag: 17,
        porsiyonlar: [
            { ad: "Yarım porsiyon", miktar: 100 },
            { ad: "1 porsiyon", miktar: 200 },
            { ad: "1.5 porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Şiş Kebap",
        kalori: 220, protein: 25, karbonhidrat: 2, yag: 13,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Döner (Et)",
        kalori: 250, protein: 20, karbonhidrat: 5, yag: 17,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Şiş",
        kalori: 165, protein: 27, karbonhidrat: 1, yag: 5,
        porsiyonlar: [
            { ad: "100 g", miktar: 100 },
            { ad: "150 g", miktar: 150 },
            { ad: "200 g", miktar: 200 }
        ]
    },
    {
        ad: "Ali Nazik",
        kalori: 180, protein: 12, karbonhidrat: 8, yag: 11,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 250 },
            { ad: "Büyük porsiyon", miktar: 350 }
        ]
    },
    {
        ad: "Hünkar Beğendi",
        kalori: 170, protein: 10, karbonhidrat: 10, yag: 10,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 250 },
            { ad: "Büyük porsiyon", miktar: 350 }
        ]
    },
    {
        ad: "Etli Yaprak Sarma",
        kalori: 180, protein: 7, karbonhidrat: 17, yag: 9,
        porsiyonlar: [
            { ad: "3 adet", miktar: 75 },
            { ad: "5 adet", miktar: 125 },
            { ad: "10 adet", miktar: 250 }
        ]
    },
    {
        ad: "Etli Biber Dolması",
        kalori: 150, protein: 7, karbonhidrat: 15, yag: 7,
        porsiyonlar: [
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 },
            { ad: "3 adet", miktar: 450 }
        ]
    },
    {
        ad: "Etli Kuru Fasulye",
        kalori: 160, protein: 10, karbonhidrat: 17, yag: 6,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Etli Nohut",
        kalori: 170, protein: 10, karbonhidrat: 18, yag: 7,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Etli Bezelye",
        kalori: 110, protein: 7, karbonhidrat: 12, yag: 4,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Sebzeli Türlü",
        kalori: 75, protein: 2, karbonhidrat: 10, yag: 3,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Zeytinyağlı Enginar",
        kalori: 100, protein: 2, karbonhidrat: 12, yag: 5,
        porsiyonlar: [
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 },
            { ad: "3 adet", miktar: 450 }
        ]
    },
    {
        ad: "Kabak Mücver",
        kalori: 180, protein: 6, karbonhidrat: 15, yag: 10,
        porsiyonlar: [
            { ad: "1 adet", miktar: 50 },
            { ad: "3 adet", miktar: 150 },
            { ad: "5 adet", miktar: 250 }
        ]
    },
    {
        ad: "İzmir Köfte",
        kalori: 160, protein: 10, karbonhidrat: 10, yag: 9,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 250 },
            { ad: "Büyük porsiyon", miktar: 350 }
        ]
    },
    {
        ad: "Tas Kebabı",
        kalori: 140, protein: 13, karbonhidrat: 5, yag: 8,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 250 },
            { ad: "Büyük porsiyon", miktar: 350 }
        ]
    },
    {
        ad: "Etli Patates Yemeği",
        kalori: 110, protein: 6, karbonhidrat: 12, yag: 4,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 150 },
            { ad: "Orta kase", miktar: 200 },
            { ad: "Büyük kase", miktar: 300 }
        ]
    },
    {
        ad: "Pizza (Margarita)",
        kalori: 260, protein: 11, karbonhidrat: 33, yag: 9,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Pizza (Sucuklu)",
        kalori: 290, protein: 12, karbonhidrat: 32, yag: 13,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Pizza (Pepperoni)",
        kalori: 298, protein: 13, karbonhidrat: 31, yag: 14,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Pizza (Dört Peynirli)",
        kalori: 300, protein: 13, karbonhidrat: 30, yag: 15,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Pizza (Tavuklu)",
        kalori: 270, protein: 13, karbonhidrat: 32, yag: 10,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 100 },
            { ad: "2 dilim", miktar: 200 },
            { ad: "3 dilim", miktar: 300 }
        ]
    },
    {
        ad: "Cheeseburger",
        kalori: 295, protein: 16, karbonhidrat: 30, yag: 12,
        porsiyonlar: [
            { ad: "Küçük", miktar: 150 },
            { ad: "Orta", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Tavuk Burger",
        kalori: 260, protein: 14, karbonhidrat: 30, yag: 9,
        porsiyonlar: [
            { ad: "Küçük", miktar: 150 },
            { ad: "Orta", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Balık Burger",
        kalori: 240, protein: 12, karbonhidrat: 30, yag: 8,
        porsiyonlar: [
            { ad: "1 adet", miktar: 150 },
            { ad: "Büyük", miktar: 200 }
        ]
    },
    {
        ad: "Hot Dog",
        kalori: 290, protein: 10, karbonhidrat: 25, yag: 17,
        porsiyonlar: [
            { ad: "1 adet", miktar: 120 },
            { ad: "2 adet", miktar: 240 }
        ]
    },
    {
        ad: "Tavuk Nugget",
        kalori: 296, protein: 15, karbonhidrat: 18, yag: 18,
        porsiyonlar: [
            { ad: "4 adet", miktar: 80 },
            { ad: "6 adet", miktar: 120 },
            { ad: "10 adet", miktar: 200 }
        ]
    },
    {
        ad: "Soğan Halkası",
        kalori: 330, protein: 4, karbonhidrat: 38, yag: 18,
        porsiyonlar: [
            { ad: "5 adet", miktar: 60 },
            { ad: "8 adet", miktar: 100 },
            { ad: "12 adet", miktar: 150 }
        ]
    },
    {
        ad: "Tavuk Dürüm",
        kalori: 210, protein: 13, karbonhidrat: 25, yag: 7,
        porsiyonlar: [
            { ad: "Yarım", miktar: 150 },
            { ad: "1 adet", miktar: 300 },
            { ad: "1.5 adet", miktar: 450 }
        ]
    },
    {
        ad: "Et Dürüm",
        kalori: 240, protein: 14, karbonhidrat: 25, yag: 10,
        porsiyonlar: [
            { ad: "Yarım", miktar: 150 },
            { ad: "1 adet", miktar: 300 },
            { ad: "1.5 adet", miktar: 450 }
        ]
    },
    {
        ad: "Kaşarlı Tost",
        kalori: 300, protein: 13, karbonhidrat: 30, yag: 14,
        porsiyonlar: [
            { ad: "Yarım", miktar: 75 },
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 }
        ]
    },
    {
        ad: "Karışık Tost",
        kalori: 310, protein: 14, karbonhidrat: 30, yag: 15,
        porsiyonlar: [
            { ad: "Yarım", miktar: 75 },
            { ad: "1 adet", miktar: 150 },
            { ad: "2 adet", miktar: 300 }
        ]
    },
    {
        ad: "Patso",
        kalori: 270, protein: 6, karbonhidrat: 38, yag: 10,
        porsiyonlar: [
            { ad: "Küçük", miktar: 150 },
            { ad: "Orta", miktar: 250 },
            { ad: "Büyük", miktar: 350 }
        ]
    },
    {
        ad: "Tavuklu Sandviç",
        kalori: 220, protein: 15, karbonhidrat: 27, yag: 6,
        porsiyonlar: [
            { ad: "Yarım", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Ton Balıklı Sandviç",
        kalori: 230, protein: 16, karbonhidrat: 27, yag: 7,
        porsiyonlar: [
            { ad: "Yarım", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Baklava",
        kalori: 430, protein: 6, karbonhidrat: 55, yag: 22,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 40 },
            { ad: "2 dilim", miktar: 80 },
            { ad: "3 dilim", miktar: 120 }
        ]
    },
    {
        ad: "Sütlaç",
        kalori: 120, protein: 3, karbonhidrat: 20, yag: 3,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 120 },
            { ad: "Orta kase", miktar: 180 },
            { ad: "Büyük kase", miktar: 250 }
        ]
    },
    {
        ad: "Kazandibi",
        kalori: 160, protein: 4, karbonhidrat: 25, yag: 5,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Göğsü Tatlısı",
        kalori: 150, protein: 5, karbonhidrat: 25, yag: 4,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Revani",
        kalori: 330, protein: 5, karbonhidrat: 55, yag: 10,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 70 },
            { ad: "2 dilim", miktar: 140 },
            { ad: "3 dilim", miktar: 210 }
        ]
    },
    {
        ad: "Künefe",
        kalori: 350, protein: 9, karbonhidrat: 40, yag: 18,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 100 },
            { ad: "Orta porsiyon", miktar: 150 },
            { ad: "Büyük porsiyon", miktar: 250 }
        ]
    },
    {
        ad: "Profiterol",
        kalori: 250, protein: 5, karbonhidrat: 30, yag: 12,
        porsiyonlar: [
            { ad: "3 adet", miktar: 90 },
            { ad: "5 adet", miktar: 150 },
            { ad: "1 porsiyon", miktar: 200 }
        ]
    },
    {
        ad: "Cheesecake",
        kalori: 321, protein: 6, karbonhidrat: 26, yag: 22,
        porsiyonlar: [
            { ad: "Küçük dilim", miktar: 80 },
            { ad: "Orta dilim", miktar: 120 },
            { ad: "Büyük dilim", miktar: 160 }
        ]
    },
    {
        ad: "Brownie",
        kalori: 405, protein: 5, karbonhidrat: 50, yag: 21,
        porsiyonlar: [
            { ad: "Küçük dilim", miktar: 50 },
            { ad: "Orta dilim", miktar: 80 },
            { ad: "Büyük dilim", miktar: 120 }
        ]
    },
    {
        ad: "Dondurma",
        kalori: 207, protein: 3.5, karbonhidrat: 24, yag: 11,
        porsiyonlar: [
            { ad: "1 top", miktar: 50 },
            { ad: "2 top", miktar: 100 },
            { ad: "3 top", miktar: 150 }
        ]
    },
    {
        ad: "Sade Kek",
        kalori: 350, protein: 6, karbonhidrat: 50, yag: 14,
        porsiyonlar: [
            { ad: "1 dilim", miktar: 50 },
            { ad: "2 dilim", miktar: 100 },
            { ad: "3 dilim", miktar: 150 }
        ]
    },
    {
        ad: "Waffle",
        kalori: 290, protein: 6, karbonhidrat: 40, yag: 12,
        porsiyonlar: [
            { ad: "Yarım", miktar: 100 },
            { ad: "1 adet", miktar: 200 },
            { ad: "Büyük", miktar: 300 }
        ]
    },
    {
        ad: "Sade Puding",
        kalori: 120, protein: 3, karbonhidrat: 20, yag: 3,
        porsiyonlar: [
            { ad: "Küçük kase", miktar: 100 },
            { ad: "Orta kase", miktar: 150 },
            { ad: "Büyük kase", miktar: 200 }
        ]
    },
    {
        ad: "Portakal Suyu",
        kalori: 45, protein: 0.7, karbonhidrat: 10.4, yag: 0.2,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 büyük bardak", miktar: 300 }
        ]
    },
    {
        ad: "Elma Suyu",
        kalori: 46, protein: 0.1, karbonhidrat: 11.3, yag: 0.1,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 büyük bardak", miktar: 300 }
        ]
    },
    {
        ad: "Limonata",
        kalori: 40, protein: 0.1, karbonhidrat: 10, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 çay bardağı", miktar: 100 },
            { ad: "1 su bardağı", miktar: 200 },
            { ad: "1 büyük bardak", miktar: 300 }
        ]
    },
    {
        ad: "Kola",
        kalori: 42, protein: 0, karbonhidrat: 10.6, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 küçük bardak", miktar: 200 },
            { ad: "1 kutu", miktar: 330 },
            { ad: "1 şişe", miktar: 500 }
        ]
    },
    {
        ad: "Portakallı Gazoz",
        kalori: 45, protein: 0, karbonhidrat: 11, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 küçük bardak", miktar: 200 },
            { ad: "1 kutu", miktar: 330 },
            { ad: "1 şişe", miktar: 500 }
        ]
    },
    {
        ad: "Maden Suyu",
        kalori: 0, protein: 0, karbonhidrat: 0, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 şişe", miktar: 200 },
            { ad: "2 şişe", miktar: 400 },
            { ad: "3 şişe", miktar: 600 }
        ]
    },
    {
        ad: "Türk Kahvesi (Şekersiz)",
        kalori: 2, protein: 0.1, karbonhidrat: 0, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 fincan", miktar: 60 },
            { ad: "2 fincan", miktar: 120 },
            { ad: "3 fincan", miktar: 180 }
        ]
    },
    {
        ad: "Filtre Kahve (Şekersiz)",
        kalori: 2, protein: 0.3, karbonhidrat: 0, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 kupa", miktar: 200 },
            { ad: "1 büyük kupa", miktar: 300 },
            { ad: "2 kupa", miktar: 400 }
        ]
    },
    {
        ad: "Yeşil Çay (Şekersiz)",
        kalori: 1, protein: 0, karbonhidrat: 0, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 fincan", miktar: 150 },
            { ad: "1 kupa", miktar: 250 },
            { ad: "2 kupa", miktar: 500 }
        ]
    },
    {
        ad: "Siyah Çay (Şekersiz)",
        kalori: 1, protein: 0, karbonhidrat: 0, yag: 0,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 ince belli bardak", miktar: 100 },
            { ad: "1 kupa", miktar: 200 },
            { ad: "2 kupa", miktar: 400 }
        ]
    },
    {
        ad: "Sıcak Çikolata",
        kalori: 77, protein: 3, karbonhidrat: 12, yag: 2,
        birim: "ml",
        porsiyonlar: [
            { ad: "1 küçük fincan", miktar: 150 },
            { ad: "1 kupa", miktar: 250 },
            { ad: "Büyük kupa", miktar: 350 }
        ]
    },
    {
        ad: "Menemen (Kaşarlı)",
        kalori: 130, protein: 7, karbonhidrat: 4, yag: 10,
        porsiyonlar: [
            { ad: "Küçük porsiyon", miktar: 150 },
            { ad: "Orta porsiyon", miktar: 200 },
            { ad: "Büyük porsiyon", miktar: 300 }
        ]
    },
    {
        ad: "Haşlanmış Yumurta",
        kalori: 155, protein: 13, karbonhidrat: 1.1, yag: 11,
        porsiyonlar: [
            { ad: "1 adet", miktar: 50 },
            { ad: "2 adet", miktar: 100 },
            { ad: "3 adet", miktar: 150 }
        ]
    },
    {
        ad: "Sahanda Yumurta",
        kalori: 196, protein: 13, karbonhidrat: 1, yag: 15,
        porsiyonlar: [
            { ad: "1 yumurta", miktar: 60 },
            { ad: "2 yumurta", miktar: 120 },
            { ad: "3 yumurta", miktar: 180 }
        ]
    },
    {
        ad: "Peynirli Omlet",
        kalori: 190, protein: 13, karbonhidrat: 2, yag: 14,
        porsiyonlar: [
            { ad: "1 porsiyon", miktar: 120 },
            { ad: "Büyük porsiyon", miktar: 180 },
            { ad: "Çift porsiyon", miktar: 240 }
        ]
    },
    {
        ad: "Patatesli Omlet",
        kalori: 170, protein: 8, karbonhidrat: 13, yag: 10,
        porsiyonlar: [
            { ad: "1 porsiyon", miktar: 120 },
            { ad: "Büyük porsiyon", miktar: 180 },
            { ad: "Çift porsiyon", miktar: 240 }
        ]
    },
    {
        ad: "Pankek",
        kalori: 227, protein: 6, karbonhidrat: 28, yag: 10,
        porsiyonlar: [
            { ad: "1 adet", miktar: 40 },
            { ad: "3 adet", miktar: 120 },
            { ad: "5 adet", miktar: 200 }
        ]
    },
    {
        ad: "Granola",
        kalori: 471, protein: 10, karbonhidrat: 64, yag: 20,
        porsiyonlar: [
            { ad: "2 yemek kaşığı", miktar: 20 },
            { ad: "1 küçük kase", miktar: 40 },
            { ad: "1 büyük kase", miktar: 60 }
        ]
    },
    {
        ad: "Müsli",
        kalori: 370, protein: 11, karbonhidrat: 68, yag: 7,
        porsiyonlar: [
            { ad: "2 yemek kaşığı", miktar: 20 },
            { ad: "1 küçük kase", miktar: 40 },
            { ad: "1 büyük kase", miktar: 60 }
        ]
    },
 
    // =====================================
    // TAVUK - ÇİĞ VE PİŞMİŞ
    // =====================================

    {
        ad: "Tavuk Göğsü (Çiğ)",
        kalori: 120,
        protein: 22.5,
        karbonhidrat: 0,
        yag: 2.6,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Göğsü (Izgara)",
        kalori: 165,
        protein: 31,
        karbonhidrat: 0,
        yag: 3.6,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Göğsü (Haşlanmış)",
        kalori: 151,
        protein: 29.6,
        karbonhidrat: 0,
        yag: 3.2,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk But (Çiğ)",
        kalori: 121,
        protein: 19.7,
        karbonhidrat: 0,
        yag: 4.1,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk But (Fırında)",
        kalori: 179,
        protein: 24.8,
        karbonhidrat: 0,
        yag: 8.2,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Tavuk Kanat (Çiğ)",
        kalori: 203,
        protein: 18.3,
        karbonhidrat: 0,
        yag: 14.2,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Tavuk Kanat (Fırında)",
        kalori: 254,
        protein: 23.8,
        karbonhidrat: 0,
        yag: 16.9,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },

    // =====================================
    // KIRMIZI ET - ÇİĞ VE PİŞMİŞ
    // =====================================

    {
        ad: "Dana Yağsız Et (Çiğ)",
        kalori: 137,
        protein: 21.4,
        karbonhidrat: 0,
        yag: 5,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Dana Yağsız Et (Izgara)",
        kalori: 217,
        protein: 29,
        karbonhidrat: 0,
        yag: 10,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Dana Kıyma (Çiğ)",
        kalori: 176,
        protein: 20,
        karbonhidrat: 0,
        yag: 10,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Dana Kıyma (Pişmiş)",
        kalori: 250,
        protein: 26,
        karbonhidrat: 0,
        yag: 15,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Kuzu Eti (Çiğ)",
        kalori: 294,
        protein: 16.5,
        karbonhidrat: 0,
        yag: 25,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Kuzu Eti (Izgara)",
        kalori: 294,
        protein: 25,
        karbonhidrat: 0,
        yag: 21,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },

    // =====================================
    // BALIK - ÇİĞ VE PİŞMİŞ
    // =====================================

    {
        ad: "Somon (Çiğ)",
        kalori: 208,
        protein: 20.4,
        karbonhidrat: 0,
        yag: 13.4,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Somon (Fırında)",
        kalori: 206,
        protein: 22.1,
        karbonhidrat: 0,
        yag: 12.4,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Levrek (Çiğ)",
        kalori: 97,
        protein: 18.4,
        karbonhidrat: 0,
        yag: 2,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },
    {
        ad: "Levrek (Izgara)",
        kalori: 124,
        protein: 23.6,
        karbonhidrat: 0,
        yag: 2.6,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 }
        ]
    },

    // =====================================
    // PİRİNÇ VE MAKARNA
    // =====================================

    {
        ad: "Beyaz Pirinç (Çiğ)",
        kalori: 360,
        protein: 7.1,
        karbonhidrat: 79,
        yag: 0.7,
        porsiyonlar: [
            { ad: "50 gram", miktar: 50 },
            { ad: "100 gram", miktar: 100 }
        ]
    },
    {
        ad: "Beyaz Pirinç (Haşlanmış)",
        kalori: 130,
        protein: 2.7,
        karbonhidrat: 28.2,
        yag: 0.3,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Bulgur (Kuru)",
        kalori: 342,
        protein: 12.3,
        karbonhidrat: 75.9,
        yag: 1.3,
        porsiyonlar: [
            { ad: "50 gram", miktar: 50 },
            { ad: "100 gram", miktar: 100 }
        ]
    },
    {
        ad: "Bulgur (Pişmiş)",
        kalori: 83,
        protein: 3.1,
        karbonhidrat: 18.6,
        yag: 0.2,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Makarna (Kuru)",
        kalori: 371,
        protein: 13,
        karbonhidrat: 75,
        yag: 1.5,
        porsiyonlar: [
            { ad: "50 gram", miktar: 50 },
            { ad: "100 gram", miktar: 100 }
        ]
    },
    {
        ad: "Makarna (Haşlanmış)",
        kalori: 158,
        protein: 5.8,
        karbonhidrat: 30.9,
        yag: 0.9,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },

    // =====================================
    // PATATES
    // =====================================

    {
        ad: "Patates (Çiğ)",
        kalori: 77,
        protein: 2,
        karbonhidrat: 17.5,
        yag: 0.1,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Patates (Haşlanmış)",
        kalori: 87,
        protein: 1.9,
        karbonhidrat: 20.1,
        yag: 0.1,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    },
    {
        ad: "Patates (Fırında)",
        kalori: 93,
        protein: 2.5,
        karbonhidrat: 21.2,
        yag: 0.1,
        porsiyonlar: [
            { ad: "100 gram", miktar: 100 },
            { ad: "150 gram", miktar: 150 },
            { ad: "200 gram", miktar: 200 }
        ]
    }

];

besinler.push(...ekBesinler);