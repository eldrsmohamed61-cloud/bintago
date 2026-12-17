// bintago app: theme (light/dark) and language (Arabic/English) switching.
// Static, no dependencies, no network. Choice is remembered per device.
(function () {
    var root = document.documentElement;
    var D = window.BT_I18N || { strings: {}, attrs: {}, ui: {} };
    var KEY_THEME = 'bt-theme';
    var KEY_LANG = 'bt-lang';
    var THEME_COLOR = { light: '#faf7f1', dark: '#131211' };

    var textOriginals = new WeakMap();
    var attrOriginals = new WeakMap();
    var titleOriginal = null;
    var themeBtn = null;
    var langBtn = null;

    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) {}
    }
    function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'ar'; }
    function theme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

    // UI strings that are not page text (quiz scoring, control labels)
    function ui(key) {
        var entry = D.ui && D.ui[key];
        if (!entry) return '';
        return entry[lang()] || entry.ar || '';
    }

    function lookup(key) {
        if (!key) return undefined;
        if (D.attrs && Object.prototype.hasOwnProperty.call(D.attrs, key)) return D.attrs[key];
        if (D.strings && Object.prototype.hasOwnProperty.call(D.strings, key)) return D.strings[key];
        return undefined;
    }

    function translate(langNow) {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
            var raw = textOriginals.has(node) ? textOriginals.get(node) : node.nodeValue;
            if (!raw) continue;
            var key = raw.trim();
            var en = D.strings && D.strings[key];
            if (en === undefined) continue;
            if (!textOriginals.has(node)) textOriginals.set(node, raw);
            if (langNow === 'en') {
                var lead = raw.match(/^\s*/)[0];
                var trail = raw.match(/\s*$/)[0];
                node.nodeValue = lead + en + trail;
            } else {
                node.nodeValue = raw;
            }
        }

        var elements = document.querySelectorAll('[aria-label], [title], [alt], meta[content]');
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            var store = attrOriginals.get(el);
            for (var a = 0; a < el.attributes.length; a++) {
                var name = el.attributes[a].name;
                if (name !== 'aria-label' && name !== 'title' && name !== 'alt' && name !== 'content') continue;
                var current = el.getAttribute(name);
                var original = store && store[name] !== undefined ? store[name] : current;
                var english = lookup(original ? original.trim() : '');
                if (english === undefined) continue;
                if (!store) { store = {}; attrOriginals.set(el, store); }
                if (store[name] === undefined) store[name] = original;
                el.setAttribute(name, langNow === 'en' ? english : original);
            }
        }

        var titleEl = document.querySelector('title');
        if (titleEl) {
            if (titleOriginal === null) titleOriginal = titleEl.textContent;
            var tEn = D.strings && D.strings[titleOriginal.trim()];
            if (tEn !== undefined) titleEl.textContent = langNow === 'en' ? tEn : titleOriginal;
        }
    }

    function applyLang(langNow, save) {
        root.setAttribute('data-lang', langNow);
        root.setAttribute('lang', langNow);
        root.setAttribute('dir', langNow === 'en' ? 'ltr' : 'rtl');
        var main = document.querySelector('main');
        if (main) {
            main.setAttribute('dir', langNow === 'en' ? 'ltr' : 'rtl');
            main.setAttribute('lang', langNow);
        }
        translate(langNow);
        if (save) write(KEY_LANG, langNow);
        syncControls();
        document.dispatchEvent(new CustomEvent('bt:langchange', { detail: { lang: langNow } }));
    }

    function applyTheme(themeNow, save) {
        root.setAttribute('data-theme', themeNow);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', THEME_COLOR[themeNow] || THEME_COLOR.light);
        if (save) write(KEY_THEME, themeNow);
        syncControls();
    }

    var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>';

    function buildControls() {
        var mast = document.querySelector('.bt-mast');
        if (!mast || mast.querySelector('.bt-tools')) return;
        var wrap = document.createElement('div');
        wrap.className = 'bt-tools';

        themeBtn = document.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'bt-tool';
        themeBtn.setAttribute('data-bt-theme', '');
        themeBtn.innerHTML = '<span class="bt-tool-icon" aria-hidden="true"></span><span class="bt-tool-text"></span>';

        langBtn = document.createElement('button');
        langBtn.type = 'button';
        langBtn.className = 'bt-tool';
        langBtn.setAttribute('data-bt-lang', '');
        langBtn.innerHTML = '<span class="bt-tool-text"></span>';

        themeBtn.addEventListener('click', function () {
            applyTheme(theme() === 'dark' ? 'light' : 'dark', true);
        });
        langBtn.addEventListener('click', function () {
            applyLang(lang() === 'en' ? 'ar' : 'en', true);
        });

        wrap.appendChild(themeBtn);
        wrap.appendChild(langBtn);
        mast.appendChild(wrap);
    }

    function syncControls() {
        if (!themeBtn || !langBtn) return;
        var isDark = theme() === 'dark';
        var icon = themeBtn.querySelector('.bt-tool-icon');
        var label = themeBtn.querySelector('.bt-tool-text');
        var themeLabel = ui(isDark ? 'themeToLight' : 'themeToDark');
        if (icon) icon.innerHTML = isDark ? ICON_SUN : ICON_MOON;
        if (label) label.textContent = themeLabel;
        themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeBtn.setAttribute('title', themeLabel);
        themeBtn.setAttribute('aria-label', themeLabel);

        var langLabel = ui('langLabel');
        var langText = langBtn.querySelector('.bt-tool-text');
        if (langText) langText.textContent = ui('langSwitch');
        langBtn.setAttribute('title', langLabel);
        langBtn.setAttribute('aria-label', langLabel);
    }

    function init() {
        applyTheme(theme(), false);
        buildControls();
        applyLang(lang(), false);
    }

    // Loaded at the end of <body>: the page content is parsed, so apply before first paint.
    if (document.body) {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }
})();
