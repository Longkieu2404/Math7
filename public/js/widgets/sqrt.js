// Căn bậc hai: hình vuông có diện tích n thì cạnh là √n — hữu tỉ hay vô tỉ?
import { renderMath } from '../ui.js';

export function mount(box) {
  let n = 2;
  box.innerHTML = `
    <div class="wg-controls grid3"><label>Diện tích hình vuông: <b class="v-n"></b> ô vuông<input type="range" id="sq-n" min="1" max="50" value="${n}"></label></div>
    <div class="wg-btns">${[2, 4, 9, 16, 25, 30].map((v) => `<button class="btn small ghost" data-n="${v}">${v}</button>`).join('')}</div>
    <svg viewBox="0 0 260 230" class="wg-svg" role="img" aria-label="Hình vuông"></svg>
    <div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const K = 28;

  function draw() {
    box.querySelector('.v-n').textContent = n;
    box.querySelector('#sq-n').value = n;
    const s = Math.sqrt(n), px = s * K, k = Math.floor(s), perfect = k * k === n;
    const ox = 130 - px / 2, oy = 215 - px;
    let g = '';
    for (let i = 0; i <= Math.ceil(s) && i * K <= px + 0.1; i++) {
      g += `<line x1="${ox + i * K}" y1="${oy}" x2="${ox + i * K}" y2="${oy + px}" class="gridl"/><line x1="${ox}" y1="${oy + px - i * K}" x2="${ox + px}" y2="${oy + px - i * K}" class="gridl"/>`;
    }
    svg.innerHTML = `<rect x="${ox}" y="${oy}" width="${px}" height="${px}" class="${perfect ? 'sq ok' : 'sq irr'}"/>${g}
      <text x="130" y="${oy - 6}" class="vname sm">cạnh = √${n} ≈ ${s.toFixed(3).replace('.', ',')}</text>`;
    info.innerHTML = perfect
      ? `$\\sqrt{${n}}=${k}$ vì $${k}^2=${n}$. Đây là <b>số tự nhiên</b> (số hữu tỉ). ${n} là số chính phương. ✅`
      : `$${k}<\\sqrt{${n}}<${k + 1}$ và $\\sqrt{${n}}=${s.toFixed(6).replace('.', ',')}\\ldots$ — thập phân <b>vô hạn không tuần hoàn</b>: đây là <b>số vô tỉ</b>. 🌀`;
    renderMath(info);
  }
  box.querySelector('#sq-n').oninput = (e) => { n = Number(e.target.value); draw(); };
  box.querySelectorAll('[data-n]').forEach((b) => { b.onclick = () => { n = Number(b.dataset.n); draw(); }; });
  draw();
}
