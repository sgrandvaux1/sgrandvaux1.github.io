/*
 * Placement test engine for French in Focus.
 *
 * Each test page loads a data file that sets window.TEST, then this script.
 * It draws the test, marks what it can, and emails the answers to the tutor
 * through FormSubmit (https://formsubmit.co).
 *
 * Question types:
 *   mc     one answer from options          { options: [...], answer: index }
 *   multi  tick several options             { options: [...], answers: [i, j] }
 *   short  short answer in English          { accept: [[regex, ...], ...] }  one mark per matched group (provisional)
 *   dict   dictation sentence in French     { answer: "..." }                 2 marks if exact, otherwise left for the tutor
 *   text   longer answer, marked by tutor   { model: "...", rows: n }
 */
(function () {
  'use strict';

  /* Where answers are sent. If WEB3FORMS_KEY is set, Web3Forms is used; otherwise FormSubmit. */
  var WEB3FORMS_KEY = '2e967f19-49d6-4214-bb07-b71bd79d3d8c';
  var FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/961e88ce00033c31f1317c2d0fa16cf3';
  var TUTOR_EMAIL = 'steph.grandvaux@gmail.com';
  var SEND_TIMEOUT_MS = 30000;
  var ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'ë', 'œ'];

  var test = window.TEST;
  var root = document.getElementById('test-root');
  if (!test || !root) return;

  var lastField = null;
  var qCount = 0;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === undefined) return;
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  /* ---------- Pupil details ---------- */
  function detailsBlock() {
    var box = el('fieldset', { class: 'test-details' });
    box.appendChild(el('legend', { text: 'About the pupil' }));
    var grid = el('div', { class: 'field-grid' });
    function field(label, input) {
      var wrap = el('label', { class: 'field' }, [el('span', { text: label }), input]);
      grid.appendChild(wrap);
    }
    field('Pupil\'s first name *', el('input', { type: 'text', name: 'pupil', required: 'required', autocomplete: 'given-name' }));
    field('Parent\'s email *', el('input', { type: 'email', name: 'email', required: 'required', autocomplete: 'email' }));
    var year = el('select', { name: 'year', required: 'required' });
    ['', 'Year 7', 'Year 8', 'Year 9', 'Year 10', 'Year 11', 'Adult / resit', 'Other'].forEach(function (y) {
      year.appendChild(el('option', { value: y, text: y || 'Choose…' }));
    });
    field('Year group *', year);
    var board = el('select', { name: 'board' });
    ['Not sure', 'AQA', 'Pearson Edexcel'].forEach(function (b) { board.appendChild(el('option', { value: b, text: b })); });
    field('Exam board', board);
    var tier = el('select', { name: 'tier' });
    ['Not sure', 'Foundation', 'Higher'].forEach(function (t) { tier.appendChild(el('option', { value: t, text: t })); });
    field('Tier, if known', tier);
    box.appendChild(grid);
    return box;
  }

  /* ---------- Audio player with a play limit ---------- */
  function audioPlayer(src, plays) {
    var left = plays || 2;
    var wrap = el('div', { class: 'player' });
    var btn = el('button', { type: 'button', class: 'btn play' });
    var note = el('span', { class: 'player-note' });
    var audio = new Audio();
    audio.preload = 'none';
    audio.src = src;
    function label() { btn.textContent = left > 0 ? '▶ Play recording' : 'No plays left'; note.textContent = left + (left === 1 ? ' play left' : ' plays left'); }
    label();
    btn.addEventListener('click', function () {
      if (left <= 0) return;
      btn.disabled = true;
      btn.textContent = 'Playing…';
      audio.currentTime = 0;
      audio.play().then(function () {
        left -= 1;
      }).catch(function () {
        if (audio.error) return;
        btn.disabled = false;
        label();
      });
    });
    audio.addEventListener('ended', function () { btn.disabled = left <= 0; label(); });
    function missing() {
      btn.disabled = true;
      btn.textContent = 'Recording coming soon';
      note.textContent = 'This recording has not been added yet.';
    }
    audio.addEventListener('error', missing);
    if (window.fetch) {
      fetch(src, { method: 'HEAD' }).then(function (res) { if (!res.ok) missing(); }).catch(function () {});
    }
    wrap.appendChild(btn);
    wrap.appendChild(note);
    return wrap;
  }

  /* ---------- Questions ---------- */
  function questionBlock(q) {
    qCount += 1;
    q.num = qCount;
    var box = el('div', { class: 'question', 'data-qid': q.id });
    var head = el('p', { class: 'q-text' });
    head.appendChild(el('span', { class: 'q-num', text: q.num + '.' }));
    head.appendChild(el('span', { html: ' ' + q.q }));
    if (q.marks) head.appendChild(el('span', { class: 'q-marks', text: ' [' + q.marks + (q.marks === 1 ? ' mark' : ' marks') + ']' }));
    box.appendChild(head);
    var name = 'q_' + q.id;

    if (q.type === 'mc' || q.type === 'multi') {
      var list = el('div', { class: 'options' });
      q.options.forEach(function (opt, i) {
        var input = el('input', { type: q.type === 'mc' ? 'radio' : 'checkbox', name: name, value: String(i) });
        list.appendChild(el('label', { class: 'option' }, [input, el('span', { html: opt })]));
      });
      box.appendChild(list);
    } else if (q.type === 'short') {
      box.appendChild(el('input', { type: 'text', name: name, class: 'answer', autocomplete: 'off' }));
    } else if (q.type === 'dict' || q.type === 'text') {
      var area = el(q.type === 'dict' ? 'input' : 'textarea', {
        type: q.type === 'dict' ? 'text' : undefined, name: name, class: 'answer' + (q.type === 'text' ? ' long' : ''), autocomplete: 'off', spellcheck: 'false',
        lang: q.lang || (q.type === 'dict' ? 'fr' : 'en')
      });
      if (q.type === 'text') area.rows = q.rows || 3;
      box.appendChild(area);
      if (q.words) {
        var counter = el('p', { class: 'word-count', text: '0 words' });
        area.addEventListener('input', function () { counter.textContent = countWords(area.value) + ' words'; });
        box.appendChild(counter);
      }
    }
    return box;
  }

  function countWords(s) { var m = s.trim().match(/\S+/g); return m ? m.length : 0; }

  /* ---------- Build the page ---------- */
  var form = el('form', { class: 'test-form', novalidate: 'novalidate' });
  form.appendChild(detailsBlock());

  test.sections.forEach(function (sec) {
    var s = el('section', { class: 'test-section' + (sec.tier === 'H' ? ' higher' : '') });
    if (sec.banner) s.appendChild(el('div', { class: 'tier-banner', html: sec.banner }));
    s.appendChild(el('h2', { text: sec.title }));
    if (sec.intro) s.appendChild(el('p', { class: 'sec-intro', html: sec.intro }));
    if (sec.audio) s.appendChild(audioPlayer(sec.audio, sec.plays));
    if (sec.image) s.appendChild(el('img', { class: 'test-image', src: sec.image, alt: sec.imageAlt || '' }));
    if (sec.text) s.appendChild(el('blockquote', { class: 'fr-text', lang: 'fr', html: sec.text }));
    sec.questions.forEach(function (q) {
      q.tier = q.tier || sec.tier || 'F';
      s.appendChild(questionBlock(q));
    });
    form.appendChild(s);
  });

  var status = el('div', { class: 'test-status', role: 'status', 'aria-live': 'polite' });
  var submit = el('button', { type: 'submit', class: 'btn', text: 'Send my answers' });
  form.appendChild(el('div', { class: 'test-submit' }, [
    el('p', { text: 'Check your answers, then send them. Stéphane will look at them and get back to you with a summary.' }),
    submit, status
  ]));
  root.appendChild(form);

  /* Players placed inside question text (dictation): each recording already repeats the sentence, so one play */
  Array.prototype.forEach.call(form.querySelectorAll('.inline-player'), function (span) {
    span.appendChild(audioPlayer(span.getAttribute('data-audio'), +(span.getAttribute('data-plays') || 1)));
  });

  /* Accent keyboard: inserts into the last French or English text box used */
  /* Remember the text box the pupil is typing in, so accent buttons go there */
  function isTextBox(t) {
    return t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|search|)$/i.test(t.getAttribute('type') || '')));
  }
  form.addEventListener('focusin', function (e) {
    if (isTextBox(e.target)) lastField = e.target;
  });

  /* Enter must not send the test: only the Send button does */
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') e.preventDefault();
  });
  var bar = el('div', { class: 'accent-bar', 'aria-label': 'Accents' });
  bar.appendChild(el('span', { text: 'Accents:' }));
  ACCENTS.forEach(function (ch) {
    var b = el('button', { type: 'button', text: ch });
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () {
      if (!lastField) return;
      var start = lastField.selectionStart, end = lastField.selectionEnd, v = lastField.value;
      lastField.value = v.slice(0, start) + ch + v.slice(end);
      lastField.selectionStart = lastField.selectionEnd = start + ch.length;
      lastField.focus();
      lastField.dispatchEvent(new Event('input'));
    });
    bar.appendChild(b);
  });
  if (test.accents !== false) document.body.appendChild(bar);

  /* ---------- Marking ---------- */
  function norm(s) {
    return (s || '').toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:«»"]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function markQuestion(q) {
    var name = 'q_' + q.id;
    var r = { auto: 0, max: q.marks, manual: false, answer: '' };
    if (q.type === 'mc') {
      var picked = form.querySelector('input[name="' + name + '"]:checked');
      r.answer = picked ? stripTags(q.options[+picked.value]) : '(no answer)';
      if (picked && +picked.value === q.answer) r.auto = q.marks;
      r.correct = q.answer >= 0 ? stripTags(q.options[q.answer]) : '';
    } else if (q.type === 'multi') {
      var ticks = Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return +i.value; });
      var right = ticks.filter(function (i) { return q.answers.indexOf(i) >= 0; }).length;
      var wrong = ticks.length - right;
      r.auto = Math.max(0, Math.min(q.marks, right - wrong));
      r.answer = ticks.length ? ticks.map(function (i) { return stripTags(q.options[i]); }).join(' + ') : '(no answer)';
      r.correct = q.answers.map(function (i) { return stripTags(q.options[i]); }).join(' + ');
    } else if (q.type === 'short') {
      var v = form.elements[name].value;
      r.answer = v || '(no answer)';
      var n = norm(v);
      q.accept.forEach(function (group) {
        if (group.some(function (pat) { return new RegExp(pat, 'i').test(n); })) r.auto += 1;
      });
      r.auto = Math.min(r.auto, q.marks);
      r.provisional = true;
      r.correct = q.model;
    } else if (q.type === 'dict') {
      var d = form.elements[name].value;
      r.answer = d || '(no answer)';
      r.correct = q.answer;
      if (norm(d) === norm(q.answer)) r.auto = q.marks;
      else r.manual = !!d;
    } else {
      var t = form.elements[name].value;
      r.answer = t || '(no answer)';
      r.manual = !!t;
      r.correct = q.model || '';
      if (q.words) r.words = countWords(t);
    }
    return r;
  }

  /* If sending fails, the answers stay on the page and the pupil can email them instead */
  function showFallback(payload) {
    var text = Object.keys(payload).filter(function (k) {
      return k.charAt(0) !== '_' && k !== 'access_key' && k !== 'subject' && k !== 'from_name';
    }).map(function (k) { return k + ': ' + payload[k]; }).join('\n\n');
    var subject = 'Placement test: ' + test.title + ' – ' + payload.Pupil;
    status.className = 'test-status error';
    status.innerHTML = '';
    status.appendChild(el('p', { text: 'Sorry, your answers could not be sent automatically. Nothing is lost: your answers are still on this page.' }));
    status.appendChild(el('p', { text: 'Please press "Try sending again" in a minute, or send them by email instead:' }));
    var mail = el('a', { class: 'btn secondary', href: 'mailto:' + TUTOR_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text.slice(0, 1800) + (text.length > 1800 ? '\n\n(Answers continue: please paste the copied text here.)' : '')), text: 'Email my answers' });
    var copy = el('button', { type: 'button', class: 'btn secondary', text: 'Copy my answers' });
    copy.addEventListener('click', function () {
      var done = function () { copy.textContent = 'Copied: paste into an email to ' + TUTOR_EMAIL; };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
    status.appendChild(el('p', {}, [mail, copy]));
  }

  function stripTags(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent; }

  function tierSuggestion(f, fMax, h, hMax) {
    if (!fMax) return '';
    var fp = f / fMax, hp = hMax ? h / hMax : 0;
    if (fp < 0.5) return 'Foundation: build core vocabulary and the present tense first';
    if (hp < 0.3) return 'Foundation, aiming for grade 4 to 5';
    if (hp < 0.6) return 'Borderline Foundation / Higher: review after the first mock';
    return 'Higher';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var pupil = form.elements.pupil.value.trim();
    var email = form.elements.email.value.trim();
    var year = form.elements.year.value;
    if (!pupil || !email || !year || !form.elements.email.checkValidity()) {
      status.className = 'test-status error';
      status.textContent = 'Please fill in the pupil\'s name, a parent\'s email and the year group at the top of the test.';
      form.querySelector('.test-details').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    var fAuto = 0, fMax = 0, hAuto = 0, hMax = 0, manualMax = 0;
    var lines = {};
    var report = [];
    var lastSection = null;
    test.sections.forEach(function (sec) {
      sec.questions.forEach(function (q) {
        var r = markQuestion(q);
        if (q.type === 'text') manualMax += q.marks;
        if (q.type !== 'text') {
          if (q.tier === 'H') { hAuto += r.auto; hMax += q.marks; } else { fAuto += r.auto; fMax += q.marks; }
        }
        var key = 'Q' + q.num + ' [' + q.tier + '] ' + stripTags(q.q).slice(0, 70);
        var val = r.answer;
        if (q.type === 'text') {
          val += '\n→ ' + (q.marks ? 'TO MARK (/' + q.marks + ')' : 'OPTIONAL, not scored') + (r.words !== undefined ? ', ' + r.words + ' words' : '') + (r.correct ? '. Model: ' + r.correct : '');
        } else if (q.type === 'dict' && r.manual) {
          val += '\n→ CHECK (/' + q.marks + '): not an exact match. Correct: ' + r.correct;
        } else if (q.marks) {
          val += '\n→ ' + r.auto + '/' + q.marks + (r.provisional ? ' (auto, please check)' : '') + (r.auto < q.marks && r.correct ? '. Correct: ' + r.correct : '');
        }
        lines[key] = val;
        if (lastSection !== sec.title) { report.push('', '== ' + sec.title + ' =='); lastSection = sec.title; }
        report.push('Q' + q.num + ' [' + (q.tier === 'H' ? 'Higher' : 'Foundation') + '] ' + stripTags(q.q).trim());
        report.push('  Answer: ' + r.answer.replace(/\n/g, '\n          '));
        if (r.correct) report.push('  ' + (q.type === 'text' ? 'Model / guidance: ' : 'Correct: ') + r.correct);
        if (q.type === 'text') report.push('  Mark: to mark by hand' + (q.marks ? ' (/' + q.marks + ')' : ' (optional, not scored)') + (r.words !== undefined ? ', ' + r.words + ' words' : ''));
        else if (q.type === 'dict' && r.manual) report.push('  Mark: CHECK by hand (/' + q.marks + ')');
        else if (q.marks) report.push('  Mark: ' + r.auto + '/' + q.marks + (r.provisional ? ' (auto, please check)' : ''));
      });
    });

    var payload = {
      _subject: 'Placement test: ' + test.title + ' – ' + pupil + ' (' + year + ')',
      _template: 'table',
      _captcha: 'false',
      Test: test.title,
      Pupil: pupil,
      email: email,
      'Year group': year,
      'Exam board': form.elements.board.value,
      'Tier (parent says)': form.elements.tier.value,
      'Foundation questions (auto-marked)': fAuto + ' / ' + fMax,
      'Higher questions (auto-marked)': hAuto + ' / ' + hMax,
      'Still to mark by hand': manualMax ? manualMax + ' marks (see below)' : 'Only dictation items marked CHECK, if any',
      'Suggested tier (from auto-marked part)': tierSuggestion(fAuto, fMax, hAuto, hMax)
    };
    var header = [
      'FRENCH IN FOCUS – ' + test.title.toUpperCase() + ' PLACEMENT TEST',
      'Pupil: ' + pupil + ' | Year group: ' + year + ' | Exam board: ' + form.elements.board.value + ' | Tier (parent says): ' + form.elements.tier.value,
      'Date: ' + new Date().toLocaleString('en-GB'),
      'Foundation questions (auto-marked): ' + fAuto + ' / ' + fMax,
      'Higher questions (auto-marked): ' + hAuto + ' / ' + hMax,
      'Suggested tier (from auto-marked part): ' + tierSuggestion(fAuto, fMax, hAuto, hMax)
    ];
    payload['Full report (copy all of this to paste into Claude)'] = header.concat(report).join('\n');

    submit.disabled = true;
    status.className = 'test-status';
    status.textContent = 'Sending… this can take up to 30 seconds.';
    var url = FORMSUBMIT_ENDPOINT;
    if (WEB3FORMS_KEY) {
      url = 'https://api.web3forms.com/submit';
      payload.access_key = WEB3FORMS_KEY;
      payload.subject = payload._subject;
      payload.from_name = 'French in Focus placement test';
      delete payload._subject; delete payload._template; delete payload._captcha;
    }
    var controller = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, SEND_TIMEOUT_MS);
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    }).then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (r) {
        clearTimeout(timer);
        if (r.ok && String(r.data.success) === 'true') {
          form.innerHTML = '';
          form.appendChild(el('div', { class: 'test-done' }, [
            el('h2', { text: 'Merci, ' + pupil + ' !' }),
            el('p', { text: 'Your answers have been sent. Stéphane will mark them and email a short summary with a suggested plan.' }),
            el('p', { html: '<a class="btn secondary" href="placement-test.html">Back to the placement tests</a>' })
          ]));
          window.scrollTo(0, 0);
        } else {
          throw new Error((r.data && r.data.message) || 'Sending failed');
        }
      })
      .catch(function () {
        clearTimeout(timer);
        submit.disabled = false;
        submit.textContent = 'Try sending again';
        showFallback(payload);
      });
  });
})();
