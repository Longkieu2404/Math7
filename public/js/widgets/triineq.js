// Kéo ba thanh độ dài: có ghép được tam giác không? Góc đối diện với cạnh lớn hơn thì lớn hơn.
export function mount(box) {
  let L = { a: 5, b: 4, c: 6 };
  box.innerHTML = `
    <div class="wg-controls grid3">
      ${['a', 'b', 'c'].map((k) => `<label>Cạnh ${k.toUpperCase()}: <b class="v-${k}"></b> cm<input type="range" id="t-${k}" min="1" max="12" value="${L[k]}"></label>`).join('')}
    </div>
    <svg viewBox="0 0 420 220" class="wg-svg" role="img" aria-label="Tam giác"></svg>
    <div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const S = 30;

  function draw() {
    const { a, b, c } = L;
    ['a', 'b', 'c'].forEach((k) => { box.querySelector(`.v-${k}`).textContent = L[k]; });
    const arr = [a, b, c].sort((x, y) => x - y);
    const ok = arr[2] < arr[0] + arr[1];
    let s = '';
    if (ok) {
      // B=(0,0), C=(a,0); A tính theo định lí cos
      const cosB = (a * a + c * c - b * b) / (2 * a * c);
      const Ax = c * cosB, Ay = c * Math.sqrt(Math.max(0, 1 - cosB * cosB));
      const ox = 210 - ((a + 0) / 2) * S, oy = 190;
      const P = (x, y) => [ox + x * S, oy - y * S];
      const [bx, by] = P(0, 0), [cx, cy] = P(a, 0), [ax, ay] = P(Ax, Ay);
      const ang = (x, y, z) => Math.acos(Math.max(-1, Math.min(1, (x * x + y * y - z * z) / (2 * x * y)))) * 180 / Math.PI;
      const A = ang(b, c, a), B = ang(a, c, b), C = ang(a, b, c);
      s += `<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" class="tri-fill"/>
        <text x="${(bx + cx) / 2}" y="${by + 22}" class="vname sm">BC = ${a}</text>
        <text x="${(ax + cx) / 2 + 12}" y="${(ay + cy) / 2 + 4}" class="vname sm" text-anchor="start">CA = ${b}</text>
        <text x="${(ax + bx) / 2 - 12}" y="${(ay + by) / 2 + 4}" class="vname sm" text-anchor="end">AB = ${c}</text>
        <text x="${ax}" y="${ay - 10}" class="ang a">A ${A.toFixed(0)}°</text>
        <text x="${bx - 8}" y="${by + 4}" class="ang b" text-anchor="end">B ${B.toFixed(0)}°</text>
        <text x="${cx + 8}" y="${cy + 4}" class="ang c" text-anchor="start">C ${C.toFixed(0)}°</text>`;
      const big = Math.max(a, b, c), bigName = big === a ? 'A' : big === b ? 'B' : 'C';
      info.innerHTML = `✅ <b>Ghép được tam giác</b>: ${arr[0]} + ${arr[1]} = ${arr[0] + arr[1]} &gt; ${arr[2]}.<br>
        Cạnh lớn nhất đối diện với góc lớn nhất (góc ${bigName}).`;
    } else {
      const total = Math.max(a, b, c);
      const ox = 210 - total * S / 2, oy = 110;
      const [x1] = [ox];
      s += `<line x1="${x1}" y1="${oy}" x2="${x1 + total * S}" y2="${oy}" class="seg long"/>
        <line x1="${x1}" y1="${oy + 34}" x2="${x1 + arr[0] * S}" y2="${oy + 34}" class="seg s1"/>
        <line x1="${x1 + arr[0] * S}" y1="${oy + 34}" x2="${x1 + (arr[0] + arr[1]) * S}" y2="${oy + 34}" class="seg s2"/>
        <text x="${x1 + total * S / 2}" y="${oy - 10}" class="vname sm">${arr[2]} cm</text>
        <text x="${x1 + (arr[0] + arr[1]) * S / 2}" y="${oy + 66}" class="vname sm">${arr[0]} + ${arr[1]} = ${arr[0] + arr[1]} cm</text>`;
      info.innerHTML = `❌ <b>Không ghép được tam giác</b>: ${arr[0]} + ${arr[1]} = ${arr[0] + arr[1]} ${arr[0] + arr[1] === arr[2] ? '=' : '&lt;'} ${arr[2]}.<br>
        Hai cạnh ngắn ghép lại vẫn không “với tới” cạnh dài nhất.`;
    }
    svg.innerHTML = s;
  }
  ['a', 'b', 'c'].forEach((k) => { box.querySelector(`#t-${k}`).oninput = (e) => { L[k] = Number(e.target.value); draw(); }; });
  draw();
}
