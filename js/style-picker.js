// "Pick your style": a button opens a dialog that asks one question at a time
(function () {
  var STEPS = [
    { key: 'Sleeves', options: [['Sleeveless', 'Light & airy'], ['Short', 'Above the elbow'], ['Three-quarter', 'Just below the elbow'], ['Full', 'Wrist length']] },
    { key: 'Length', options: [['Mini', 'Above the knee'], ['Knee', 'Sits at the knee'], ['Midi', 'Mid-calf'], ['Maxi', 'Ankle length']] },
    { key: 'Top length', options: [['Cropped', 'At the waist'], ['Hip', 'Skims the hip'], ['Tunic', 'Mid-thigh'], ['Long', 'Knee or below']] },
    { key: 'Neckline', options: [['Round', 'Classic & easy'], ['V-neck', 'Long and lean'], ['Boat', 'Wide & graceful'], ['Collared', 'Polished']] },
    { key: 'Opacity', options: [['Sheer', 'Light as air'], ['Semi-sheer', 'Soft see-through'], ['Opaque', 'Full coverage']] },
    { key: 'Fit', options: [['Fitted', 'Close to the body'], ['Regular', 'True to size'], ['Relaxed', 'Easy drape'], ['Oversized', 'Roomy & bold']] }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var dlg = $('spDialog'), openBtn = $('spOpen'), closeBtn = $('spClose'),
      progress = $('spProgress'), stepEl = $('spStep'), kicker = $('spKicker'),
      question = $('spQuestion'), hint = $('spHint'), optionsEl = $('spOptions'),
      resultEl = $('spResult'), summary = $('spSummary'), showBtn = $('spShow'),
      backBtn = $('spBack'), chosen = $('spChosen');

  var current = 0, answers = {}, busy = false;

  function renderProgress() {
    progress.innerHTML = '';
    STEPS.forEach(function (s, i) {
      var seg = document.createElement('i');
      if (answers[s.key] && i !== current) seg.className = 'is-done';
      if (i === current) seg.className = 'is-now';
      progress.appendChild(seg);
    });
  }

  function renderChosen() {
    chosen.innerHTML = '';
    STEPS.forEach(function (s, i) {
      if (!answers[s.key]) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sp-chip';
      b.textContent = s.key + ': ' + answers[s.key];
      b.title = 'Change ' + s.key;
      b.addEventListener('click', function () { current = i; render(true); });
      chosen.appendChild(b);
    });
  }

  function render(animate) {
    busy = false;
    var done = current >= STEPS.length;
    renderProgress(); renderChosen();
    backBtn.disabled = current === 0;
    stepEl.hidden = done; resultEl.hidden = !done; chosen.hidden = done;
    var target = done ? resultEl : stepEl;
    target.classList.remove('is-in');
    if (animate) { void target.offsetWidth; target.classList.add('is-in'); }

    if (done) {
      summary.innerHTML = '';
      var params = new URLSearchParams();
      STEPS.forEach(function (s) {
        var li = document.createElement('li');
        var sp = document.createElement('span'); sp.textContent = s.key;
        li.appendChild(sp); li.appendChild(document.createTextNode(answers[s.key]));
        summary.appendChild(li);
        params.set(s.key.toLowerCase().replace(/\s+/g, '-'), answers[s.key]);
      });
      showBtn.href = 'products.html?' + params.toString();
      return;
    }

    var step = STEPS[current];
    kicker.textContent = 'Step ' + (current + 1) + ' of ' + STEPS.length + '  \u00b7  Your coverage';
    question.textContent = step.key;
    optionsEl.innerHTML = '';
    optionsEl.className = 'sp-options' + (step.options.length === 3 ? ' is-three' : '');
    step.options.forEach(function (o, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sp-opt' + (answers[step.key] === o[0] ? ' is-picked' : '');
      b.style.animationDelay = (80 + i * 70) + 'ms';
      b.innerHTML = '<span class="sp-opt-name"></span><span class="sp-opt-desc"></span>';
      b.firstChild.textContent = o[0]; b.lastChild.textContent = o[1];
      b.addEventListener('click', function () {
        if (busy) return; busy = true;
        answers[step.key] = o[0];
        Array.prototype.forEach.call(optionsEl.children, function (c) { c.classList.remove('is-picked'); });
        b.classList.add('is-picked');
        setTimeout(function () { current++; render(true); }, 380);   // brief confirmation, then next question
      });
      optionsEl.appendChild(b);
    });
  }

  function open() {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.classList.add('sp-lock');
    render(true);
  }
  function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); document.body.classList.remove('sp-lock'); }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  dlg.addEventListener('close', function () { document.body.classList.remove('sp-lock'); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });   // click on the dimmed backdrop
  backBtn.addEventListener('click', function () { if (current > 0 && !busy) { current--; render(true); } });
  $('spReset').addEventListener('click', function () { answers = {}; current = 0; render(true); });
})();
