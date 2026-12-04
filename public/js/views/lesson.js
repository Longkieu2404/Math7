import { findLesson, topicFor, coverIds } from '../data/curriculum.js';
import { loadLesson } from '../data/lessons/index.js';
import { WIDGETS } from '../widgets/index.js';
import { generate, hasGenerator } from '../generators.js';
import { generateAI, aiState, aiErrorMessage } from '../ai.js';
import { runQuiz } from '../quiz.js';
import { store } from '../store.js';
import { esc, renderMath, toast, confetti } from '../ui.js';
import { notFound } from './chapter.js';

const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

export async function lessonView(root, lid) {
  const found = findLesson(lid);
  if (!found) return notFound(root);
  const { chapter, lesson } = found;
  store.setLast(lid);
  root.classList.add('narrow');
  const content = await loadLesson(lid);
  let tab = content ? 'learn' : 'practice';

  root.innerHTML = `
    <div class="lesson-head" style="--c:${chapter.color}">
      <a href="#/chapter/${chapter.id}" class="back" aria-label="Về danh sách bài">←</a>
      <div><small>${esc(chapter.title)}${lesson.no ? ' • ' + esc(lesson.no) : ''}</small><h1>${esc(lesson.title)}</h1></div>
    </div>
    <div class="tabs" role="tablist">
      <button role="tab" data-tab="learn" ${content ? '' : 'disabled title="Bài giảng đang được biên soạn"'}>📖 Học</button>
      <button role="tab" data-tab="practice">✏️ Luyện tập</button>
      <button role="tab" data-tab="ai">🤖 Bài tập AI</button>
    </div>
    <div id="pane"></div>`;
  const pane = root.querySelector('#pane');
  const tabs = [...root.querySelectorAll('.tabs button')];

  function go(t) {
    tab = t;
    tabs.forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    pane.className = 'fade';
    if (t === 'learn') renderLearn();
    else if (t === 'practice') renderPractice();
    else renderAI();
  }
  tabs.forEach((b) => { b.onclick = () => !b.disabled && go(b.dataset.tab); });

  // ---------- HỌC ----------
  function renderLearn() {
    const steps = content.steps;
    let i = 0;
    const draw = () => {
      const s = steps[i];
      const pct = Math.round((i / steps.length) * 100);
      const isCheck = s.type === 'check';
      let inner = '';
      if (s.type === 'story') inner = `<div class="big-emoji">${s.emoji || '✨'}</div><h2>${esc(s.title)}</h2><div class="rich">${s.html}</div>`;
      else if (s.type === 'concept') inner = `<h2>💡 ${esc(s.title)}</h2><div class="rich">${s.html}</div>`;
      else if (s.type === 'widget') inner = `<h2>🎮 ${esc(s.title)}</h2><div class="rich">${s.html || ''}</div><div class="widget" id="wbox"></div>`;
      else if (s.type === 'summary') inner = `<div class="big-emoji">📝</div><h2>${esc(s.title)}</h2><ul class="summary">${s.items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
      else if (isCheck) inner = `<h2>🎯 Thử sức nào!</h2><div id="chk"></div>`;

      pane.innerHTML = `<div class="stepper">
        <div class="qprogress"><div style="width:${pct}%"></div></div>
        <div class="card step ${s.type} pop">${inner}</div>
        ${isCheck ? '' : `<div class="step-actions">
          ${i > 0 ? '<button class="btn ghost" id="prev">← Quay lại</button>' : '<span></span>'}
          <button class="btn primary" id="next">${i === steps.length - 1 ? 'Hoàn thành 🎉' : 'Tiếp tục →'}</button></div>`}
      </div>`;
      renderMath(pane);
      if (s.type === 'widget') WIDGETS[s.widget].mount(pane.querySelector('#wbox'), s.props || {});
      if (isCheck) {
        runQuiz(pane.querySelector('#chk'), [s.q], { embedded: true, onDone: () => { i++; draw(); } });
      }
      const next = pane.querySelector('#next'), prev = pane.querySelector('#prev');
      if (prev) prev.onclick = () => { i--; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      if (next) next.onclick = () => {
        if (i === steps.length - 1) return finishLearn();
        i++; draw(); window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    };
    const finishLearn = () => {
      store.markLearned(lid);
      confetti();
      pane.innerHTML = `<div class="card center pop"><div class="big-emoji">🎓</div><h2>Hoàn thành bài giảng!</h2>
        <p>Bạn nhận <b>+20 ⭐ XP</b>. Giờ thử luyện tập để nhận sao nhé!</p>
        <ul class="goals">${content.goals.map((g) => `<li>✅ ${esc(g)}</li>`).join('')}</ul>
        <div class="result-actions"><button class="btn ghost" id="again">Xem lại bài</button>
        <button class="btn primary" id="gop">✏️ Luyện tập ngay</button></div></div>`;
      pane.querySelector('#again').onclick = () => renderLearn();
      pane.querySelector('#gop').onclick = () => go('practice');
    };
    draw();
  }

  // ---------- LUYỆN TẬP ----------
  // Bài có nội dung: dùng bộ câu hỏi của bài. Bài ôn tập: trộn câu hỏi biên soạn sẵn của các bài gốc
  // với câu hỏi sinh tự động (nếu có) để mỗi lần làm là một bộ khác.
  async function practiceQuestions() {
    if (content) return shuffle(content.questions);
    const pool = [];
    for (const id of coverIds(lesson)) {
      if (id === lesson.id) continue;
      const c = await loadLesson(id);
      if (c) pool.push(...c.questions);
    }
    const gen = generate(lesson, 8);
    const stat = shuffle(pool);
    const take = gen.length ? 4 : 8;
    const out = [...stat.slice(0, take), ...gen].slice(0, 8);
    const seen = new Set();
    return shuffle(out.filter((q) => !seen.has(q.q) && seen.add(q.q)));
  }

  async function renderPractice() {
    const qs = await practiceQuestions();
    if (!qs.length) {
      pane.innerHTML = `<div class="card center"><div class="big-emoji">🛠️</div><h2>Bài này đang được biên soạn</h2>
        <p>Bạn vẫn có thể luyện tập với AI nhé!</p><button class="btn primary" id="toai">🤖 Sang bài tập AI</button></div>`;
      pane.querySelector('#toai').onclick = () => go('ai');
      return;
    }
    runQuiz(pane, qs, {
      onFinish: ({ correct, total }) => store.recordQuiz(lid, correct, total),
      actions: [
        { label: '🔁 Làm lại', fn: () => renderPractice() },
        { label: '🤖 Bài tập AI', fn: () => go('ai') },
        { label: '📚 Về danh sách bài', fn: () => { location.hash = `#/chapter/${chapter.id}`; }, primary: true },
      ],
    });
  }

  // ---------- AI ----------
  function renderAI() {
    const st = aiState();
    const canLocal = hasGenerator(lesson);
    const notice = st === 'not-configured'
      ? '<p class="notice warn">⚙️ Ứng dụng chưa kết nối Firebase nên chưa dùng được AI. Bạn vẫn luyện được với bài tập tự động.</p>'
      : st === 'need-login'
        ? '<p class="notice">🔐 Hãy <a href="#/login">đăng nhập</a> để AI tạo bài tập riêng cho bạn.</p>' : '';
    pane.innerHTML = `<div class="card ai-card pop">
      <div class="big-emoji">🤖</div><h2>Bài tập do AI tạo riêng cho bạn</h2>
      <p class="soft">AI sẽ ra đề bám sát nội dung <b>${esc(lesson.title)}</b>, có gợi ý và lời giải từng bước.</p>
      ${notice}
      <fieldset class="opt-group"><legend>Mức độ</legend>
        <label class="chip-radio"><input type="radio" name="lv" value="foundation" checked><span>🌱 Củng cố nền tảng</span></label>
        <label class="chip-radio"><input type="radio" name="lv" value="standard"><span>📘 Cơ bản</span></label>
        <label class="chip-radio"><input type="radio" name="lv" value="challenge"><span>🚀 Thử thách</span></label>
      </fieldset>
      <fieldset class="opt-group"><legend>Số câu</legend>
        <label class="chip-radio"><input type="radio" name="cnt" value="5" checked><span>5</span></label>
        <label class="chip-radio"><input type="radio" name="cnt" value="8"><span>8</span></label>
        <label class="chip-radio"><input type="radio" name="cnt" value="10"><span>10</span></label>
      </fieldset>
      <div class="result-actions">
        <button class="btn primary big" id="gen" ${st === 'ready' ? '' : 'disabled'}>✨ Tạo bài tập AI</button>
        ${canLocal ? '<button class="btn ghost" id="gen-local">🎲 Bài tập tự động (không cần AI)</button>' : ''}
        <button class="btn ghost" id="to-practice">✏️ Làm bài luyện tập của bài</button>
      </div></div>`;
    const val = (n) => pane.querySelector(`input[name="${n}"]:checked`).value;

    const startQuiz = (qs, kind) => runQuiz(pane, qs, {
      onFinish: ({ correct }) => ({ xpGain: store.recordPractice(correct) }),
      actions: [
        { label: kind === 'ai' ? '✨ Tạo bộ mới' : '🎲 Bộ mới', fn: () => (kind === 'ai' ? renderAI() : startQuiz(generate(lesson, 8), 'local')), primary: true },
        { label: '📚 Về danh sách bài', fn: () => { location.hash = `#/chapter/${chapter.id}`; } },
      ],
    });

    const genBtn = pane.querySelector('#gen');
    if (genBtn) genBtn.onclick = async () => {
      pane.innerHTML = `<div class="card center loading"><div class="big-emoji spin">🤖</div><h2>AI đang soạn đề cho bạn…</h2><p class="soft">Thường mất 5–15 giây.</p></div>`;
      try {
        const qs = await generateAI({ chapter, lesson, count: Number(val('cnt')), level: val('lv') });
        startQuiz(qs, 'ai');
      } catch (e) {
        toast(aiErrorMessage(e), 'error');
        renderAI();
      }
    };
    pane.querySelector('#to-practice').onclick = () => go('practice');
    const loc = pane.querySelector('#gen-local');
    if (loc) loc.onclick = () => startQuiz(generate(lesson, Number(val('cnt'))), 'local');
  }

  go(tab);
}
