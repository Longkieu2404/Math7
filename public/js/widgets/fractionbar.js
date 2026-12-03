// Thanh phân số: thấy rõ n/d = (n·k)/(d·k)
import { renderMath } from '../ui.js';

export function mount(box) {
  let d = 3, n = 2, k = 2;
  box.innerHTML = `
    <div class="fb-bars"></div>
    <div class="fb-formula"></div>
    <div class="wg-controls grid3">
      <label>Tử số n = <b class="v-n"></b><input type="range" id="fb-n" min="0" max="12" value="${n}"></label>
      <label>Mẫu số d = <b class="v-d"></b><input type="range" id="fb-d" min="1" max="12" value="${d}"></label>
      <label>Nhân cả tử và mẫu với k = <b class="v-k"></b><input type="range" id="fb-k" min="1" max="5" value="${k}"></label>
    </div>`;
  const bars = box.querySelector('.fb-bars');
  const formula = box.querySelector('.fb-formula');
  const rn = box.querySelector('#fb-n'), rd = box.querySelector('#fb-d'), rk = box.querySelector('#fb-k');

  const bar = (num, den, cls) => `<div class="fb-bar ${cls}">${Array.from({ length: den },
    (_, i) => `<span class="${i < num ? 'on' : ''}"></span>`).join('')}</div>`;

  function draw() {
    if (n > d) n = d;
    rn.max = d; rn.value = n; rd.value = d; rk.value = k;
    box.querySelector('.v-n').textContent = n;
    box.querySelector('.v-d').textContent = d;
    box.querySelector('.v-k').textContent = k;
    bars.innerHTML = `<div class="fb-row"><b>$\\frac{${n}}{${d}}$</b>${bar(n, d, 'a')}</div>
      <div class="fb-row"><b>$\\frac{${n * k}}{${d * k}}$</b>${bar(n * k, d * k, 'b')}</div>`;
    formula.innerHTML = `$\\dfrac{${n}}{${d}} = \\dfrac{${n}\\cdot ${k}}{${d}\\cdot ${k}} = \\dfrac{${n * k}}{${d * k}}$ — cùng một phần của thanh, chỉ khác cách viết!`;
    renderMath(box);
  }
  rn.oninput = () => { n = Number(rn.value); draw(); };
  rd.oninput = () => { d = Number(rd.value); draw(); };
  rk.oninput = () => { k = Number(rk.value); draw(); };
  draw();
}
