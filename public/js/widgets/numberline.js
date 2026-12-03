// Trục số tương tác: kéo điểm để xem số hữu tỉ, số đối, và đổi cách chia đơn vị.
import { texFrac } from '../lib/rational.js';
import { renderMath } from '../ui.js';

export function mount(box) {
  const W = 420, H = 150, CX = 210, U = 62, RANGE = 3;
  let den = 4;
  let n = -3;                       // điểm = n/den
  const X = (v) => CX + v * U;

  box.innerHTML = `
    <div class="wg-controls">
      <span>Chia mỗi đơn vị thành</span>
      <button class="btn small ghost" data-d="-1" aria-label="Giảm">−</button>
      <b class="den-val"></b>
      <button class="btn small ghost" data-d="1" aria-label="Tăng">+</button>
      <span>phần bằng nhau</span>
    </div>
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Trục số"></svg>
    <div class="wg-info"></div>
    <p class="wg-tip">👆 Kéo điểm tím trên trục số (hoặc chạm vào vị trí bất kì).</p>`;

  const svg = box.querySelector('svg');
  const info = box.querySelector('.wg-info');
  const denVal = box.querySelector('.den-val');

  function draw() {
    const v = n / den;
    let s = `<line x1="14" y1="90" x2="${W - 14}" y2="90" class="axis"/>
      <polygon points="${W - 6},90 ${W - 20},83 ${W - 20},97" class="axis-fill"/>
      <polygon points="6,90 20,83 20,97" class="axis-fill"/>`;
    for (let k = -RANGE * den; k <= RANGE * den; k++) {
      const x = X(k / den), whole = k % den === 0;
      s += `<line x1="${x}" y1="${90 - (whole ? 13 : 7)}" x2="${x}" y2="${90 + (whole ? 13 : 7)}" class="${whole ? 'tick big' : 'tick'}"/>`;
      if (whole) s += `<text x="${x}" y="124" class="tl">${k / den}</text>`;
    }
    // số đối
    if (n !== 0) {
      s += `<path d="M ${X(v)} 64 Q ${CX} 18 ${X(-v)} 64" class="mirror"/>
            <circle cx="${X(-v)}" cy="90" r="9" class="pt-opp"/>
            <text x="${CX}" y="26" class="tl small">đối nhau qua 0</text>`;
    }
    s += `<circle cx="${X(v)}" cy="90" r="14" class="pt" tabindex="0" role="slider" aria-label="Điểm trên trục số"/>`;
    svg.innerHTML = s;

    denVal.textContent = den;
    const val = `$${texFrac(n, den)}$`;
    const opp = `$${texFrac(-n, den)}$`;
    const side = n === 0 ? 'trùng với gốc 0'
      : n > 0 ? 'nằm bên <b>phải</b> gốc 0 (số dương)' : 'nằm bên <b>trái</b> gốc 0 (số âm)';
    info.innerHTML = `Điểm tím biểu diễn số hữu tỉ ${val}, ${side}.<br>
      Số đối của nó là ${opp}${n !== 0 ? ' (điểm cam)' : ''}.`;
    renderMath(info);
  }

  function setFromEvent(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const v = (p.x - CX) / U;
    n = Math.max(-RANGE * den, Math.min(RANGE * den, Math.round(v * den)));
    draw();
  }

  let dragging = false;
  svg.addEventListener('pointerdown', (e) => { dragging = true; svg.setPointerCapture(e.pointerId); setFromEvent(e); });
  svg.addEventListener('pointermove', (e) => { if (dragging) setFromEvent(e); });
  svg.addEventListener('pointerup', () => { dragging = false; });
  svg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { n = Math.min(RANGE * den, n + 1); draw(); }
    if (e.key === 'ArrowLeft') { n = Math.max(-RANGE * den, n - 1); draw(); }
  });
  box.querySelectorAll('[data-d]').forEach((b) => {
    b.onclick = () => {
      const nd = Math.max(1, Math.min(8, den + Number(b.dataset.d)));
      if (nd === den) return;
      n = Math.round((n / den) * nd);          // giữ nguyên vị trí gần nhất
      den = nd; draw();
    };
  });
  draw();
}
