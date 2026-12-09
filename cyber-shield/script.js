// Cyber Shield — SmarTokGames
function t(k){ return gameI18n.t(k); }
const $ = (id) => document.getElementById(id);
const MUTE_KEY = 'cyber-shield_muted', HI_KEY = 'cyber-shield_hi';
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
  await gameI18n.init('cyber-shield');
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

const DATA = {"questions":[{"q":"HTTPS encrypts data using?","a":"TLS/SSL","wrong":["FTP","SMTP","Telnet"]},{"q":"A strong password should?","a":"Mix characters & length","wrong":["Be your birthday","Be \"password123\"","Be shared"]},{"q":"Phishing is?","a":"Fake messages stealing data","wrong":["A firewall","A virus scan","Encryption"]},{"q":"Two-factor authentication adds?","a":"A second verification step","wrong":["A second password only","More speed","Extra ads"]},{"q":"A firewall does what?","a":"Filters network traffic","wrong":["Cools the CPU","Speeds up Wi-Fi","Stores files"]},{"q":"Ransomware does what?","a":"Encrypts files for payment","wrong":["Speeds up your PC","Backs up data","Blocks ads"]},{"q":"Public Wi-Fi is safest with?","a":"A VPN","wrong":["No password","Open tabs","Bluetooth on"]},{"q":"A \"zero-day\" is?","a":"An unknown unpatched flaw","wrong":["A holiday","Old software","A backup"]},{"q":"Social engineering exploits?","a":"Human trust","wrong":["Hardware faults","Weather","Speed limits"]},{"q":"Malware is short for?","a":"Malicious software","wrong":["Manual software","Mail software","Maximum software"]},{"q":"Encryption turns data into?","a":"Unreadable ciphertext","wrong":["Images","Sound","Faster data"]},{"q":"A software patch fixes?","a":"Security vulnerabilities","wrong":["Screen size","Battery life","Speakers"]},{"q":"Suspicious links should be?","a":"Avoided & reported","wrong":["Clicked fast","Shared","Bookmarked"]},{"q":"End-to-end encryption means?","a":"Only sender & receiver can read","wrong":["Anyone can read","Your ISP can read","Public access"]},{"q":"A botnet is a network of?","a":"Infected devices","wrong":["Servers only","Routers","Cables"]},{"q":"Strong passwords are best stored in?","a":"A password manager","wrong":["Sticky notes","Email drafts","Text messages"]}]};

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
