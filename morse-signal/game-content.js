// Morse Signal — localized question stems (answers are Morse letters, kept English)
// Entries index-aligned to DATA.questions; null = keep English.
window.GAME_CONTENT = window.GAME_CONTENT || {};

const MORSE_Q = {
es:"la letra?",
pt:"a letra?",
fr:"la lettre?",
de:"der Buchstabe?",
it:"la lettera?",
ar:"الحرف؟",
zh:"哪个字母？",
ja:"の文字は？",
hi:"अक्षर है?"
};

for (const lang of Object.keys(MORSE_Q)) {
  const suffix = MORSE_Q[lang];
  GAME_CONTENT[lang] = { questions: [
    {q:"·− es "+suffix,a:"A",w:["B","E","N"]},
    {q:"· es "+suffix,a:"E",w:["I","S","T"]},
    {q:"··· es "+suffix,a:"S",w:["O","H","I"]},
    {q:"−−− es "+suffix,a:"O",w:["M","T","S"]},
    {q:"−− es "+suffix,a:"M",w:["N","O","G"]},
    {q:"− es "+suffix,a:"T",w:["E","M","N"]},
    {q:"−·−· es "+suffix,a:"C",w:["K","R","X"]},
    {q:"·−· es "+suffix,a:"R",w:["L","A","W"]},
    {q:"−· es "+suffix,a:"N",w:["D","M","K"]},
    {q:"−·· es "+suffix,a:"D",w:["B","G","U"]},
    {q:"···· es "+suffix,a:"H",w:["S","I","V"]},
    {q:"−·− es "+suffix,a:"K",w:["C","X","Q"]},
    {q:"·−−· es "+suffix,a:"P",w:["J","F","G"]},
    {q:"·−− es "+suffix,a:"W",w:["J","P","U"]},
    {q:"−·−− es "+suffix,a:"Y",w:["X","Q","C"]},
    {q:"−··· es "+suffix,a:"B",w:["D","L","V"]},
    {q:"−−· es "+suffix,a:"G",w:["M","O","Z"]},
    {q:"·−−− es "+suffix,a:"J",w:["W","P","G"]}
  ]};
}
