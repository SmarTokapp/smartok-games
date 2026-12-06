// Chess Tactic — localized sequence sets (GAME_CONTENT)
// Format per language: sets: [[...],[...],...] aligned to DATA.sets order.
// Order inside each set is gameplay-significant (tap-in-order) — keep identical.
// English fallback when a language/set is missing.
window.GAME_CONTENT = window.GAME_CONTENT || {};

GAME_CONTENT.es = { sets: [
["Peón (1)","Alfil (3)","Torre (5)","Dama (9)"],
["Peón (1)","Caballo (3)","Torre (5)","Dama (9)"],
["columna a","columna b","columna c","columna d","columna e","columna f","columna g","columna h"],
["Fila 1","Fila 2","Fila 3","Fila 4","Fila 5","Fila 6","Fila 7","Fila 8"],
["Dama (1)","Torre (2)","Peón (8)"],
["Rey (1)","Alfil (2)","Peón (8)"],
["Torre (a1)","Caballo (b1)","Alfil (c1)","Dama (d1)","Rey (e1)"]
]};

GAME_CONTENT.pt = { sets: [
["Peão (1)","Bispo (3)","Torre (5)","Dama (9)"],
["Peão (1)","Cavalo (3)","Torre (5)","Dama (9)"],
["coluna a","coluna b","coluna c","coluna d","coluna e","coluna f","coluna g","coluna h"],
["Fileira 1","Fileira 2","Fileira 3","Fileira 4","Fileira 5","Fileira 6","Fileira 7","Fileira 8"],
["Dama (1)","Torre (2)","Peão (8)"],
["Rei (1)","Bispo (2)","Peão (8)"],
["Torre (a1)","Cavalo (b1)","Bispo (c1)","Dama (d1)","Rei (e1)"]
]};

GAME_CONTENT.fr = { sets: [
["Pion (1)","Fou (3)","Tour (5)","Dame (9)"],
["Pion (1)","Cavalier (3)","Tour (5)","Dame (9)"],
["colonne a","colonne b","colonne c","colonne d","colonne e","colonne f","colonne g","colonne h"],
["Rangée 1","Rangée 2","Rangée 3","Rangée 4","Rangée 5","Rangée 6","Rangée 7","Rangée 8"],
["Dame (1)","Tour (2)","Pion (8)"],
["Roi (1)","Fou (2)","Pion (8)"],
["Tour (a1)","Cavalier (b1)","Fou (c1)","Dame (d1)","Roi (e1)"]
]};

GAME_CONTENT.de = { sets: [
["Bauer (1)","Läufer (3)","Turm (5)","Dame (9)"],
["Bauer (1)","Springer (3)","Turm (5)","Dame (9)"],
["a-Linie","b-Linie","c-Linie","d-Linie","e-Linie","f-Linie","g-Linie","h-Linie"],
["Reihe 1","Reihe 2","Reihe 3","Reihe 4","Reihe 5","Reihe 6","Reihe 7","Reihe 8"],
["Dame (1)","Turm (2)","Bauer (8)"],
["König (1)","Läufer (2)","Bauer (8)"],
["Turm (a1)","Springer (b1)","Läufer (c1)","Dame (d1)","König (e1)"]
]};

GAME_CONTENT.it = { sets: [
["Pedone (1)","Alfiere (3)","Torre (5)","Donna (9)"],
["Pedone (1)","Cavallo (3)","Torre (5)","Donna (9)"],
["colonna a","colonna b","colonna c","colonna d","colonna e","colonna f","colonna g","colonna h"],
["Traversa 1","Traversa 2","Traversa 3","Traversa 4","Traversa 5","Traversa 6","Traversa 7","Traversa 8"],
["Donna (1)","Torre (2)","Pedone (8)"],
["Re (1)","Alfiere (2)","Pedone (8)"],
["Torre (a1)","Cavallo (b1)","Alfiere (c1)","Donna (d1)","Re (e1)"]
]};

GAME_CONTENT.ar = { sets: [
["بيدق (1)","فيل (3)","رخ (5)","وزير (9)"],
["بيدق (1)","حصان (3)","رخ (5)","وزير (9)"],
["الملف a","الملف b","الملف c","الملف d","الملف e","الملف f","الملف g","الملف h"],
["الصف 1","الصف 2","الصف 3","الصف 4","الصف 5","الصف 6","الصف 7","الصف 8"],
["وزير (1)","رخ (2)","بيدق (8)"],
["ملك (1)","فيل (2)","بيدق (8)"],
["رخ (a1)","حصان (b1)","فيل (c1)","وزير (d1)","ملك (e1)"]
]};

GAME_CONTENT.zh = { sets: [
["兵 (1)","象 (3)","车 (5)","后 (9)"],
["兵 (1)","马 (3)","车 (5)","后 (9)"],
["a列","b列","c列","d列","e列","f列","g列","h列"],
["第1行","第2行","第3行","第4行","第5行","第6行","第7行","第8行"],
["后 (1)","车 (2)","兵 (8)"],
["王 (1)","象 (2)","兵 (8)"],
["车 (a1)","马 (b1)","象 (c1)","后 (d1)","王 (e1)"]
]};

GAME_CONTENT.ja = { sets: [
["ポーン (1)","ビショップ (3)","ルーク (5)","クイーン (9)"],
["ポーン (1)","ナイト (3)","ルーク (5)","クイーン (9)"],
["aファイル","bファイル","cファイル","dファイル","eファイル","fファイル","gファイル","hファイル"],
["1段目","2段目","3段目","4段目","5段目","6段目","7段目","8段目"],
["クイーン (1)","ルーク (2)","ポーン (8)"],
["キング (1)","ビショップ (2)","ポーン (8)"],
["ルーク (a1)","ナイト (b1)","ビショップ (c1)","クイーン (d1)","キング (e1)"]
]};

GAME_CONTENT.hi = { sets: [
["प्यादा (1)","बिशप (3)","हाथी (5)","वज़ीर (9)"],
["प्यादा (1)","घोड़ा (3)","हाथी (5)","वज़ीर (9)"],
["a-फ़ाइल","b-फ़ाइल","c-फ़ाइल","d-फ़ाइल","e-फ़ाइल","f-फ़ाइल","g-फ़ाइल","h-फ़ाइल"],
["रैंक 1","रैंक 2","रैंक 3","रैंक 4","रैंक 5","रैंक 6","रैंक 7","रैंक 8"],
["वज़ीर (1)","हाथी (2)","प्यादा (8)"],
["राजा (1)","बिशप (2)","प्यादा (8)"],
["हाथी (a1)","घोड़ा (b1)","बिशप (c1)","वज़ीर (d1)","राजा (e1)"]
]};
