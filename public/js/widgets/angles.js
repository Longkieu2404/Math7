// Hai đường thẳng cắt nhau (góc đối đỉnh, kề bù) và tia phân giác của một góc.
import { renderMath } from '../ui.js';
export function mount(box, props = {}) {
  const bis = props.mode === 'bisector';
  const W = 420, H = 270, cx = 210, cy = 135, R = 115;
  let a = bis ? 70 : 60;
  box.innerHTML = `
    <div class="wg-controls grid3"><label>${bis ? 'Góc xOy' : 'Góc α'}: <b class="v-a"></b>°<input type="range" id="an-a" min="${bis ? 20 : 20}" max="${bis ? 170 : 160}" step="${bis ? 2 : 5}" value="${a}"></label></div>
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Góc"></svg><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const pt = (deg, r) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; };
  const sec = (s, e, r, cls) => { const [x1, y1] = pt(s, r), [x2, y2] = pt(e, r); return `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${(e - s) > 180 ? 1 : 0} 0 ${x2} ${y2} Z" class="sec ${cls}"/>`; };
  const lab = (deg, r, t, cls = '') => { const [x, y] = pt(deg, r); return `<text x="${x}" y="${y + 5}" class="ang ${cls}">${t}</text>`; };
  const line = (deg, r, cls = 'seg long') => { const [x, y] = pt(deg, r); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="${cls}"/>`; };
  const f = (v) => String(+v.toFixed(1)).replace('.', ',');

  function draw() {
    box.querySelector('.v-a').textContent = a;
    if (!bis) {
      const b = 180 - a;
      svg.innerHTML = sec(0, a, 52, 'sa') + sec(a, 180, 52, 'sb') + sec(180, 180 + a, 52, 'sa') + sec(180 + a, 360, 52, 'sb')
        + line(0, R) + line(180, R) + line(a, R) + line(a + 180, R)
        + lab(a / 2, 78, `${a}°`, 'a') + lab(a + b / 2, 78, `${b}°`, 'b') + lab(180 + a / 2, 78, `${a}°`, 'a') + lab(180 + a + b / 2, 78, `${b}°`, 'b')
        + `<circle cx="${cx}" cy="${cy}" r="5" fill="#2b2850"/><text x="${cx + 8}" y="${cy + 18}" class="vname sm">O</text>`;
      info.innerHTML = `🟠 Hai góc <b>đối đỉnh</b> bằng nhau: ${a}° = ${a}° và ${b}° = ${b}°.<br>🟣 Hai góc <b>kề bù</b> có tổng bằng 180°: ${a}° + ${b}° = 180°.`;
    } else {
      const h = a / 2;
      svg.innerHTML = sec(0, h, 90, 'sa') + sec(h, a, 90, 'sb') + line(0, R) + line(a, R) + line(h, R, 'seg s2 dashed')
        + lab(h / 2, 62, `${f(h)}°`, 'a') + lab(h + h / 2, 62, `${f(h)}°`, 'b')
        + `<circle cx="${cx}" cy="${cy}" r="5" fill="#2b2850"/><text x="${cx - 14}" y="${cy + 18}" class="vname sm">O</text>
           <text x="${pt(0, R)[0] - 4}" y="${cy + 18}" class="vname sm">x</text><text x="${pt(a, R)[0] + 8}" y="${pt(a, R)[1] - 4}" class="vname sm">y</text>
           <text x="${pt(h, R)[0] + 8}" y="${pt(h, R)[1] + 4}" class="vname sm">t</text>`;
      info.innerHTML = `Tia $Ot$ là <b>tia phân giác</b> của góc $xOy$ nên $\\widehat{xOt}=\\widehat{tOy}=\\dfrac{${a}^\\circ}{2}=${f(h)}^\\circ$.`;
    }
    renderMath(info);
  }
  box.querySelector('#an-a').oninput = (e) => { a = Number(e.target.value); draw(); };
  draw();
}
