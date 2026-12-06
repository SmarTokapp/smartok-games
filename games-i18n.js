// games-i18n.js — Global UI string dictionary for all SmarTok arcade games.
//
// Responsibilities (Phase 0):
//  - Detect the active language: ?lang=xx URL param → navigator.language → 'en'.
//  - React to postMessage({ type: 'SET_LANG', lang }) from the host app/web.
//  - Expose window.GamesI18n.t(key) for JS/Canvas-driven UI strings.
//  - Auto-translate DOM nodes marked with data-gi18n="key" (distinct from the
//    per-game data-i18n attributes handled by i18n-loader.js).
//
// Per-game word banks, questions and trivia dictionaries are NOT handled
// here — those live in ../locales/<lang>.json via i18n-loader.js.

(function () {
    'use strict';

    var SUPPORTED = ['en', 'es', 'zh', 'fr', 'de', 'pt', 'it', 'ja', 'ar', 'hi'];
    var DEFAULT_LANG = 'en';

    // Common UI strings shared by every game. Keep keys lowercase-camelCase.
    var STRINGS = {
        en: {
            score: 'SCORE', round: 'ROUND', level: 'LEVEL', clear: 'CLEAR',
            submit: 'SUBMIT', skip: 'SKIP', seconds: 'SECONDS', timeLeft: 'TIME LEFT',
            correct: 'CORRECT!', incorrect: 'INCORRECT!', answer: 'ANSWER',
            chooseLetter: 'CHOOSE A LETTER', playAgain: 'PLAY AGAIN',
            gameOver: 'GAME OVER', start: 'START', pause: 'PAUSE', resume: 'RESUME',
            quit: 'QUIT', home: 'HOME', next: 'NEXT', back: 'BACK',
            loading: 'LOADING...', tryAgain: 'TRY AGAIN', wellDone: 'WELL DONE!',
            streak: 'STREAK', combo: 'COMBO', lives: 'LIVES', moves: 'MOVES',
            time: 'TIME', points: 'POINTS', best: 'BEST', newBest: 'NEW BEST!',
            youWin: 'YOU WIN!', youLose: 'YOU LOSE', draw: 'DRAW',
            tapToStart: 'TAP TO START', swipeToContinue: 'SWIPE TO CONTINUE',
            category: 'CATEGORY', difficulty: 'DIFFICULTY', easy: 'EASY',
            medium: 'MEDIUM', hard: 'HARD', hint: 'HINT', hints: 'HINTS',
            soundOn: 'SOUND ON', soundOff: 'SOUND OFF'
        },
        es: {
            score: 'PUNTOS', round: 'RONDA', level: 'NIVEL', clear: 'LIMPIAR',
            submit: 'ENVIAR', skip: 'SALTAR', seconds: 'SEGUNDOS', timeLeft: 'TIEMPO',
            correct: '¡CORRECTO!', incorrect: 'INCORRECTO', answer: 'RESPUESTA',
            chooseLetter: 'ELIGE UNA LETRA', playAgain: 'JUGAR DE NUEVO',
            gameOver: 'FIN DEL JUEGO', start: 'INICIAR', pause: 'PAUSA', resume: 'CONTINUAR',
            quit: 'SALIR', home: 'INICIO', next: 'SIGUIENTE', back: 'ATRÁS',
            loading: 'CARGANDO...', tryAgain: 'INTENTAR DE NUEVO', wellDone: '¡MUY BIEN!',
            streak: 'RACHA', combo: 'COMBO', lives: 'VIDAS', moves: 'MOVIMIENTOS',
            time: 'TIEMPO', points: 'PUNTOS', best: 'MEJOR', newBest: '¡NUEVO RÉCORD!',
            youWin: '¡GANASTE!', youLose: 'PIERDES', draw: 'EMPATE',
            tapToStart: 'TOCA PARA EMPEZAR', swipeToContinue: 'DESLIZA PARA CONTINUAR',
            category: 'CATEGORÍA', difficulty: 'DIFICULTAD', easy: 'FÁCIL',
            medium: 'MEDIO', hard: 'DIFÍCIL', hint: 'PISTA', hints: 'PISTAS',
            soundOn: 'SONIDO ACTIVADO', soundOff: 'SONIDO DESACTIVADO'
        },
        pt: {
            score: 'PONTOS', round: 'RODADA', level: 'NÍVEL', clear: 'LIMPAR',
            submit: 'ENVIAR', skip: 'PULAR', seconds: 'SEGUNDOS', timeLeft: 'TEMPO',
            correct: 'CORRETO!', incorrect: 'INCORRETO', answer: 'RESPOSTA',
            chooseLetter: 'ESCOLHA UMA LETRA', playAgain: 'JOGAR DE NOVO',
            gameOver: 'FIM DE JOGO', start: 'INICIAR', pause: 'PAUSAR', resume: 'CONTINUAR',
            quit: 'SAIR', home: 'INÍCIO', next: 'PRÓXIMO', back: 'VOLTAR',
            loading: 'CARREGANDO...', tryAgain: 'TENTAR DE NOVO', wellDone: 'MUITO BEM!',
            streak: 'SEQUÊNCIA', combo: 'COMBO', lives: 'VIDAS', moves: 'JOGADAS',
            time: 'TEMPO', points: 'PONTOS', best: 'MELHOR', newBest: 'NOVO RECORDE!',
            youWin: 'VOCÊ VENCEU!', youLose: 'VOCÊ PERDEU', draw: 'EMPATE',
            tapToStart: 'TOQUE PARA COMEÇAR', swipeToContinue: 'DESLIZE PARA CONTINUAR',
            category: 'CATEGORIA', difficulty: 'DIFICULDADE', easy: 'FÁCIL',
            medium: 'MÉDIO', hard: 'DIFÍCIL', hint: 'DICA', hints: 'DICAS',
            soundOn: 'SOM LIGADO', soundOff: 'SOM DESLIGADO'
        },
        fr: {
            score: 'SCORE', round: 'MANCHÉ', level: 'NIVEAU', clear: 'EFFACER',
            submit: 'VALIDER', skip: 'PASSER', seconds: 'SECONDES', timeLeft: 'TEMPS',
            correct: 'CORRECT !', incorrect: 'INCORRECT', answer: 'RÉPONSE',
            chooseLetter: 'CHOISISSEZ UNE LETTRE', playAgain: 'REJOUER',
            gameOver: 'PARTIE TERMINÉE', start: 'DÉMARRER', pause: 'PAUSE', resume: 'REPRENDRE',
            quit: 'QUITTER', home: 'ACCUEIL', next: 'SUIVANT', back: 'RETOUR',
            loading: 'CHARGEMENT...', tryAgain: 'RÉESSAYER', wellDone: 'BRAVO !',
            streak: 'SÉRIE', combo: 'COMBO', lives: 'VIES', moves: 'COUPS',
            time: 'TEMPS', points: 'POINTS', best: 'MEILLEUR', newBest: 'NOUVEAU RECORD !',
            youWin: 'VOUS GAGNEZ !', youLose: 'VOUS PERDEZ', draw: 'ÉGALITÉ',
            tapToStart: 'TOUCHEZ POUR COMMENCER', swipeToContinue: 'GLISSEZ POUR CONTINUER',
            category: 'CATÉGORIE', difficulty: 'DIFFICULTÉ', easy: 'FACILE',
            medium: 'MOYEN', hard: 'DIFFICILE', hint: 'INDICE', hints: 'INDICES',
            soundOn: 'SON ACTIVÉ', soundOff: 'SON DÉSACTIVÉ'
        },
        de: {
            score: 'PUNKTE', round: 'RUNDE', level: 'LEVEL', clear: 'LEEREN',
            submit: 'ABSENDEN', skip: 'ÜBERSPRINGEN', seconds: 'SEKUNDEN', timeLeft: 'ZEIT',
            correct: 'RICHTIG!', incorrect: 'FALSCH', answer: 'ANTWORT',
            chooseLetter: 'BUCHSTABE WÄHLEN', playAgain: 'NOCHMAL SPIELEN',
            gameOver: 'SPIEL VORBEI', start: 'START', pause: 'PAUSE', resume: 'FORTSETZEN',
            quit: 'BEENDEN', home: 'STARTSEITE', next: 'WEITER', back: 'ZURÜCK',
            loading: 'LADEN...', tryAgain: 'ERNEUT VERSUCHEN', wellDone: 'GUT GEMACHT!',
            streak: 'SERIE', combo: 'COMBO', lives: 'LEBEN', moves: 'ZÜGE',
            time: 'ZEIT', points: 'PUNKTE', best: 'BESTE', newBest: 'NEUER REKORD!',
            youWin: 'DU GEWINNST!', youLose: 'DU VERLIERST', draw: 'UNENTSCHIEDEN',
            tapToStart: 'ZUM STARTEN TIPPEN', swipeToContinue: 'WISCHEN ZUM FORTFAHREN',
            category: 'KATEGORIE', difficulty: 'SCHWIERIGKEIT', easy: 'LEICHT',
            medium: 'MITTEL', hard: 'SCHWER', hint: 'HINWEIS', hints: 'HINWEISE',
            soundOn: 'TON AN', soundOff: 'TON AUS'
        },
        it: {
            score: 'PUNTI', round: 'ROUND', level: 'LIVELLO', clear: 'SVUOTA',
            submit: 'INVIA', skip: 'SALTA', seconds: 'SECONDI', timeLeft: 'TEMPO',
            correct: 'CORRETTO!', incorrect: 'SBAGLIATO', answer: 'RISPOSTA',
            chooseLetter: 'SCEGLI UNA LETTERA', playAgain: 'GIOCA ANCORA',
            gameOver: 'FINE PARTITA', start: 'INIZIA', pause: 'PAUSA', resume: 'RIPRENDI',
            quit: 'ESCI', home: 'HOME', next: 'AVANTI', back: 'INDIETRO',
            loading: 'CARICAMENTO...', tryAgain: 'RIPROVA', wellDone: 'OTTIMO!',
            streak: 'SERIE', combo: 'COMBO', lives: 'VITE', moves: 'MOSSE',
            time: 'TEMPO', points: 'PUNTI', best: 'MIGLIORE', newBest: 'NUOVO RECORD!',
            youWin: 'HAI VINTO!', youLose: 'HAI PERSO', draw: 'PAREGGIO',
            tapToStart: 'TOCCA PER INIZIARE', swipeToContinue: 'SCORRI PER CONTINUARE',
            category: 'CATEGORIA', difficulty: 'DIFFICOLTÀ', easy: 'FACILE',
            medium: 'MEDIO', hard: 'DIFFICILE', hint: 'SUGGERIMENTO', hints: 'SUGGERIMENTI',
            soundOn: 'AUDIO ATTIVO', soundOff: 'AUDIO DISATTIVO'
        },
        ar: {
            score: 'النقاط', round: 'الجولة', level: 'المستوى', clear: 'مسح',
            submit: 'إرسال', skip: 'تخطي', seconds: 'ثوانٍ', timeLeft: 'الوقت المتبقي',
            correct: 'صحيح!', incorrect: 'خطأ', answer: 'الإجابة',
            chooseLetter: 'اختر حرفًا', playAgain: 'العب مجددًا',
            gameOver: 'انتهت اللعبة', start: 'ابدأ', pause: 'إيقاف مؤقت', resume: 'استئناف',
            quit: 'خروج', home: 'الرئيسية', next: 'التالي', back: 'رجوع',
            loading: 'جارٍ التحميل...', tryAgain: 'حاول مجددًا', wellDone: 'أحسنت!',
            streak: 'سلسلة', combo: 'كومبو', lives: 'أرواح', moves: 'حركات',
            time: 'الوقت', points: 'نقاط', best: 'الأفضل', newBest: 'رقم قياسي جديد!',
            youWin: 'لقد فزت!', youLose: 'لقد خسرت', draw: 'تعادل',
            tapToStart: 'اضغط للبدء', swipeToContinue: 'اسحب للمتابعة',
            category: 'الفئة', difficulty: 'الصعوبة', easy: 'سهل',
            medium: 'متوسط', hard: 'صعب', hint: 'تلميح', hints: 'تلميحات',
            soundOn: 'الصوت مفعّل', soundOff: 'الصوت معطّل'
        },
        zh: {
            score: '得分', round: '回合', level: '关卡', clear: '清除',
            submit: '提交', skip: '跳过', seconds: '秒', timeLeft: '剩余时间',
            correct: '正确！', incorrect: '错误', answer: '答案',
            chooseLetter: '选择一个字母', playAgain: '再玩一次',
            gameOver: '游戏结束', start: '开始', pause: '暂停', resume: '继续',
            quit: '退出', home: '主页', next: '下一个', back: '返回',
            loading: '加载中...', tryAgain: '再试一次', wellDone: '做得好！',
            streak: '连胜', combo: '连击', lives: '生命', moves: '步数',
            time: '时间', points: '分数', best: '最佳', newBest: '新纪录！',
            youWin: '你赢了！', youLose: '你输了', draw: '平局',
            tapToStart: '点击开始', swipeToContinue: '滑动继续',
            category: '类别', difficulty: '难度', easy: '简单',
            medium: '中等', hard: '困难', hint: '提示', hints: '提示',
            soundOn: '声音开', soundOff: '声音关'
        },
        ja: {
            score: 'スコア', round: 'ラウンド', level: 'レベル', clear: 'クリア',
            submit: '送信', skip: 'スキップ', seconds: '秒', timeLeft: '残り時間',
            correct: '正解！', incorrect: '不正解', answer: '答え',
            chooseLetter: '文字を選んでください', playAgain: 'もう一度プレイ',
            gameOver: 'ゲームオーバー', start: 'スタート', pause: 'ポーズ', resume: '再開',
            quit: '終了', home: 'ホーム', next: '次へ', back: '戻る',
            loading: '読み込み中...', tryAgain: 'もう一度', wellDone: 'よくできました！',
            streak: '連勝', combo: 'コンボ', lives: '残機', moves: '手数',
            time: '時間', points: 'ポイント', best: 'ベスト', newBest: '新記録！',
            youWin: '勝利！', youLose: '敗北', draw: '引き分け',
            tapToStart: 'タップして開始', swipeToContinue: 'スワイプして続ける',
            category: 'カテゴリ', difficulty: '難易度', easy: 'かんたん',
            medium: 'ふつう', hard: 'むずかしい', hint: 'ヒント', hints: 'ヒント',
            soundOn: 'サウンドON', soundOff: 'サウンドOFF'
        },
        hi: {
            score: 'स्कोर', round: 'राउंड', level: 'लेवल', clear: 'साफ़',
            submit: 'जमा करें', skip: 'छोड़ें', seconds: 'सेकंड', timeLeft: 'शेष समय',
            correct: 'सही!', incorrect: 'गलत', answer: 'उत्तर',
            chooseLetter: 'एक अक्षर चुनें', playAgain: 'फिर खेलें',
            gameOver: 'गेम ओवर', start: 'शुरू', pause: 'रोकें', resume: 'जारी रखें',
            quit: 'बाहर निकलें', home: 'होम', next: 'अगला', back: 'वापस',
            loading: 'लोड हो रहा है...', tryAgain: 'फिर कोशिश करें', wellDone: 'शाबाश!',
            streak: 'लगातार', combo: 'कॉम्बो', lives: 'जीवन', moves: 'चालें',
            time: 'समय', points: 'अंक', best: 'सर्वश्रेष्ठ', newBest: 'नया रिकॉर्ड!',
            youWin: 'आप जीत गए!', youLose: 'आप हार गए', draw: 'बराबर',
            tapToStart: 'शुरू करने के लिए टैप करें', swipeToContinue: 'जारी रखने के लिए स्वाइप करें',
            category: 'श्रेणी', difficulty: 'कठिनाई', easy: 'आसान',
            medium: 'मध्यम', hard: 'कठिन', hint: 'संकेत', hints: 'संकेत',
            soundOn: 'ध्वनि चालू', soundOff: 'ध्वनि बंद'
        }
    };

    function detectLang() {
        try {
            var params = new URLSearchParams(window.location.search);
            var urlLang = (params.get('lang') || '').toLowerCase().split('-')[0];
            if (SUPPORTED.indexOf(urlLang) !== -1) return urlLang;

            var navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase().split('-')[0];
            if (SUPPORTED.indexOf(navLang) !== -1) return navLang;
        } catch (e) { /* fall through to default */ }
        return DEFAULT_LANG;
    }

    var currentLang = detectLang();
    var dict = STRINGS[currentLang] || STRINGS[DEFAULT_LANG];

    function applyDom() {
        var nodes = document.querySelectorAll('[data-gi18n]');
        for (var i = 0; i < nodes.length; i++) {
            var key = nodes[i].getAttribute('data-gi18n');
            if (dict[key]) nodes[i].textContent = dict[key];
        }
    }

    function setLang(lang) {
        var normalized = (lang || '').toLowerCase().split('-')[0];
        if (SUPPORTED.indexOf(normalized) === -1) return;
        currentLang = normalized;
        dict = STRINGS[currentLang];
        try { document.documentElement.setAttribute('lang', currentLang); } catch (e) {}
        applyDom();
    }

    window.addEventListener('message', function (event) {
        try {
            var data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
            if (data && data.type === 'SET_LANG' && data.lang) setLang(data.lang);
        } catch (e) { /* ignore malformed messages */ }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyDom);
    } else {
        applyDom();
    }

    // The gameplay-state bridge is shared with i18n-loader.js — whichever
    // script a game loads first installs it; the guard prevents a
    // duplicate detector (and duplicate postMessage traffic).
    if (!window.__SMARTOK_GAMEPLAY_BRIDGE__) {
        window.__SMARTOK_GAMEPLAY_BRIDGE__ = true;
        // ── Gameplay state bridge ─────────────────────────────────────────────
        // Reports whether the player is on the title/menu screen
        // (inGameplay: false) or inside an active round/minigame
        // (inGameplay: true) to the host container — window.parent for web
        // iframes and window.ReactNativeWebView for the native app. The signal
        // is deduplicated: it only posts when the detected state changes.
        //
        // Detection relies on the shared DOM conventions used across the game
        // catalog: explicit screen containers (#startScreen/#gameScreen and the
        // kebab-case variants) take priority, then in-game chrome (back/exit/
        // home buttons), then a visible start/play button. End-of-round screens
        // (game over, level complete) intentionally still count as gameplay —
        // the player has not returned to the menu yet.
        var GAME_STATE_MENU_SELECTORS = [
            '#startScreen', '#start-screen', '#menuScreen', '#menu-screen',
            '#homeScreen', '#home-screen', '#titleScreen', '#title-screen',
            '#levelSelectScreen', '#gameSelectScreen'
        ];
        var GAME_STATE_PLAY_SELECTORS = [
            '#gameScreen', '#game-screen', '#playScreen', '#play-screen',
            '#gameplayScreen', '#gameplay-screen', '#roundScreen'
        ];
        var GAME_STATE_CHROME_SELECTORS = [
            '#backBtn', '#back-btn', '.back-btn', '.back-arrow-btn',
            '#exitGameBtn', '#exit-game-btn', '#homeBtn', '#home-btn', '.home-btn',
            '#menuBtn', '.menu-btn', '#mainMenuBtn'
        ];
        var GAME_STATE_START_SELECTORS = [
            '#startBtn', '#start-btn', '.start-btn', '#playBtn', '#play-btn'
        ];

        function gameStateIsShown(el) {
            if (!el || !el.isConnected) return false;
            var cs = window.getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden' ||
                cs.visibility === 'collapse' || parseFloat(cs.opacity) === 0) {
                return false;
            }
            var rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        }

        function gameStateAnyShown(selectors) {
            for (var i = 0; i < selectors.length; i++) {
                var nodes = document.querySelectorAll(selectors[i]);
                for (var j = 0; j < nodes.length; j++) {
                    if (gameStateIsShown(nodes[j])) return true;
                }
            }
            return false;
        }

        // ── Button signature helpers ──────────────────────────────────────────
        // Many games skip standard screen ids and rely on plain
        // <button onclick="startGame()"> / <button onclick="exitGame()">←</button>
        // controls, so buttons are classified by their id/class/onclick/
        // data-i18n/visible-text signature.
        //
        // Broad patterns (used for click classification): start/play actions in
        // any supported language plus difficulty/mode picks that lead into a
        // round. 'play' requires a non-letter boundary so 'display*' handlers
        // don't false-positive.
        var GAME_STATE_START_RE = /(^|[^a-z])play([^a-z]|$)|start|jugar|iniciar|begin|level|mode|easy|medium|hard/i;
        // Back-to-title actions — checked BEFORE start patterns so an
        // "Exit Game" button never reads as gameplay entry.
        var GAME_STATE_EXIT_RE = /exit\s*-?\s*game|exitgame|back\s*-?\s*to\s*-?\s*menu|backtomenu|show\s*-?\s*menu|showmenu|go\s*-?\s*to\s*-?\s*menu|gomenu|go\s*-?\s*home|gohome|(^|[^a-z])home([^a-z]|$)/i;
        // Bare arrow buttons ("←", "‹", "<", optionally + a nav word).
        var GAME_STATE_ARROW_RE = /^[←‹«<]\s*(back|menu|volver|retour|zurück|atrás|home)?\s*$/i;
        // Narrower patterns for the passive DOM scan: only explicit
        // exitGame/backToMenu/showMenu-style onclick handlers or a bare arrow
        // mean gameplay; only startGame/start onclick or play/start data-i18n
        // mean the menu is showing.
        var GAME_STATE_DOM_EXIT_RE = /exit\s*-?\s*game|exitgame|back\s*-?\s*to\s*-?\s*menu|backtomenu|show\s*-?\s*menu|showmenu|go\s*-?\s*to\s*-?\s*menu|gomenu/i;
        var GAME_STATE_DOM_START_RE = /start/i;

        function gameStateButtonSig(el) {
            return [
                el.id || '',
                typeof el.className === 'string' ? el.className : '',
                el.getAttribute('onclick') || '',
                el.getAttribute('data-i18n') || '',
                (el.textContent || '').trim().slice(0, 120)
            ].join(' ').toLowerCase();
        }

        // Classifies a clicked button-like element:
        //   true  → start/play action (enter gameplay)
        //   false → back-to-title action (return to menu)
        //   null  → unrelated control
        function classifyGameButton(el) {
            if (!el || !el.isConnected) return null;
            var sig = gameStateButtonSig(el);
            var text = (el.textContent || '').trim();
            if (GAME_STATE_EXIT_RE.test(sig) || GAME_STATE_ARROW_RE.test(text)) return false;
            if (GAME_STATE_START_RE.test(sig)) return true;
            return null;
        }

        // Passive DOM scan across all visible buttons. In-game exit/back chrome
        // wins over start controls — its presence is the stronger gameplay
        // signal. Returns true/false, or null when nothing matches.
        function scanGameplayButtons() {
            var buttons = document.querySelectorAll('button, [role="button"], .btn, [onclick]');
            var sawStart = false;
            for (var i = 0; i < buttons.length; i++) {
                var el = buttons[i];
                if (!gameStateIsShown(el)) continue;
                var onclick = (el.getAttribute('onclick') || '').toLowerCase();
                var i18n = (el.getAttribute('data-i18n') || '').toLowerCase();
                var text = (el.textContent || '').trim();
                if (GAME_STATE_DOM_EXIT_RE.test(onclick) || text === '←' || text === '‹') {
                    return true;
                }
                if (GAME_STATE_DOM_START_RE.test(onclick) || /play|start/i.test(i18n)) {
                    sawStart = true;
                }
            }
            return sawStart ? false : null;
        }

        // Returns true/false, or null when the DOM gives no signal (caller keeps
        // the previous state rather than guessing).
        function detectGameplayState() {
            // 1) An explicit menu/title screen is visible → not gameplay.
            if (gameStateAnyShown(GAME_STATE_MENU_SELECTORS)) return false;
            // 2) An explicit gameplay screen is visible → gameplay.
            if (gameStateAnyShown(GAME_STATE_PLAY_SELECTORS)) return true;
            // 3) In-game chrome (back/exit/home button) is visible → gameplay.
            if (gameStateAnyShown(GAME_STATE_CHROME_SELECTORS)) return true;
            // 4) Button-level heuristics for games without standard screen ids:
            //    visible exitGame/back-to-menu controls mean gameplay; visible
            //    start/play controls mean the menu is still showing.
            var btnState = scanGameplayButtons();
            if (btnState !== null) return btnState;
            // 5) A visible start/play button → still on the menu.
            if (gameStateAnyShown(GAME_STATE_START_SELECTORS)) return false;
            return null;
        }

        function postGameplayState(state) {
            var payload;
            try {
                payload = JSON.stringify({ type: 'GAME_STATE_CHANGE', inGameplay: state });
            } catch (e) { return; }
            try {
                if (window.parent && window.parent !== window) {
                    window.parent.postMessage(payload, '*');
                }
            } catch (e) { /* cross-origin parent — ignore */ }
            try {
                if (window.ReactNativeWebView &&
                    typeof window.ReactNativeWebView.postMessage === 'function') {
                    window.ReactNativeWebView.postMessage(payload);
                }
            } catch (e) { /* RN bridge unavailable — ignore */ }
        }

        var lastGameplayState = null;
        var gameplayStateTimer = null;

        function setGameplayState(state) {
            if (state === null || state === lastGameplayState) return;
            lastGameplayState = state;
            postGameplayState(state);
        }

        function evaluateGameplayState() {
            setGameplayState(detectGameplayState());
        }

        function scheduleGameplayEval() {
            if (gameplayStateTimer || document.hidden) return;
            gameplayStateTimer = setTimeout(function () {
                gameplayStateTimer = null;
                evaluateGameplayState();
            }, 120);
        }

        // MutationObserver covers screen swaps driven by class/style/hidden
        // attribute changes and node insertions/removals anywhere in the game.
        try {
            var gameplayObserver = new MutationObserver(scheduleGameplayEval);
            var observeGameplayDom = function () {
                if (document.body) {
                    gameplayObserver.observe(document.body, {
                        childList: true,
                        subtree: true,
                        attributes: true,
                        attributeFilter: ['style', 'class', 'hidden']
                    });
                }
            };
            if (document.body) {
                observeGameplayDom();
            } else {
                document.addEventListener('DOMContentLoaded', observeGameplayDom);
            }
        } catch (e) { /* MutationObserver unavailable — click fallback remains */ }

        // Capture-phase clicks: classify the tapped button immediately so the
        // host sees the transition the instant Play/Start or a back-to-title
        // control is pressed — even in games whose screens have no standard
        // ids. The DOM heuristic re-verifies 150ms later so a misclassified
        // click self-corrects once the game finishes its screen swap.
        document.addEventListener('click', function (e) {
            var el = e.target && e.target.closest
                ? e.target.closest('button, [role="button"], .btn, a')
                : null;
            var verdict = classifyGameButton(el);
            if (verdict !== null) {
                setGameplayState(verdict);
                setTimeout(evaluateGameplayState, 150);
                return;
            }
            scheduleGameplayEval();
        }, true);

        // Initial evaluation on DOM ready, plus delayed re-checks for games
        // that swap screens shortly after their async init completes.
        function initGameplayState() {
            evaluateGameplayState();
            setTimeout(evaluateGameplayState, 300);
            setTimeout(evaluateGameplayState, 1000);
            setTimeout(evaluateGameplayState, 2500);
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initGameplayState);
        } else {
            initGameplayState();
        }

    }

    window.GamesI18n = {
        t: function (key) { return dict[key] || STRINGS[DEFAULT_LANG][key] || key; },
        lang: function () { return currentLang; },
        setLang: setLang
    };
})();
