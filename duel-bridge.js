// duel-bridge.js — 1v1 Competitive Duel bridge (Phase 2)
// ─────────────────────────────────────────────────────────────────────────────
// Loaded automatically by i18n-loader.js ONLY when the game URL contains
// ?mode=duel (typically ?mode=duel&seed=<seed>&matchUuid=<uuid>&lang=<lang>).
// Solo mode never loads this file, so there is zero overhead/behavior change.
//
// What it does, inside the game iframe/WebView:
//   1. Overrides Math.random with a deterministic mulberry32 PRNG seeded from
//      the `seed` URL param — both duelists get identical boards/shuffles.
//   2. Observes score/level DOM nodes (#scoreValue and common variants) via
//      MutationObserver + a 250ms poll fallback, and records a timestamped
//      timeline [{t, score}] (capped at 300 samples).
//   3. Emits DUEL_READY / DUEL_PROGRESS (4/sec max) / DUEL_RESULT exactly once
//      through BOTH window.parent.postMessage and window.ReactNativeWebView —
//      the same pipe i18n-loader.js already uses for GAME_STATE_CHANGE.
//   4. Detects game-over screens / restart buttons and disables "Play Again"
//      so a finished run can't be overwritten while the portal shows results.
//
// Games may also call window.__duelReport(type, payload) for explicit hooks:
//   __duelReport('score', { score, level })  — force a progress emit
//   __duelReport('finish')                   — submit DUEL_RESULT now
// ─────────────────────────────────────────────────────────────────────────────
(function () {
    'use strict';

    var params;
    try {
        params = new URLSearchParams(window.location.search);
    } catch (e) {
        return; // no URLSearchParams — cannot be in duel mode anyway
    }
    if (params.get('mode') !== 'duel') return; // hard guard: Solo untouched

    var matchUuid = params.get('matchUuid') || '';
    var seedParam = params.get('seed') || 'smartok-duel';
    // Optional server-driven duration: ?durationMs=90000 (default 60s — the
    // standard ranked duel window).
    var durationLimitMs = Math.max(15000, parseInt(params.get('durationMs'), 10) || 60000);

    // ── 1. Deterministic seeded RNG ──────────────────────────────────────────
    // cyrb53-style string hash → mulberry32 PRNG. Both players receive the
    // same `seed` from the server, so every Math.random() call sequence is
    // identical — same questions, spawns, shuffles, card draws.
    function hashSeed(str) {
        var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
        for (var i = 0; i < str.length; i++) {
            var ch = str.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return 4294967296 * (2097151 & h2) + (h1 >>> 0);
    }
    function mulberry32(a) {
        return function () {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    var duelRandom = mulberry32(hashSeed(String(seedParam)));
    Math.random = duelRandom;

    // ── 2. Outbound message pipe (iframe parent + top + RN WebView + BC) ──────
    // BroadcastChannel fallback: reaches the portal even if a frame boundary
    // or webview bridge swallows postMessage.
    var duelChannel = null;
    try { duelChannel = new BroadcastChannel('smartok_duel_' + matchUuid); } catch (e) { /* unavailable */ }

    function postDuel(payload) {
        var raw;
        try { raw = JSON.stringify(payload); } catch (e) { return; }
        try {
            if (window.parent && window.parent !== window) {
                window.parent.postMessage(raw, '*');
            }
        } catch (e) { /* cross-origin parent — ignore */ }
        try {
            if (window.top && window.top !== window && window.top !== window.parent) {
                window.top.postMessage(raw, '*');
            }
        } catch (e) { /* cross-origin top — ignore */ }
        try {
            if (window.ReactNativeWebView &&
                typeof window.ReactNativeWebView.postMessage === 'function') {
                window.ReactNativeWebView.postMessage(raw);
            }
        } catch (e) { /* RN bridge unavailable — ignore */ }
        try {
            if (duelChannel) duelChannel.postMessage(raw);
        } catch (e) { /* BroadcastChannel unavailable — ignore */ }
    }

    // ── 3. Score / level DOM observation ─────────────────────────────────────
    var SCORE_SELECTORS = [
        '#scoreValue', '#score-value', '#score', '#points', '#currentScore',
        '#scoreDisplay', '#score-display', '.score-value', '.scoreValue',
        '[data-score]', '[data-testid="score"]'
    ];
    // Generic fallback: elements whose id/class mentions "score" AND whose
    // text is short/numeric — avoids matching "HIGH SCORE 1,240" labels.
    var GENERIC_SCORE_RE = /score|points|punt|punkt|分|คะแนน|पॉइंट/i;
    var LEVEL_SELECTORS = [
        '#levelValue', '#level-value', '#level', '#currentLevel',
        '.level-value', '[data-level]'
    ];

    function isShown(el) {
        if (!el || !el.isConnected) return false;
        try {
            var cs = window.getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        } catch (e) { /* ignore */ }
        return true;
    }

    // Many games hide screens with opacity:0 instead of display:none —
    // opacity is NOT inherited, so a child's own computed opacity stays 1
    // and getBoundingClientRect keeps a non-zero box. Walk the ancestor
    // chain so "hidden" screens can't false-trigger game-over detection.
    function hasHiddenAncestor(el) {
        var node = el;
        while (node && node.nodeType === 1) {
            var cs;
            try { cs = window.getComputedStyle(node); } catch (e) { return false; }
            if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
            if (cs.opacity !== '' && parseFloat(cs.opacity) <= 0.01) return true;
            node = node.parentElement;
        }
        return false;
    }

    // Stricter check for game-over UI: the node must be genuinely on screen —
    // non-zero box, not transparent, not off-screen, and no hidden ancestor.
    // Used ONLY for end-of-run detection so hidden/inactive result DOM can't
    // false-trigger a finish.
    function isGenuinelyVisible(el) {
        if (!isShown(el)) return false;
        if (hasHiddenAncestor(el)) return false;
        try {
            var cs = window.getComputedStyle(el);
            if (cs.opacity !== '' && parseFloat(cs.opacity) <= 0.01) return false;
            var r = el.getBoundingClientRect();
            if (r.width <= 1 || r.height <= 1) return false;
        } catch (e) { /* fall through — isShown already passed */ }
        return true;
    }

    function parseNumeric(text) {
        if (!text) return null;
        // Strip everything except digits, dot, minus, comma → then remove
        // thousands separators. "Score: 1,240" → 1240; "45 pts" → 45.
        var cleaned = String(text).replace(/[^\d.,\-]/g, '');
        if (!cleaned) return null;
        cleaned = cleaned.replace(/,/g, '');
        var n = parseFloat(cleaned);
        return isFinite(n) ? n : null;
    }

    function readFromSelectors(selectors) {
        for (var i = 0; i < selectors.length; i++) {
            var nodes;
            try { nodes = document.querySelectorAll(selectors[i]); }
            catch (e) { continue; }
            for (var j = 0; j < nodes.length; j++) {
                if (!isShown(nodes[j])) continue;
                var n = parseNumeric(nodes[j].textContent);
                if (n !== null) return n;
            }
        }
        return null;
    }

    function readGenericScore() {
        var nodes;
        try {
            nodes = document.querySelectorAll('[id*="score" i], [class*="score" i], [id*="point" i]');
        } catch (e) { return null; }
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (!isShown(el)) continue;
            var text = (el.textContent || '').trim();
            // Only trust short, mostly-numeric nodes (≤15 chars, ≥1 digit,
            // no letters other than the matched class/id noise).
            if (text.length === 0 || text.length > 15) continue;
            if (!/\d/.test(text)) continue;
            if (/[a-zA-Z\u00C0-\u024F\u4e00-\u9fff\u3040-\u30ff\u0900-\u097F\uac00-\ud7af]/.test(text)) continue;
            var n = parseNumeric(text);
            if (n !== null) return n;
        }
        return null;
    }

    function readLevel() {
        var v = readFromSelectors(LEVEL_SELECTORS);
        if (v !== null) return v;
        return null; // level is optional — games without one just omit it
    }

    function readScore() {
        var v = readFromSelectors(SCORE_SELECTORS);
        if (v !== null) return v;
        return readGenericScore();
    }

    // ── 4. Match clock + timeline ────────────────────────────────────────────
    // The clock stays at 0 until the portal forwards the server's duel_start
    // as DUEL_GO — no timer, duration cap, or gameplay check can fire early.
    var startTime = null;
    var goReceived = false;
    var elapsed = function () { return goReceived && startTime ? Date.now() - startTime : 0; };
    var timeline = [];
    var MAX_TIMELINE = 300;

    function pushTimeline(score) {
        if (timeline.length >= MAX_TIMELINE) return;
        timeline.push({ t: elapsed(), score: Math.round(score) });
    }

    // ── 5. Emit state ────────────────────────────────────────────────────────
    var lastScore = null;
    var lastLevel = null;
    var lastProgressAt = 0;
    var lastEmittedScore = 0;
    var resultSent = false;

    function emitProgress(force) {
        var now = Date.now();
        if (!force && now - lastProgressAt < 250) return; // ≤4 updates/sec
        lastProgressAt = now;
        var scoreNow = lastScore == null ? 0 : Math.round(lastScore);
        var delta = scoreNow - lastEmittedScore;
        lastEmittedScore = scoreNow;
        postDuel({
            type: 'DUEL_PROGRESS',
            matchUuid: matchUuid,
            score: scoreNow,
            delta: delta,
            level: lastLevel == null ? 0 : Math.round(lastLevel),
            elapsedMs: elapsed()
        });
    }

    function currentSnapshot() {
        var s = readScore();
        var l = readLevel();
        return {
            score: s == null ? (lastScore || 0) : s,
            level: l == null ? (lastLevel || 0) : l
        };
    }

    // ── 6. Game-over detection + restart-button lockdown ─────────────────────
    var GAMEOVER_SELECTORS = [
        '#gameOverScreen', '#game-over-screen', '#gameOver', '#game-over',
        '#resultScreen', '#result-screen', '#resultsScreen', '#results-screen',
        '#finalScoreScreen', '#gameCompleteScreen', '#victoryScreen',
        '.game-over-screen', '.results-screen', '#endScreen', '#end-screen'
    ];
    var RESTART_TEXT_RE = /(play again|play\s*again|try again|restart|rematch|again\??|jugar de nuevo|otra vez|recommencer|rejouer|jouer encore|nochmal|erneut|jogar novamente|jogar de novo|rigioca|gioca ancora|もう一度|つづける|再来|再玩一次|再来一次|العب مرة أخرى|إعادة|फिर से खेलें|दोबारा खेलें)/i;
    // Buttons that only appear on game-over/results screens — used as a
    // game-over TRIGGER regardless of the gameplay-bridge flag.
    var GAMEOVER_BTN_RE = /(play\s*again|try\s*again|main\s*menu|jugar\s*de\s*nuevo)/i;
    // Headings/banners/modals whose visible text signals game over.
    var GAMEOVER_TEXT_RE = /(game\s*over|time'?s?\s*up|final\s*score|you\s*(win|lose|won|lost)|fin\s*del\s*juego|juego\s*terminado)/i;
    var GAMEOVER_TEXT_SCAN_MS = 400;
    var lastTextScan = 0;
    var gameOverTextHit = false;

    function anyShown(selectors) {
        for (var i = 0; i < selectors.length; i++) {
            var nodes;
            try { nodes = document.querySelectorAll(selectors[i]); }
            catch (e) { continue; }
            for (var j = 0; j < nodes.length; j++) {
                if (isGenuinelyVisible(nodes[j])) return true;
            }
        }
        return false;
    }

    function buttonSig(el) {
        return [
            el.id || '', typeof el.className === 'string' ? el.className : '',
            el.getAttribute('onclick') || '', el.getAttribute('data-i18n') || '',
            (el.textContent || '').trim().slice(0, 80)
        ].join(' ');
    }

    function isRestartButton(el) {
        if (!el || el.tagName !== 'BUTTON' && el.getAttribute('role') !== 'button') return false;
        return RESTART_TEXT_RE.test(buttonSig(el));
    }

    function isClickable(el) {
        return el && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button' ||
            el.tagName === 'A' || /btn|button/i.test(typeof el.className === 'string' ? el.className : ''));
    }

    // Scans likely game-over text containers (headings, banners, modals,
    // result/final-score blocks). Throttled — textContent walks are costly.
    function scanGameOverText() {
        var now = Date.now();
        if (now - lastTextScan < GAMEOVER_TEXT_SCAN_MS) return gameOverTextHit;
        lastTextScan = now;
        gameOverTextHit = false;
        var nodes;
        try {
            nodes = document.querySelectorAll(
                'h1,h2,h3,h4,h5,h6,[role="heading"],' +
                '[class*="gameover" i],[class*="game-over" i],[id*="gameover" i],[id*="game-over" i],' +
                '[class*="gameover-screen" i],[class*="result" i],[class*="final" i],' +
                '[class*="end-screen" i],[class*="endscreen" i],[class*="modal" i],' +
                '[class*="overlay" i],[class*="banner" i],[class*="popup" i]');
        } catch (e) { return false; }
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (!isGenuinelyVisible(el)) continue;
            var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!t || t.length > 160) continue;
            if (GAMEOVER_TEXT_RE.test(t)) { gameOverTextHit = true; return true; }
        }
        return false;
    }

    // Game buttons are NEVER disabled — the portal's result modal owns the
    // post-match UX. (lockRestartButtons removed entirely per spec.)

    // ── 7. Result submission (exactly once per matchUuid) ─────────────────────
    // Peak score seen during the run — if the game resets its score node to
    // 0 the instant the game-over screen appears, we still submit the real
    // final score instead of 0.
    var peakScore = 0;

    // `died` distinguishes a real game-over (lives lost / eliminated) from a
    // clean time-cap submit — the server uses it to decide whether the
    // ghost/bot opponent gets its FULL remaining session in the chase window.
    function submitResult(died) {
        if (resultSent) return;
        resultSent = true;
        // Match is over — restore any back/exit chrome we suppressed.
        try { stopBackHider(); restoreBackControls(); } catch (e) { /* ignore */ }
        var snap = currentSnapshot();
        var finalScore = snap.score > 0 ? snap.score : (peakScore || snap.score);
        // Final timeline sample so the ghost recording ends on the last score.
        pushTimeline(finalScore);
        postDuel({
            type: 'DUEL_RESULT',
            matchUuid: matchUuid,
            score: Math.round(finalScore),
            durationMs: elapsed(),
            finished: true,   // run ended early (game-over / lives lost)
            eliminated: true, // player is out — portal may show results now
            died: died === true,
            timeline: timeline.slice()
        });
    }

    // ── 7b. Play-again signal ────────────────────────────────────────────────
    // Once the result is submitted the match is dead — if the player hits a
    // restart control or the game resets its score to 0, tell the portal to
    // tear down and start a FRESH matchmaking search (new opponent/seed).
    var playAgainSent = false;
    function emitPlayAgain() {
        if (playAgainSent) return;
        playAgainSent = true;
        postDuel({ type: 'DUEL_PLAY_AGAIN', matchUuid: matchUuid });
    }
    try {
        document.addEventListener('click', function (ev) {
            if (!resultSent || playAgainSent) return;
            var t = ev.target;
            var el = t && t.closest ? t.closest('button, [role="button"], a') : null;
            if (!el) return;
            var sig = buttonSig(el);
            if (/play\s*again|try\s*again|restart|jugar\s*de\s*nuevo/i.test(sig) ||
                RESTART_TEXT_RE.test(sig)) {
                emitPlayAgain();
            }
        }, true);
    } catch (e) { /* click listener unavailable — score-reset fallback covers us */ }

    // ── 8. Main observation loop ─────────────────────────────────────────────
    // Game-over detection is gated on proof that gameplay actually started —
    // games ship hidden/inactive result DOM (e.g. flora-lab) that would
    // otherwise false-trigger a finish on the very first poll.
    var sawGameplayFlag = false;
    function hasVisibleBoard() {
        var nodes;
        try { nodes = document.querySelectorAll('canvas, [class*="board" i], [id*="board" i], [class*="game-area" i], [class*="play-area" i]'); }
        catch (e) { return false; }
        for (var i = 0; i < nodes.length; i++) {
            if (isGenuinelyVisible(nodes[i])) return true;
        }
        return false;
    }
    function gameplayBegan() {
        if (sawGameplayFlag || peakScore > 0) return true;
        // Fallback for games that never emit GAME_STATE_CHANGE: 3s in with a
        // visible canvas/board counts as active gameplay.
        return elapsed() >= 3000 && hasVisibleBoard();
    }

    var checkScheduled = false;
    function check() {
        checkScheduled = false;
        if (resultSent) return;
        if (window.__smartokInGameplay === true) sawGameplayFlag = true;

        var snap = currentSnapshot();
        var scoreChanged = lastScore === null || snap.score !== lastScore;
        var levelChanged = lastLevel === null || snap.level !== lastLevel;

        if (scoreChanged) {
            lastScore = snap.score;
            if (snap.score > peakScore) peakScore = snap.score;
            pushTimeline(snap.score);
            emitProgress(false);
        }
        if (levelChanged) {
            lastLevel = snap.level;
            emitProgress(false);
        }

        // Periodic timeline sample every ~500ms even without score changes.
        if (!scoreChanged && timeline.length > 0 && elapsed() - timeline[timeline.length - 1].t >= 500) {
            pushTimeline(snap.score);
        }

        // (a)+(b)+(c) DOM-based game-over detection — ONLY once gameplay has
        // verifiably begun, so pre-game menus and hidden result templates
        // can't end the run early.
        if (gameplayBegan()) {
            // Known game-over screens + visible game-over TEXT ("Game Over",
            // "Final Score", "Time's Up", "You Win/Lose", ES variants…).
            if (anyShown(GAMEOVER_SELECTORS) || scanGameOverText()) {
                submitResult(true);
                return;
            }
            // A visible "Play Again" / "Try Again" / "Main Menu" button is a
            // game-over signal REGARDLESS of __smartokInGameplay — some games
            // never flip that flag on their results screen.
            var buttons = document.querySelectorAll('button, [role="button"], a.btn, .btn, a');
            for (var i = 0; i < buttons.length; i++) {
                var el = buttons[i];
                if (isGenuinelyVisible(el) && isClickable(el) && GAMEOVER_BTN_RE.test(buttonSig(el))) {
                    submitResult(true);
                    return;
                }
            }
            // Legacy restart-button signal — only when the gameplay bridge
            // explicitly reports we're back on a menu/results screen, so
            // mid-round "Restart Level" buttons can't end the duel early.
            if (window.__smartokInGameplay === false) {
                for (var j = 0; j < buttons.length; j++) {
                    var el2 = buttons[j];
                    if (isGenuinelyVisible(el2) && isRestartButton(el2)) {
                        submitResult(true);
                        return;
                    }
                }
            }
        }

        // Duel time limit — the portal/server decides match length; when it
        // expires we submit whatever score was reached. NOT a death — the
        // chase window stays bounded.
        if (elapsed() >= durationLimitMs) {
            submitResult(false);
        }
    }

    function scheduleCheck() {
        if (checkScheduled || document.hidden) return;
        checkScheduled = true;
        setTimeout(check, 100);
    }

    // MutationObserver for instant DOM changes + 250ms poll fallback.
    try {
        var observer = new MutationObserver(scheduleCheck);
        var startObserving = function () {
            if (document.body) {
                observer.observe(document.body, {
                    childList: true, subtree: true,
                    attributes: true, characterData: true
                });
            }
        };
        if (document.body) startObserving();
        else document.addEventListener('DOMContentLoaded', startObserving);
    } catch (e) { /* observer unavailable — poll still covers us */ }

    setInterval(function () {
        // Post-result play-again detection: a score reset to 0 after Game
        // Over means the game restarted itself — emit DUEL_PLAY_AGAIN.
        if (resultSent && !playAgainSent && peakScore > 0) {
            var snapNow = currentSnapshot();
            if (snapNow.score === 0 && elapsed() > 500) emitPlayAgain();
        }
        // Poll fallback: covers canvas-only games where DOM score nodes
        // never change (games should call __duelReport('score', ...) then).
        // Buttons are never locked — game UI stays fully interactive.
        check();
    }, 250);

    // (d) Games that broadcast GAME_OVER / ROUND_END via postMessage or a
    // CustomEvent still finish the duel even with zero detectable DOM.
    try {
        window.addEventListener('message', function (ev) {
            var d = ev && ev.data;
            if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
            if (d && typeof d === 'object') {
                // Parent → iframe: DUEL_GO arms the synchronized Get Ready
                // countdown, then releases input at matchLiveAt.
                if (String(d.type || '').toUpperCase() === 'DUEL_GO' &&
                    (!d.matchUuid || !matchUuid || String(d.matchUuid) === String(matchUuid))) {
                    handleGo(d);
                    return;
                }
                if (/^(GAME_OVER|ROUND_END|GAMEOVER|GAME_COMPLETE)$/i.test(String(d.type || ''))) {
                    submitResult(true);
                }
            }
        });
        ['gameover', 'game_over', 'round_end', 'duel_finish'].forEach(function (name) {
            window.addEventListener(name, function () { submitResult(true); });
        });
    } catch (e) { /* listener unavailable — DOM detection still covers us */ }

    // ── 8b. Get Ready gate — input frozen until DUEL_GO ─────────────────────
    // A clean overlay blocks every click/keystroke from load until the
    // portal forwards the server's duel_start as { type:'DUEL_GO' }.
    var readyOverlay = null;
    var keyBlock = null;
    var goFailsafe = null;
    var readyBeat = null;
    var goPending = false;    // DUEL_GO received — Get Ready countdown running
    var countdownTimer = null;
    var countEl = null;
    var autoStartTimer = null;

    // ── Auto-start: many games park on a title screen behind a Start/Play
    // button. The instant the Get Ready gate opens we click it for the
    // player so a dead "Start Game" button can never stall the match while
    // the opponent timeline is already running.
    var START_BTN_RE = /(start|play(\s*(now|game|match))?|begin|let'?s go|jugar|comenzar|iniciar|juega|^go!?$)/i;
    function findStartButton() {
        var nodes;
        try { nodes = document.querySelectorAll('button,a,[role="button"],[onclick]'); }
        catch (e) { return null; }
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (!isGenuinelyVisible(el) || !isClickable(el)) continue;
            if (el.closest && el.closest('#duel-ready-overlay')) continue;
            var sig = buttonSig(el);
            if (RESTART_TEXT_RE.test(sig) || GAMEOVER_TEXT_RE.test(sig)) continue;
            if (START_BTN_RE.test(sig)) return el;
        }
        return null;
    }
    // Some games listen to pointer/touch/mouse events instead of click —
    // fire the full sequence on the button AND its closest interactive
    // ancestor so every listener style starts the match.
    function fireStart(el) {
        var target = el;
        try {
            var p = el.closest('button,[role="button"],.btn,a');
            if (p) target = p;
        } catch (e) { /* keep el */ }
        var r = { left: 0, top: 0, width: 10, height: 10 };
        try { r = target.getBoundingClientRect(); } catch (e) { /* ignore */ }
        var x = r.left + r.width / 2, y = r.top + r.height / 2;
        var base = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y, button: 0 };
        var seq = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'];
        for (var i = 0; i < seq.length; i++) {
            try {
                var Ctor = seq[i].indexOf('pointer') === 0
                    ? (window.PointerEvent || window.MouseEvent)
                    : window.MouseEvent;
                var init = Object.assign({}, base);
                if (seq[i].indexOf('pointer') === 0) {
                    init.pointerId = 1; init.pointerType = 'touch'; init.isPrimary = true;
                }
                target.dispatchEvent(new Ctor(seq[i], init));
            } catch (e) { /* event constructor unavailable — keep going */ }
        }
        try {
            if (window.Touch && window.TouchEvent) {
                target.dispatchEvent(new TouchEvent('touchend', {
                    bubbles: true, cancelable: true,
                    touches: [], targetTouches: [],
                    changedTouches: [new Touch({ identifier: 1, target: target, clientX: x, clientY: y })]
                }));
            }
        } catch (e) { /* ignore */ }
        try { if (target.click) target.click(); } catch (e) { /* ignore */ }
    }
    function autoStartGame() {
        var tries = 0;
        var attempt = function () {
            if (resultSent || !goReceived) return;
            var btn = findStartButton();
            if (btn) { fireStart(btn); return; }
            if (++tries < 15) autoStartTimer = setTimeout(attempt, 400);
        };
        attempt();
    }

    function releaseReady(liveAt) {
        if (goReceived) return;
        goReceived = true;
        goPending = false;
        // startTime anchors to the server's matchLiveAt (never the local
        // receipt time) so elapsed() matches the opponent timeline exactly.
        var live = Math.max(0, parseInt(liveAt, 10) || 0);
        startTime = live > Date.now() ? live : Date.now();
        try { if (readyOverlay) readyOverlay.remove(); } catch (e) { /* ignore */ }
        readyOverlay = null;
        countEl = null;
        if (keyBlock) { document.removeEventListener('keydown', keyBlock, true); keyBlock = null; }
        if (goFailsafe) { clearTimeout(goFailsafe); goFailsafe = null; }
        if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
        if (autoStartTimer) { clearTimeout(autoStartTimer); autoStartTimer = null; }
        if (readyBeat) { clearInterval(readyBeat); readyBeat = null; }
        // Duel is live — suppress in-game back/exit chrome until game over.
        startBackHider();
        autoStartGame();
    }

    // DUEL_GO carries the server's matchLiveAt. When it is still in the
    // future we hold the input-freeze overlay and tick the countdown down —
    // gameplay (and the bot/ghost timeline, shifted by the same GET_READY_MS
    // server-side) only begins at that shared instant.
    function handleGo(d) {
        if (goReceived || goPending) return;
        var liveAt = d && parseInt(d.liveAt, 10) || 0;
        var wait = liveAt - Date.now();
        if (wait <= 200) { releaseReady(liveAt); return; }
        goPending = true;
        armCountdown(liveAt);
    }
    function armCountdown(liveAt) {
        try {
            countEl = document.getElementById('duel-ready-count');
            if (countEl) countEl.style.display = 'block';
        } catch (e) { countEl = null; }
        if (countdownTimer) clearInterval(countdownTimer);
        countdownTimer = setInterval(function () {
            var left = liveAt - Date.now();
            if (countEl) countEl.textContent = String(Math.max(0, Math.ceil(left / 1000)));
            if (left <= 0) {
                clearInterval(countdownTimer); countdownTimer = null;
                goPending = false;
                releaseReady(liveAt);
            }
        }, 100);
        // The load-time failsafe must outlive the countdown window.
        if (goFailsafe) { clearTimeout(goFailsafe); goFailsafe = null; }
        goFailsafe = setTimeout(function () {
            goPending = false;
            releaseReady(liveAt);
        }, Math.min(9000, Math.max(0, liveAt - Date.now()) + 1500));
    }
    function handleIncoming(raw) {
        var d = raw;
        if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
        if (d && typeof d === 'object' &&
            String(d.type || '').toUpperCase() === 'DUEL_GO' &&
            (!d.matchUuid || !matchUuid || String(d.matchUuid) === String(matchUuid))) {
            handleGo(d);
        }
    }
    function showReadyOverlay() {
        try {
            readyOverlay = document.createElement('div');
            readyOverlay.id = 'duel-ready-overlay';
            readyOverlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;' +
                'background:radial-gradient(circle at 50% 35%,rgba(0,240,255,0.10),rgba(5,8,16,0.97) 72%);' +
                'display:flex;flex-direction:column;align-items:center;justify-content:center;' +
                'color:#eaf6ff;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;';
            readyOverlay.innerHTML =
                '<div style="font-size:52px;line-height:1">⚔️</div>' +
                '<div id="duel-ready-count" style="display:none;font-size:72px;font-weight:900;color:#00f0ff;' +
                'line-height:1;margin:10px 0;text-shadow:0 0 24px rgba(0,240,255,0.55)"></div>' +
                '<div style="font-size:22px;font-weight:800;letter-spacing:1px;margin-top:12px">Get Ready…</div>' +
                '<div style="font-size:13px;opacity:0.65;margin-top:6px">Match starting — controls unlock momentarily</div>';
            (document.body || document.documentElement).appendChild(readyOverlay);
            keyBlock = function (ev) { ev.preventDefault(); ev.stopPropagation(); };
            document.addEventListener('keydown', keyBlock, true);
            // Failsafe: never soft-lock the game if DUEL_GO is lost in transit.
            // Skipped while a countdown is armed — armCountdown installs its
            // own failsafe that outlives the Get Ready window.
            goFailsafe = setTimeout(function () { if (!goPending) releaseReady(); }, 4500);
        } catch (e) { /* overlay unavailable — game proceeds ungated */ }
    }
    try {
        if (duelChannel) duelChannel.onmessage = function (ev) { handleIncoming(ev.data); };
    } catch (e) { /* BroadcastChannel unavailable */ }

    // ── 8c. Duel chrome suppression — hide in-game back/exit controls ──────
    // Only active in ?mode=duel, starting at DUEL_GO and continuing until
    // resultSent. A MutationObserver + interval re-scan catches menus that
    // render lazily; matched nodes are hidden with !important inline styles
    // and restored when the match ends.
    var backHideObserver = null;
    var backHideTimer = null;
    var backHiddenNodes = [];

    var BACK_ID_CLASS_RE = /(back|btn-back|home-btn|exit|menu-btn|to-games|to-menus|go-back|leave)/i;
    var BACK_ONCLICK_RE = /(goBack|backToMenu|exitGame|showMenu|backToGames|leaveGame|quitGame|toMenu)/i;
    var BACK_TEXT_RE = /^\s*(←|back( to (all )?(games|menu))?|volver|salir|menu|quit|exit|leave)\s*$/i;
    // Pure glyph arrows are usually gameplay controls (arrow games, d-pad)
    // — only treat '←' as a back control when an onclick/id/class hint agrees.
    var BACK_TEXT_STRICT_RE = /^\s*(←|‹|\u2190)\s*$/;

    function isBackControlCandidate(el) {
        if (!el || el.nodeType !== 1) return false;
        var tag = el.tagName;
        if (tag !== 'A' && tag !== 'BUTTON' && el.getAttribute('role') !== 'button' &&
            !el.hasAttribute('onclick')) return false;
        // Never touch our own overlay or duel-* chrome.
        if (el.id && el.id.indexOf('duel-') === 0) return false;
        if (el.closest && el.closest('#duel-ready-overlay, #duel-root, #duel-stage')) return false;
        if (el.__duelBackHidden) return false;
        var oc = el.getAttribute('onclick') || '';
        var idc = (el.id || '') + ' ' + (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || '');
        if (BACK_ONCLICK_RE.test(oc) || BACK_ID_CLASS_RE.test(idc)) return true;
        var text = (el.textContent || '').trim();
        if (BACK_TEXT_RE.test(text)) return true;
        if (BACK_TEXT_STRICT_RE.test(text) && (BACK_ONCLICK_RE.test(oc) || BACK_ID_CLASS_RE.test(idc))) return true;
        return false;
    }

    function hideBackControls() {
        try {
            var nodes = document.querySelectorAll('a,button,[role="button"],[onclick],[class*="back"],[id*="back"],[class*="home"],[id*="home"],[class*="exit"],[id*="exit"]');
            for (var i = 0; i < nodes.length; i++) {
                var el = nodes[i];
                if (!isBackControlCandidate(el)) continue;
                if (!el.__duelBackHidden) {
                    el.__duelBackHidden = true;
                    backHiddenNodes.push(el);
                }
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
            }
        } catch (e) { /* DOM scan unavailable — non-fatal */ }
    }

    function restoreBackControls() {
        for (var i = 0; i < backHiddenNodes.length; i++) {
            var el = backHiddenNodes[i];
            try {
                el.style.removeProperty('display');
                el.style.removeProperty('pointer-events');
            } catch (e) { /* ignore */ }
            el.__duelBackHidden = false;
        }
        backHiddenNodes = [];
    }

    function stopBackHider() {
        if (backHideObserver) { try { backHideObserver.disconnect(); } catch (e) { /* ignore */ } backHideObserver = null; }
        if (backHideTimer) { clearInterval(backHideTimer); backHideTimer = null; }
    }

    function startBackHider() {
        if (backHideObserver || backHideTimer) return;
        hideBackControls();
        try {
            backHideObserver = new MutationObserver(function () { hideBackControls(); });
            backHideObserver.observe(document.body || document.documentElement, { childList: true, subtree: true });
        } catch (e) { backHideObserver = null; }
        backHideTimer = setInterval(function () {
            if (resultSent) { stopBackHider(); restoreBackControls(); return; }
            hideBackControls();
        }, 600);
    }

    // ── 9. Public hooks for individual games ─────────────────────────────────
    window.__duelReport = function (type, payload) {
        payload = payload || {};
        if (type === 'score' || type === 'progress') {
            if (typeof payload.score === 'number') {
                lastScore = payload.score;
                if (payload.score > peakScore) peakScore = payload.score;
                pushTimeline(payload.score);
            }
            if (typeof payload.level === 'number') lastLevel = payload.level;
            emitProgress(true);
        } else if (type === 'finish' || type === 'game_over' || type === 'gameover') {
            submitResult(payload.died !== false);
        }
    };

    // ── 10. Init ─────────────────────────────────────────────────────────────
    function init() {
        showReadyOverlay(); // freeze input until the server's duel_start → DUEL_GO
        // Beat DUEL_READY every 250ms until DUEL_GO lands — the portal may
        // still be finishing its VS card / socket handshake when the server
        // already broadcast duel_start, so a single load-time emit can be
        // missed entirely.
        postDuel({ type: 'DUEL_READY', matchUuid: matchUuid, seed: String(seedParam) });
        readyBeat = setInterval(function () {
            if (goReceived) { clearInterval(readyBeat); readyBeat = null; return; }
            postDuel({ type: 'DUEL_READY', matchUuid: matchUuid, seed: String(seedParam) });
        }, 250);
        check();
        emitProgress(true);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
