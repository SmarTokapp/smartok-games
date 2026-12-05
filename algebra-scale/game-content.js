// Algebra Scale — localized question content (GAME_CONTENT)
// Math equations are language-neutral; only questions containing
// English prose get per-language overrides. Sparse arrays: a null
// entry falls back to the English DATA.questions item at that index.
// Connected to games-i18n.js via GamesI18n.lang() (?lang= / SET_LANG).
window.GAME_CONTENT = {
  es: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"La razón 2:4 equivale a?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  pt: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"A razão 2:4 equivale a?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  fr: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"Le ratio 2:4 équivaut à ?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  de: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"Das Verhältnis 2:4 entspricht?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  it: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"Il rapporto 2:4 equivale a?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  zh: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"比例 2:4 等于什么?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  ja: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"比 2:4 と同じなのは?", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  ar: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"النسبة 2:4 تساوي؟", a:"1:2", wrong:["2:1","1:4","4:2"]}] },
  hi: { questions: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,
    {q:"अनुपात 2:4 किसके बराबर है?", a:"1:2", wrong:["2:1","1:4","4:2"]}] }
};
