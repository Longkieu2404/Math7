import { initFirebase } from './firebase.js';
import { store } from './store.js';
import { $, esc } from './ui.js';
import { homeView } from './views/home.js';
import { chapterView, notFound } from './views/chapter.js';
import { lessonView } from './views/lesson.js';
import { authView, profileView } from './views/auth.js';

function renderTopbar() {
  const p = store.profile, u = store.user;
  const initial = (p.name || u?.displayName || u?.email || '?').trim().charAt(0).toUpperCase();
  $('#topbar').innerHTML = `
    <a href="#/" class="logo" aria-label="Trang chủ"><span class="logo-ic">🧮</span><span>Toán 7</span></a>
    <div class="stats">
      <span class="pill" title="Số ngày học liên tiếp">🔥 ${p.streak}</span>
      <span class="pill" title="Điểm XP">⭐ ${p.xp}</span>
    </div>
    <a class="user-btn" href="#/${u || p.name ? 'profile' : 'login'}">${u ? `<i>${esc(initial)}</i>` : 'Đăng nhập'}</a>`;
}

async function route() {
  const root = $('#view');
  const [name = '', arg = ''] = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  root.className = 'view';
  try {
    switch (name) {
      case '': homeView(root); break;
      case 'chapter': chapterView(root, arg); break;
      case 'lesson': await lessonView(root, arg); break;
      case 'login': authView(root, 'login'); break;
      case 'register': authView(root, 'register'); break;
      case 'profile': profileView(root); break;
      default: notFound(root);
    }
  } catch (e) {
    console.error(e);
    root.innerHTML = '<div class="card center"><div class="big-emoji">😵</div><h2>Có lỗi xảy ra</h2><a class="btn primary" href="#/">Về trang chủ</a></div>';
  }
}

let firstAuthEvent = true;
async function onUser(u) {
  await store.setUser(u);
  renderTopbar();
  // Vẽ lại trang chủ/hồ sơ khi trạng thái đăng nhập thay đổi (không làm gián đoạn lúc đang làm bài)
  const page = location.hash.replace(/^#\/?/, '').split('/')[0];
  if (firstAuthEvent || ['', 'profile', 'login', 'register'].includes(page)) route();
  firstAuthEvent = false;
}

renderTopbar();
store.subscribe(renderTopbar);
window.addEventListener('hashchange', route);
route();
initFirebase(onUser);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* không bắt buộc */ });
}
