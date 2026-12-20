/* bintago opening animation: the index page opens as a drawing sheet being
   drafted. A plotter draws the frame, the title block and a three-view
   drawing of a bored plate, the drawing dissolves into the wordmark, and the
   sheet then slides away to reveal the page.

   Rules it keeps:
   - front page only (needs .bt-hero), never on chapters
   - readers who ask for reduced motion get the finished card as a still,
     with no drawing and no slide
   - plays on every arrival at the homepage: a fresh load, a return from
     another page of the site, and a restore from the browser cache
   - replayed on reload and on direct links
   - ?intro=0 turns it off, ?intro=1 forces it
   - decorative: aria-hidden, removed from the DOM when it ends, and it can
     never leave the page hidden if it fails halfway */
(function () {
    'use strict';
    var root = document.documentElement;
    if (!root) return;
    window.__btIntro = 1;

    function release() { root.removeAttribute('data-bt-intro'); }

    function play() {
    if (document.querySelector('.bti')) return;          /* one sheet at a time */
    if (!document.querySelector('.bt-hero')) { release(); return; }

    var query = window.URLSearchParams ? new URLSearchParams(location.search) : null;
    var force = query ? query.get('intro') : null;
    if (force === '0') { release(); return; }

    /* readers who ask for reduced motion still get the sheet, but as a still:
       the finished card for a moment, no drawing and no slide */
    var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var still = !!(reduce && reduce.matches && force !== '1');

    /* the sheet plays on every arrival at the homepage, including a return
       from another page of the site and a restore from the browser cache;
       ?intro=0 still turns it off */

    var CSS = [
        '.bti{position:fixed;inset:0;z-index:2147483000;overflow:hidden;display:grid;place-items:center;',
        'background:var(--bt-paper,#faf7f1);color:var(--bt-ink,#17130f);contain:layout paint;',
        'box-shadow:0 -28px 70px rgba(23,19,15,.18);will-change:transform;',
        'font-family:var(--bt-text,sans-serif)}',
        '.bti{background-image:radial-gradient(130% 85% at 50% -10%,rgba(255,255,255,.62),rgba(255,255,255,0) 62%)}',
        'html[data-theme="dark"] .bti{background-image:radial-gradient(130% 85% at 50% -10%,rgba(255,255,255,.045),rgba(255,255,255,0) 62%)}',
        '.bti *{box-sizing:border-box}',
        '.bti-grid{position:absolute;inset:0;opacity:0;transition:opacity 760ms ease;',
        'background-image:repeating-linear-gradient(30deg,rgba(18,67,60,.055) 0 1px,transparent 1px 30px),',
        'repeating-linear-gradient(-30deg,rgba(18,67,60,.055) 0 1px,transparent 1px 30px)}',
        'html[data-theme="dark"] .bti-grid{background-image:repeating-linear-gradient(30deg,rgba(124,201,176,.07) 0 1px,transparent 1px 30px),repeating-linear-gradient(-30deg,rgba(124,201,176,.07) 0 1px,transparent 1px 30px)}',
        '.bti.is-go .bti-grid{opacity:1}',
        '.bti-svg{position:absolute;inset:0;width:100%;height:100%;display:block;direction:ltr}',
        '.bti-svg [data-d]{fill:none;stroke-linecap:round;stroke-linejoin:round;',
        'stroke-dasharray:1;stroke-dashoffset:1;',
        'transition:stroke-dashoffset var(--t,520ms) var(--e,cubic-bezier(.33,1,.68,1)) var(--dl,0ms)}',
        '.bti.is-go .bti-svg [data-d]{stroke-dashoffset:0}',
        '.bti-svg [data-f]{opacity:0;transition:opacity var(--t,420ms) ease var(--dl,0ms)}',
        '.bti.is-go .bti-svg [data-f]{opacity:1}',
        '.bti-svg [data-w]{transition:clip-path var(--t,440ms) cubic-bezier(.33,1,.68,1) var(--dl,0ms)}',
        '.bti-svg .w-x{clip-path:inset(0 100% 0 0)}.bti.is-go .bti-svg .w-x{clip-path:inset(0 0 0 0)}',
        '.bti-svg .w-y{clip-path:inset(0 0 100% 0)}.bti.is-go .bti-svg .w-y{clip-path:inset(0 0 0 0)}',
        '.bti-svg .o{stroke:var(--bt-ink);stroke-width:2.4}',
        '.bti-svg .t{stroke:var(--bt-ink);stroke-width:1.2}',
        '.bti-svg .r{stroke:var(--bt-rule);stroke-width:1}',
        '.bti-svg .g{stroke:var(--bt-ink-3,#8d8378);stroke-width:1}',
        '.bti-svg .a{stroke:var(--bt-accent,#12433c);stroke-width:1.1}',
        '.bti-svg text{font-family:var(--bt-text,sans-serif);fill:var(--bt-ink-3,#8d8378);',
        'paint-order:stroke;stroke:var(--bt-paper,#faf7f1);stroke-width:3px;stroke-linejoin:round}',
        '.bti-svg .dim{fill:var(--bt-ink-2,#5d554d);font-size:15px;letter-spacing:.08em}',
        '.bti-svg .tag{font-size:9.5px;letter-spacing:.22em;text-transform:uppercase}',
        '.bti-svg .ar{font-size:11.5px;letter-spacing:0}',
        '.bti-svg .brand{fill:var(--bt-accent,#12433c);font-size:13px;font-weight:600;letter-spacing:.34em}',
        '.bti-views{transform-origin:52% 48%;transition:opacity 300ms ease,transform 700ms ease}',
        '.bti.is-plot .bti-views{opacity:0;transform:scale(1.035)}',
        '.bti-mark{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:grid;',
        'justify-items:center;align-content:center;gap:16px;padding:0 24px;pointer-events:none}',
        '.bti-word{display:block;overflow:hidden;height:1.06em;font-family:var(--bt-text,sans-serif);font-size:clamp(52px,10.4vw,116px);',
        'font-weight:500;letter-spacing:.045em;line-height:1.06;color:var(--bt-accent,#12433c);',
        'clip-path:inset(0 100% 0 0);transition:clip-path 700ms cubic-bezier(.16,1,.3,1)}',
        '.bti.is-mark .bti-word{clip-path:inset(0 0 0 0)}',
        '.bti-rule{width:min(320px,58vw);height:1px;background:var(--bt-brass,#a8813f);',
        'transform:scaleX(0);transition:transform 480ms cubic-bezier(.16,1,.3,1) 240ms}',
        '.bti.is-mark .bti-rule{transform:scaleX(1)}',
        '.bti-line{margin:0;font-size:13px;line-height:1.6;white-space:nowrap;letter-spacing:.02em;color:var(--bt-ink-3,#8d8378);',
        'opacity:0;transform:translateY(6px);transition:opacity 400ms ease 380ms,transform 400ms ease 380ms}',
        'html[lang="en"] .bti-line{font-size:11px;letter-spacing:.3em;text-transform:uppercase}',
        '.bti.is-mark .bti-line{opacity:1;transform:none}',
        '.bti-skip{position:absolute;bottom:34px;inset-inline-end:40px;padding:6px 2px;',
        'color:var(--bt-ink-3,#8d8378);font:inherit;font-size:11px;letter-spacing:.16em;',
        'opacity:0;transition:opacity 400ms ease 900ms;pointer-events:none}',
        '.bti.is-go .bti-skip{opacity:.72}',
        
        '.bti.is-out{transform:translateY(100%);transition:transform 680ms cubic-bezier(.76,0,.24,1)}',
        '.bti.is-out .bti-mark{opacity:0;transition:opacity 280ms ease}',
        'html.bti-armed main{opacity:0}',
        'html.bti-shown main{opacity:1;transition:opacity 340ms ease}',
        'html.bti-shown .bt-hero > *{animation:bti-rise 640ms cubic-bezier(.2,.7,.2,1) both}',
        'html.bti-shown .bt-hero > :nth-child(1){animation-delay:90ms}',
        'html.bti-shown .bt-hero > :nth-child(2){animation-delay:170ms}',
        'html.bti-shown .bt-hero > :nth-child(3){animation-delay:250ms}',
        'html.bti-shown .bt-hero > :nth-child(4){animation-delay:320ms}',
        'html.bti-shown .bt-hero > :nth-child(5){animation-delay:390ms}',
        '@keyframes bti-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
        '@media (prefers-reduced-motion: reduce){.bti:not(.bti-still){display:none}}',
        /* the still: everything drawn, nothing moving */
        '.bti-still .bti-grid,.bti-still .bti-svg [data-d],.bti-still .bti-svg [data-f],.bti-still .bti-views,' +
        '.bti-still .bti-word,.bti-still .bti-rule,.bti-still .bti-line{transition:none!important}',
        '.bti-still .bti-grid{opacity:1}',
        '.bti-still .bti-svg [data-d]{stroke-dashoffset:0}',
        '.bti-still .bti-svg [data-f]{opacity:1}',
        '.bti-still .bti-views{opacity:0}',
        '.bti-still .bti-word{clip-path:inset(0 0 0 0)}',
        '.bti-still .bti-rule{transform:none}',
        '.bti-still .bti-line{opacity:1;transform:none}',
        '.bti-still .bti-skip{opacity:0}',
        '.bti-still.is-out{transform:none;opacity:0;transition:opacity 200ms ease}'
    ].join('');

    /* ---------- the sheet ---------- */
    var marks = [[56, 56, 1, 1], [1144, 56, -1, 1], [56, 744, 1, -1], [1144, 744, -1, -1]]
        .map(function (c, i) {
            var x = c[0], y = c[1], sx = c[2], sy = c[3];
            return '<path data-d class="a" style="--dl:' + (250 + i * 45) + 'ms;--t:220ms" d="M' +
                (x - sx * 18) + ',' + y + 'H' + (x + sx * 10) +
                'M' + x + ',' + (y - sy * 18) + 'V' + (y + sy * 10) + '"/>';
        }).join('');

    var SVG = [
        '<svg class="bti-svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">',

        /* sheet: trim edge, border, corner marks, title block */
        '<rect data-d class="r" style="--dl:60ms;--t:620ms" x="34" y="34" width="1132" height="732" rx="2"/>',
        '<rect data-d class="t" style="--dl:100ms;--t:680ms" x="56" y="56" width="1088" height="688" rx="2"/>',
        marks,
        '<rect data-d class="t" style="--dl:400ms;--t:460ms" x="744" y="634" width="400" height="110"/>',
        '<path data-d class="r" style="--dl:470ms;--t:300ms" d="M944,634V744M744,690H1144"/>',
        '<text data-f class="brand" style="--dl:540ms" x="762" y="666">bintago</text>',
        '<text data-f class="ar" data-sub="" style="--dl:580ms" x="762" y="682">دليل الرسم الهندسي</text>',
        '<text data-f class="tag" style="--dl:610ms" x="962" y="662">ENGINEERING DRAWING</text>',
        '<text data-f class="tag" style="--dl:640ms" x="962" y="680">SHEET 01 / 17 TOPICS</text>',
        '<text data-f class="tag" style="--dl:670ms" x="762" y="716">SCALE 1:1</text>',
        '<text data-f class="tag" style="--dl:690ms" x="762" y="734">PLOTTED 18.12.2026</text>',
        '<text data-f class="tag" style="--dl:710ms" x="962" y="716">FIRST ANGLE</text>',
        '<text data-f class="tag" style="--dl:730ms" x="962" y="734">SHEET A3</text>',
        '<text data-f class="tag" style="--dl:760ms" x="70" y="722">ALL DIMENSIONS IN mm</text>',

        /* the drawing itself */
        '<g transform="translate(0,-66)"><g class="bti-views">',

        /* projection lines, drawn first and faint */
        '<g data-w class="w-y" style="--dl:530ms;--t:360ms">' +
            '<path class="g" stroke-dasharray="7 6" d="M400,452V518M640,452V518"/></g>',
        '<g data-w class="w-x" style="--dl:570ms;--t:360ms">' +
            '<path class="g" stroke-dasharray="7 6" d="M642,300H758M642,450H758"/></g>',

        /* front view and its bore */
        '<rect data-d class="o" style="--dl:620ms;--t:500ms" x="400" y="300" width="240" height="150"/>',
        '<circle data-d class="o" style="--dl:750ms;--t:460ms" cx="520" cy="375" r="42"/>',

        /* top view, below the front view: first angle */
        '<rect data-d class="o" style="--dl:800ms;--t:440ms" x="400" y="520" width="240" height="130"/>',
        '<g data-w class="w-y" style="--dl:900ms;--t:340ms">' +
            '<path class="t" stroke-dasharray="9 7" d="M478,522V648M562,522V648"/></g>',

        /* left side view, placed on the right: first angle */
        '<rect data-d class="o" style="--dl:930ms;--t:420ms" x="760" y="300" width="110" height="150"/>',
        '<g data-w class="w-x" style="--dl:1010ms;--t:320ms">' +
            '<path class="t" stroke-dasharray="9 7" d="M762,333H868M762,417H868"/></g>',

        /* centre lines */
        '<g data-w class="w-x" style="--dl:850ms;--t:400ms">' +
            '<path class="a" stroke-dasharray="16 5 3 5" d="M362,375H678"/></g>',
        '<g data-w class="w-y" style="--dl:870ms;--t:400ms">' +
            '<path class="a" stroke-dasharray="16 5 3 5" d="M520,272V478M520,504V664"/></g>',
        '<g data-w class="w-x" style="--dl:1060ms;--t:340ms">' +
            '<path class="a" stroke-dasharray="16 5 3 5" d="M746,375H884"/></g>',

        /* dimensions */
        '<g data-f class="g" style="--dl:1080ms;--t:300ms">' +
            '<path class="g" d="M400,652V702M640,652V702M400,302H354M400,450H354"/></g>',
        '<path data-d class="t" style="--dl:1120ms;--t:320ms" d="M400,690H640M364,300V450"/>',
        '<path data-d class="t" style="--dl:1180ms;--t:160ms" d="M412,684L400,690L412,696M628,684L640,690L628,696M358,312L364,300L370,312M358,438L364,450L370,438"/>',
        '<text data-f class="dim" style="--dl:1220ms;--t:340ms" x="520" y="678" text-anchor="middle">240</text>',
        '<text data-f class="dim" style="--dl:1240ms;--t:340ms" x="348" y="375" text-anchor="middle" transform="rotate(-90 348 375)">150</text>',
        '<path data-d class="a" style="--dl:1150ms;--t:280ms" d="M549,345L612,282H666"/>',
        '<path data-d class="a" style="--dl:1270ms;--t:160ms" d="M560,334L549,345L557,352"/>',
        '<text data-f class="dim" style="--dl:1290ms;--t:340ms" x="672" y="287">Ø84</text>',

        '</g></g></svg>'
    ].join('');

    /* ---------- build ---------- */
    var english = (root.getAttribute('lang') || 'ar').indexOf('en') === 0;
    var style = document.createElement('style');
    style.id = 'bti-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.className = 'bti';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
        '<div class="bti-grid"></div>' + SVG +
        '<div class="bti-mark">' +
            '<span class="bti-word">bintago</span>' +
            '<span class="bti-rule"></span>' +
            '<p class="bti-line">' + (english ? 'Engineering drawing guide' : 'دليل الرسم الهندسي') + '</p>' +
        '</div>' +
        '<span class="bti-skip">' + (english ? 'skip' : 'تخطّي') + '</span>';

    /* every drawn stroke gets a unit length so one CSS rule can plot it */
    Array.prototype.forEach.call(overlay.querySelectorAll('[data-d]'), function (el) {
        el.setAttribute('pathLength', '1');
    });

    if (english) {
        var sub = overlay.querySelector('[data-sub]');
        if (sub) {
            sub.textContent = 'DRAWING GUIDE';
            sub.setAttribute('class', 'tag');
        }
    }

    var narrow = window.matchMedia ? window.matchMedia('(max-width: 720px)') : null;
    var svgEl = overlay.querySelector('svg');
    function setFrame() {
        if (!svgEl) return;
        svgEl.setAttribute('viewBox', narrow && narrow.matches ? '330 200 414 530' : '0 0 1200 800');
    }
    setFrame();
    if (narrow && narrow.addEventListener) narrow.addEventListener('change', setFrame);

    var card = document.querySelector('.file-card');
    if (card && window.getComputedStyle) {
        var cs = window.getComputedStyle(card);
        ['--bt-ink', '--bt-ink-2', '--bt-ink-3', '--bt-rule', '--bt-paper', '--bt-wash',
         '--bt-accent', '--bt-brass', '--bt-display', '--bt-text'].forEach(function (token) {
            var value = cs.getPropertyValue(token);
            if (value && value.trim()) overlay.style.setProperty(token, value.trim());
        });
    }

    root.classList.add('bti-armed');
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    /* ---------- timeline ---------- */
    var timers = [];
    var started = false, finished = false;
    function at(ms, fn) { timers.push(window.setTimeout(fn, ms)); }
    function clearTimers() { for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]); timers = []; }

    function start() {
        if (started || finished) return;
        started = true;
        if (still) {
            overlay.classList.add('bti-still', 'is-go', 'is-plot', 'is-mark');
            at(1150, out);
            return;
        }
        overlay.classList.add('is-go');
        at(1620, function () { overlay.classList.add('is-plot'); });
        at(1690, function () { overlay.classList.add('is-mark'); });
        at(2450, out);
    }

    function out() {
        if (finished) return;
        finished = true;
        clearTimers();
        overlay.classList.add('is-out');
        document.body.style.overflow = '';
        root.classList.remove('bti-armed');
        root.classList.add('bti-shown');
        at(700, destroy);
    }

    function destroy() {
        clearTimers();
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        if (style.parentNode) style.parentNode.removeChild(style);
        if (narrow && narrow.removeEventListener) narrow.removeEventListener('change', setFrame);
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
        /* the hero rise finishes inside bti-shown; drop the class after it */
        window.setTimeout(function () { root.classList.remove('bti-shown'); }, 900);
    }

    overlay.addEventListener('click', out);
    overlay.addEventListener('wheel', out, { passive: true });
    overlay.addEventListener('touchstart', out, { passive: true });
    function onKey(event) {
        if (event.key === 'Tab' || event.metaKey || event.ctrlKey || event.altKey) return;
        out();
    }
    document.addEventListener('keydown', onKey);

    /* never leave the page hidden: a hard stop even if something throws */
    window.setTimeout(function () {
        if (!started) start();
    }, 2600);
    window.setTimeout(function () {
        if (overlay.parentNode) out();
    }, 9000);
    window.addEventListener('pagehide', destroy);

    release();
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(start);
        window.setTimeout(start, 300);
    } else {
        start();
    }
    }

    play();

    /* the browser can restore the homepage from its back-forward cache, which
       runs no script at all; without this the sheet would look gone to anyone
       who taps back into the page */
    window.addEventListener('pageshow', function (event) {
        if (event && event.persisted) play();
    });
})();
