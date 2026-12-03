// Vòng quay may mắn: quay thử, so sánh xác suất thực nghiệm với xác suất lí thuyết.
import { renderMath } from '../ui.js';

export function mount(box, props = {}) {
  const sectors = props.sectors || [1, 2, 3, 4, 5, 6].map((n, i) => ({ label: String(n), color: ['#ff8f6b', '#ffd166', '#6bcb77', '#4d96ff', '#b983ff', '#ff6b9d'][i] }));
  const n = sectors.length, th = 360 / n;
  const groups = [...new Set(sectors.map((x) => x.label))];
  const gsize = groups.map((g) => sectors.filter((x) => x.label === g).length);
  const counts = Array(groups.length).fill(0);
  let rot = 0, total = 0, busy = false;
  const R = 110, C = 130;

  const pt = (deg) => { const r = (deg - 90) * Math.PI / 180; return [C + R * Math.cos(r), C + R * Math.sin(r)]; };
  const wheel = sectors.map((sc, i) => {
    const [x1, y1] = pt(i * th), [x2, y2] = pt((i + 1) * th), [tx, ty] = (() => { const r = ((i + 0.5) * th - 90) * Math.PI / 180; return [C + R * 0.66 * Math.cos(r), C + R * 0.66 * Math.sin(r)]; })();
    return `<path d="M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z" fill="${sc.color}" stroke="#fff" stroke-width="3"/>
            <text x="${tx}" y="${ty + 6}" class="wlabel" transform="rotate(${(i + 0.5) * th} ${tx} ${ty})">${sc.label}</text>`;
  }).join('');

  box.innerHTML = `
    <div class="wheel-wrap">
      <svg viewBox="0 0 260 270" class="wheel-svg" role="img" aria-label="Vòng quay">
        <g class="wheel" style="transform-origin:${C}px ${C}px">${wheel}</g>
        <circle cx="${C}" cy="${C}" r="10" fill="#2b2850"/>
        <polygon points="${C - 11},6 ${C + 11},6 ${C},34" fill="#2b2850"/>
      </svg>
      <div class="wheel-side">
        <div class="wg-btns">
          <button class="btn primary small" id="spin1">🎡 Quay 1 lần</button>
          <button class="btn ghost small" id="spin10">Quay 10 lần</button>
          <button class="btn ghost small" id="spin100">Quay 100 lần</button>
          <button class="btn ghost small" id="reset">Làm lại</button>
        </div>
        <div class="wg-info result-line"></div>
        <div class="wg-scroll"><table class="wg-table"></table></div>
      </div>
    </div>
    <p class="wg-tip">Xác suất lí thuyết: ${groups.map((g, i) => `${g} $\\dfrac{${gsize[i]}}{${n}}$ ≈ ${(gsize[i] / n * 100).toFixed(1).replace('.', ',')}%`).join(' · ')}. Quay càng nhiều, tần suất càng gần các giá trị này.</p>`;

  const g = box.querySelector('.wheel'), table = box.querySelector('table'), res = box.querySelector('.result-line');
  g.style.transition = 'transform 1.2s cubic-bezier(.2,.8,.2,1)';

  function table_() {
    table.innerHTML = `<tr><th>Kết quả</th>${groups.map((g) => `<td>${g}</td>`).join('')}</tr>
      <tr><th>Số lần</th>${counts.map((c) => `<td>${c}</td>`).join('')}</tr>
      <tr class="hl"><th>Tần suất</th>${counts.map((c) => `<td>${total ? (c / total * 100).toFixed(0) + '%' : '–'}</td>`).join('')}</tr>`;
  }
  function spinOnce(animate) {
    const idx = Math.floor(Math.random() * n);
    counts[groups.indexOf(sectors[idx].label)]++; total++;
    if (animate) {
      const want = (360 - (idx + 0.5) * th) % 360;
      rot += 720 + ((want - (rot % 360)) + 360) % 360;
      g.style.transform = `rotate(${rot}deg)`;
    }
    return idx;
  }
  function spin(k) {
    if (busy) return;
    if (k === 1) {
      busy = true;
      const idx = spinOnce(true);
      setTimeout(() => { busy = false; res.textContent = `Mũi tên chỉ vào ô “${sectors[idx].label}”. Đã quay ${total} lần.`; table_(); }, 1250);
    } else {
      for (let i = 0; i < k; i++) spinOnce(false);
      res.textContent = `Đã quay ${total} lần.`; table_();
    }
  }
  box.querySelector('#spin1').onclick = () => spin(1);
  box.querySelector('#spin10').onclick = () => spin(10);
  box.querySelector('#spin100').onclick = () => spin(100);
  box.querySelector('#reset').onclick = () => { if (busy) return; counts.fill(0); total = 0; res.textContent = 'Hãy bấm quay!'; table_(); };
  res.textContent = 'Hãy bấm quay!'; table_(); renderMath(box);
}
