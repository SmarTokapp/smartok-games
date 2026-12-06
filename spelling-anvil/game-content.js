// Spelling Anvil — localized questions (GAME_CONTENT)
// First 12: correct English spellings stay English in every language (only stem translated).
// Last 6: prefix/suffix/root meanings translated.
window.GAME_CONTENT = window.GAME_CONTENT || {};

const SPELL_Q = (q)=>({q});
const SPELL_LAST = (q,a,w)=>({q,a,w});

const es = ["¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?","¿Cómo se escribe correctamente?",
SPELL_LAST("¿Qué significa el prefijo «pre-»?","Antes",["Después","Contra","Encima"]),
SPELL_LAST("¿Qué significa el sufijo «-less»?","Sin",["Lleno de","Más","Otra vez"]),
SPELL_LAST("¿Qué significa la raíz «bio»?","Vida",["Tierra","Agua","Tiempo"]),
SPELL_LAST("¿Qué significa la raíz «geo»?","Tierra",["Vida","Lejos","Luz"]),
SPELL_LAST("¿Qué significa la raíz «tele»?","Lejos",["Cerca","Sonido","Escribir"]),
SPELL_LAST("¿Qué significa el sufijo «-ology»?","Estudio de",["Miedo a","Sin","Lleno de"])
];
GAME_CONTENT.es = { questions: es.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const pt = ["Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?","Qual a ortografia correta?",
SPELL_LAST("O que significa o prefixo «pre-»?","Antes",["Depois","Contra","Acima"]),
SPELL_LAST("O que significa o sufixo «-less»?","Sem",["Cheio de","Mais","De novo"]),
SPELL_LAST("O que significa a raiz «bio»?","Vida",["Terra","Água","Tempo"]),
SPELL_LAST("O que significa a raiz «geo»?","Terra",["Vida","Longe","Luz"]),
SPELL_LAST("O que significa a raiz «tele»?","Longe",["Perto","Som","Escrever"]),
SPELL_LAST("O que significa o sufixo «-ology»?","Estudo de",["Medo de","Sem","Cheio de"])
];
GAME_CONTENT.pt = { questions: pt.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const fr = ["Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?","Quelle est la bonne orthographe?",
SPELL_LAST("Que signifie le préfixe «pre-»?","Avant",["Après","Contre","Au-dessus"]),
SPELL_LAST("Que signifie le suffixe «-less»?","Sans",["Plein de","Plus","Encore"]),
SPELL_LAST("Que signifie la racine «bio»?","Vie",["Terre","Eau","Temps"]),
SPELL_LAST("Que signifie la racine «geo»?","Terre",["Vie","Loin","Lumière"]),
SPELL_LAST("Que signifie la racine «tele»?","Loin",["Près","Son","Écrire"]),
SPELL_LAST("Que signifie le suffixe «-ology»?","Étude de",["Peur de","Sans","Plein de"])
];
GAME_CONTENT.fr = { questions: fr.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const de = ["Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?","Wie wird es richtig geschrieben?",
SPELL_LAST("Was bedeutet das Präfix «pre-»?","Vor",["Nach","Gegen","Über"]),
SPELL_LAST("Was bedeutet das Suffix «-less»?","Ohne",["Voll von","Mehr","Wieder"]),
SPELL_LAST("Was bedeutet der Stamm «bio»?","Leben",["Erde","Wasser","Zeit"]),
SPELL_LAST("Was bedeutet der Stamm «geo»?","Erde",["Leben","Weit","Licht"]),
SPELL_LAST("Was bedeutet der Stamm «tele»?","Weit",["Nah","Klang","Schreiben"]),
SPELL_LAST("Was bedeutet das Suffix «-ology»?","Studium von",["Angst vor","Ohne","Voll von"])
];
GAME_CONTENT.de = { questions: de.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const it = ["Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?","Qual è l'ortografia corretta?",
SPELL_LAST("Cosa significa il prefisso «pre-»?","Prima",["Dopo","Contro","Sopra"]),
SPELL_LAST("Cosa significa il suffisso «-less»?","Senza",["Pieno di","Più","Di nuovo"]),
SPELL_LAST("Cosa significa la radice «bio»?","Vita",["Terra","Acqua","Tempo"]),
SPELL_LAST("Cosa significa la radice «geo»?","Terra",["Vita","Lontano","Luce"]),
SPELL_LAST("Cosa significa la radice «tele»?","Lontano",["Vicino","Suono","Scrivere"]),
SPELL_LAST("Cosa significa il suffisso «-ology»?","Studio di",["Paura di","Senza","Pieno di"])
];
GAME_CONTENT.it = { questions: it.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const zh = ["正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？","正确的拼写是？",
SPELL_LAST("前缀「pre-」是什么意思？","前",["后","反对","上"]),
SPELL_LAST("后缀「-less」是什么意思？","无",["充满","更多","再次"]),
SPELL_LAST("词根「bio」是什么意思？","生命",["地球","水","时间"]),
SPELL_LAST("词根「geo」是什么意思？","地球",["生命","远","光"]),
SPELL_LAST("词根「tele」是什么意思？","远",["近","声音","写"]),
SPELL_LAST("后缀「-ology」是什么意思？","……的研究",["对……的恐惧","无","充满"])
];
GAME_CONTENT.zh = { questions: zh.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const ja = ["正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？","正しい綴りは？",
SPELL_LAST("接頭辞「pre-」の意味は？","前",["後","反対","上"]),
SPELL_LAST("接尾辞「-less」の意味は？","〜なし",["〜でいっぱい","より多い","再び"]),
SPELL_LAST("語根「bio」の意味は？","生命",["地球","水","時間"]),
SPELL_LAST("語根「geo」の意味は？","地球",["生命","遠い","光"]),
SPELL_LAST("語根「tele」の意味は？","遠い",["近い","音","書く"]),
SPELL_LAST("接尾辞「-ology」の意味は？","〜学",["〜への恐怖","なし","〜でいっぱい"])
];
GAME_CONTENT.ja = { questions: ja.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const ar = ["ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟","ما الإملاء الصحيح؟",
SPELL_LAST("ماذا يعني البادئة «pre-»؟","قبل",["بعد","ضد","فوق"]),
SPELL_LAST("ماذا تعني اللاحقة «-less»؟","بدون",["مليء بـ","أكثر","مرة أخرى"]),
SPELL_LAST("ماذا تعني الجذر «bio»؟","حياة",["أرض","ماء","وقت"]),
SPELL_LAST("ماذا تعني الجذر «geo»؟","أرض",["حياة","بعيد","ضوء"]),
SPELL_LAST("ماذا تعني الجذر «tele»؟","بعيد",["قريب","صوت","كتابة"]),
SPELL_LAST("ماذا تعني اللاحقة «-ology»؟","دراسة",["خوف من","بدون","مليء بـ"])
];
GAME_CONTENT.ar = { questions: ar.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };

const hi = ["सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?","सही वर्तनी क्या है?",
SPELL_LAST("उपसर्ग «pre-» का अर्थ?","पहले",["बाद","विरुद्ध","ऊपर"]),
SPELL_LAST("प्रत्यय «-less» का अर्थ?","बिना",["से भरा","अधिक","फिर से"]),
SPELL_LAST("मूल «bio» का अर्थ?","जीवन",["पृथ्वी","पानी","समय"]),
SPELL_LAST("मूल «geo» का अर्थ?","पृथ्वी",["जीवन","दूर","प्रकाश"]),
SPELL_LAST("मूल «tele» का अर्थ?","दूर",["पास","ध्वनि","लिखना"]),
SPELL_LAST("प्रत्यय «-ology» का अर्थ?","का अध्ययन",["से डर","बिना","से भरा"])
];
GAME_CONTENT.hi = { questions: hi.map((x,i)=>i<12?{q:x}:{q:x.q,a:x.a,w:x.w}) };
