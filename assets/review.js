/* bintago drawing review: a student photographs a drawing of the exercise and
   gets feedback against that lesson's own solution.

   The photo goes to the private bucket drawing-photos; the drawing-review edge
   function compares it with the solution text the lesson itself carries and
   returns what matches, what is missing and what to fix. Nothing is published:
   the site owner can see the photo, nobody else can.

   Without JS, without a network or without the config every page stays the
   static page it is now. */
(function () {
    'use strict';

    var CFG = window.BT_SUPABASE || {};
    if (!CFG.url || !CFG.key) return;
    if (window.__btReviewBooted) return;
    window.__btReviewBooted = true;

    var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    var BUCKET = 'drawing-photos';
    var FN = 'drawing-review';
    var MAX_SOURCE = 12 * 1024 * 1024;   // a phone photo we accept from the picker
    var LONG_SIDE = 1500;                // what we send
    var TARGET_BYTES = 1_100_000;        // what we aim for after compression

    var TEXT = {
        ar: {
            open: 'قيّم رسمتك',
            openSub: 'صوّر ورقتك، ونشوف اللي صح واللي محتاج تظبيط',
            openTop: 'صوّر رسمتك وخد تقييم على حل التمرين — في أي تمرين في الفصل',
            chooseEx: 'التمرين اللي بترسمه',
            choosePick: 'اختار التمرين',
            chooseHint: 'التقييم بيقارن رسمتك بحل التمرين اللي تختاره.',
            needEx: 'اختار التمرين الأول، عشان أقارن بحله الصح.',
            title: 'تصحيح رسمتك',
            privacy: 'الصورة هتتحفظ على سيرفر الموقع، ومالك الموقع يقدر يشوفها. متصوّرش ورقة فيها حاجة مش عايز حد يشوفها.',
            steps: 'صوّر الورقة كلها من فوق، في نور كويس، والكاميرا ثابتة. خلي الرسمة تملأ الصورة.',
            pick: 'صوّر رسمتك',
            pickAlt: 'أو اختار صورة من الجهاز',
            send: 'ابعت للتصحيح',
            again: 'جرّب صورة تانية',
            close: 'اقفل',
            checking: 'بشوف الصورة',
            uploading: 'برفع الصورة',
            judging: 'بقارن رسمتك بحل الدرس',
            tooBig: 'الصورة كبيرة أوي. جرّب تصوّر من بعيد شوية.',
            notImage: 'الملف ده مش صورة.',
            blurry: 'الصورة مش واضحة (مهزوزة). ثبّت إيدك وجرّب تاني.',
            dark: 'الصورة ضلمة. صوّر في نور أحسن.',
            bright: 'الصورة فاتحة أوي والخط باين. جرّب تصوّر من غير فلاش.',
            noInk: 'مش شايف رسمة في الصورة. قرّب الكاميرا من الورقة وخلي الرسمة تملأ الإطار.',
            busy: 'المصحح مشغول دلوقتي. جرّب تاني بعد دقيقة.',
            limited: 'وصلت لحد التصحيحات النهاردة. جرّب تاني بكرة.',
            failed: 'حصلت مشكلة والتصحيح ماجاش. جرّب تاني.',
            network: 'مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.',
            verdictCorrect: 'الرسمة مطابقة للحل',
            verdictNeeds: 'فيه حاجات محتاجة تظبيط',
            verdictCant: 'مش قادر أحكم من الصورة دي',
            verdictRetake: 'الصورة محتاجة تتاخد تاني',
            score: 'النسبة',
            right: 'صح',
            wrong: 'غلط',
            missing: 'ناقص',
            unclear: 'مش باين',
            fixes: 'اللي تعمله',
            checked: 'اللي اتشيّك عليه',
            retake: 'خد الصورة تاني',
            foot: 'التقييم على النقط اللي في حل الدرس، ومش بديل عن تصحيح المدرّس.',
            dashTitle: 'رسم الطلبة',
            dashEmpty: 'لسه محدش بعت رسمة.',
            dashLoading: 'بجمع الأرقام',
            dashAll: 'كل المحاولات',
            dashNeeds: 'محتاجة تظبيط',
            dashRetake: 'صور اتطلب إعادتها',
            dashTop: 'أكتر الأخطاء',
            dashWhere: 'أكتر التمارين',
            dashRecent: 'آخر المحاولات',
            dashNone: '—',
            noReview: 'التمرين ده مش فيه حل مكتوب، فمفيش تصحيح تلقائي.',
            notOwner: 'الصفحة دي للمالك بس.'
        },
        en: {
            open: 'Review my drawing',
            openSub: 'Photograph your sheet and see what is right and what needs fixing',
            openTop: 'Photograph your drawing and get it checked against the lesson solution',
            chooseEx: 'The exercise you are drawing',
            choosePick: 'Choose the exercise',
            chooseHint: 'The review compares your drawing with the solution of the exercise you pick.',
            needEx: 'Pick the exercise first, so I compare against the right solution.',
            title: 'Review your drawing',
            privacy: 'Your photo is stored on the site\u2019s server and the site owner can see it. Do not photograph a page you would not want seen.',
            steps: 'Photograph the whole sheet from above, in good light, with the camera steady. Let the drawing fill the frame.',
            pick: 'Take a photo',
            pickAlt: 'Or choose a file',
            send: 'Send for review',
            again: 'Try another photo',
            close: 'Close',
            checking: 'Checking the photo',
            uploading: 'Uploading',
            judging: 'Comparing your drawing with the lesson solution',
            tooBig: 'That photo is too large. Step back a little and try again.',
            notImage: 'That file is not an image.',
            blurry: 'The photo is not sharp. Hold the phone steady and try again.',
            dark: 'The photo is too dark. Move to better light.',
            bright: 'The photo is washed out. Try again without the flash.',
            noInk: 'I cannot see a drawing in this photo. Move closer so the drawing fills the frame.',
            busy: 'The checker is busy right now. Try again in a minute.',
            limited: 'You have reached today\u2019s reviews. Try again tomorrow.',
            failed: 'Something went wrong and no review came back. Try again.',
            network: 'I could not reach the server. Check your connection and try again.',
            verdictCorrect: 'Matches the lesson solution',
            verdictNeeds: 'Needs fixing',
            verdictCant: 'I cannot tell from this photo',
            verdictRetake: 'Retake the photo',
            score: 'Score',
            right: 'right',
            wrong: 'wrong',
            missing: 'missing',
            unclear: 'not visible',
            fixes: 'What to fix',
            checked: 'What was checked',
            retake: 'Retake the photo',
            foot: 'Judged against the lesson\u2019s own solution. It does not replace your teacher\u2019s marking.',
            dashTitle: 'Student drawings',
            dashEmpty: 'No drawings sent yet.',
            dashLoading: 'Gathering the numbers',
            dashAll: 'Reviews',
            dashNeeds: 'Needed fixing',
            dashRetake: 'Retakes asked for',
            dashTop: 'Most common mistakes',
            dashWhere: 'Most reviewed exercises',
            dashRecent: 'Latest reviews',
            dashNone: '\u2014',
            noReview: 'This exercise has no written solution, so it has no automatic review.',
            notOwner: 'This page is for the owner only.'
        }
    };

    var CATS = {
        ar: {
            line_type: 'نوع الخط (ظاهر/مخفي/محور)',
            hidden_lines: 'الخطوط المخفية',
            missing_line: 'خط ناقص',
            extra_line: 'خط زيادة',
            position: 'مكان العنصر',
            shape: 'شكل العنصر',
            dimension: 'الأبعاد',
            scale: 'المقياس',
            projection: 'المساقط',
            construction_step: 'خطوات الإنشاء',
            label: 'التسميات',
            paper_layout: 'ترتيب الورقة',
            other: 'حاجة تانية'
        },
        en: {
            line_type: 'Line type (visible/hidden/axis)',
            hidden_lines: 'Hidden lines',
            missing_line: 'Missing line',
            extra_line: 'Extra line',
            position: 'Position of a feature',
            shape: 'Shape of a feature',
            dimension: 'Dimensions',
            scale: 'Scale',
            projection: 'Views',
            construction_step: 'Construction steps',
            label: 'Labels',
            paper_layout: 'Sheet layout',
            other: 'Other'
        }
    };

    var CSS = [
        '.bt-rv{margin-block:.9rem;border:1px solid var(--bt-rule);border-radius:14px;padding:.9rem 1rem;background:var(--bt-paper)}',
        '.bt-rv-top{margin-block:1rem 1.2rem}',
        '.bt-rv-top .bt-rv-open{box-shadow:0 10px 26px rgba(18,67,60,.18)}',
        '.bt-rv-choose{display:grid;gap:.35rem;font-weight:650;font-size:.9rem;color:var(--bt-ink)}',
        '.bt-rv-choose small{font-weight:400;font-size:.8rem;color:var(--bt-ink-3)}',
        '.bt-rv-select{box-sizing:border-box;inline-size:100%;border:1px solid var(--bt-rule);border-radius:10px;',
        'background:var(--bt-bg,#fff);color:inherit;font:inherit;padding:.6rem .7rem;line-height:1.6}',
        '.bt-rv-open{display:flex;align-items:center;gap:.7rem;border:1px solid var(--bt-accent);',
        'background:var(--bt-accent);color:var(--bt-paper);border-radius:14px;padding:.7rem 1.1rem;',
        'font:inherit;font-weight:700;font-size:.95rem;cursor:pointer;min-height:48px;text-align:start;inline-size:100%}',
        '.bt-rv-open svg{inline-size:26px;block-size:26px;flex:none}',
        '.bt-rv-open span{display:grid;gap:.15rem}',
        '.bt-rv-open small{font-weight:500;font-size:.78rem;line-height:1.5;opacity:.92}',
        '.bt-rv-open:hover{opacity:.92}',
        '.bt-rv-panel{margin-top:.8rem;display:grid;gap:.7rem}',
        '.bt-rv-panel[hidden]{display:none}',
        '.bt-rv-privacy{margin:0;font-size:.86rem;line-height:1.75;color:var(--bt-ink);',
        'border-inline-start:3px solid var(--bt-brass);background:var(--bt-wash);padding:.6rem .8rem;border-radius:8px}',
        '.bt-rv-steps{margin:0;font-size:.86rem;line-height:1.75;color:var(--bt-ink-2)}',
        '.bt-rv-pick{display:inline-flex;align-items:center;gap:.5rem;justify-content:center;cursor:pointer;',
        'border:1px dashed var(--bt-rule);border-radius:12px;padding:.8rem 1rem;font-weight:650;font-size:.9rem;',
        'color:var(--bt-accent);background:var(--bt-bg,#fff)}',
        '.bt-rv-pick input{position:absolute;inline-size:1px;block-size:1px;opacity:0;pointer-events:none}',
        '.bt-rv-preview{margin:0;display:grid;gap:.4rem}',
        '.bt-rv-preview img{inline-size:min(100%,340px);border-radius:10px;border:1px solid var(--bt-rule);display:block}',
        '.bt-rv-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}',
        '.bt-rv-btn{border:1px solid var(--bt-rule);background:var(--bt-paper);color:var(--bt-accent);border-radius:999px;',
        'padding:.5rem 1rem;font:inherit;font-weight:650;font-size:.86rem;cursor:pointer;min-height:38px}',
        '.bt-rv-btn:hover{background:var(--bt-wash)}',
        '.bt-rv-btn.is-primary{background:var(--bt-accent);border-color:var(--bt-accent);color:var(--bt-paper)}',
        '.bt-rv-btn[disabled]{opacity:.5;cursor:default}',
        '.bt-rv-msg{margin:0;font-size:.86rem;line-height:1.7;color:var(--bt-ink-2);min-height:1.2em}',
        '.bt-rv-msg.is-bad{color:#bb5852}',
        '.bt-rv-result{display:grid;gap:.7rem;border-top:1px solid var(--bt-rule);padding-top:.8rem}',
        '.bt-rv-verdict{display:inline-flex;align-items:center;gap:.45rem;border-radius:999px;padding:.4rem .9rem;',
        'font-weight:750;font-size:.86rem;border:1px solid var(--bt-rule)}',
        '.bt-rv-verdict[data-v=correct]{background:rgba(31,122,90,.12);border-color:rgba(31,122,90,.4);color:#1c6b4f}',
        '.bt-rv-verdict[data-v=needs_work]{background:rgba(187,88,82,.12);border-color:rgba(187,88,82,.4);color:#a1463f}',
        '.bt-rv-verdict[data-v=cannot_tell],.bt-rv-verdict[data-v=retake]{background:var(--bt-wash);color:var(--bt-ink-2)}',
        '.bt-rv-sum{margin:0;line-height:1.85;font-size:.92rem}',
        '.bt-rv-list{list-style:none;margin:0;padding:0;display:grid;gap:.45rem}',
        '.bt-rv-list li{display:grid;grid-template-columns:auto 1fr;gap:.55rem;align-items:start;',
        'border:1px solid var(--bt-rule);border-radius:10px;padding:.5rem .6rem;font-size:.87rem;line-height:1.7}',
        '.bt-rv-mark{font-weight:800;font-size:.78rem;padding:.15rem .45rem;border-radius:6px;white-space:nowrap;margin-top:.15rem}',
        '.bt-rv-mark[data-s=ok]{background:rgba(31,122,90,.14);color:#1c6b4f}',
        '.bt-rv-mark[data-s=wrong],.bt-rv-mark[data-s=missing]{background:rgba(187,88,82,.14);color:#a1463f}',
        '.bt-rv-mark[data-s=unclear]{background:var(--bt-wash);color:var(--bt-ink-2)}',
        '.bt-rv-h{margin:.2rem 0 0;font-size:.8rem;letter-spacing:.03em;color:var(--bt-ink-3);text-transform:uppercase}',
        '.bt-rv-foot{margin:0;font-size:.78rem;line-height:1.7;color:var(--bt-ink-3)}',
        '.bt-rv-stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:.6rem;margin-block:.8rem}',
        '.bt-rv-stat div{border:1px solid var(--bt-rule);border-radius:12px;padding:.7rem .8rem;background:var(--bt-paper)}',
        '.bt-rv-stat b{display:block;font-size:1.35rem;line-height:1.2}',
        '.bt-rv-stat span{font-size:.78rem;color:var(--bt-ink-3)}',
        '.bt-rv-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,132px),1fr));gap:.6rem;margin-top:.7rem}',
        '.bt-rv-thumbs figure{margin:0;display:grid;gap:.25rem}',
        '.bt-rv-thumbs img{inline-size:100%;aspect-ratio:3/4;object-fit:cover;border-radius:8px;border:1px solid var(--bt-rule)}',
        '.bt-rv-thumbs figcaption{font-size:.72rem;line-height:1.5;color:var(--bt-ink-3)}'
    ].join('');

    function lang() {
        var l = document.documentElement.getAttribute('data-lang');
        if (l) return l === 'en' ? 'en' : 'ar';
        return document.documentElement.lang === 'en' ? 'en' : 'ar';
    }
    function t(key) {
        var pack = TEXT[lang()] || TEXT.ar;
        return pack[key] != null ? pack[key] : key;
    }
    function cat(code) {
        var pack = CATS[lang()] || CATS.ar;
        return pack[code] || pack.other;
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function injectCss() {
        if (document.querySelector('style[data-bt-review]')) return;
        var st = document.createElement('style');
        st.setAttribute('data-bt-review', '');
        st.textContent = CSS;
        document.head.appendChild(st);
    }

    /* ---------------- supabase ---------------- */

    var client = null;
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

    /* ---------------- page slug ---------------- */

    var DIRS = ['basics', 'projection', 'sections', 'isometric', 'dimensions', 'intersections', 'practice'];
    var FILES = ['constructions', 'auxiliary', 'third-view', 'tolerances', 'pictorial', 'descriptive',
        'solids', 'operations', 'fasteners', 'mechanisms', 'steel', 'assembly', 'cad', 'glossary', 'studio'];

    function pageSlug() {
        var path = location.pathname.replace(/\/index\.html$/, '/');
        var parts = path.split('/').filter(Boolean);
        if (!parts.length) return '';
        var last = parts[parts.length - 1];
        if (/\.html$/.test(last)) return last.replace(/\.html$/, '');
        return DIRS.indexOf(last) >= 0 ? last : '';
    }

    /* ---------------- image work ---------------- */

    function readImage(file) {
        return new Promise(function (resolve, reject) {
            var url = URL.createObjectURL(file);
            var img = new Image();
            img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
            img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
            img.src = url;
        });
    }

    function drawToCanvas(img, longSide) {
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        var s = Math.min(1, longSide / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * s));
        c.height = Math.max(1, Math.round(h * s));
        var g = c.getContext('2d');
        g.fillStyle = '#fff';
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        return c;
    }

    function toBlob(canvas, quality) {
        return new Promise(function (resolve) {
            if (canvas.toBlob) {
                canvas.toBlob(function (b) { resolve(b); }, 'image/jpeg', quality);
            } else {
                var d = canvas.toDataURL('image/jpeg', quality);
                resolve(dataUrlToBlob(d));
            }
        });
    }

    function dataUrlToBlob(d) {
        var parts = d.split(',');
        var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/jpeg';
        var bin = atob(parts[1]);
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return new Blob([arr], { type: mime });
    }

    /* sharpness / light / ink: cheap checks that stop a bad photo before it
       costs the student a review */
    function quality(canvas) {
        var small = document.createElement('canvas');
        var s = Math.min(1, 420 / Math.max(canvas.width, canvas.height));
        small.width = Math.max(8, Math.round(canvas.width * s));
        small.height = Math.max(8, Math.round(canvas.height * s));
        var g = small.getContext('2d');
        g.drawImage(canvas, 0, 0, small.width, small.height);
        var data = g.getImageData(0, 0, small.width, small.height).data;
        var W = small.width, H = small.height;
        var grey = new Float32Array(W * H);
        var sum = 0;
        for (var i = 0, p = 0; i < data.length; i += 4, p++) {
            var v = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            grey[p] = v;
            sum += v;
        }
        var mean = sum / grey.length;
        var lapSum = 0, lapSq = 0, n = 0;
        for (var y = 1; y < H - 1; y++) {
            for (var x = 1; x < W - 1; x++) {
                var idx = y * W + x;
                var lap = -4 * grey[idx] + grey[idx - 1] + grey[idx + 1] + grey[idx - W] + grey[idx + W];
                lapSum += lap; lapSq += lap * lap; n++;
            }
        }
        var lapVar = n ? (lapSq / n) - Math.pow(lapSum / n, 2) : 0;
        var thr = Math.max(60, mean - 45);
        var ink = 0;
        for (var k = 0; k < grey.length; k++) if (grey[k] < thr) ink++;
        ink = ink / grey.length;
        return { mean: mean, lapVar: lapVar, ink: ink };
    }

    function checkPhoto(canvas) {
        var q = quality(canvas);
        if (q.mean < 62) return { ok: false, why: 'dark' };
        if (q.mean > 240) return { ok: false, why: 'bright' };
        if (q.lapVar < 5) return { ok: false, why: 'blurry' };
        if (q.ink < 0.0012) return { ok: false, why: 'noInk' };
        return { ok: true, q: q };
    }

    function uuid() {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }

    /* ---------------- exercise blocks ---------------- */

    var DRAW = /(ارسم|ارسمي|اسكتش|على ورقة|على ورق|draw|sketch)/i;

    function isDrill(block) {
        return !!block.querySelector('form, input, select, textarea') || !!block.querySelector('.bt-grade');
    }

    function blockPrompt(block) {
        var details = block.querySelector('details');
        var p = block.querySelector('p.file-paragraph');
        if (details && p && details.contains(p)) {
            // the first paragraph sits inside the details: take the one before it
            var all = block.querySelectorAll('p.file-paragraph');
            for (var i = 0; i < all.length; i++) if (!details.contains(all[i])) return all[i].textContent.trim();
            return '';
        }
        return p ? p.textContent.trim() : '';
    }

    function hasSolution(block) {
        var d = block.querySelector('details');
        if (!d) return false;
        return !!d.querySelector('p.file-paragraph');
    }

    function drawableBlocks() {
        var out = [];
        Array.prototype.forEach.call(document.querySelectorAll('article.bt-draw'), function (block, i) {
            if (isDrill(block)) return;
            var prompt = blockPrompt(block);
            if (!prompt) return;
            var h = block.querySelector('h3');
            out.push({
                node: block,
                index: i + 1,
                title: h ? h.textContent.trim() : '',
                prompt: prompt
            });
        });
        return out;
    }

    function cameraIcon() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.6l1.1-1.6A1.5 1.5 0 0 1 9.5 3.7h5a1.5 1.5 0 0 1 1.3.7L16.9 6h1.6A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/>' +
            '<circle cx="12" cy="12.4" r="3.4"/></svg>';
    }

    function attach() {
        var slug = pageSlug();
        if (!slug || (DIRS.indexOf(slug) < 0 && FILES.indexOf(slug) < 0)) return;
        drawableBlocks().forEach(function (item) {
            var block = item.node;
            if (block.getAttribute('data-bt-rv')) return;
            block.setAttribute('data-bt-rv', 'ready');
            var host = document.createElement('div');
            host.className = 'bt-rv';
            host.innerHTML = '<button type="button" class="bt-rv-open">' + cameraIcon() +
                '<span><b>' + esc(t('open')) + '</b><small>' + esc(t('openSub')) + '</small></span>' +
                '</button>';
            var anchor = block.querySelector('details') || block.lastElementChild;
            if (anchor && anchor.parentNode === block) block.insertBefore(host, anchor.nextSibling);
            else block.appendChild(host);
            host.querySelector('.bt-rv-open').addEventListener('click', function () {
                openPanel(host, slug, item.index, null);
            });
        });
    }

    /* the entry point he asked for: right under the chapter title, before the lesson */
    function topBar() {
        var slug = pageSlug();
        if (!slug || (DIRS.indexOf(slug) < 0 && FILES.indexOf(slug) < 0)) return;
        var list = drawableBlocks();
        if (!list.length) return;
        var head = document.querySelector('header.bt-module-intro');
        if (!head || document.querySelector('.bt-rv-top')) return;
        var bar = document.createElement('div');
        bar.className = 'bt-rv-top';
        bar.innerHTML = '<button type="button" class="bt-rv-open">' + cameraIcon() +
            '<span><b>' + esc(t('open')) + '</b><small>' + esc(t('openTop')) + '</small></span></button>';
        head.insertAdjacentElement('afterend', bar);
        bar.querySelector('.bt-rv-open').addEventListener('click', function () {
            openPanel(bar, slug, null, list);
        });
    }

    /* ---------------- the panel ---------------- */

    function openPanel(host, slug, blockIndex, list) {
        if (host.getAttribute('data-open') === '1') {
            var p0 = host.querySelector('.bt-rv-panel');
            if (p0) p0.hidden = !p0.hidden;
            return;
        }
        host.setAttribute('data-open', '1');
        var panel = document.createElement('div');
        panel.className = 'bt-rv-panel';
        var picker = '';
        if (!blockIndex && list && list.length) {
            picker = '<label class="bt-rv-choose"><span>' + esc(t('chooseEx')) + '</span>' +
                '<select class="bt-rv-select"><option value="">' + esc(t('choosePick')) + '</option>';
            list.forEach(function (item) {
                var label = (item.title ? item.title + ' — ' : '') + item.prompt.slice(0, 70);
                picker += '<option value="' + item.index + '">' + esc(label) + '</option>';
            });
            picker += '</select><small>' + esc(t('chooseHint')) + '</small></label>';
        }
        panel.innerHTML =
            picker +
            '<p class="bt-rv-privacy">' + esc(t('privacy')) + '</p>' +
            '<p class="bt-rv-steps">' + esc(t('steps')) + '</p>' +
            '<label class="bt-rv-pick"><span>' + esc(t('pick')) + '</span>' +
            '<input type="file" accept="image/*" capture="environment"></label>' +
            '<p class="bt-rv-msg"></p>' +
            '<div class="bt-rv-preview" hidden><img alt=""></div>' +
            '<div class="bt-rv-row"><button type="button" class="bt-rv-btn is-primary bt-rv-send" disabled>' + esc(t('send')) + '</button>' +
            '<button type="button" class="bt-rv-btn bt-rv-close">' + esc(t('close')) + '</button></div>' +
            '<div class="bt-rv-result" hidden></div>';
        host.appendChild(panel);

        var input = panel.querySelector('input[type=file]');
        var msg = panel.querySelector('.bt-rv-msg');
        var preview = panel.querySelector('.bt-rv-preview');
        var previewImg = preview.querySelector('img');
        var send = panel.querySelector('.bt-rv-send');
        var result = panel.querySelector('.bt-rv-result');
        var state = { blob: null, canvas: null, block: blockIndex || 0 };

        var chooser = panel.querySelector('.bt-rv-select');
        if (chooser) {
            chooser.addEventListener('change', function () {
                state.block = Number(chooser.value) || 0;
                result.hidden = true;
                send.disabled = !(state.blob && state.block);
            });
        }

        panel.querySelector('.bt-rv-close').addEventListener('click', function () {
            panel.hidden = true;
        });

        input.addEventListener('change', function () {
            var file = input.files && input.files[0];
            if (!file) return;
            result.hidden = true;
            send.disabled = true;
            state.blob = null;
            if (!/^image\//.test(file.type)) { say(msg, t('notImage'), true); return; }
            if (file.size > MAX_SOURCE) { say(msg, t('tooBig'), true); return; }
            say(msg, t('checking'), false);
            readImage(file).then(function (img) {
                var canvas = drawToCanvas(img, LONG_SIDE);
                var gate = checkPhoto(canvas);
                if (!gate.ok) {
                    say(msg, t(gate.why), true);
                    preview.hidden = true;
                    return;
                }
                state.canvas = canvas;
                return toBlob(canvas, 0.82).then(function (blob) {
                    if (blob && blob.size > TARGET_BYTES) {
                        return toBlob(canvas, 0.66).then(function (smaller) {
                            if (smaller && smaller.size > TARGET_BYTES) {
                                var c2 = drawToCanvas(img, 1100);
                                return toBlob(c2, 0.7);
                            }
                            return smaller;
                        });
                    }
                    return blob;
                }).then(function (blob) {
                    if (!blob) { say(msg, t('failed'), true); return; }
                    state.blob = blob;
                    previewImg.src = URL.createObjectURL(blob);
                    preview.hidden = false;
                    send.disabled = !state.block;
                    if (!state.block) say(msg, t('needEx'), true);
                    else say(msg, '', false);
                });
            }).catch(function () {
                say(msg, t('notImage'), true);
            });
        });

        send.addEventListener('click', function () {
            if (!state.blob || !state.block || send.disabled) return;
            send.disabled = true;
            result.hidden = true;
            say(msg, t('uploading'), false);
            var path = uuid() + '.jpg';
            lib().then(function (c) {
                if (!c) throw new Error('lib');
                client = c;
                return c.storage.from(BUCKET).upload(path, state.blob, {
                    contentType: 'image/jpeg', upsert: false, cacheControl: '3600'
                });
            }).then(function (res) {
                if (res && res.error) throw new Error(res.error.message || 'upload');
                say(msg, t('judging'), false);
                return client.functions.invoke(FN, {
                    body: { page: slug, block: state.block, lang: lang(), imagePath: path }
                });
            }).then(function (res) {
                if (res && res.error) throw res.error;
                var data = res && res.data;
                if (!data || !data.ok || !data.attempt) throw new Error('bad');
                renderResult(result, data.attempt);
                result.hidden = false;
                say(msg, '', false);
                var row = panel.querySelector('.bt-rv-row');
                if (row && !row.querySelector('.bt-rv-again')) {
                    var again = document.createElement('button');
                    again.type = 'button';
                    again.className = 'bt-rv-btn bt-rv-again';
                    again.textContent = t('again');
                    again.addEventListener('click', function () {
                        result.hidden = true;
                        preview.hidden = true;
                        state.blob = null;
                        input.value = '';
                        send.disabled = true;
                        say(msg, '', false);
                        input.click();
                    });
                    row.appendChild(again);
                }
            }).catch(function (err) {
                var code = err && (err.context && err.context.status || err.status) || 0;
                if (code === 429) say(msg, t('limited'), true);
                else if (code === 413) say(msg, t('tooBig'), true);
                else if (code >= 500 || code === 0) say(msg, t('busy'), true);
                else if (err && err.message === 'lib') say(msg, t('network'), true);
                else say(msg, t('failed'), true);
                send.disabled = !(state.blob && state.block);
            });
        });
    }

    function say(el, text, bad) {
        el.textContent = text || '';
        if (bad) el.classList.add('is-bad');
        else el.classList.remove('is-bad');
    }

    function renderResult(root, a) {
        var v = a.verdict;
        var label = v === 'correct' ? t('verdictCorrect')
            : v === 'needs_work' ? t('verdictNeeds')
            : (a.readable === false ? t('verdictRetake') : t('verdictCant'));
        var html = '<div class="bt-rv-verdict" data-v="' + esc(v) + '">' + esc(label) + '</div>';
        if (a.readable === false && a.retake_note) {
            html += '<p class="bt-rv-sum"><strong>' + esc(t('retake')) + ':</strong> ' + esc(a.retake_note) + '</p>';
        }
        if (a.summary) html += '<p class="bt-rv-sum">' + esc(a.summary) + '</p>';
        if (a.issues && a.issues.length) {
            html += '<p class="bt-rv-h">' + esc(t('fixes')) + '</p><ul class="bt-rv-list">';
            a.issues.forEach(function (it) {
                html += '<li><span class="bt-rv-mark" data-s="wrong">' + esc(cat(it.category)) + '</span>' +
                    '<span><strong>' + esc(it.where) + '</strong> — ' + esc(it.problem) +
                    (it.fix ? '<br>' + esc(it.fix) : '') + '</span></li>';
            });
            html += '</ul>';
        }
        if (a.checks && a.checks.length) {
            html += '<p class="bt-rv-h">' + esc(t('checked')) + '</p><ul class="bt-rv-list">';
            a.checks.forEach(function (c) {
                html += '<li><span class="bt-rv-mark" data-s="' + esc(c.status) + '">' + esc(t(c.status)) + '</span>' +
                    '<span>' + esc(c.item) + (c.detail ? ' — ' + esc(c.detail) : '') + '</span></li>';
            });
            html += '</ul>';
        }
        html += '<p class="bt-rv-foot">' + esc(t('foot')) + '</p>';
        root.innerHTML = html;
    }

    /* ---------------- owner dashboard ---------------- */

    function dashPanel() {
        var admin = document.getElementById('bt-admin');
        if (!admin || admin.getAttribute('data-bt-rv')) return;
        admin.setAttribute('data-bt-rv', '1');
        // app.js paints #bt-admin itself, so keep our card on top of what it renders
        var tries = 0;
        var keep = setInterval(function () {
            var host = admin.querySelector('.bt-rv-dash');
            if (host && host.isConnected) { clearInterval(keep); return; }
            if (!host) {
                if (!admin.querySelector('.bt-stats, .bt-auth-card, .bt-empty')) {
                    if (++tries > 40) clearInterval(keep);
                    return;
                }
                host = document.createElement('div');
                host.className = 'bt-auth-card bt-rv-dash';
                host.innerHTML = '<h2>' + esc(t('dashTitle')) + '</h2><p class="bt-loading">' + esc(t('dashLoading')) + '</p>';
                admin.insertBefore(host, admin.firstChild);
                fillDash(host);
            } else {
                admin.insertBefore(host, admin.firstChild);
            }
            if (++tries > 40) clearInterval(keep);
        }, 600);
        lib().then(function (c) {
            if (!c) return;
            client = c;
            return c.auth.getSession().then(function (res) {
                var session = res && res.data ? res.data.session : null;
                if (!session) return;
                return c.rpc('is_admin').then(function (r) {
                    if (!r || r.data !== true) return;
                    return true;
                });
            });
        }).catch(function () { });
    }

    function fillDash(card) {
        return client.from('drawing_attempts')
            .select('id,created_at,page,block,exercise,verdict,score,categories,summary,image_path')
            .order('created_at', { ascending: false })
            .limit(300)
            .then(function (res) {
                var rows = (res && res.data) || [];
                paintDash(card, rows);
            }).catch(function () {
                card.innerHTML = '<h2>' + esc(t('dashTitle')) + '</h2><p class="bt-empty">' + esc(t('failed')) + '</p>';
            });
    }

    function paintDash(card, rows) {
        if (!rows.length) {
            card.innerHTML = '<h2>' + esc(t('dashTitle')) + '</h2><p class="bt-empty">' + esc(t('dashEmpty')) + '</p>';
            return;
        }
        var needs = rows.filter(function (r) { return r.verdict === 'needs_work'; }).length;
        var retake = rows.filter(function (r) { return r.verdict === 'cannot_tell' && r.score == null; }).length;
        var catCount = {};
        var pageCount = {};
        rows.forEach(function (r) {
            (r.categories || []).forEach(function (c) { catCount[c] = (catCount[c] || 0) + 1; });
            var k = r.page + ' #' + r.block;
            pageCount[k] = (pageCount[k] || 0) + 1;
        });
        var topCats = Object.keys(catCount).sort(function (a, b) { return catCount[b] - catCount[a]; }).slice(0, 5);
        var topPages = Object.keys(pageCount).sort(function (a, b) { return pageCount[b] - pageCount[a]; }).slice(0, 5);

        var html = '<h2>' + esc(t('dashTitle')) + '</h2>' +
            '<div class="bt-rv-stat">' +
            '<div><b>' + rows.length + '</b><span>' + esc(t('dashAll')) + '</span></div>' +
            '<div><b>' + Math.round((needs / rows.length) * 100) + '%</b><span>' + esc(t('dashNeeds')) + '</span></div>' +
            '<div><b>' + retake + '</b><span>' + esc(t('dashRetake')) + '</span></div>' +
            '</div>';

        html += '<h3 style="font-size:.95rem;margin:.9rem 0 .4rem">' + esc(t('dashTop')) + '</h3><ul class="bt-rv-list">';
        if (!topCats.length) html += '<li><span class="bt-rv-mark" data-s="unclear">' + esc(t('dashNone')) + '</span><span></span></li>';
        topCats.forEach(function (c) {
            html += '<li><span class="bt-rv-mark" data-s="wrong">' + catCount[c] + '</span><span>' + esc(cat(c)) + '</span></li>';
        });
        html += '</ul>';

        html += '<h3 style="font-size:.95rem;margin:.9rem 0 .4rem">' + esc(t('dashWhere')) + '</h3><ul class="bt-rv-list">';
        topPages.forEach(function (k) {
            html += '<li><span class="bt-rv-mark" data-s="unclear">' + pageCount[k] + '</span><span>' + esc(k) + '</span></li>';
        });
        html += '</ul>';

        html += '<h3 style="font-size:.95rem;margin:.9rem 0 .4rem">' + esc(t('dashRecent')) + '</h3><div class="bt-rv-thumbs"></div>';
        card.innerHTML = html;

        var thumbs = card.querySelector('.bt-rv-thumbs');
        rows.slice(0, 12).forEach(function (r) {
            var fig = document.createElement('figure');
            fig.innerHTML = '<figcaption>' + esc(r.page + ' #' + r.block) + ' · ' +
                esc(r.verdict === 'needs_work' ? t('verdictNeeds') : r.verdict === 'correct' ? t('verdictCorrect') : t('verdictCant')) +
                '</figcaption>';
            thumbs.appendChild(fig);
            client.storage.from(BUCKET).createSignedUrl(r.image_path, 3600).then(function (res) {
                if (res && res.data && res.data.signedUrl) {
                    var img = document.createElement('img');
                    img.loading = 'lazy';
                    img.alt = r.exercise || '';
                    img.src = res.data.signedUrl;
                    fig.insertBefore(img, fig.firstChild);
                }
            });
        });
    }

    /* ---------------- boot ---------------- */

    function start() {
        injectCss();
        if (document.getElementById('bt-admin')) dashPanel();
        else { attach(); topBar(); }
        document.addEventListener('bt:lang', function () { /* labels are built on demand */ });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
