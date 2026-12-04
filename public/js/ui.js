// Tiện ích giao diện dùng chung
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Hiển thị công thức $...$ bằng KaTeX (nếu đã tải xong). */
export function renderMath(root) {
  const run = () => window.renderMathInElement && window.renderMathInElement(root, {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    throwOnError: false,
  });
  if (window.renderMathInElement) run();
  else window.addEventListener('load', run, { once: true });
}

export function toast(msg, type = 'info') {
  const t = $('#toast');
  t.textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.className = 'toast'; }, Math.max(3200, String(msg).length * 55));
}

export function stars(n, max = 3) {
  return Array.from({ length: max }, (_, i) => `<span class="${i < n ? 'on' : ''}">★</span>`).join('');
}

/** Pháo giấy ăn mừng */
export function confetti(duration = 1600) {
  const cv = $('#confetti');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const colors = ['#6c5ce7', '#ff7f50', '#12b5a6', '#f6a500', '#ec5f8c', '#2fb44a'];
  const parts = Array.from({ length: 120 }, () => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.4,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
    vx: -2 + Math.random() * 4, vy: 3 + Math.random() * 4,
    rot: Math.random() * 6, vr: -0.2 + Math.random() * 0.4,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  const t0 = performance.now();
  cv.style.display = 'block';
  (function frame(now) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.05;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (now - t0 < duration) requestAnimationFrame(frame);
    else { ctx.clearRect(0, 0, cv.width, cv.height); cv.style.display = 'none'; }
  })(t0);
}
