// Progressive enhancement for the static export: answers, feedback and scoring without React.
(function () {
    var questions = Array.prototype.slice.call(document.querySelectorAll('.eng-q'));
    if (!questions.length) return;
    var total = questions.length;
    var answered = {};
    var scoreNode = document.querySelector('.eng-score-n');
    var countNode = document.querySelector('.eng-score-s');

    function answeredCount() {
        return Object.keys(answered).length;
    }

    function score() {
        var right = 0;
        Object.keys(answered).forEach(function (key) {
            if (answered[key]) right += 1;
        });
        return right;
    }

    function paintScore() {
        if (scoreNode) scoreNode.textContent = score() + ' صح من ' + total;
        if (countNode) countNode.textContent = 'اتجاوب ' + answeredCount() + ' من ' + total;
    }

    function label(button) {
        return (button.textContent || '').replace(/\s+/g, ' ').trim();
    }

    questions.forEach(function (question, index) {
        var options = Array.prototype.slice.call(question.querySelectorAll('.eng-opt'));
        var correct = question.querySelector('.eng-opt[data-correct="true"]');
        var why = question.querySelector('.eng-why');
        var verdict = question.querySelector('.eng-verdict');
        if (!options.length || !correct) return;
        options.forEach(function (button) {
            button.addEventListener('click', function () {
                options.forEach(function (other) {
                    other.classList.remove('is-right', 'is-wrong');
                    other.setAttribute('aria-pressed', 'false');
                });
                var right = button === correct;
                correct.classList.add('is-right');
                button.classList.add(right ? 'is-right' : 'is-wrong');
                button.setAttribute('aria-pressed', 'true');
                if (verdict) verdict.textContent = right ? 'صح. ' : 'لأ، الصح: ' + label(correct) + '. ';
                if (why) why.hidden = false;
                answered[index] = right;
                paintScore();
            });
        });
    });

    var reset = document.querySelector('.eng-reset');
    if (reset) {
        reset.addEventListener('click', function () {
            answered = {};
            questions.forEach(function (question) {
                Array.prototype.forEach.call(question.querySelectorAll('.eng-opt'), function (button) {
                    button.classList.remove('is-right', 'is-wrong');
                    button.removeAttribute('aria-pressed');
                });
                var why = question.querySelector('.eng-why');
                if (why) why.hidden = true;
                var verdict = question.querySelector('.eng-verdict');
                if (verdict) verdict.textContent = '';
            });
            paintScore();
        });
    }

    paintScore();
})();
