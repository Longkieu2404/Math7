import { fb } from '../firebase.js';
import { register, login, loginGoogle, resetPassword, logout, authErrorMessage } from '../auth.js';
import { store } from '../store.js';
import { CHAPTERS } from '../data/curriculum.js';
import { esc, toast, stars } from '../ui.js';

export function authView(root, mode = 'login') {
  if (store.user) { location.hash = '#/profile'; return; }
  const isReg = mode === 'register';

  if (!fb.ready) {
    root.innerHTML = `<div class="card auth pop"><div class="big-emoji">⚙️</div>
      <h2>Chưa kết nối Firebase</h2>
      <p>Để dùng đăng nhập và đồng bộ, hãy điền cấu hình vào <code>public/js/firebase-config.js</code> (xem README, bước 2).</p>
      <p class="soft">Trong lúc này bạn vẫn học bình thường — tiến độ được lưu trên thiết bị này.</p>
      <a class="btn primary" href="#/">Tiếp tục học</a></div>`;
    return;
  }

  root.innerHTML = `<div class="card auth pop">
    <div class="big-emoji">${isReg ? '🎒' : '👋'}</div>
    <h2>${isReg ? 'Tạo tài khoản' : 'Đăng nhập'}</h2>
    <p class="soft">${isReg ? 'Lưu tiến độ học và dùng bài tập AI.' : 'Chào mừng bạn quay lại!'}</p>
    <form id="af" novalidate>
      ${isReg ? '<label>Tên của bạn<input name="name" type="text" autocomplete="nickname" maxlength="40" placeholder="Ví dụ: Minh Anh" required></label>' : ''}
      <label>Email<input name="email" type="email" autocomplete="email" placeholder="ten@email.com" required></label>
      <label>Mật khẩu<input name="password" type="password" autocomplete="${isReg ? 'new-password' : 'current-password'}" minlength="6" placeholder="Ít nhất 6 ký tự" required></label>
      <p class="form-error" role="alert" hidden></p>
      <button class="btn primary big" type="submit">${isReg ? 'Đăng ký' : 'Đăng nhập'}</button>
    </form>
    <div class="or"><span>hoặc</span></div>
    <button class="btn ghost google" id="g">🔵 Tiếp tục với Google</button>
    ${isReg ? '' : '<p><a href="#" id="forgot">Quên mật khẩu?</a></p>'}
    <p class="switch-auth">${isReg ? 'Đã có tài khoản? <a href="#/login">Đăng nhập</a>' : 'Chưa có tài khoản? <a href="#/register">Đăng ký</a>'}</p>
  </div>`;

  const form = root.querySelector('#af');
  const err = root.querySelector('.form-error');
  const showErr = (m) => { err.textContent = m; err.hidden = !m; };
  const busy = (b) => { root.querySelectorAll('button').forEach((x) => { x.disabled = b; }); };

  form.onsubmit = async (e) => {
    e.preventDefault();
    showErr('');
    const f = Object.fromEntries(new FormData(form));
    if (isReg && !f.name.trim()) return showErr('Bạn nhập tên nhé.');
    if (!f.email.trim() || !f.password) return showErr('Bạn nhập đủ email và mật khẩu nhé.');
    busy(true);
    try {
      if (isReg) await register({ name: f.name.trim(), email: f.email.trim(), password: f.password });
      else await login({ email: f.email.trim(), password: f.password });
      toast(isReg ? 'Đăng ký thành công! 🎉' : 'Đăng nhập thành công!', 'ok');
      location.hash = '#/';
    } catch (er) { showErr(authErrorMessage(er)); busy(false); }
  };
  root.querySelector('#g').onclick = async () => {
    showErr(''); busy(true);
    try { await loginGoogle(); location.hash = '#/'; }
    catch (er) { showErr(authErrorMessage(er)); busy(false); }
  };
  const forgot = root.querySelector('#forgot');
  if (forgot) forgot.onclick = async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!email) return showErr('Nhập email vào ô trên rồi bấm “Quên mật khẩu” nhé.');
    try { await resetPassword(email); toast('Đã gửi email đặt lại mật khẩu 📧', 'ok'); }
    catch (er) { showErr(authErrorMessage(er)); }
  };
}

export function profileView(root) {
  const p = store.profile, u = store.user;
  const rows = CHAPTERS.map((ch) => {
    const pr = store.chapterProgress(ch);
    return `<div class="prof-row"><span>${ch.icon} ${esc(ch.title)}</span><div class="bar"><i style="width:${pr.pct}%;background:${ch.color}"></i></div><small>${pr.done}/${pr.total}</small></div>`;
  }).join('');
  root.innerHTML = `<div class="card profile pop">
    <div class="avatar">${esc((p.name || '?').trim().charAt(0).toUpperCase())}</div>
    <h2>${esc(p.name || 'Học sinh')}</h2>
    <p class="soft">${u ? esc(u.email || 'Đã đăng nhập') : 'Chế độ khách – tiến độ chỉ lưu trên thiết bị này'}</p>
    <div class="stat-grid">
      <div><b>🔥 ${p.streak}</b><small>ngày liên tiếp</small></div>
      <div><b>⭐ ${p.xp}</b><small>điểm XP</small></div>
      <div><b class="stars-inline">${stars(1, 1)} ${store.totalStars()}</b><small>sao</small></div>
    </div>
    <h3>Tiến độ theo chương</h3>${rows}
    <div class="result-actions">
      ${u ? '<button class="btn ghost" id="lo">Đăng xuất</button>' : '<a class="btn primary" href="#/login">Đăng nhập để đồng bộ</a>'}
    </div></div>`;
  const lo = root.querySelector('#lo');
  if (lo) lo.onclick = async () => { await logout(); toast('Đã đăng xuất'); location.hash = '#/'; };
}
