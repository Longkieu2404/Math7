// Hình hộp chữ nhật và lăng trụ đứng tam giác (hình chiếu xiên) + công thức diện tích, thể tích.
import { renderMath } from '../ui.js';

const fmt = (v) => String(+v.toFixed(2)).replace('.', ',');

export function mount(box, props = {}) {
  const prism = props.mode === 'prism';
  let a = 4, b = 3, c = 3, tri = 0;
  const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];

  box.innerHTML = prism ? `
    <div class="wg-btns"><span>Đáy là tam giác vuông có hai cạnh góc vuông:</span>
      ${TRIPLES.map((t, i) => `<button class="btn small ghost" data-t="${i}">${t[0]} × ${t[1]} cm</button>`).join('')}</div>
    <div class="wg-controls grid3"><label>Chiều cao lăng trụ h: <b class="v-h"></b> cm<input type="range" id="bx-h" min="1" max="12" value="${c}"></label></div>
    <svg viewBox="0 0 420 300" class="wg-svg" role="img" aria-label="Lăng trụ đứng tam giác"></svg><div class="wg-info"></div>`
    : `<div class="wg-controls grid3">
      <label>Chiều dài a: <b class="v-a"></b> cm<input type="range" id="bx-a" min="1" max="8" value="${a}"></label>
      <label>Chiều rộng b: <b class="v-b"></b> cm<input type="range" id="bx-b" min="1" max="8" value="${b}"></label>
      <label>Chiều cao c: <b class="v-c"></b> cm<input type="range" id="bx-c" min="1" max="8" value="${c}"></label></div>
    <svg viewBox="0 0 420 300" class="wg-svg" role="img" aria-label="Hình hộp chữ nhật"></svg><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const K = 26, DK = 12;   // px/cm cho mặt trước, px/cm theo chiều sâu (xiên 45°)
  const dv = (d) => [d * DK * 0.8, -d * DK * 0.8];

  function drawBox() {
    const w = a * K, h = c * K, [dx, dy] = dv(b);
    const ox = 210 - (w + dx) / 2, oy = 150 + (h - dy) / 2;
    const F = [[ox, oy], [ox + w, oy], [ox + w, oy - h], [ox, oy - h]];
    const B = F.map(([x, y]) => [x + dx, y + dy]);
    const poly = (pts, cls) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" class="face ${cls}"/>`;
    svg.innerHTML = poly([F[3], F[2], B[2], B[3]], 'top') + poly([F[1], F[2], B[2], B[1]], 'side') + poly(F, 'front')
      + `<text x="${(F[0][0] + F[1][0]) / 2}" y="${oy + 18}" class="vname sm">a = ${a}</text>
         <text x="${F[1][0] + dx / 2 + 8}" y="${F[1][1] + dy / 2 + 14}" class="vname sm">b = ${b}</text>
         <text x="${F[0][0] - 8}" y="${oy - h / 2}" class="vname sm" text-anchor="end">c = ${c}</text>`;
    const sxq = 2 * (a + b) * c, stp = sxq + 2 * a * b, v = a * b * c;
    ['a', 'b', 'c'].forEach((k) => { box.querySelector(`.v-${k}`).textContent = { a, b, c }[k]; });
    info.innerHTML = `$S_{xq} = 2(a+b)c = 2(${a}+${b})\\cdot${c} = ${sxq}$ cm² &nbsp; | &nbsp; $S_{tp} = S_{xq} + 2ab = ${stp}$ cm²<br>
      $V = abc = ${a}\\cdot${b}\\cdot${c} = ${v}$ cm³${a === b && b === c ? '<br>🧊 Đây là hình lập phương (ba kích thước bằng nhau)!' : ''}`;
    renderMath(info);
  }
  function drawPrism() {
    const [p, q, r] = TRIPLES[tri], h = c;
    const k = 15, w = p * k, ht = q * k, [dx, dy] = [h * 7, -h * 7];
    const ox = 210 - (w + dx) / 2, oy = 150 + (ht - dy) / 2;
    const F = [[ox, oy], [ox + w, oy], [ox, oy - ht]];       // tam giác vuông tại đỉnh (ox,oy)
    const B = F.map(([x, y]) => [x + dx, y + dy]);
    const poly = (pts, cls) => `<polygon points="${pts.map((x) => x.join(',')).join(' ')}" class="face ${cls}"/>`;
    svg.innerHTML = poly([F[1], F[2], B[2], B[1]], 'top') + poly([F[2], F[0], B[0], B[2]], 'side') + poly([F[0], F[1], B[1], B[0]], 'bot') + poly(F, 'front')
      + `<text x="${ox + w / 2}" y="${oy + 18}" class="vname sm">${p} cm</text>
         <text x="${ox - 8}" y="${oy - ht / 2}" class="vname sm" text-anchor="end">${q} cm</text>
         <text x="${ox + w + dx / 2 + 6}" y="${oy + dy / 2 + 16}" class="vname sm">h = ${h} cm</text>`;
    const S = p * q / 2, C = p + q + r, sxq = C * h;
    box.querySelector('.v-h').textContent = h;
    info.innerHTML = `Đáy: $S_{đáy} = \\dfrac{${p}\\cdot${q}}{2} = ${fmt(S)}$ cm², chu vi đáy $C = ${p}+${q}+${r} = ${C}$ cm<br>
      $S_{xq} = C\\cdot h = ${C}\\cdot${h} = ${sxq}$ cm² &nbsp; | &nbsp; $V = S_{đáy}\\cdot h = ${fmt(S)}\\cdot${h} = ${fmt(S * h)}$ cm³`;
    box.querySelectorAll('[data-t]').forEach((bt) => bt.classList.toggle('on', Number(bt.dataset.t) === tri));
    renderMath(info);
  }
  const draw = prism ? drawPrism : drawBox;
  if (prism) {
    box.querySelector('#bx-h').oninput = (e) => { c = Number(e.target.value); draw(); };
    box.querySelectorAll('[data-t]').forEach((bt) => { bt.onclick = () => { tri = Number(bt.dataset.t); draw(); }; });
  } else {
    box.querySelector('#bx-a').oninput = (e) => { a = Number(e.target.value); draw(); };
    box.querySelector('#bx-b').oninput = (e) => { b = Number(e.target.value); draw(); };
    box.querySelector('#bx-c').oninput = (e) => { c = Number(e.target.value); draw(); };
  }
  draw();
}
