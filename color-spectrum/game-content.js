// Color Spectrum — localized sequence sets (GAME_CONTENT)
// Format per language: sets: [[...],[...],...] aligned to DATA.sets order.
// Order inside each set is gameplay-significant (tap-in-order) — keep identical.
// English fallback when a language/set is missing.
window.GAME_CONTENT = window.GAME_CONTENT || {};

GAME_CONTENT.es = { sets: [
["Rojo","Naranja","Amarillo","Verde","Azul","Índigo","Violeta"],
["Ondas de radio","Microondas","Infrarrojo","Luz visible","Ultravioleta","Rayos X"],
["Rojo","Naranja","Amarillo","Verde"],
["Verde","Azul","Índigo","Violeta"],
["Infrarrojo","Luz roja","Luz verde","Luz violeta","Ultravioleta"],
["Microonda","Infrarrojo","Luz visible","Ultravioleta"]
]};

GAME_CONTENT.pt = { sets: [
["Vermelho","Laranja","Amarelo","Verde","Azul","Índigo","Violeta"],
["Ondas de rádio","Micro-ondas","Infravermelho","Luz visível","Ultravioleta","Raios X"],
["Vermelho","Laranja","Amarelo","Verde"],
["Verde","Azul","Índigo","Violeta"],
["Infravermelho","Luz vermelha","Luz verde","Luz violeta","Ultravioleta"],
["Micro-onda","Infravermelho","Luz visível","Ultravioleta"]
]};

GAME_CONTENT.fr = { sets: [
["Rouge","Orange","Jaune","Vert","Bleu","Indigo","Violet"],
["Ondes radio","Micro-ondes","Infrarouge","Lumière visible","Ultraviolet","Rayons X"],
["Rouge","Orange","Jaune","Vert"],
["Vert","Bleu","Indigo","Violet"],
["Infrarouge","Lumière rouge","Lumière verte","Lumière violette","Ultraviolet"],
["Micro-onde","Infrarouge","Lumière visible","Ultraviolet"]
]};

GAME_CONTENT.de = { sets: [
["Rot","Orange","Gelb","Grün","Blau","Indigo","Violett"],
["Radiowellen","Mikrowellen","Infrarot","Sichtbares Licht","Ultraviolett","Röntgenstrahlen"],
["Rot","Orange","Gelb","Grün"],
["Grün","Blau","Indigo","Violett"],
["Infrarot","Rotes Licht","Grünes Licht","Violettes Licht","Ultraviolett"],
["Mikrowelle","Infrarot","Sichtbares Licht","Ultraviolett"]
]};

GAME_CONTENT.it = { sets: [
["Rosso","Arancione","Giallo","Verde","Blu","Indaco","Viola"],
["Onde radio","Microonde","Infrarosso","Luce visibile","Ultravioletto","Raggi X"],
["Rosso","Arancione","Giallo","Verde"],
["Verde","Blu","Indaco","Viola"],
["Infrarosso","Luce rossa","Luce verde","Luce violetta","Ultravioletto"],
["Microonda","Infrarosso","Luce visibile","Ultravioletto"]
]};

GAME_CONTENT.ar = { sets: [
["أحمر","برتقالي","أصفر","أخضر","أزرق","نيلي","بنفسجي"],
["موجات الراديو","الموجات الدقيقة","تحت الحمراء","الضوء المرئي","فوق البنفسجية","الأشعة السينية"],
["أحمر","برتقالي","أصفر","أخضر"],
["أخضر","أزرق","نيلي","بنفسجي"],
["تحت الحمراء","ضوء أحمر","ضوء أخضر","ضوء بنفسجي","فوق البنفسجية"],
["موجة دقيقة","تحت الحمراء","ضوء مرئي","فوق البنفسجية"]
]};

GAME_CONTENT.zh = { sets: [
["红色","橙色","黄色","绿色","蓝色","靛色","紫色"],
["无线电波","微波","红外线","可见光","紫外线","X射线"],
["红色","橙色","黄色","绿色"],
["绿色","蓝色","靛色","紫色"],
["红外线","红光","绿光","紫光","紫外线"],
["微波","红外线","可见光","紫外线"]
]};

GAME_CONTENT.ja = { sets: [
["赤","橙","黄","緑","青","藍","紫"],
["電波","マイクロ波","赤外線","可視光","紫外線","X線"],
["赤","橙","黄","緑"],
["緑","青","藍","紫"],
["赤外線","赤い光","緑の光","紫の光","紫外線"],
["マイクロ波","赤外線","可視光","紫外線"]
]};

GAME_CONTENT.hi = { sets: [
["लाल","नारंगी","पीला","हरा","नीला","नील","बैंगनी"],
["रेडियो तरंगें","माइक्रोवेव","अवरक्त","दृश्य प्रकाश","पराबैंगनी","एक्स-किरणें"],
["लाल","नारंगी","पीला","हरा"],
["हरा","नीला","नील","बैंगनी"],
["अवरक्त","लाल प्रकाश","हरा प्रकाश","बैंगनी प्रकाश","पराबैंगनी"],
["माइक्रोवेव","अवरक्त","दृश्य प्रकाश","पराबैंगनी"]
]};
