// Hai tam giác bằng nhau: các trường hợp c.c.c, c.g.c, g.c.g (đánh dấu cạnh/góc bằng nhau).
const CASES = {
  ccc: { name: 'Cạnh – cạnh – cạnh', short: 'c.c.c', sides: { AB: 1, BC: 2, CA: 3 }, angles: {}, text: 'Ba cạnh của tam giác này bằng ba cạnh của tam giác kia' },
  cgc: { name: 'Cạnh – góc – cạnh', short: 'c.g.c', sides: { AB: 1, CA: 2 }, angles: { A: 1 }, text: 'Hai cạnh và <b>góc xen giữa</b> bằng hai cạnh và góc xen giữa của tam giác kia' },
  gcg: { name: 'Góc – cạnh – góc', short: 'g.c.g', sides: { BC: 1 }, angles: { B: 1, C: 2 }, text: 'Một cạnh và <b>hai góc kề cạnh ấy</b> bằng một cạnh và hai góc kề của tam giác kia' },
};

export function mount(box, props = {}) {
  let cs = props.case || 'ccc', rot = 25;
  box.innerHTML = `
    <div class="wg-btns">${Object.entries(CASES).map(([k, c]) => `<button class="btn small ghost" data-c="${k}">${c.short}</button>`).join('')}</div>
    <div class="wg-controls grid3"><label>Xoay △A′B′C′: <b class="v-r"></b>°<input type="range" id="cg-r" min="0" max="360" step="5" value="${rot}"></label></div>
    <svg viewBox="0 0 520 250" class="wg-svg" role="img" aria-label="Hai tam giác bằng nhau"></svg><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const base = { A: [90, 40], B: [20, 190], C: [170, 200] };

  const place = (dx, deg) => {
    const cx = (base.A[0] + base.B[0] + base.C[0]) / 3, cy = (base.A[1] + base.B[1] + base.C[1]) / 3, t = deg * Math.PI / 180;
    const out = {};
    for (const [k, [x, y]] of Object.entries(base)) {
      const rx = x - cx, ry = y - cy;
      out[k] = [cx + dx + rx * Math.cos(t) - ry * Math.sin(t), cy + rx * Math.sin(t) + ry * Math.cos(t)];
    }
    return out;
  };
  const tick = (P, Q, n) => {
    const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy);
    const nx = -dy / l, ny = dx / l, tx = dx / l, ty = dy / l;
    let s = '';
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 6;
      s += `<line x1="${mx + tx * o - nx * 7}" y1="${my + ty * o - ny * 7}" x2="${mx + tx * o + nx * 7}" y2="${my + ty * o + ny * 7}" class="mark"/>`;
    }
    return s;
  };
  const arc = (V, P, Q, n) => {
    const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    let s = '';
    for (let i = 0; i < n; i++) {
      const r = 22 + i * 6;
      s += `<path d="M ${V[0] + r * Math.cos(a1)} ${V[1] + r * Math.sin(a1)} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${V[0] + r * Math.cos(a2)} ${V[1] + r * Math.sin(a2)}" class="markarc"/>`;
    }
    return s;
  };
  const SIDE = { AB: ['A', 'B'], BC: ['B', 'C'], CA: ['C', 'A'] };
  const NB = { A: ['B', 'C'], B: ['A', 'C'], C: ['A', 'B'] };

  function tri(T, names, c) {
    let s = `<polygon points="${['A', 'B', 'C'].map((k) => T[k].join(',')).join(' ')}" class="tri-fill"/>`;
    for (const [sd, n] of Object.entries(c.sides)) s += tick(T[SIDE[sd][0]], T[SIDE[sd][1]], n);
    for (const [v, n] of Object.entries(c.angles)) s += arc(T[v], T[NB[v][0]], T[NB[v][1]], n);
    const cen = ['A', 'B', 'C'].reduce((p, k) => [p[0] + T[k][0] / 3, p[1] + T[k][1] / 3], [0, 0]);
    for (const k of ['A', 'B', 'C']) {
      const dx = T[k][0] - cen[0], dy = T[k][1] - cen[1], l = Math.hypot(dx, dy);
      s += `<text x="${T[k][0] + dx / l * 16}" y="${T[k][1] + dy / l * 16 + 5}" class="vname">${names[k]}</text>`;
    }
    return s;
  }

  function draw() {
    box.querySelector('.v-r').textContent = rot;
    const c = CASES[cs];
    svg.innerHTML = tri(place(0, 0), { A: 'A', B: 'B', C: 'C' }, c) + tri(place(280, rot), { A: 'A′', B: 'B′', C: 'C′' }, c);
    info.innerHTML = `<b>Trường hợp ${c.short} (${c.name})</b>: ${c.text} thì hai tam giác đó <b>bằng nhau</b>: △ABC = △A′B′C′.<br><span class="soft">Gạch ngang giống nhau = cạnh bằng nhau; cung giống nhau = góc bằng nhau. Xoay tam giác thứ hai: vẫn bằng nhau!</span>`;
    box.querySelectorAll('[data-c]').forEach((b) => b.classList.toggle('on', b.dataset.c === cs));
  }
  box.querySelector('#cg-r').oninput = (e) => { rot = Number(e.target.value); draw(); };
  box.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { cs = b.dataset.c; draw(); }; });
  draw();
}
