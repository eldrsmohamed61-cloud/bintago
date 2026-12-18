/* bintago drills: numeric answer checks and multiple-choice checks.
   Static, no dependencies, no network. Shared by every chapter that carries
   a .bt-grade or .bt-mcq form. */
(function () {
    function isEn() { return document.documentElement.lang === 'en'; }
    function say(ar, en) { return isEn() ? en : ar; }

    function normalise(v) {
        return v.trim()
            .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (d) {
                var c = d.charCodeAt(0);
                return String(c >= 0x06F0 ? c - 0x06F0 : c - 0x0660);
            })
            .replace(/[\u066B,\u060C]/g, '.')
            .replace(/\u066C/g, '');
    }

    function emit(kind, item, correct, score, total) {
        try {
            document.dispatchEvent(new CustomEvent('bt:grade', {
                detail: { kind: kind, item: item, correct: correct, score: score, total: total }
            }));
        } catch (e) {}
    }

    function formIndex(list, form) {
        return Array.prototype.slice.call(document.querySelectorAll(list)).indexOf(form) + 1;
    }

    function gradeNumeric(form) {
        var fields = Array.prototype.slice.call(form.querySelectorAll('[data-answer]'));
        var right = 0;
        fields.forEach(function (f) {
            var a = normalise(f.value);
            var ok = /^[-+]?\d+(?:\.\d+)?$/.test(a) && Math.abs(Number(a) - Number(f.dataset.answer)) < 1e-6;
            f.setAttribute('aria-invalid', String(!ok));
            if (ok) right += 1;
        });
        var out = form.querySelector('output');
        if (out) out.textContent = say(right + ' صحيح من ' + fields.length,
                                       right + ' of ' + fields.length + ' correct');
        emit('numeric', 'form-' + formIndex('form.bt-grade', form), right === fields.length, right, fields.length);
    }

    function gradeChoice(form) {
        var picked = form.querySelector('input[type=radio]:checked');
        var out = form.querySelector('output');
        var inputs = Array.prototype.slice.call(form.querySelectorAll('input[type=radio]'));
        var correct = Number(form.dataset.correct);
        inputs.forEach(function (i) {
            var li = i.closest('.bt-opt');
            if (li) li.removeAttribute('data-state');
        });
        if (!picked) {
            if (out) out.textContent = say('اختار إجابة الأول.', 'Pick an answer first.');
            return;
        }
        var ok = Number(picked.value) === correct;
        var li = picked.closest('li');
        if (li) li.setAttribute('data-state', ok ? 'right' : 'wrong');
        if (!ok && inputs[correct]) {
            var ans = inputs[correct].closest('.bt-opt');
            if (ans) ans.setAttribute('data-state', 'answer');
        }
        if (out) out.textContent = ok
            ? say('صح.', 'Right.')
            : say('لأ. الإجابة الصح معلّمة بخط متقطع.', 'Not that one. The right answer is outlined.');
        form.dataset.checked = 'true';
        emit('mcq', 'choice-' + formIndex('form.bt-mcq', form), ok, ok ? 1 : 0, 1);
    }

    function wire() {
        Array.prototype.forEach.call(document.querySelectorAll('form.bt-grade'), function (form) {
            form.addEventListener('submit', function (ev) {
                ev.preventDefault();
                form.dataset.checked = 'true';
                gradeNumeric(form);
            });
            form.addEventListener('input', function (ev) {
                if (ev.target && ev.target.getAttribute) ev.target.removeAttribute('aria-invalid');
                var out = form.querySelector('output');
                if (out) out.textContent = '';
                delete form.dataset.checked;
            });
        });
        Array.prototype.forEach.call(document.querySelectorAll('form.bt-mcq'), function (form) {
            form.addEventListener('submit', function (ev) {
                ev.preventDefault();
                gradeChoice(form);
            });
            form.addEventListener('change', function () {
                var out = form.querySelector('output');
                if (out) out.textContent = '';
            });
        });
        document.addEventListener('bt:langchange', function () {
            Array.prototype.forEach.call(document.querySelectorAll('form.bt-grade[data-checked=true]'), gradeNumeric);
            Array.prototype.forEach.call(document.querySelectorAll('form.bt-mcq[data-checked=true]'), gradeChoice);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wire);
    } else {
        wire();
    }
})();
