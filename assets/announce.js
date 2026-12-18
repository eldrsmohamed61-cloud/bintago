/* bintago announcements: the public notice list and the owner's posting panel.
   Posts live in the Supabase table `announcements`; an optional file lives in
   the public `announcements` storage bucket. Readers see published posts only;
   the owner account writes. With no config or no JS the page stays empty. */
(function () {
    'use strict';

    var CFG = window.BT_SUPABASE || {};
    if (!CFG.url || !CFG.key) return;
    if (window.__btAnnBooted) return;
    window.__btAnnBooted = true;

    var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    var BUCKET = 'announcements';
    var MAX_BYTES = 20 * 1024 * 1024;

    var TEXT = {
        ar: {
            empty: 'مفيش إعلانات لسه. أول ما ينزل إعلان هيظهر هنا.',
            loading: 'بجيب الإعلانات',
            failed: 'مش قادر أجيب الإعلانات دلوقتي. جرّب تحديث الصفحة.',
            file: 'الملف المرفق',
            download: 'نزّل',
            formTitle: 'إعلان جديد',
            formTitleEdit: 'تعديل إعلان',
            title: 'العنوان',
            body: 'النص',
            fileField: 'ملف مرفق (اختياري)',
            fileHint: 'لحد ٢٠ ميجا. سيبه فاضي لو مفيش ملف.',
            publish: 'انشر',
            save: 'احفظ التعديل',
            cancel: 'إلغاء',
            uploading: 'برفع الملف',
            saving: 'بحفظ',
            saved: 'اتحفظ.',
            deleted: 'اتمسح.',
            confirmDelete: 'أمسح الإعلان ده خالص؟',
            visible: 'ظاهر',
            hidden: 'مخفي',
            hide: 'اخفيه',
            show: 'اظهره',
            edit: 'تعديل',
            del: 'حذف',
            noFile: 'مفيش ملف',
            replaceFile: 'استبدل الملف',
            removeFile: 'شيل الملف',
            tooBig: 'الملف أكبر من ٢٠ ميجا.',
            needTitle: 'اكتب عنوان الأول.',
            notOwner: 'الصفحة دي بتتفتح لحساب المالك بس.',
            allPosts: 'كل الإعلانات',
            newPost: 'إعلان جديد'
        },
        en: {
            empty: 'No announcements yet. The first one will show up here.',
            loading: 'Loading announcements',
            failed: 'I could not load the announcements. Refresh the page.',
            file: 'Attachment',
            download: 'Download',
            formTitle: 'New announcement',
            formTitleEdit: 'Edit announcement',
            title: 'Title',
            body: 'Text',
            fileField: 'Attachment (optional)',
            fileHint: 'Up to 20 MB. Leave it empty if there is no file.',
            publish: 'Publish',
            save: 'Save changes',
            cancel: 'Cancel',
            uploading: 'Uploading the file',
            saving: 'Saving',
            saved: 'Saved.',
            deleted: 'Deleted.',
            confirmDelete: 'Delete this announcement for good?',
            visible: 'Visible',
            hidden: 'Hidden',
            hide: 'Hide',
            show: 'Show',
            edit: 'Edit',
            del: 'Delete',
            noFile: 'No file',
            replaceFile: 'Replace file',
            removeFile: 'Remove file',
            tooBig: 'That file is over 20 MB.',
            needTitle: 'Give it a title first.',
            notOwner: 'Only the owner account can open this page.',
            allPosts: 'All announcements',
            newPost: 'New announcement'
        }
    };

    var CSS = [
        '.bt-ann{display:grid;gap:.5rem;border:1px solid var(--bt-rule);border-radius:14px;',
        'padding:1rem 1.1rem;background:var(--bt-paper);margin-block:.9rem}',
        '.bt-ann-date{margin:0;font-size:.78rem;letter-spacing:.04em;color:var(--bt-ink-3)}',
        '.bt-ann-title{margin:0;font-size:1.15rem;line-height:1.5;color:var(--bt-ink)}',
        '.bt-ann-body{margin:0;color:var(--bt-ink-2,#2c3a37);line-height:1.8}',
        '.bt-ann-body p{margin:0 0 .6rem}.bt-ann-body p:last-child{margin:0}',
        '.bt-ann-file{display:inline-flex;align-items:center;gap:.45rem;border:1px solid var(--bt-rule);',
        'border-radius:999px;padding:.45rem .85rem;text-decoration:none;color:var(--bt-accent);font-weight:600;font-size:.88rem}',
        '.bt-ann-file:hover{background:var(--bt-wash)}',
        '.bt-ann-empty{border:1px dashed var(--bt-rule);border-radius:14px;padding:1.4rem;color:var(--bt-ink-3);margin-block:1rem}',
        '.bt-ann-panel{border:1px solid var(--bt-rule);border-radius:16px;padding:1.1rem;margin-block:1.2rem;background:var(--bt-paper)}',
        '.bt-ann-panel h2{margin:0 0 .9rem;font-size:1.05rem;color:var(--bt-ink)}',
        '.bt-ann-form{display:grid;gap:.8rem}',
        '.bt-ann-form label{display:grid;gap:.35rem;font-weight:650;font-size:.9rem;color:var(--bt-ink)}',
        '.bt-ann-form input[type=text],.bt-ann-form textarea{box-sizing:border-box;inline-size:100%;',
        'border:1px solid var(--bt-rule);border-radius:10px;background:var(--bt-bg,#fff);color:inherit;',
        'font:inherit;padding:.6rem .7rem;line-height:1.7}',
        '.bt-ann-form textarea{min-height:9rem;resize:vertical}',
        '.bt-ann-form input[type=file]{font:inherit;font-size:.88rem}',
        '.bt-ann-hint{font-weight:400;font-size:.8rem;color:var(--bt-ink-3)}',
        '.bt-ann-actions{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}',
        '.bt-ann-btn{border:1px solid var(--bt-rule);background:var(--bt-paper);color:var(--bt-accent);',
        'border-radius:999px;padding:.5rem 1rem;font:inherit;font-weight:650;font-size:.88rem;cursor:pointer;min-height:38px}',
        '.bt-ann-btn:hover{background:var(--bt-wash)}',
        '.bt-ann-btn.is-primary{background:var(--bt-accent);border-color:var(--bt-accent);color:var(--bt-paper)}',
        '.bt-ann-btn.is-primary:hover{opacity:.92}',
        '.bt-ann-btn[disabled]{opacity:.5;cursor:default}',
        '.bt-ann-msg{margin:0;font-size:.86rem;color:var(--bt-ink-2,#2c3a37);min-height:1.2em}',
        '.bt-ann-msg.is-bad{color:#bb5852}',
        '.bt-ann-admin-list{list-style:none;margin:1.1rem 0 0;padding:0;display:grid;gap:.6rem}',
        '.bt-ann-admin-list li{border:1px solid var(--bt-rule);border-radius:12px;padding:.75rem .9rem;display:grid;gap:.45rem}',
        '.bt-ann-admin-top{display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline}',
        '.bt-ann-admin-top b{font-size:.98rem;color:var(--bt-ink)}',
        '.bt-ann-state{font-size:.74rem;border:1px solid var(--bt-rule);border-radius:999px;padding:.1rem .55rem;color:var(--bt-ink-3)}',
        '.bt-ann-state.is-on{color:var(--bt-accent);border-color:var(--bt-accent)}',
        '.bt-ann-admin-meta{font-size:.78rem;color:var(--bt-ink-3);margin:0}',
        '.bt-ann-admin-row-actions{display:flex;flex-wrap:wrap;gap:.4rem}'
    ].join('');

    function injectCss() {
        if (document.querySelector('style[data-bt-ann]')) return;
        var s = document.createElement('style');
        s.setAttribute('data-bt-ann', '');
        s.textContent = CSS;
        document.head.appendChild(s);
    }

    function lang() {
        return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
    }
    function t(key) {
        var pack = TEXT[lang()] || TEXT.ar;
        return pack[key] != null ? pack[key] : key;
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function locale() {
        return lang() === 'en' ? 'en-GB' : 'ar-EG';
    }
    function dateLabel(iso) {
        try {
            return new Date(iso).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
        } catch (e) { return ''; }
    }
    function paragraphs(body) {
        var out = String(body || '').split(/\n{1,}/).map(function (line) {
            var s = line.trim();
            return s ? '<p>' + esc(s) + '</p>' : '';
        }).join('');
        return out || '';
    }

    var libPromise = null;
    function lib() {
        if (libPromise) return libPromise;
        libPromise = new Promise(function (resolve) {
            if (window.supabase && window.supabase.createClient) {
                resolve(window.supabase.createClient(CFG.url, CFG.key));
                return;
            }
            var s = document.createElement('script');
            s.src = LIB;
            s.async = true;
            s.onload = function () {
                try { resolve(window.supabase.createClient(CFG.url, CFG.key)); }
                catch (e) { resolve(null); }
            };
            s.onerror = function () { resolve(null); };
            document.head.appendChild(s);
        });
        return libPromise;
    }

    /* ---------------- public list ---------------- */
    function renderList() {
        var root = document.getElementById('bt-announce-list');
        if (!root) return Promise.resolve();
        root.innerHTML = '<p class="bt-ann-empty">' + esc(t('loading')) + '…</p>';
        return lib().then(function (c) {
            if (!c) { root.innerHTML = '<p class="bt-ann-empty">' + esc(t('failed')) + '</p>'; return; }
            return c.from('announcements')
                .select('id,title,body,file_path,file_name,created_at')
                .eq('visible', true)
                .order('created_at', { ascending: false })
                .limit(100)
                .then(function (res) {
                    if (res.error) { root.innerHTML = '<p class="bt-ann-empty">' + esc(t('failed')) + '</p>'; return; }
                    var rows = res.data || [];
                    if (!rows.length) { root.innerHTML = '<p class="bt-ann-empty">' + esc(t('empty')) + '</p>'; return; }
                    root.innerHTML = rows.map(function (p) {
                        var file = '';
                        if (p.file_path) {
                            var url = c.storage.from(BUCKET).getPublicUrl(p.file_path).data.publicUrl;
                            file = '<p><a class="bt-ann-file" href="' + esc(url) + '" target="_blank" rel="noopener">' +
                                esc(p.file_name || t('file')) + ' · ' + esc(t('download')) + '</a></p>';
                        }
                        return '<article class="bt-ann">' +
                            '<p class="bt-ann-date">' + esc(dateLabel(p.created_at)) + '</p>' +
                            '<h2 class="bt-ann-title">' + esc(p.title) + '</h2>' +
                            '<div class="bt-ann-body">' + paragraphs(p.body) + '</div>' + file +
                            '</article>';
                    }).join('');
                });
        }).catch(function () {
            root.innerHTML = '<p class="bt-ann-empty">' + esc(t('failed')) + '</p>';
        });
    }

    /* ---------------- owner panel ---------------- */
    var state = { editing: null, busy: false, client: null, isAdmin: false };

    function panelHtml() {
        return '<section class="bt-ann-panel" id="bt-ann-panel" hidden>' +
            '<h2 id="bt-ann-form-title">' + esc(t('formTitle')) + '</h2>' +
            '<form class="bt-ann-form" id="bt-ann-form">' +
              '<label>' + esc(t('title')) +
                '<input type="text" name="title" maxlength="160" required></label>' +
              '<label>' + esc(t('body')) +
                '<textarea name="body" maxlength="8000"></textarea></label>' +
              '<label>' + esc(t('fileField')) +
                '<input type="file" name="file">' +
                '<span class="bt-ann-hint">' + esc(t('fileHint')) + '</span></label>' +
              '<div class="bt-ann-actions">' +
                '<button class="bt-ann-btn is-primary" type="submit" id="bt-ann-submit">' + esc(t('publish')) + '</button>' +
                '<button class="bt-ann-btn" type="button" id="bt-ann-cancel" hidden>' + esc(t('cancel')) + '</button>' +
                '<span class="bt-ann-msg" id="bt-ann-msg" role="status" aria-live="polite"></span>' +
              '</div>' +
            '</form>' +
            '<ul class="bt-ann-admin-list" id="bt-ann-admin-list"></ul>' +
            '</section>';
    }

    function adminRows(rows, client) {
        if (!rows.length) return '<li class="bt-ann-admin-meta">' + esc(t('empty')) + '</li>';
        return rows.map(function (p) {
            var fileNote = p.file_name ? esc(p.file_name) : esc(t('noFile'));
            return '<li data-id="' + esc(p.id) + '">' +
                '<div class="bt-ann-admin-top">' +
                  '<b>' + esc(p.title) + '</b>' +
                  '<span class="bt-ann-state' + (p.visible ? ' is-on' : '') + '">' +
                    esc(p.visible ? t('visible') : t('hidden')) + '</span>' +
                '</div>' +
                '<p class="bt-ann-admin-meta">' + esc(dateLabel(p.created_at)) + ' · ' + fileNote + '</p>' +
                '<div class="bt-ann-admin-row-actions">' +
                  '<button class="bt-ann-btn" type="button" data-act="edit">' + esc(t('edit')) + '</button>' +
                  '<button class="bt-ann-btn" type="button" data-act="toggle">' +
                    esc(p.visible ? t('hide') : t('show')) + '</button>' +
                  '<button class="bt-ann-btn" type="button" data-act="delete">' + esc(t('del')) + '</button>' +
                '</div>' +
              '</li>';
        }).join('');
    }

    function refreshAdminList() {
        var list = document.getElementById('bt-ann-admin-list');
        if (!list || !state.client) return Promise.resolve();
        return state.client.from('announcements')
            .select('id,title,body,file_path,file_name,visible,created_at')
            .order('created_at', { ascending: false })
            .limit(200)
            .then(function (res) {
                state.rows = (res && res.data) || [];
                list.innerHTML = adminRows(state.rows, state.client);
            });
    }

    function setMsg(text, bad) {
        var el = document.getElementById('bt-ann-msg');
        if (!el) return;
        el.textContent = text || '';
        el.className = 'bt-ann-msg' + (bad ? ' is-bad' : '');
    }

    function resetForm() {
        var form = document.getElementById('bt-ann-form');
        if (!form) return;
        form.reset();
        state.editing = null;
        var title = document.getElementById('bt-ann-form-title');
        if (title) title.textContent = t('formTitle');
        var submit = document.getElementById('bt-ann-submit');
        if (submit) { submit.textContent = t('publish'); submit.disabled = false; }
        var cancel = document.getElementById('bt-ann-cancel');
        if (cancel) cancel.hidden = true;
        setMsg('');
    }

    function safeName(name) {
        return String(name || 'file').replace(/[^\w.\-]+/g, '_').slice(-80);
    }

    function onSubmit(ev) {
        ev.preventDefault();
        if (state.busy) return;
        var form = ev.currentTarget;
        var titleEl = form.querySelector('input[name=title]');
        var bodyEl = form.querySelector('textarea[name=body]');
        var fileEl = form.querySelector('input[name=file]');
        var title = (titleEl && titleEl.value || '').trim();
        var body = (bodyEl && bodyEl.value || '').trim();
        var file = fileEl && fileEl.files && fileEl.files[0];
        if (!title) { setMsg(t('needTitle'), true); titleEl && titleEl.focus(); return; }
        if (file && file.size > MAX_BYTES) { setMsg(t('tooBig'), true); return; }

        var client = state.client;
        var submit = document.getElementById('bt-ann-submit');
        state.busy = true;
        if (submit) submit.disabled = true;

        var upload = Promise.resolve(null);
        if (file) {
            setMsg(t('uploading') + '…');
            var path = 'ann-' + Date.now() + '-' + safeName(file.name);
            upload = client.storage.from(BUCKET).upload(path, file, { cacheControl: '3600', upsert: false })
                .then(function (res) {
                    if (res.error) throw res.error;
                    return { path: path, name: file.name };
                });
        }

        upload.then(function (up) {
            setMsg(t('saving') + '…');
            var payload = { title: title, body: body };
            if (up) { payload.file_path = up.path; payload.file_name = up.name; }
            var p;
            if (state.editing) {
                payload.updated_at = new Date().toISOString();
                p = client.from('announcements').update(payload).eq('id', state.editing);
            } else {
                p = client.from('announcements').insert(payload);
            }
            return p.then(function (res) {
                if (res.error) throw res.error;
            });
        }).then(function () {
            state.busy = false;
            if (submit) submit.disabled = false;
            resetForm();
            setMsg(t('saved'));
            refreshAdminList();
            renderList();
        }).catch(function (err) {
            state.busy = false;
            if (submit) submit.disabled = false;
            setMsg((err && (err.message || err.error_description)) || t('failed'), true);
        });
    }

    function onListClick(ev) {
        var btn = ev.target.closest('button[data-act]');
        if (!btn) return;
        var li = btn.closest('li[data-id]');
        if (!li) return;
        var id = li.getAttribute('data-id');
        var row = (state.rows || []).filter(function (r) { return r.id === id; })[0];
        if (!row) return;
        var act = btn.getAttribute('data-act');
        var client = state.client;

        if (act === 'edit') {
            state.editing = id;
            var form = document.getElementById('bt-ann-form');
            form.querySelector('input[name=title]').value = row.title || '';
            form.querySelector('textarea[name=body]').value = row.body || '';
            var title = document.getElementById('bt-ann-form-title');
            if (title) title.textContent = t('formTitleEdit');
            var submit = document.getElementById('bt-ann-submit');
            if (submit) submit.textContent = t('save');
            var cancel = document.getElementById('bt-ann-cancel');
            if (cancel) cancel.hidden = false;
            setMsg('');
            document.getElementById('bt-ann-panel').scrollIntoView({ block: 'center' });
            return;
        }

        if (act === 'toggle') {
            client.from('announcements').update({ visible: !row.visible, updated_at: new Date().toISOString() }).eq('id', id)
                .then(function () { refreshAdminList(); renderList(); });
            return;
        }

        if (act === 'delete') {
            if (!window.confirm(t('confirmDelete'))) return;
            var filePath = row.file_path;
            client.from('announcements').delete().eq('id', id).then(function (res) {
                if (res.error) { setMsg(res.error.message || t('failed'), true); return; }
                if (filePath) client.storage.from(BUCKET).remove([filePath]);
                setMsg(t('deleted'));
                if (state.editing === id) resetForm();
                refreshAdminList();
                renderList();
            });
        }
    }

    function renderAdmin() {
        var root = document.getElementById('bt-announce-admin');
        if (!root) return Promise.resolve();
        injectCss();
        return lib().then(function (c) {
            state.client = c;
            if (!c) return;
            return c.auth.getSession().then(function (res) {
                var session = res && res.data ? res.data.session : null;
                if (!session) {
                    root.innerHTML = '<p class="bt-ann-empty">' + esc(t('notOwner')) + '</p>';
                    return;
                }
                return c.rpc('is_admin').then(function (r) {
                    var isAdmin = !!(r && r.data === true);
                    state.isAdmin = isAdmin;
                    if (!isAdmin) {
                        root.innerHTML = '<p class="bt-ann-empty">' + esc(t('notOwner')) + '</p>';
                        return;
                    }
                    root.innerHTML = panelHtml();
                    var panel = document.getElementById('bt-ann-panel');
                    if (panel) panel.hidden = false;
                    var form = document.getElementById('bt-ann-form');
                    if (form) form.addEventListener('submit', onSubmit);
                    var cancel = document.getElementById('bt-ann-cancel');
                    if (cancel) cancel.addEventListener('click', function (e) { e.preventDefault(); resetForm(); });
                    var list = document.getElementById('bt-ann-admin-list');
                    if (list) list.addEventListener('click', onListClick);
                    return refreshAdminList();
                });
            });
        }).catch(function () {
            var el = document.getElementById('bt-announce-admin');
            if (el) el.innerHTML = '<p class="bt-ann-empty">' + esc(t('failed')) + '</p>';
        });
    }

    function boot() {
        injectCss();
        if (document.getElementById('bt-announce-list')) renderList();
        if (document.getElementById('bt-announce-admin')) renderAdmin();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    /* the language toggle rewrites data-lang; repaint both views */
    try {
        var mo = new MutationObserver(function () {
            if (document.getElementById('bt-announce-list')) renderList();
            if (document.getElementById('bt-announce-admin') && state.client && state.isAdmin) {
                var form = document.getElementById('bt-ann-form');
                var keep = form ? {
                    title: form.querySelector('input[name=title]').value,
                    body: form.querySelector('textarea[name=body]').value
                } : null;
                renderAdmin().then(function () {
                    if (!keep || !form) return;
                    var f = document.getElementById('bt-ann-form');
                    if (!f) return;
                    f.querySelector('input[name=title]').value = keep.title;
                    f.querySelector('textarea[name=body]').value = keep.body;
                });
            }
        });
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
    } catch (e) { /* older browsers keep the first language */ }
})();
