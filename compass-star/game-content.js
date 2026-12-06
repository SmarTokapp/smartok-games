// Compass Star — localized sequence sets (GAME_CONTENT)
// Sets 0-1 are universal direction abbreviations (identical in all languages).
// Sets 2-5 contain translatable geographic/map terms.
// English fallback when a language/set is missing.
window.GAME_CONTENT = window.GAME_CONTENT || {};

const DIR0 = ["N (0°)","NE (45°)","E (90°)","SE (135°)","S (180°)","SW (225°)","W (270°)","NW (315°)"];
const DIR1 = ["N","NNE","NE","ENE","E","ESE","SE","SSE"];

GAME_CONTENT.es = { sets: [
DIR0, DIR1,
["Ecuador (0°)","Trópico de Cáncer (23.5°N)","Círculo Polar Ártico (66.5°N)","Polo Norte (90°N)"],
["Polo Sur (90°S)","Círculo Polar Antártico (66.5°S)","Trópico de Capricornio (23.5°S)","Ecuador (0°)"],
["Mapa callejero","Mapa urbano","Mapa del país","Mapa mundial"],
["Meridiano de Greenwich (0°)","90°E","180° (Línea de cambio de fecha)"]
]};

GAME_CONTENT.pt = { sets: [
DIR0, DIR1,
["Ecuador (0°)","Trópico de Câncer (23.5°N)","Círculo Polar Ártico (66.5°N)","Polo Norte (90°N)"],
["Polo Sul (90°S)","Círculo Polar Antártico (66.5°S)","Trópico de Capricórnio (23.5°S)","Ecuador (0°)"],
["Mapa de ruas","Mapa da cidade","Mapa do país","Mapa-múndi"],
["Meridiano de Greenwich (0°)","90°E","180° (Linha de mudança de data)"]
]};

GAME_CONTENT.fr = { sets: [
DIR0, DIR1,
["Équateur (0°)","Tropique du Cancer (23.5°N)","Cercle arctique (66.5°N)","Pôle Nord (90°N)"],
["Pôle Sud (90°S)","Cercle antarctique (66.5°S)","Tropique du Capricorne (23.5°S)","Équateur (0°)"],
["Plan de rue","Plan de ville","Carte du pays","Carte du monde"],
["Méridien de Greenwich (0°)","90°E","180° (Ligne de changement de date)"]
]};

GAME_CONTENT.de = { sets: [
DIR0, DIR1,
["Äquator (0°)","Wendekreis des Krebses (23.5°N)","Arktischer Polarkreis (66.5°N)","Nordpol (90°N)"],
["Südpol (90°S)","Antarktischer Polarkreis (66.5°S)","Wendekreis des Steinbocks (23.5°S)","Äquator (0°)"],
["Straßenkarte","Stadtplan","Landkarte","Weltkarte"],
["Nullmeridian (0°)","90°O","180° (Datumsgrenze)"]
]};

GAME_CONTENT.it = { sets: [
DIR0, DIR1,
["Equatore (0°)","Tropico del Cancro (23.5°N)","Circolo Polare Artico (66.5°N)","Polo Nord (90°N)"],
["Polo Sud (90°S)","Circolo Polare Antartico (66.5°S)","Tropico del Capricorno (23.5°S)","Equatore (0°)"],
["Mappa stradale","Mappa cittadina","Mappa del paese","Mappa del mondo"],
["Meridiano di Greenwich (0°)","90°E","180° (Linea del cambio di data)"]
]};

GAME_CONTENT.ar = { sets: [
DIR0, DIR1,
["خط الاستواء (0°)","مدار السرطان (23.5°N)","الدائرة القطبية الشمالية (66.5°N)","القطب الشمالي (90°N)"],
["القطب الجنوبي (90°S)","الدائرة القطبية الجنوبية (66.5°S)","مدار الجدي (23.5°S)","خط الاستواء (0°)"],
["خريطة شوارع","خريطة مدينة","خريطة بلد","خريطة العالم"],
["خط جرينتش (0°)","90°E","180° (خط تغيير التاريخ)"]
]};

GAME_CONTENT.zh = { sets: [
DIR0, DIR1,
["赤道 (0°)","北回归线 (23.5°N)","北极圈 (66.5°N)","北极 (90°N)"],
["南极 (90°S)","南极圈 (66.5°S)","南回归线 (23.5°S)","赤道 (0°)"],
["街道地图","城市地图","国家地图","世界地图"],
["本初子午线 (0°)","90°E","180° (国际日期变更线)"]
]};

GAME_CONTENT.ja = { sets: [
DIR0, DIR1,
["赤道 (0°)","北回帰線 (23.5°N)","北極圏 (66.5°N)","北極 (90°N)"],
["南極 (90°S)","南極圏 (66.5°S)","南回帰線 (23.5°S)","赤道 (0°)"],
["街路地図","都市地図","国の地図","世界地図"],
["本初子午線 (0°)","90°E","180° (日付変更線)"]
]};

GAME_CONTENT.hi = { sets: [
DIR0, DIR1,
["भूमध्य रेखा (0°)","कर्क रेखा (23.5°N)","आर्कटिक वृत्त (66.5°N)","उत्तर ध्रुव (90°N)"],
["दक्षिण ध्रुव (90°S)","अंटार्कटिक वृत्त (66.5°S)","मकर रेखा (23.5°S)","भूमध्य रेखा (0°)"],
["सड़क मानचित्र","शहर मानचित्र","देश मानचित्र","विश्व मानचित्र"],
["प्रधान याम्योत्तर (0°)","90°E","180° (अंतर्राष्ट्रीय तिथि रेखा)"]
]};
