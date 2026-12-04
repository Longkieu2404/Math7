// Đổi phân số ra số thập phân: hữu hạn hay vô hạn tuần hoàn, chu kì.
import { renderMath } from '../ui.js';

function expand(n, d) {
  const ip = Math.floor(n / d); let r = n % d;
  const seen = new Map(), digits = []; let rep = -1;
  while (r !== 0 && digits.length < 80) {
    if (seen.has(r)) { rep = seen.get(r); break; }
    seen.set(r, digits.length); r *= 10; digits.push(Math.floor(r / d)); r %= d;
  }
  return { ip, digits, rep };
}

export function mount(box) {
  let n = 7, d = 22;
  box.innerHTML = `
    <div class="wg-controls">
      <span>Phân số</span>
      <input type="number" id="dc-n" min="1" max="99" value="${n}" class="num-in"> <b>/</b>
      <input type="number" id="dc-d" min="2" max="99" value="${d}" class="num-in">
    </div>
    <div class="wg-btns">${[[1, 3], [5, 6], [3, 8], [7, 22], [1, 7], [2, 11]].map(([a, b]) => `<button class="btn small ghost" data-f="${a}/${b}">${a}/${b}</button>`).join('')}</div>
    <div class="wg-info dec-out"></div>`;
  const out = box.querySelector('.dec-out');

  function draw() {
    n = Math.max(1, Math.min(99, Number(box.querySelector('#dc-n').value) || 1));
    d = Math.max(2, Math.min(99, Number(box.querySelector('#dc-d').value) || 2));
    const { ip, digits, rep } = expand(n, d);
    let text;
    if (rep === -1) {
      text = `${ip}${digits.length ? ',' + digits.join('') : ''}`;
      out.innerHTML = `<p>$\\dfrac{${n}}{${d}}$ = <b class="dec">${text.replace('.', ',')}</b></p>
        <p>✅ Đây là số thập phân <b>hữu hạn</b> (phép chia dừng lại, dư bằng 0).</p>`;
    } else {
      const pre = digits.slice(0, rep).join(''), per = digits.slice(rep).join('');
      const long = ip + ',' + (pre + per.repeat(Math.ceil(12 / per.length))).slice(0, 12) + '…';
      out.innerHTML = `<p>$\\dfrac{${n}}{${d}}$ = ${long.replace('.', ',')}<br>viết gọn: <b class="dec">${ip},${pre}<span class="dec-period">(${per})</span></b></p>
        <p>🔁 Đây là số thập phân <b>vô hạn tuần hoàn</b>, chu kì là <b class="dec-period">${per}</b> (gồm ${per.length} chữ số).</p>`;
    }
    renderMath(out);
  }
  box.querySelectorAll('.num-in').forEach((el) => { el.oninput = draw; });
  box.querySelectorAll('[data-f]').forEach((b) => { b.onclick = () => { const [x, y] = b.dataset.f.split('/'); box.querySelector('#dc-n').value = x; box.querySelector('#dc-d').value = y; draw(); }; });
  draw();
}
