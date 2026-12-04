// Luỹ thừa: khai triển tích, và ba quy tắc (nhân, chia cùng cơ số; luỹ thừa của luỹ thừa).
import { renderMath } from '../ui.js';
const par = (v) => (v < 0 ? `(${v})` : String(v));

export function mount(box, props = {}) {
  const rules = props.mode === 'rules';
  let a = rules ? 2 : -2, n = 4, m = 3;
  const bases = rules ? [2, 3, 5] : [-3, -2, 2, 3, 5];

  box.innerHTML = `
    <div class="wg-btns"><span>Cơ số a =</span>${bases.map((b) => `<button class="btn small ghost" data-a="${b}">${b}</button>`).join('')}</div>
    <div class="wg-controls grid3">
      ${rules ? `<label>Số mũ m: <b class="v-m"></b><input type="range" id="p-m" min="1" max="4" value="${m}"></label>
                 <label>Số mũ n: <b class="v-n"></b><input type="range" id="p-n" min="1" max="4" value="2"></label>`
              : `<label>Số mũ n: <b class="v-n"></b><input type="range" id="p-n" min="0" max="6" value="${n}"></label>`}
    </div>
    <div class="wg-info power-out"></div>`;
  const out = box.querySelector('.power-out');
  if (rules) n = 2;

  function draw() {
    box.querySelectorAll('[data-a]').forEach((b) => b.classList.toggle('on', Number(b.dataset.a) === a));
    if (rules) {
      box.querySelector('.v-m').textContent = m; box.querySelector('.v-n').textContent = n;
      const A = a;
      const v = (e) => Math.pow(A, e);
      out.innerHTML = `
        <p>$${A}^{${m}}\\cdot ${A}^{${n}}=${A}^{${m}+${n}}=${A}^{${m + n}}$ &nbsp; (kiểm tra: $${v(m)}\\cdot${v(n)}=${v(m + n)}$ ✓)</p>
        <p>${m >= n ? `$${A}^{${m}}:${A}^{${n}}=${A}^{${m}-${n}}=${A}^{${m - n}}$ &nbsp; (kiểm tra: $${v(m)}:${v(n)}=${v(m - n)}$ ✓)` : '<span class="soft">Phép chia $a^m : a^n$ dùng khi $m\\ge n$ — hãy kéo $m$ lớn hơn hoặc bằng $n$.</span>'}</p>
        <p>$(${A}^{${m}})^{${n}}=${A}^{${m}\\cdot${n}}=${A}^{${m * n}}$ &nbsp; (kiểm tra: $${v(m)}^{${n}}=${Math.pow(v(m), n)}$ ✓)</p>`;
    } else {
      box.querySelector('.v-n').textContent = n;
      const val = Math.pow(a, n);
      const expand = n === 0 ? '1' : n === 1 ? String(a) : Array(n).fill(par(a)).join('\\cdot ');
      const sign = a < 0 && n > 0 ? (n % 2 === 0 ? 'Số âm, số mũ <b>chẵn</b> → kết quả <b>dương</b>.' : 'Số âm, số mũ <b>lẻ</b> → kết quả <b>âm</b>.') : '';
      out.innerHTML = `<p>$${par(a)}^{${n}} = ${expand} = ${val}$</p>
        <p class="soft">${n === 0 ? 'Quy ước: $x^0=1$ (với $x\\ne0$).' : n === 1 ? 'Quy ước: $x^1=x$.' : sign}</p>`;
    }
    renderMath(out);
  }
  box.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { a = Number(b.dataset.a); draw(); }; });
  box.querySelector('#p-n').oninput = (e) => { n = Number(e.target.value); draw(); };
  if (rules) box.querySelector('#p-m').oninput = (e) => { m = Number(e.target.value); draw(); };
  draw();
}
