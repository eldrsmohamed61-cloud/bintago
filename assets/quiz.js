// Progressive enhancement for the static export: answers, feedback and scoring without React.
// Language-aware: re-renders the verdicts and the score when the site language changes.
(function () {
    var questions = Array.prototype.slice.call(document.querySelectorAll('.eng-q'));
    if (!questions.length) return;
    var total = questions.length;
    var state = {};
    var scoreNode = document.querySelector('.eng-score-n');
    var countNode = document.querySelector('.eng-score-s');

    function lang() {
        return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
    }

    function ui(key) {
        var entry = window.BT_I18N && window.BT_I18N.ui ? window.BT_I18N.ui[key] : null;
        if (!entry) return '';
        return entry[lang()] || entry.ar || '';
    }

    function fmt(text, n) {
        return String(text).replace('%n', n).replace('%t', total);
    }

    function answeredCount() {
        return Object.keys(state).length;
    }

    function score() {
        var right = 0;
        Object.keys(state).forEach(function (key) {
            if (state[key] && state[key].right) right += 1;
        });
        return right;
    }

    function paintScore() {
        if (scoreNode) scoreNode.textContent = fmt(ui('scoreRight'), score());
        if (countNode) countNode.textContent = fmt(ui('scoreAnswered'), answeredCount());
    }

    function label(button) {
        return (button.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function paint(index) {
        var question = questions[index];
        var options = Array.prototype.slice.call(question.querySelectorAll('.eng-opt'));
        var correct = question.querySelector('.eng-opt[data-correct="true"]');
        var why = question.querySelector('.eng-why');
        var verdict = question.querySelector('.eng-verdict');
        var current = state[index];

        options.forEach(function (button) {
            button.classList.remove('is-right', 'is-wrong');
            button.setAttribute('aria-pressed', 'false');
        });

        if (!current) {
            if (why) why.hidden = true;
            if (verdict) verdict.textContent = '';
            return;
        }

        if (correct) correct.classList.add('is-right');
        if (!current.right && current.picked) current.picked.classList.add('is-wrong');
        if (current.picked) current.picked.setAttribute('aria-pressed', 'true');
        if (verdict) {
            verdict.textContent = current.right
                ? ui('right')
                : ui('wrong') + (correct ? label(correct) : '') + '. ';
        }
        if (why) why.hidden = false;
    }

    questions.forEach(function (question, index) {
        var options = Array.prototype.slice.call(question.querySelectorAll('.eng-opt'));
        var correct = question.querySelector('.eng-opt[data-correct="true"]');
        if (!options.length || !correct) return;
        options.forEach(function (button) {
            button.addEventListener('click', function () {
                state[index] = { picked: button, right: button === correct };
                paint(index);
                paintScore();
                try {
                    document.dispatchEvent(new CustomEvent('bt:grade', {
                        detail: { kind: 'quiz', item: 'q' + (index + 1), correct: button === correct, score: null, total: null }
                    }));
                } catch (e) {}
            });
        });
    });

    var reset = document.querySelector('.eng-reset');
    if (reset) {
        reset.addEventListener('click', function () {
            state = {};
            questions.forEach(function (question, index) {
                Array.prototype.forEach.call(question.querySelectorAll('.eng-opt'), function (button) {
                    button.removeAttribute('aria-pressed');
                });
                paint(index);
            });
            paintScore();
        });
    }

    document.addEventListener('bt:langchange', function () {
        questions.forEach(function (question, index) { paint(index); });
        paintScore();
    });

    paintScore();
})();
