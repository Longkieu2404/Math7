// Biểu đồ hình quạt tròn (type: 'pie') và biểu đồ đoạn thẳng (type: 'line').
import { renderMath } from '../ui.js';
const f1 = (v) => String(+v.toFixed(1)).replace('.', ',');

export function mount(box, props = {}) {
  return props.type === 'line' ? line(box, props) : pie(box, props);
}

function pie(box, props) {
  const items = (props.items || [
    { label: 'Bơi thành thạo', value: 250, color: '#4d96ff' },
    { label: 'Biết bơi, chưa thành thạo', value: 175, color: '#ffd166' },
    { label: 'Chưa biết bơi', value: 75, color: '#ff6b6b' },
  ]).map((x) => ({ ...x }));
  const unit = props.unit || 'học sinh';
  box.innerHTML = `
    <div class="wheel-wrap"><svg viewBox="0 0 240 240" class="wheel-svg" role="img" aria-label="Biểu đồ hình quạt tròn"></svg>
      <div class="wheel-side"><div class="wg-controls pie-ctl">${items.map((x, i) => `<label><span style="color:${x.color}">●</span> ${x.label}: <b class="pv-${i}"></b><input type="range" data-i="${i}" min="0" max="${Math.max(400, x.value * 2)}" value="${x.value}"></label>`).join('')}</div></div></div>
    <div class="wg-scroll"><table class="wg-table"></table></div><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), table = box.querySelector('table'), info = box.querySelector('.wg-info');
  const C = 120, R = 105;

  function draw() {
    const total = items.reduce((s, x) => s + x.value, 0) || 1;
    let ang = 0, s = '';
    items.forEach((x, i) => {
      box.querySelector(`.pv-${i}`).textContent = x.value;
      const frac = x.value / total, a2 = ang + frac * 360;
      const p = (d) => { const t = (d - 90) * Math.PI / 180; return [C + R * Math.cos(t), C + R * Math.sin(t)]; };
      if (frac >= 0.9999) s += `<circle cx="${C}" cy="${C}" r="${R}" fill="${x.color}"/>`;
      else if (frac > 0) { const [x1, y1] = p(ang), [x2, y2] = p(a2); s += `<path d="M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${x.color}" stroke="#fff" stroke-width="3"/>`; }
      if (frac > 0.06) { const t = ((ang + a2) / 2 - 90) * Math.PI / 180; s += `<text x="${C + R * 0.62 * Math.cos(t)}" y="${C + R * 0.62 * Math.sin(t) + 5}" class="wlabel" style="font-size:15px;fill:#fff;stroke:#2b2850;stroke-width:.4px">${f1(frac * 100)}%</text>`; }
      ang = a2;
    });
    svg.innerHTML = s;
    table.innerHTML = `<tr><th>Nhóm</th>${items.map((x) => `<td>${x.label}</td>`).join('')}<th>Tổng</th></tr>
      <tr><th>Số ${unit}</th>${items.map((x) => `<td>${x.value}</td>`).join('')}<td>${total}</td></tr>
      <tr class="hl"><th>Tỉ lệ</th>${items.map((x) => `<td>${f1(x.value / total * 100)}%</td>`).join('')}<td>100%</td></tr>
      <tr><th>Góc ở tâm</th>${items.map((x) => `<td>${f1(x.value / total * 360)}°</td>`).join('')}<td>360°</td></tr>`;
    info.innerHTML = `Tỉ lệ mỗi nhóm $=\\dfrac{\\text{số lượng nhóm đó}}{\\text{tổng số}}\\cdot100\\%$, và các tỉ lệ luôn cộng lại bằng $100\\%$. Kéo các thanh trượt để thay đổi số liệu!`;
    renderMath(info);
  }
  box.querySelectorAll('input[data-i]').forEach((el) => { el.oninput = () => { items[Number(el.dataset.i)].value = Number(el.value); draw(); }; });
  draw();
}

function line(box, props) {
  const xs = props.xs || ['Ngày 1', 'Ngày 2', 'Ngày 3', 'Ngày 4', 'Ngày 5'];
  const series = props.series || [{ name: 'Chiều cao cây đậu (cm)', color: '#2fb44a', ys: [3, 5, 8, 12, 13] }];
  const unit = props.unit || '';
  const W = 460, H = 260, L = 46, Rr = 20, T = 20, Bm = 46;
  const all = series.flatMap((s) => s.ys), ymax0 = Math.max(...all), ymin0 = Math.min(0, ...all);
  const step = ymax0 - ymin0 > 50 ? 20 : ymax0 - ymin0 > 20 ? 5 : ymax0 - ymin0 > 8 ? 2 : 1;
  const ymax = Math.ceil(ymax0 / step) * step, ymin = Math.floor(ymin0 / step) * step;
  const X = (i) => L + (xs.length === 1 ? 0 : i / (xs.length - 1)) * (W - L - Rr), Y = (v) => H - Bm - ((v - ymin) / (ymax - ymin)) * (H - Bm - T);
  let sel = xs.length - 1, hlSeg = false;

  box.innerHTML = `<div class="wg-btns"><button class="btn small ghost" id="ln-hl">📈 Khoảng tăng nhiều nhất</button></div>
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Biểu đồ đoạn thẳng"></svg><div class="wg-info"></div>
    <div class="wg-scroll"><table class="wg-table"></table></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info'), table = box.querySelector('table');

  function draw() {
    let s = '';
    for (let v = ymin; v <= ymax; v += step) s += `<line x1="${L}" y1="${Y(v)}" x2="${W - Rr}" y2="${Y(v)}" class="gridl"/><text x="${L - 6}" y="${Y(v) + 4}" class="tl small" style="text-anchor:end;fill:#46407a">${v}</text>`;
    s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - Bm}" class="axis"/><line x1="${L}" y1="${Y(0)}" x2="${W - Rr}" y2="${Y(0)}" class="axis"/>`;
    xs.forEach((x, i) => { s += `<text x="${X(i)}" y="${H - Bm + 20}" class="tl small" style="fill:#46407a">${x}</text>`; });
    if (hlSeg) {
      const ys = series[0].ys; let bi = 1, bd = -Infinity;
      for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > bd) { bd = ys[i] - ys[i - 1]; bi = i; }
      s += `<rect x="${X(bi - 1)}" y="${T}" width="${X(bi) - X(bi - 1)}" height="${H - Bm - T}" fill="#ffd16655"/>`;
    }
    series.forEach((se) => {
      s += `<polyline points="${se.ys.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${se.color}" stroke-width="3.5" stroke-linejoin="round"/>`;
      se.ys.forEach((v, i) => { s += `<circle cx="${X(i)}" cy="${Y(v)}" r="${i === sel ? 8 : 5}" fill="${se.color}" stroke="#fff" stroke-width="2.5"/>`; });
    });
    s += `<line x1="${X(sel)}" y1="${T}" x2="${X(sel)}" y2="${H - Bm}" stroke="#46407a" stroke-dasharray="4 4"/>`;
    svg.innerHTML = s;
    info.innerHTML = `<b>${xs[sel]}</b>: ${series.map((se) => `${se.name} = <b style="color:${se.color}">${String(se.ys[sel]).replace('.', ',')}</b>${unit && !se.name.includes('(') ? ' ' + unit : ''}`).join(' &nbsp;|&nbsp; ')}
      ${hlSeg ? `<br>📈 Đoạn dốc nhất của đường đầu tiên cho biết khoảng thời gian đại lượng tăng nhanh nhất.` : ''}`;
    table.innerHTML = `<tr><th></th>${xs.map((x) => `<th>${x}</th>`).join('')}</tr>${series.map((se) => `<tr><th>${se.name}</th>${se.ys.map((v) => `<td>${String(v).replace('.', ',')}</td>`).join('')}</tr>`).join('')}`;
  }
  const pick = (e) => {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse());
    let bi = 0, bd = 1e9; xs.forEach((_, i) => { const d = Math.abs(X(i) - q.x); if (d < bd) { bd = d; bi = i; } });
    sel = bi; draw();
  };
  let down = false;
  svg.addEventListener('pointerdown', (e) => { down = true; svg.setPointerCapture(e.pointerId); pick(e); });
  svg.addEventListener('pointermove', (e) => { if (down) pick(e); });
  svg.addEventListener('pointerup', () => { down = false; });
  box.querySelector('#ln-hl').onclick = () => { hlSeg = !hlSeg; draw(); };
  draw();
}
