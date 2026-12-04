// Đại lượng tỉ lệ thuận (y = a·x) và tỉ lệ nghịch (y = a/x): bảng giá trị + đồ thị điểm.
import { renderMath } from '../ui.js';

const fmt = (v) => String(+v.toFixed(2)).replace('.', ',');

export function mount(box, props = {}) {
  const inverse = props.mode === 'inverse';
  const choices = inverse ? [6, 12, 24, 36] : [1, 2, 3, 5];
  let a = props.a || choices[1];
  const xs = [1, 2, 3, 4, 5, 6];

  box.innerHTML = `
    <div class="wg-btns"><span>Hệ số tỉ lệ a =</span>${choices.map((c) => `<button class="btn small ghost" data-a="${c}">${c}</button>`).join('')}</div>
    <div class="wg-formula"></div>
    <svg viewBox="0 0 420 230" class="wg-svg" role="img" aria-label="Đồ thị"></svg>
    <div class="wg-scroll"><table class="wg-table"></table></div>
    <div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), table = box.querySelector('table');
  const formula = box.querySelector('.wg-formula'), info = box.querySelector('.wg-info');

  function draw() {
    const f = (x) => (inverse ? a / x : a * x);
    const ys = xs.map(f);
    const ymax = Math.max(...ys) * 1.1;
    const X = (x) => 40 + (x / 6.5) * 360, Y = (y) => 195 - (y / ymax) * 170;
    let s = `<line x1="40" y1="195" x2="410" y2="195" class="axis"/><line x1="40" y1="195" x2="40" y2="12" class="axis"/>`;
    xs.forEach((x) => { s += `<line x1="${X(x)}" y1="195" x2="${X(x)}" y2="200" class="tick"/><text x="${X(x)}" y="216" class="tl">${x}</text>`; });
    if (inverse) {
      let d = '';
      for (let x = 0.9; x <= 6.4; x += 0.1) d += `${d ? 'L' : 'M'} ${X(x)} ${Y(f(x))} `;
      s += `<path d="${d}" class="curve"/>`;
    } else s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(6.4)}" y2="${Y(f(6.4))}" class="curve"/>`;
    xs.forEach((x, i) => { s += `<circle cx="${X(x)}" cy="${Y(ys[i])}" r="6" class="dot"/>`; });
    s += `<text x="404" y="190" class="tl small">x</text><text x="30" y="20" class="tl small">y</text>`;
    svg.innerHTML = s;

    table.innerHTML = `<tr><th>x</th>${xs.map((x) => `<td>${x}</td>`).join('')}</tr>
      <tr><th>y</th>${ys.map((y) => `<td>${fmt(y)}</td>`).join('')}</tr>
      <tr class="hl"><th>${inverse ? 'x·y' : 'y : x'}</th>${xs.map((x, i) => `<td>${fmt(inverse ? x * ys[i] : ys[i] / x)}</td>`).join('')}</tr>`;
    formula.innerHTML = inverse ? `$y = \\dfrac{${a}}{x}$` : `$y = ${a}x$`;
    info.innerHTML = inverse
      ? `Tích <b>x · y</b> của hai giá trị tương ứng luôn bằng <b>${a}</b> (không đổi). x tăng thì y giảm.`
      : `Tỉ số <b>y : x</b> của hai giá trị tương ứng luôn bằng <b>${a}</b> (không đổi). x tăng bao nhiêu lần thì y tăng bấy nhiêu lần.`;
    box.querySelectorAll('[data-a]').forEach((b) => b.classList.toggle('on', Number(b.dataset.a) === a));
    renderMath(box);
  }
  box.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { a = Number(b.dataset.a); draw(); }; });
  draw();
}
