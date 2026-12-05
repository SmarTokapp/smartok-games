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

    var SUPPORTED = ['en', 'es', 'pt', 'fr', 'de', 'it', 'ru', 'zh', 'ja', 'ko'];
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
        ru: {
            score: 'СЧЁТ', round: 'РАУНД', level: 'УРОВЕНЬ', clear: 'ОЧИСТИТЬ',
            submit: 'ОТПРАВИТЬ', skip: 'ПРОПУСТИТЬ', seconds: 'СЕКУНДЫ', timeLeft: 'ВРЕМЯ',
            correct: 'ВЕРНО!', incorrect: 'НЕВЕРНО', answer: 'ОТВЕТ',
            chooseLetter: 'ВЫБЕРИ БУКВУ', playAgain: 'ИГРАТЬ СНОВА',
            gameOver: 'ИГРА ОКОНЧЕНА', start: 'СТАРТ', pause: 'ПАУЗА', resume: 'ПРОДОЛЖИТЬ',
            quit: 'ВЫЙТИ', home: 'ГЛАВНАЯ', next: 'ДАЛЕЕ', back: 'НАЗАД',
            loading: 'ЗАГРУЗКА...', tryAgain: 'ЕЩЁ РАЗ', wellDone: 'МОЛОДЕЦ!',
            streak: 'СЕРИЯ', combo: 'КОМБО', lives: 'ЖИЗНИ', moves: 'ХОДЫ',
            time: 'ВРЕМЯ', points: 'ОЧКИ', best: 'ЛУЧШИЙ', newBest: 'НОВЫЙ РЕКОРД!',
            youWin: 'ПОБЕДА!', youLose: 'ПОРАЖЕНИЕ', draw: 'НИЧЬЯ',
            tapToStart: 'НАЖМИ, ЧТОБЫ НАЧАТЬ', swipeToContinue: 'ЛИСТАЙ ДАЛЬШЕ',
            category: 'КАТЕГОРИЯ', difficulty: 'СЛОЖНОСТЬ', easy: 'ЛЕГКО',
            medium: 'СРЕДНЕ', hard: 'СЛОЖНО', hint: 'ПОДСКАЗКА', hints: 'ПОДСКАЗКИ',
            soundOn: 'ЗВУК ВКЛ', soundOff: 'ЗВУК ВЫКЛ'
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
        ko: {
            score: '점수', round: '라운드', level: '레벨', clear: '클리어',
            submit: '제출', skip: '건너뛰기', seconds: '초', timeLeft: '남은 시간',
            correct: '정답!', incorrect: '오답', answer: '답',
            chooseLetter: '글자를 선택하세요', playAgain: '다시 하기',
            gameOver: '게임 오버', start: '시작', pause: '일시정지', resume: '계속',
            quit: '종료', home: '홈', next: '다음', back: '뒤로',
            loading: '로딩 중...', tryAgain: '다시 시도', wellDone: '잘했어요!',
            streak: '연속 정답', combo: '콤보', lives: '목숨', moves: '수',
            time: '시간', points: '점수', best: '최고', newBest: '신기록!',
            youWin: '승리!', youLose: '패배', draw: '무승부',
            tapToStart: '탭하여 시작', swipeToContinue: '밀어서 계속',
            category: '카테고리', difficulty: '난이도', easy: '쉬움',
            medium: '보통', hard: '어려움', hint: '힌트', hints: '힌트',
            soundOn: '사운드 켜짐', soundOff: '사운드 꺼짐'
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

    window.GamesI18n = {
        t: function (key) { return dict[key] || STRINGS[DEFAULT_LANG][key] || key; },
        lang: function () { return currentLang; },
        setLang: setLang
    };
})();
