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

    // ── 2. Outbound message pipe (iframe parent + RN WebView) ────────────────
    function postDuel(payload) {
        var raw;
        try { raw = JSON.stringify(payload); } catch (e) { return; }
        try {
            if (window.parent && window.parent !== window) {
                window.parent.postMessage(raw, '*');
            }
        } catch (e) { /* cross-origin parent — ignore */ }
        try {
            if (window.ReactNativeWebView &&
                typeof window.ReactNativeWebView.postMessage === 'function') {
                window.ReactNativeWebView.postMessage(raw);
            }
        } catch (e) { /* RN bridge unavailable — ignore */ }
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

    // Stricter check for game-over UI: the node must be genuinely on screen —
    // non-zero box, not transparent, not off-screen. Used ONLY for end-of-run
    // detection so hidden/inactive result DOM can't false-trigger a finish.
    function isGenuinelyVisible(el) {
        if (!isShown(el)) return false;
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
    var startTime = Date.now();
    var elapsed = function () { return Date.now() - startTime; };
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
    var resultSent = false;

    function emitProgress(force) {
        var now = Date.now();
        if (!force && now - lastProgressAt < 250) return; // ≤4 updates/sec
        lastProgressAt = now;
        postDuel({
            type: 'DUEL_PROGRESS',
            matchUuid: matchUuid,
            score: lastScore == null ? 0 : Math.round(lastScore),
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
    // Extra "back to menu" phrasing for the post-result lockdown only.
    var MENU_TEXT_RE = /(main\s*menu|back\s*to\s*(the\s*)?(menu|start|home)|men[uú]\s*(principal|de\s*inicio)|hauptmen[uü]|menu\s*principal|メニュー|主菜单|主目錄|القائمة\s*الرئيسية|मुख्य\s*मेनू)/i;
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

    // Neutralize restart/menu controls — aggressive mode (post-result) also
    // catches "Main Menu"/"Back to Menu" buttons that only exist on the
    // game-over screen.
    var neutralized = [];
    function lockRestartButtons(aggressive) {
        var buttons = document.querySelectorAll('button, [role="button"], a.btn, .btn, a');
        for (var i = 0; i < buttons.length; i++) {
            var el = buttons[i];
            if (!isShown(el) || !isClickable(el)) continue;
            var sig = buttonSig(el);
            var match = RESTART_TEXT_RE.test(sig) ||
                (aggressive && (GAMEOVER_BTN_RE.test(sig) || MENU_TEXT_RE.test(sig)));
            if (!match) continue;
            if (el.__duelLocked) continue;
            el.__duelLocked = true;
            neutralized.push(el);
            try {
                el.disabled = true;
                el.style.opacity = '0.4';
                el.style.pointerEvents = 'none';
                el.style.cursor = 'default';
                if (!el.getAttribute('title')) el.setAttribute('title', 'Duel run submitted — waiting for opponent');
                el.setAttribute('aria-disabled', 'true');
            } catch (e) { /* ignore */ }
        }
    }

    // ── 7. Result submission (exactly once per matchUuid) ─────────────────────
    // Peak score seen during the run — if the game resets its score node to
    // 0 the instant the game-over screen appears, we still submit the real
    // final score instead of 0.
    var peakScore = 0;

    function submitResult() {
        if (resultSent) return;
        resultSent = true;
        var snap = currentSnapshot();
        var finalScore = snap.score > 0 ? snap.score : (peakScore || snap.score);
        // Final timeline sample so the ghost recording ends on the last score.
        pushTimeline(finalScore);
        postDuel({
            type: 'DUEL_RESULT',
            matchUuid: matchUuid,
            score: Math.round(finalScore),
            durationMs: elapsed(),
            timeline: timeline.slice()
        });
        // Buttons are ONLY neutralized after DUEL_RESULT has actually been
        // emitted — never before, so pre-game menus stay clickable.
        lockRestartButtons(true); // aggressive: also kill "Main Menu" etc.
    }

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
                submitResult();
                return;
            }
            // A visible "Play Again" / "Try Again" / "Main Menu" button is a
            // game-over signal REGARDLESS of __smartokInGameplay — some games
            // never flip that flag on their results screen.
            var buttons = document.querySelectorAll('button, [role="button"], a.btn, .btn, a');
            for (var i = 0; i < buttons.length; i++) {
                var el = buttons[i];
                if (isGenuinelyVisible(el) && isClickable(el) && GAMEOVER_BTN_RE.test(buttonSig(el))) {
                    submitResult();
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
                        submitResult();
                        return;
                    }
                }
            }
        }

        // Duel time limit — the portal/server decides match length; when it
        // expires we submit whatever score was reached.
        if (elapsed() >= durationLimitMs) {
            submitResult();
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
        // Poll fallback: covers canvas-only games where DOM score nodes
        // never change (games should call __duelReport('score', ...) then).
        // Buttons are NEVER locked before the result is emitted; afterwards
        // we keep aggressive lockdown so late-appearing "Main Menu" buttons
        // are neutralized too.
        if (resultSent) lockRestartButtons(true);
        check();
    }, 250);

    // (d) Games that broadcast GAME_OVER / ROUND_END via postMessage or a
    // CustomEvent still finish the duel even with zero detectable DOM.
    try {
        window.addEventListener('message', function (ev) {
            var d = ev && ev.data;
            if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
            if (d && typeof d === 'object' &&
                /^(GAME_OVER|ROUND_END|GAMEOVER|GAME_COMPLETE)$/i.test(String(d.type || ''))) {
                submitResult();
            }
        });
        ['gameover', 'game_over', 'round_end', 'duel_finish'].forEach(function (name) {
            window.addEventListener(name, function () { submitResult(); });
        });
    } catch (e) { /* listener unavailable — DOM detection still covers us */ }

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
            submitResult();
        }
    };

    // ── 10. Init ─────────────────────────────────────────────────────────────
    function init() {
        postDuel({ type: 'DUEL_READY', matchUuid: matchUuid, seed: String(seedParam) });
        check();
        emitProgress(true);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
