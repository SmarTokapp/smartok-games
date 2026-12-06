// Culinary Atlas — localized dish→country pairs (GAME_CONTENT)
// Format per language: pairs: [[dish, country], ...] aligned to DATA.pairs order.
// Dish names are proper nouns and stay in English; country names are translated.
// English fallback when a language/pair is missing.
window.GAME_CONTENT = window.GAME_CONTENT || {};

GAME_CONTENT.es = { pairs: [
["Sushi","Japón"],["Paella","España"],["Tacos","México"],["Croissant","Francia"],["Pad Thai","Tailandia"],["Biryani","India"],["Pizza","Italia"],["Peking duck","China"],["Moussaka","Grecia"],["Pho","Vietnam"],["Kimchi","Corea del Sur"],["Feijoada","Brasil"],["Kebab","Turquía"],["Wiener schnitzel","Austria"],["Poutine","Canadá"],["Ceviche","Perú"],["Falafel","Egipto"],["Borscht","Ucrania"],["Tagine","Marruecos"],["Bratwurst","Alemania"]
]};

GAME_CONTENT.pt = { pairs: [
["Sushi","Japão"],["Paella","Espanha"],["Tacos","México"],["Croissant","França"],["Pad Thai","Tailândia"],["Biryani","Índia"],["Pizza","Itália"],["Peking duck","China"],["Moussaka","Grécia"],["Pho","Vietnã"],["Kimchi","Coreia do Sul"],["Feijoada","Brasil"],["Kebab","Turquia"],["Wiener schnitzel","Áustria"],["Poutine","Canadá"],["Ceviche","Peru"],["Falafel","Egito"],["Borscht","Ucrânia"],["Tagine","Marrocos"],["Bratwurst","Alemanha"]
]};

GAME_CONTENT.fr = { pairs: [
["Sushi","Japon"],["Paella","Espagne"],["Tacos","Mexique"],["Croissant","France"],["Pad Thai","Thaïlande"],["Biryani","Inde"],["Pizza","Italie"],["Peking duck","Chine"],["Moussaka","Grèce"],["Pho","Viêt Nam"],["Kimchi","Corée du Sud"],["Feijoada","Brésil"],["Kebab","Turquie"],["Wiener schnitzel","Autriche"],["Poutine","Canada"],["Ceviche","Pérou"],["Falafel","Égypte"],["Borscht","Ukraine"],["Tagine","Maroc"],["Bratwurst","Allemagne"]
]};

GAME_CONTENT.de = { pairs: [
["Sushi","Japan"],["Paella","Spanien"],["Tacos","Mexiko"],["Croissant","Frankreich"],["Pad Thai","Thailand"],["Biryani","Indien"],["Pizza","Italien"],["Peking duck","China"],["Moussaka","Griechenland"],["Pho","Vietnam"],["Kimchi","Südkorea"],["Feijoada","Brasilien"],["Kebab","Türkei"],["Wiener schnitzel","Österreich"],["Poutine","Kanada"],["Ceviche","Peru"],["Falafel","Ägypten"],["Borscht","Ukraine"],["Tagine","Marokko"],["Bratwurst","Deutschland"]
]};

GAME_CONTENT.it = { pairs: [
["Sushi","Giappone"],["Paella","Spagna"],["Tacos","Messico"],["Croissant","Francia"],["Pad Thai","Thailandia"],["Biryani","India"],["Pizza","Italia"],["Peking duck","Cina"],["Moussaka","Grecia"],["Pho","Vietnam"],["Kimchi","Corea del Sud"],["Feijoada","Brasile"],["Kebab","Turchia"],["Wiener schnitzel","Austria"],["Poutine","Canada"],["Ceviche","Perù"],["Falafel","Egitto"],["Borscht","Ucraina"],["Tagine","Marocco"],["Bratwurst","Germania"]
]};

GAME_CONTENT.ar = { pairs: [
["Sushi","اليابان"],["Paella","إسبانيا"],["Tacos","المكسيك"],["Croissant","فرنسا"],["Pad Thai","تايلاند"],["Biryani","الهند"],["Pizza","إيطاليا"],["Peking duck","الصين"],["Moussaka","اليونان"],["Pho","فيتنام"],["Kimchi","كوريا الجنوبية"],["Feijoada","البرازيل"],["Kebab","تركيا"],["Wiener schnitzel","النمسا"],["Poutine","كندا"],["Ceviche","بيرو"],["Falafel","مصر"],["Borscht","أوكرانيا"],["Tagine","المغرب"],["Bratwurst","ألمانيا"]
]};

GAME_CONTENT.zh = { pairs: [
["Sushi","日本"],["Paella","西班牙"],["Tacos","墨西哥"],["Croissant","法国"],["Pad Thai","泰国"],["Biryani","印度"],["Pizza","意大利"],["Peking duck","中国"],["Moussaka","希腊"],["Pho","越南"],["Kimchi","韩国"],["Feijoada","巴西"],["Kebab","土耳其"],["Wiener schnitzel","奥地利"],["Poutine","加拿大"],["Ceviche","秘鲁"],["Falafel","埃及"],["Borscht","乌克兰"],["Tagine","摩洛哥"],["Bratwurst","德国"]
]};

GAME_CONTENT.ja = { pairs: [
["Sushi","日本"],["Paella","スペイン"],["Tacos","メキシコ"],["Croissant","フランス"],["Pad Thai","タイ"],["Biryani","インド"],["Pizza","イタリア"],["Peking duck","中国"],["Moussaka","ギリシャ"],["Pho","ベトナム"],["Kimchi","韓国"],["Feijoada","ブラジル"],["Kebab","トルコ"],["Wiener schnitzel","オーストリア"],["Poutine","カナダ"],["Ceviche","ペルー"],["Falafel","エジプト"],["Borscht","ウクライナ"],["Tagine","モロッコ"],["Bratwurst","ドイツ"]
]};

GAME_CONTENT.hi = { pairs: [
["Sushi","जापान"],["Paella","स्पेन"],["Tacos","मेक्सिको"],["Croissant","फ़्रांस"],["Pad Thai","थाईलैंड"],["Biryani","भारत"],["Pizza","इटली"],["Peking duck","चीन"],["Moussaka","ग्रीस"],["Pho","वियतनाम"],["Kimchi","दक्षिण कोरिया"],["Feijoada","ब्राज़ील"],["Kebab","तुर्की"],["Wiener schnitzel","ऑस्ट्रिया"],["Poutine","कनाडा"],["Ceviche","पेरू"],["Falafel","मिस्र"],["Borscht","यूक्रेन"],["Tagine","मोरक्को"],["Bratwurst","जर्मनी"]
]};
