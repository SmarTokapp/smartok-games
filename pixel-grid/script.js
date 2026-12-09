// Pixel Grid — SmarTokGames
function t(k){ return gameI18n.t(k); }
const $ = (id) => document.getElementById(id);
const MUTE_KEY = 'pixel-grid_muted', HI_KEY = 'pixel-grid_hi';
let isMuted = localStorage.getItem(MUTE_KEY) === 'true';
let bgm = null, bgmStarted = false, audioCtx = null;
let score = 0, lives = 3, hi = parseInt(localStorage.getItem(HI_KEY)) || 0;
let playing = false, newRec = false;

function ac(){ if(!audioCtx){ try{ audioCtx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(audioCtx && audioCtx.state==='suspended') audioCtx.resume().catch(()=>{}); return audioCtx; }
function tone(f,d,type,v,when){ if(isMuted) return; const c=ac(); if(!c) return; try{ const o=c.createOscillator(),g=c.createGain(); o.type=type||'sine'; o.frequency.value=f; g.gain.value=v||0.15; o.connect(g); g.connect(c.destination); const t0=c.currentTime+(when||0); o.start(t0); g.gain.exponentialRampToValueAtTime(0.001,t0+(d||0.15)); o.stop(t0+(d||0.15)); }catch(e){} }
const sfxTap = () => tone(600,0.08,'sine',0.12);
const sfxOk  = () => { tone(660,0.1); tone(880,0.15,'sine',0.15,0.08); window.EduAudio?.playCorrect(); };
const sfxBad = () => { tone(140,0.25,'sawtooth',0.2); window.EduAudio?.playWrong(); };
const sfxOver= () => { tone(300,0.15,'sawtooth',0.2); tone(180,0.3,'sawtooth',0.2,0.15); tone(90,0.4,'sawtooth',0.2,0.3); };
const sfxWin = () => { tone(523,0.1); tone(659,0.1,'sine',0.15,0.1); tone(784,0.2,'sine',0.15,0.2); window.EduAudio?.playWin(); };

function startBgm(){ if(bgmStarted) return; bgmStarted = true; bgm = new Audio('bgm.mp3'); bgm.loop = true; bgm.volume = 0.3; if(!isMuted) bgm.play().catch(()=>{}); }
function toggleMute(){ isMuted = !isMuted; localStorage.setItem(MUTE_KEY, String(isMuted)); document.querySelectorAll('.audio-btn').forEach(b=>b.textContent = isMuted ? '🔇' : '🔊'); if(bgm){ if(isMuted) bgm.pause(); else bgm.play().catch(()=>{}); } }
function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); $(id).classList.add('active'); }
function renderHud(){ $('scoreVal').textContent = score; $('livesVal').textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0,3-lives)); }
function addScore(n){ score += n; if(score > hi){ hi = score; newRec = true; localStorage.setItem(HI_KEY, String(hi)); } renderHud(); }
function loseLife(){ if(lives <= 0) return; lives--; renderHud(); sfxBad(); if(lives <= 0) setTimeout(endGame, 600); }
function endGame(){ playing = false; $('finalScore').textContent = score; $('bestScore').textContent = hi; $('newBest').style.display = newRec ? 'block' : 'none'; sfxOver(); show('overScreen'); }
function goMenu(){ playing = false; if(bgm) bgm.pause(); bgmStarted = false; $('hiStart').textContent = hi; show('startScreen'); }

document.addEventListener('DOMContentLoaded', async () => {
  await gameI18n.init('pixel-grid');
  $('hiStart').textContent = hi;
  document.querySelectorAll('.audio-btn').forEach(b => {
    b.textContent = isMuted ? '🔇' : '🔊';
    b.addEventListener('pointerdown', e => { e.preventDefault(); toggleMute(); });
  });
  $('startBtn').addEventListener('pointerdown', e => { e.preventDefault(); startGame(); });
  $('againBtn').addEventListener('pointerdown', e => { e.preventDefault(); startGame(); });
  $('menuBtn').addEventListener('pointerdown', e => { e.preventDefault(); goMenu(); });
  $('backBtn').addEventListener('pointerdown', e => { e.preventDefault(); goMenu(); });
});
let level = 1, seq = [], expect = 0, cur = null, lock = false, qcount = 0, selEl = null, left = 0, first = null, lockB = false, strikes = 0, found = 0, idx = 0, accepting = false, timer = null, got = 0, need = 0;
const QTIME = 5000;

const DATA = {"questions":[{"q":"RGB stands for?","a":"Red Green Blue","wrong":["Red Gray Black","Real Graphic Base","Raster Grid Block"]},{"q":"Hex code for pure white?","a":"#FFFFFF","wrong":["#000000","#FF0000","#00FF00"]},{"q":"Hex code for pure black?","a":"#000000","wrong":["#FFFFFF","#111111","#0F0F0F"]},{"q":"Hex code for pure red?","a":"#FF0000","wrong":["#00FF00","#0000FF","#FFFF00"]},{"q":"A pixel is?","a":"The smallest image unit","wrong":["A color model","A file type","A printer"]},{"q":"1080p resolution is?","a":"1920×1080","wrong":["1280×720","3840×2160","640×480"]},{"q":"4K UHD resolution is?","a":"3840×2160","wrong":["1920×1080","2560×1440","1280×720"]},{"q":"CMYK is used for?","a":"Printing","wrong":["Screens","Video","Audio"]},{"q":"JPEG is best for?","a":"Photos","wrong":["Logos","Text","Transparency"]},{"q":"PNG supports?","a":"Transparency","wrong":["Video","Sound","3D"]},{"q":"GIF is famous for?","a":"Short animations","wrong":["3D models","Raw photos","Vectors"]},{"q":"Vector graphics scale?","a":"Without quality loss","wrong":["With pixelation","Only smaller","Only larger"]},{"q":"Aspect ratio 16:9 is?","a":"Widescreen","wrong":["Square","Portrait","Ultra-cinema"]},{"q":"The alpha channel controls?","a":"Transparency","wrong":["Brightness","Contrast","Sharpness"]},{"q":"Rule of thirds splits a frame into?","a":"9 parts","wrong":["4 parts","16 parts","2 parts"]},{"q":"Complementary colors sit?","a":"Opposite on the wheel","wrong":["Side by side","Inside the wheel","Only in shadows"]}]};

function activeQuestions() {
  const lang = (window.GamesI18n && GamesI18n.lang) ? GamesI18n.lang() : 'en';
  const bank = (window.GAME_CONTENT && GAME_CONTENT[lang] && GAME_CONTENT[lang].questions) || null;
  return DATA.questions.map((q, i) => {
    const l = bank && bank[i];
    return (l && l.q) ? { q: l.q, a: l.a || q.a, wrong: l.w || q.wrong } : q;
  });
}

function nextRound(){
  lock = false;
  const pool = activeQuestions();
  cur = pool[Math.floor(Math.random()*pool.length)];
  const opts = [cur.a, ...cur.wrong].sort(() => Math.random() - 0.5);
  $('qText').textContent = cur.q;
  const b = $('board'); b.innerHTML = '';
  opts.forEach(o => {
    const el = document.createElement('button');
    el.className = 'tile opt'; el.textContent = o;
    el.addEventListener('pointerdown', e => { e.preventDefault(); onPick(el, o); });
    b.appendChild(el);
  });
}
function onPick(el, o){
  if(!playing || lock) return; lock = true;
  if(o === cur.a){
    el.classList.add('good'); sfxOk(); addScore(10 + level*2); qcount++; level = 1 + Math.floor(qcount/5);
    setTimeout(() => { if(playing) nextRound(); }, 600);
  } else {
    el.classList.add('bad'); sfxBad();
    [...$('board').children].forEach(c => { if(c.textContent === cur.a) c.classList.add('good'); });
    setTimeout(() => { if(playing && lives > 0) nextRound(); }, 700);
    loseLife();
  }
}
function startGame(){ score = 0; lives = 3; newRec = false; level = 1; seq = []; playing = true; renderHud(); startBgm(); show('gameScreen'); if(typeof buildPads === 'function') buildPads(); nextRound(); }
