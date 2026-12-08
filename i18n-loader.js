// i18n-loader.js

const SUPPORTED_LANGUAGES = ['en', 'es', 'zh', 'fr', 'de', 'pt', 'it', 'ja', 'ar', 'hi'];
const DEFAULT_LANGUAGE = 'en';

// localStorage keys the host apps (SmarTokPlayEduGames / Web) and the
// GAMEPLAY_I18N resolver use to cache the active language.
const LANGUAGE_STORAGE_KEYS = ['smartok_lang', 'smartokLang', 'lang'];

function normalizeLang(value) {
    return String(value || '').toLowerCase().split('-')[0];
}

function readStoredLanguage() {
    try {
        for (const key of LANGUAGE_STORAGE_KEYS) {
            const raw = localStorage.getItem(key);
            if (!raw) continue;
            const norm = normalizeLang(raw);
            if (SUPPORTED_LANGUAGES.includes(norm)) return norm;
        }
    } catch (e) { /* storage unavailable — ignore */ }
    return null;
}

function persistLanguage(lang) {
    try {
        for (const key of LANGUAGE_STORAGE_KEYS) localStorage.setItem(key, lang);
    } catch (e) { /* storage unavailable — ignore */ }
}

class I18nLoader {
    constructor() {
        this.currentLang = this.detectLanguage();
        this.translations = {};
    }

    detectLanguage() {
        try {
            // 1. Primary Check: URL Parameter (e.g., ?lang=ar). Always wins
            //    over any cached localStorage value and overwrites it, so a
            //    language switch in the portal apps takes effect immediately.
            const urlParams = new URLSearchParams(window.location.search);
            const urlLang = normalizeLang(urlParams.get('lang'));

            if (urlLang && SUPPORTED_LANGUAGES.includes(urlLang)) {
                console.log(`[i18n] Language detected from URL parameter: ${urlLang}`);
                persistLanguage(urlLang);
                return urlLang;
            }

            // 2. Secondary Check: cached preference from a previous ?lang=
            //    load or the host app's language selector.
            const storedLang = readStoredLanguage();
            if (storedLang) {
                console.log(`[i18n] Language detected from localStorage: ${storedLang}`);
                return storedLang;
            }

            // 3. Tertiary Check: Native device/browser language
            const deviceLang = normalizeLang(navigator.language || navigator.userLanguage);
            if (SUPPORTED_LANGUAGES.includes(deviceLang)) {
                console.log(`[i18n] Language detected from device natively: ${deviceLang}`);
                return deviceLang;
            }

            // 4. Absolute Fallback: Default language
            console.warn(`[i18n] Unsupported or missing language trigger. Enforcing default fallback: ${DEFAULT_LANGUAGE}`);
            return DEFAULT_LANGUAGE;

        } catch (error) {
            console.error("[i18n] CRITICAL: Language detection failed. Forcing default fallback.", error);
            return DEFAULT_LANGUAGE;
        }
    }

    async init(gameId) {
        try {
            // Use centralized locales folder at ../locales/ relative to game directories
            const response = await fetch(`../locales/${this.currentLang}.json`);

            if (!response.ok) {
                throw new Error(`HTTP fetch failed with status: ${response.status}`);
            }

            const data = await response.json();
            this.translations = data[gameId] || {};

            console.log(`[i18n] Dictionary loaded successfully for game ID: ${gameId}`);
            this.applyTranslationsToDOM();

        } catch (error) {
            console.error(`[i18n] ERROR: Failed to fetch dictionary for ${this.currentLang}.`, error);

            // Fallback to English if the requested language fails
            if (this.currentLang !== DEFAULT_LANGUAGE) {
                console.log(`[i18n] Falling back to English dictionary`);
                try {
                    const fallbackResponse = await fetch(`../locales/${DEFAULT_LANGUAGE}.json`);
                    if (fallbackResponse.ok) {
                        const fallbackData = await fallbackResponse.json();
                        this.translations = fallbackData[gameId] || {};
                        this.applyTranslationsToDOM();
                        console.log(`[i18n] English fallback dictionary loaded successfully`);
                    }
                } catch (fallbackError) {
                    console.error(`[i18n] CRITICAL: English fallback also failed`, fallbackError);
                }
            }
        }
    }

    applyTranslationsToDOM() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (this.translations[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'BUTTON') {
                    el.value = this.translations[key];
                    el.textContent = this.translations[key];
                } else if (el.children.length > 0) {
                    // Element has child elements — only update if it has a single text node
                    // to avoid destroying nested elements (e.g. score value spans)
                    const hasOnlyTextNode = el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE;
                    if (hasOnlyTextNode) {
                        el.textContent = this.translations[key];
                    } else {
                        // Skip: element has complex children, don't destroy them
                        console.warn(`[i18n] Skipped translating ${key}: element has child elements`);
                    }
                } else {
                    el.textContent = this.translations[key];
                }
            } else {
                console.warn(`[i18n] Warning: Missing translation key in dictionary: ${key}`);
            }
        });
    }

    // Manual translation trigger for dynamic Canvas/JavaScript text
    t(key) {
        if (!this.translations[key]) {
            console.warn(`[i18n] Warning: Missing dynamic translation key: ${key}`);
            return key; 
        }
        return this.translations[key];
    }
}

// Instantiate globally for the games to access
const gameI18n = new I18nLoader();

// ── Gameplay state bridge ─────────────────────────────────────────────
// This script is loaded by EVERY game (games-i18n.js is not — some
// deployments only ship i18n-loader.js), so the menu-vs-gameplay
// detector lives here. It reports { type: 'GAME_STATE_CHANGE',
// inGameplay } to the host iframe container / React Native WebView.
// The guard makes it a no-op when games-i18n.js already installed it.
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
        // Expose the flag so duel-bridge.js can distinguish a game-over
        // screen (inGameplay:false) from mid-round restart buttons.
        try { window.__smartokInGameplay = state; } catch (e) { /* ignore */ }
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

// ── Duel bridge loader (1v1 Competitive Duel — Phase 2) ─────────────────────
// When the portal launches a game in duel mode (?mode=duel&seed=…&matchUuid=…),
// duel-bridge.js MUST execute before the game's own scripts so its seeded
// Math.random override is in place before boards/questions are generated.
// A dynamically-inserted <script> would race the parser-inserted game scripts,
// so we use a synchronous same-origin XHR + indirect eval — the file is tiny
// (~16KB) and this runs once per duel launch. When ?mode=duel is absent this
// block returns immediately: zero fetches, zero behavior change in Solo mode.
(function loadDuelBridge() {
    try {
        var duelParams = new URLSearchParams(window.location.search);
        if (duelParams.get('mode') !== 'duel') return;

        // Resolve duel-bridge.js relative to THIS script's own URL, so it
        // works from games.smartok.app/<slug>/index.html (../i18n-loader.js)
        // and from any local/preview path.
        var selfSrc = null;
        if (document.currentScript && document.currentScript.src) {
            selfSrc = document.currentScript.src;
        }
        if (!selfSrc) {
            var tags = document.getElementsByTagName('script');
            for (var i = tags.length - 1; i >= 0; i--) {
                if (/i18n-loader\.js/.test(tags[i].src || '')) { selfSrc = tags[i].src; break; }
            }
        }
        if (!selfSrc) return;
        var bridgeUrl = new URL('duel-bridge.js', selfSrc).href;

        var xhr = new XMLHttpRequest();
        xhr.open('GET', bridgeUrl, false); // synchronous: ordering is mandatory
        xhr.send(null);
        if (xhr.status >= 200 && xhr.status < 300 && xhr.responseText) {
            (0, eval)(xhr.responseText); // indirect eval → global scope
        } else {
            console.warn('[duel-bridge] fetch failed:', xhr.status, bridgeUrl);
        }
    } catch (e) {
        console.warn('[duel-bridge] load error:', e);
    }
})();

// ── Silent media-error guard ────────────────────────────────────────────────
// Games may reference optional local tracks (e.g. bgm.mp3) that are absent on
// some deployments. A failed <audio>/<video> load or a rejected play() promise
// would otherwise surface as an uncaught error — swallow both quietly.
(function silenceMediaErrors() {
    try {
        document.addEventListener('error', function (ev) {
            var t = ev && ev.target;
            if (t && (t.tagName === 'AUDIO' || t.tagName === 'VIDEO')) {
                try { if (t.pause) t.pause(); } catch (e) { /* ignore */ }
            }
        }, true); // capture phase — media error events do not bubble

        if (window.HTMLMediaElement && HTMLMediaElement.prototype &&
            HTMLMediaElement.prototype.play) {
            var origPlay = HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play = function () {
                try {
                    var p = origPlay.apply(this, arguments);
                    if (p && typeof p.catch === 'function') p.catch(function () {});
                    return p;
                } catch (e) {
                    return Promise.resolve();
                }
            };
        }
    } catch (e) { /* guard unavailable — non-fatal */ }
})();
