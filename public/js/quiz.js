// Bộ máy làm bài: trắc nghiệm + nhập đáp án, có gợi ý, giải thích, và làm lại câu sai.
import { esc, renderMath, confetti, stars } from './ui.js';
import { checkAnswer } from './lib/rational.js';

const ENCOURAGE = [
  [0.9, 'Tuyệt vời! Bạn nắm bài rất chắc! 🏆'],
  [0.7, 'Giỏi lắm! Thêm chút nữa là hoàn hảo! 👏'],
  [0.4, 'Khá tốt rồi! Xem lại phần sai và thử lần nữa nhé 💪'],
  [0, 'Không sao đâu, sai là cơ hội để học! Ôn lại bài giảng rồi làm lại nhé 🌱'],
];

/**
 * @param root      phần tử chứa quiz
 * @param questions danh sách câu hỏi
 * @param opts      { embedded, onDone(correct), onFinish(result)->{stars,xpGain}, actions:[{label,fn,primary}] }
 */
export function runQuiz(root, questions, opts = {}) {
  const queue = questions.map((q) => ({ ...q }));
  const origTotal = questions.length;
  const embedded = !!opts.embedded;
  let i = 0;
  let firstCorrect = 0;
  let locked = false;

  function draw() {
    if (i >= queue.length) return finish();
    const q = queue[i];
    locked = false;
    const pct = Math.round((i / queue.length) * 100);
    const body = q.type === 'mcq'
      ? `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>`
      : `<div class="input-wrap">
           <input id="ans" class="ans-input" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập đáp án của bạn…">
           <div class="keypad">${['−', '/', ',', '⌫'].map((k) => `<button type="button" class="key-btn" data-key="${k}">${k}</button>`).join('')}</div>
         </div>`;
    root.innerHTML = `<div class="quiz card pop">
      ${embedded ? '' : `<div class="qtop"><div class="qprogress"><div style="width:${pct}%"></div></div><span class="qcount">${i + 1}/${queue.length}</span></div>`}
      ${q._retry ? '<div class="retry-tag">🔁 Làm lại câu bạn đã sai</div>' : ''}
      <div class="qtext">${esc(q.q)}</div>
      ${body}
      <div class="hintbox" hidden></div>
      <div class="feedback" hidden></div>
      <div class="qactions">
        <button class="btn ghost" data-act="hint">💡 Gợi ý</button>
        ${q.type === 'input' ? '<button class="btn primary" data-act="check">Kiểm tra</button>' : ''}
      </div></div>`;
    renderMath(root);

    root.querySelector('[data-act="hint"]').onclick = () => {
      const hb = root.querySelector('.hintbox');
      hb.hidden = false;
      hb.textContent = '💡 ' + (q.hint || 'Hãy đọc kĩ đề và nhớ lại phần kiến thức trong bài nhé!');
      renderMath(hb);
    };

    if (q.type === 'mcq') {
      root.querySelectorAll('.opt').forEach((btn) => {
        btn.onclick = () => { if (!locked) settle(Number(btn.dataset.k) === q.answer, Number(btn.dataset.k)); };
      });
    } else {
      const inp = root.querySelector('#ans');
      const submit = () => {
        if (locked) return;
        if (!inp.value.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
        const r = checkAnswer(inp.value, q.answer, { reduced: q.reduced });
        settle(r.ok, null, r.reason);
      };
      root.querySelector('[data-act="check"]').onclick = submit;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
      root.querySelectorAll('.key-btn').forEach((b) => {
        b.onclick = () => {
          if (locked) return;
          const k = b.dataset.key;
          inp.value = k === '⌫' ? inp.value.slice(0, -1) : inp.value + (k === '−' ? '-' : k);
          inp.focus();
        };
      });
      if (!matchMedia('(pointer: coarse)').matches) inp.focus();
    }
  }

  function settle(ok, chosen, reason) {
    const q = queue[i];
    locked = true;
    if (q.type === 'mcq') {
      root.querySelectorAll('.opt').forEach((b, k) => {
        b.disabled = true;
        if (k === q.answer) b.classList.add('ok');
        else if (k === chosen) b.classList.add('bad');
      });
    } else {
      const inp = root.querySelector('#ans');
      inp.disabled = true;
      inp.classList.add(ok ? 'ok' : 'bad');
      root.querySelectorAll('.key-btn').forEach((b) => { b.disabled = true; });
    }
    if (ok && !q._retry) firstCorrect++;
    if (!ok && !q._retry && !embedded) queue.push({ ...q, _retry: true });

    const ansText = q.type === 'mcq' ? q.options[q.answer] : (Array.isArray(q.answer) ? q.answer[0] : q.answer);
    const fb = root.querySelector('.feedback');
    fb.hidden = false;
    fb.className = `feedback ${ok ? 'ok' : 'bad'}`;
    fb.innerHTML = ok
      ? `<b>🎉 Chính xác!</b> ${esc(q.explain || '')}`
      : `<b>${reason === 'notReduced' ? '🧩 Đúng giá trị rồi, nhưng hãy rút gọn phân số nhé!' : '🌱 Chưa đúng, không sao cả!'}</b>
         ${reason === 'notReduced' ? '' : `<div>Đáp án đúng: <b>${q.type === 'mcq' ? esc(ansText) : '<span class="ans-show">' + esc(ansText) + '</span>'}</b></div>`}
         <div>${esc(q.explain || '')}</div>`;
    root.querySelector('.hintbox').hidden = true;

    const actions = root.querySelector('.qactions');
    const last = embedded || i + 1 >= queue.length;
    actions.innerHTML = `<button class="btn primary" data-act="next">${embedded ? 'Tiếp tục →' : last ? 'Xem kết quả' : 'Câu tiếp theo →'}</button>`;
    actions.querySelector('[data-act="next"]').onclick = () => {
      if (embedded) { opts.onDone && opts.onDone(ok); return; }
      i++; draw();
    };
    renderMath(root);
  }

  function finish() {
    const result = { correct: firstCorrect, total: origTotal };
    const extra = (opts.onFinish && opts.onFinish(result)) || {};
    const ratio = origTotal ? firstCorrect / origTotal : 0;
    const msg = ENCOURAGE.find(([t]) => ratio >= t)[1];
    if (ratio >= 0.7) confetti();
    const acts = (opts.actions || []).map((a, k) => `<button class="btn ${a.primary ? 'primary' : 'ghost'}" data-k="${k}">${a.label}</button>`).join('');
    root.innerHTML = `<div class="quiz card result pop">
      <div class="big-emoji">${ratio >= 0.7 ? '🎉' : ratio >= 0.4 ? '👍' : '🌱'}</div>
      <h2>Bạn đúng ${firstCorrect}/${origTotal} câu ngay lần đầu</h2>
      ${extra.stars !== undefined ? `<div class="stars big">${stars(extra.stars)}</div>` : ''}
      <p>${msg}</p>
      ${extra.xpGain ? `<div class="xp-gain">+${extra.xpGain} ⭐ XP</div>` : ''}
      <div class="result-actions">${acts}</div></div>`;
    root.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => opts.actions[Number(b.dataset.k)].fn(); });
  }

  draw();
}
