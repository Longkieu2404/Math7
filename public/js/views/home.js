import { CHAPTERS, VOLUMES, findLesson } from '../data/curriculum.js';
import { store } from '../store.js';
import { esc } from '../ui.js';

export function homeView(root) {
  const p = store.profile;
  const last = p.lastLesson ? findLesson(p.lastLesson) : null;
  const card = (ch) => {
    const pr = store.chapterProgress(ch);
    return `<a class="chapter-card" href="#/chapter/${ch.id}" style="--c:${ch.color}">
      <div class="ring" style="--pct:${pr.pct}"><span>${ch.icon}</span></div>
      <div class="cc-body">
        <small>${esc(ch.label)} • ${esc(ch.sub)}</small>
        <h3>${esc(ch.title)}</h3>
        <div class="bar"><i style="width:${pr.pct}%"></i></div>
        <small>${pr.done}/${pr.total} bài đã luyện</small>
      </div></a>`;
  };
  const sections = VOLUMES.map((v) => `
    <h2 class="section-title">${v.icon} ${esc(v.title)}</h2>
    <div class="grid">${CHAPTERS.filter((c) => c.vol === v.vol).map(card).join('')}</div>`).join('');

  root.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h1>Chào ${esc(p.name || 'bạn')}! 👋</h1>
        <p>Cùng lấp đầy những “lỗ hổng” Toán 7 nào! Mỗi ngày một chút, học vui là chính.</p>
        <a class="btn primary big" href="${last ? '#/lesson/' + last.lesson.id : '#/chapter/1'}">
          ${last ? '▶ Học tiếp: ' + esc(last.lesson.title) : '🚀 Bắt đầu học'}</a>
        ${store.user ? '' : '<p class="soft">💾 <a href="#/login">Đăng nhập</a> để lưu tiến độ và dùng bài tập AI trên mọi thiết bị.</p>'}
      </div>
      <div class="mascot" aria-hidden="true">🦉</div>
    </section>
    ${sections}`;
}
