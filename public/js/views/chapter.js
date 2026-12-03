import { CHAPTERS } from '../data/curriculum.js';
import { AVAILABLE } from '../data/lessons/index.js';
import { hasGenerator } from '../generators.js';
import { store } from '../store.js';
import { esc, stars } from '../ui.js';

export function chapterView(root, cid) {
  const ch = CHAPTERS.find((c) => String(c.id) === String(cid));
  if (!ch) return notFound(root);
  const pr = store.chapterProgress(ch);

  const rows = ch.lessons.map((l) => {
    const hasContent = AVAILABLE.has(l.id);
    const badge = l.type === 'review' ? '🏆' : l.type === 'activity' ? '🧪' : l.no.replace(/^\D+/, '');
    const tag = hasContent ? '<span class="tag good">✨ Bài giảng tương tác</span>'
      : l.type === 'review' ? '<span class="tag">🔁 Ôn tập + AI</span>'
      : (hasGenerator(l) || l.type !== 'activity') ? '<span class="tag">🤖 Luyện cùng AI</span>' : '';
    return `<a class="lesson-row ${l.type || ''}" href="#/lesson/${l.id}">
      <span class="badge" style="background:${ch.color}">${badge}</span>
      <div class="lr-body"><b>${l.no ? esc(l.no) + '. ' : ''}${esc(l.title)}</b>
        <small>Sách trang ${l.page} ${tag}</small></div>
      <span class="stars">${stars(store.getStars(l.id))}</span></a>`;
  }).join('');

  root.innerHTML = `
    <a class="back-link" href="#/">← Tất cả chương</a>
    <div class="chapter-head" style="--c:${ch.color}">
      <div class="big-emoji">${ch.icon}</div>
      <div><small>${esc(ch.label)} • ${esc(ch.sub)}</small><h1>${esc(ch.title)}</h1>
        <div class="bar light"><i style="width:${pr.pct}%"></i></div></div>
    </div>
    <div class="lesson-list">${rows}</div>`;
}

export function notFound(root) {
  root.innerHTML = `<div class="card center"><div class="big-emoji">🧭</div><h2>Không tìm thấy trang này</h2><a class="btn primary" href="#/">Về trang chủ</a></div>`;
}
