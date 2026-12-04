// Cân thăng bằng và quy tắc chuyển vế: x + a = b  ⇒  x = b − a.
import { renderMath } from '../ui.js';

const PUZ = [
  { a: 3, b: 8, op: '+' }, { a: 5, b: 12, op: '+' }, { a: 4, b: 9, op: '-' }, { a: 7, b: 15, op: '+' }, { a: 6, b: 2, op: '-' },
];

export function mount(box) {
  let i = 0, done = false;
  box.innerHTML = `<svg viewBox="0 0 420 200" class="wg-svg" role="img" aria-label="Cân thăng bằng"></svg>
    <div class="wg-info bal-out"></div>
    <div class="wg-btns"><button class="btn primary small" id="bal-go">🔁 Chuyển vế</button><button class="btn ghost small" id="bal-new">🎲 Đề khác</button></div>`;
  const svg = box.querySelector('svg'), out = box.querySelector('.bal-out');

  function draw() {
    const { a, b, op } = PUZ[i];
    const left = done ? 'x' : (op === '+' ? `x + ${a}` : `x − ${a}`);
    const x = op === '+' ? b - a : b + a;
    const right = done ? String(x) : String(b);
    svg.innerHTML = `
      <polygon points="210,190 180,190 210,70 240,190" fill="#d8d2ff"/>
      <rect x="40" y="60" width="340" height="8" rx="4" fill="#46407a"/>
      <line x1="70" y1="68" x2="70" y2="120" stroke="#46407a" stroke-width="3"/><line x1="350" y1="68" x2="350" y2="120" stroke="#46407a" stroke-width="3"/>
      <path d="M 20 120 H 120 Q 100 160 70 160 Q 40 160 20 120 Z" fill="#ffd9c9" stroke="#46407a" stroke-width="3"/>
      <path d="M 300 120 H 400 Q 380 160 350 160 Q 320 160 300 120 Z" fill="#cdeeea" stroke="#46407a" stroke-width="3"/>
      <text x="70" y="108" class="bal-t">${left}</text><text x="350" y="108" class="bal-t">${right}</text>
      <text x="210" y="40" class="vname">${done ? '=' : '='}</text>`;
    out.innerHTML = done
      ? `Chuyển vế: số hạng ${op === '+' ? `$+${a}$` : `$-${a}$`} sang vế phải thì <b>đổi dấu</b> thành ${op === '+' ? `$-${a}$` : `$+${a}$`}.<br>$x = ${b} ${op === '+' ? '-' : '+'} ${a} = ${x}$ ✅`
      : `Phương trình: $${op === '+' ? `x+${a}=${b}` : `x-${a}=${b}`}$. Cân đang thăng bằng. Hãy bấm “Chuyển vế”!`;
    renderMath(out);
  }
  box.querySelector('#bal-go').onclick = () => { done = true; draw(); };
  box.querySelector('#bal-new').onclick = () => { i = (i + 1) % PUZ.length; done = false; draw(); };
  draw();
}
