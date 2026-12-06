// Etymology Tree — localized root→meaning pairs (GAME_CONTENT)
// Format per language: pairs: [[root, meaning], ...] aligned to DATA.pairs order.
// Roots (bio-, geo-, ...) stay universal; meanings are translated.
// English fallback when a language/pair is missing.
window.GAME_CONTENT = window.GAME_CONTENT || {};

GAME_CONTENT.es = { pairs: [
["bio-","Vida"],["geo-","Tierra"],["hydro-","Agua"],["tele-","Lejos / distante"],["photo-","Luz"],["phon-","Sonido"],["graph-","Escribir"],["chron-","Tiempo"],["-meter","Medir"],["port-","Llevar"],["dict-","Decir"],["scrib-","Escribir"],["vid- / vis-","Ver"],["aud-","Oír"],["spec-","Mirar"],["duc-","Guiar"],["struct-","Construir"],["ject-","Lanzar"],["rupt-","Romper"],["ped-","Pie"],["cred-","Creer"],["bene-","Bueno"],["mal-","Malo"],["corp-","Cuerpo"]
]};

GAME_CONTENT.pt = { pairs: [
["bio-","Vida"],["geo-","Terra"],["hydro-","Água"],["tele-","Longe / distante"],["photo-","Luz"],["phon-","Som"],["graph-","Escrever"],["chron-","Tempo"],["-meter","Medir"],["port-","Carregar"],["dict-","Dizer"],["scrib-","Escrever"],["vid- / vis-","Ver"],["aud-","Ouvir"],["spec-","Olhar"],["duc-","Conduzir"],["struct-","Construir"],["ject-","Arremessar"],["rupt-","Quebrar"],["ped-","Pé"],["cred-","Acreditar"],["bene-","Bom"],["mal-","Mau"],["corp-","Corpo"]
]};

GAME_CONTENT.fr = { pairs: [
["bio-","Vie"],["geo-","Terre"],["hydro-","Eau"],["tele-","Loin / distant"],["photo-","Lumière"],["phon-","Son"],["graph-","Écrire"],["chron-","Temps"],["-meter","Mesurer"],["port-","Porter"],["dict-","Dire"],["scrib-","Écrire"],["vid- / vis-","Voir"],["aud-","Entendre"],["spec-","Regarder"],["duc-","Conduire"],["struct-","Construire"],["ject-","Jeter"],["rupt-","Briser"],["ped-","Pied"],["cred-","Croire"],["bene-","Bon"],["mal-","Mauvais"],["corp-","Corps"]
]};

GAME_CONTENT.de = { pairs: [
["bio-","Leben"],["geo-","Erde"],["hydro-","Wasser"],["tele-","Fern / distant"],["photo-","Licht"],["phon-","Klang"],["graph-","Schreiben"],["chron-","Zeit"],["-meter","Messen"],["port-","Tragen"],["dict-","Sagen"],["scrib-","Schreiben"],["vid- / vis-","Sehen"],["aud-","Hören"],["spec-","Schauen"],["duc-","Führen"],["struct-","Bauen"],["ject-","Werfen"],["rupt-","Brechen"],["ped-","Fuß"],["cred-","Glauben"],["bene-","Gut"],["mal-","Schlecht"],["corp-","Körper"]
]};

GAME_CONTENT.it = { pairs: [
["bio-","Vita"],["geo-","Terra"],["hydro-","Acqua"],["tele-","Lontano / distante"],["photo-","Luce"],["phon-","Suono"],["graph-","Scrivere"],["chron-","Tempo"],["-meter","Misurare"],["port-","Portare"],["dict-","Dire"],["scrib-","Scrivere"],["vid- / vis-","Vedere"],["aud-","Sentire"],["spec-","Guardare"],["duc-","Guidare"],["struct-","Costruire"],["ject-","Lanciare"],["rupt-","Rompere"],["ped-","Piede"],["cred-","Credere"],["bene-","Bene"],["mal-","Male"],["corp-","Corpo"]
]};

GAME_CONTENT.ar = { pairs: [
["bio-","حياة"],["geo-","أرض"],["hydro-","ماء"],["tele-","بعيد / بعيد"],["photo-","ضوء"],["phon-","صوت"],["graph-","كتابة"],["chron-","وقت"],["-meter","قياس"],["port-","حمل"],["dict-","قول"],["scrib-","كتابة"],["vid- / vis-","رؤية"],["aud-","سمع"],["spec-","نظر"],["duc-","قيادة"],["struct-","بناء"],["ject-","رمي"],["rupt-","كسر"],["ped-","قدم"],["cred-","إيمان"],["bene-","جيد"],["mal-","سيئ"],["corp-","جسم"]
]};

GAME_CONTENT.zh = { pairs: [
["bio-","生命"],["geo-","地球"],["hydro-","水"],["tele-","远 / 遥远"],["photo-","光"],["phon-","声音"],["graph-","写"],["chron-","时间"],["-meter","测量"],["port-","携带"],["dict-","说"],["scrib-","写"],["vid- / vis-","看"],["aud-","听"],["spec-","看"],["duc-","领导"],["struct-","建造"],["ject-","扔"],["rupt-","打破"],["ped-","脚"],["cred-","相信"],["bene-","好"],["mal-","坏"],["corp-","身体"]
]};

GAME_CONTENT.ja = { pairs: [
["bio-","生命"],["geo-","地球"],["hydro-","水"],["tele-","遠い / 遠く"],["photo-","光"],["phon-","音"],["graph-","書く"],["chron-","時間"],["-meter","測る"],["port-","運ぶ"],["dict-","言う"],["scrib-","書く"],["vid- / vis-","見る"],["aud-","聞く"],["spec-","見る"],["duc-","導く"],["struct-","建てる"],["ject-","投げる"],["rupt-","壊す"],["ped-","足"],["cred-","信じる"],["bene-","好い"],["mal-","悪い"],["corp-","体"]
]};

GAME_CONTENT.hi = { pairs: [
["bio-","जीवन"],["geo-","पृथ्वी"],["hydro-","पानी"],["tele-","दूर / दूरस्थ"],["photo-","प्रकाश"],["phon-","ध्वनि"],["graph-","लिखना"],["chron-","समय"],["-meter","मापना"],["port-","ले जाना"],["dict-","कहना"],["scrib-","लिखना"],["vid- / vis-","देखना"],["aud-","सुनना"],["spec-","देखना"],["duc-","नेतृत्व"],["struct-","बनाना"],["ject-","फेंकना"],["rupt-","तोड़ना"],["ped-","पैर"],["cred-","विश्वास"],["bene-","अच्छा"],["mal-","बुरा"],["corp-","शरीर"]
]};
