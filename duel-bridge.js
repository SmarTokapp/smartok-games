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
    // Optional server-driven duration: ?durationMs=90000 (default 120s).
    var durationLimitMs = Math.max(15000, parseInt(params.get('durationMs'), 10) || 120000);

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

    function anyShown(selectors) {
        for (var i = 0; i < selectors.length; i++) {
            var nodes;
            try { nodes = document.querySelectorAll(selectors[i]); }
            catch (e) { continue; }
            for (var j = 0; j < nodes.length; j++) {
                if (isShown(nodes[j])) return true;
            }
        }
        return false;
    }

    function isRestartButton(el) {
        if (!el || el.tagName !== 'BUTTON' && el.getAttribute('role') !== 'button') return false;
        var sig = [
            el.id || '', typeof el.className === 'string' ? el.className : '',
            el.getAttribute('onclick') || '', el.getAttribute('data-i18n') || '',
            (el.textContent || '').trim().slice(0, 80)
        ].join(' ');
        return RESTART_TEXT_RE.test(sig);
    }

    // Neutralize restart controls while a duel result is pending — prevents
    // the player from overwriting the submitted run behind the portal's
    // victory/defeat modal.
    var neutralized = [];
    function lockRestartButtons() {
        var buttons = document.querySelectorAll('button, [role="button"], a.btn, .btn');
        for (var i = 0; i < buttons.length; i++) {
            var el = buttons[i];
            if (!isShown(el) || !isRestartButton(el)) continue;
            if (el.__duelLocked) continue;
            el.__duelLocked = true;
            neutralized.push(el);
            try {
                el.disabled = true;
                el.style.opacity = '0.45';
                el.style.pointerEvents = 'none';
                el.style.cursor = 'default';
                if (!el.getAttribute('title')) el.setAttribute('title', 'Duel run submitted — waiting for opponent');
                el.setAttribute('aria-disabled', 'true');
            } catch (e) { /* ignore */ }
        }
    }

    // ── 7. Result submission (exactly once per matchUuid) ─────────────────────
    function submitResult() {
        if (resultSent) return;
        resultSent = true;
        lockRestartButtons();
        var snap = currentSnapshot();
        // Final timeline sample so the ghost recording ends on the last score.
        pushTimeline(snap.score);
        postDuel({
            type: 'DUEL_RESULT',
            matchUuid: matchUuid,
            score: Math.round(snap.score),
            durationMs: elapsed(),
            timeline: timeline.slice()
        });
    }

    // ── 8. Main observation loop ─────────────────────────────────────────────
    var checkScheduled = false;
    function check() {
        checkScheduled = false;
        if (resultSent) return;

        var snap = currentSnapshot();
        var scoreChanged = lastScore === null || snap.score !== lastScore;
        var levelChanged = lastLevel === null || snap.level !== lastLevel;

        if (scoreChanged) {
            lastScore = snap.score;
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

        // Game-over screen visible → submit.
        if (anyShown(GAMEOVER_SELECTORS)) {
            submitResult();
            return;
        }
        // A visible restart button counts as game-over ONLY when the shared
        // gameplay bridge explicitly reports we're back on a menu/results
        // screen — otherwise mid-round "Restart Level" buttons would
        // prematurely end the duel.
        if (window.__smartokInGameplay === false) {
            var buttons = document.querySelectorAll('button, [role="button"]');
            for (var i = 0; i < buttons.length; i++) {
                var el = buttons[i];
                if (isShown(el) && isRestartButton(el)) {
                    submitResult();
                    return;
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
        lockRestartButtons();
        check();
    }, 250);

    // ── 9. Public hooks for individual games ─────────────────────────────────
    window.__duelReport = function (type, payload) {
        payload = payload || {};
        if (type === 'score' || type === 'progress') {
            if (typeof payload.score === 'number') {
                lastScore = payload.score;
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
