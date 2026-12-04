// Hai đường thẳng song song bị cắt bởi một đường thẳng: góc so le trong, đồng vị, trong cùng phía.
export function mount(box, props = {}) {
  const W = 520, H = 290, YA = 85, YB = 205, AX = 260;
  let al = 60, mode = props.mode || 'all';
  const MODES = { all: 'Tất cả góc', alt: 'So le trong', corr: 'Đồng vị', same: 'Trong cùng phía' };
  box.innerHTML = `
    <div class="wg-btns">${Object.entries(MODES).map(([k, t]) => `<button class="btn small ghost" data-m="${k}">${t}</button>`).join('')}</div>
    <div class="wg-controls grid3"><label>Góc α: <b class="v-al"></b>°<input type="range" id="pa-a" min="30" max="150" step="5" value="${al}"></label></div>
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Hai đường thẳng song song và một cát tuyến"></svg><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');

  const REG = { NE: (a) => [0, a], NW: (a) => [a, 180], SW: (a) => [180, 180 + a], SE: (a) => [180 + a, 360] };
  const VAL = { NE: (a) => a, NW: (a) => 180 - a, SW: (a) => a, SE: (a) => 180 - a };
  const PAIRS = {
    alt: [[['A', 'SE'], ['B', 'NW']], [['A', 'SW'], ['B', 'NE']]],
    corr: [[['A', 'NE'], ['B', 'NE']], [['A', 'SE'], ['B', 'SE']]],
    same: [[['A', 'SE'], ['B', 'NE']], [['A', 'SW'], ['B', 'NW']]],
  };

  function draw() {
    box.querySelector('.v-al').textContent = al;
    const t = al * Math.PI / 180, cot = Math.cos(t) / Math.sin(t);
    const A = { x: AX, y: YA }, B = { x: AX - (YB - YA) * cot, y: YB };
    const ux = Math.cos(t), uy = -Math.sin(t);
    const P1 = { x: A.x + ux * 95, y: A.y + uy * 95 }, P2 = { x: B.x - ux * 95, y: B.y - uy * 95 };
    const pt = (V, deg, r) => { const q = deg * Math.PI / 180; return [V.x + r * Math.cos(q), V.y - r * Math.sin(q)]; };
    const sector = (V, name, r, cls) => {
      const [s, e] = REG[name](al); const [x1, y1] = pt(V, s, r), [x2, y2] = pt(V, e, r);
      return `<path d="M ${V.x} ${V.y} L ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2} Z" class="sec ${cls}"/>`;
    };
    const label = (V, name, r) => { const [s, e] = REG[name](al); const [x, y] = pt(V, (s + e) / 2, r); return `<text x="${x}" y="${y + 4}" class="ang a" font-size="13">${VAL[name](al)}°</text>`; };
    const V = { A, B };
    let s = `<line x1="20" y1="${YA}" x2="${W - 20}" y2="${YA}" class="axis"/><line x1="20" y1="${YB}" x2="${W - 20}" y2="${YB}" class="axis"/>
      <text x="${W - 14}" y="${YA - 8}" class="vname sm">a</text><text x="${W - 14}" y="${YB - 8}" class="vname sm">b</text>
      <line x1="${P1.x}" y1="${P1.y}" x2="${P2.x}" y2="${P2.y}" class="seg s2"/><text x="${P1.x + 8}" y="${P1.y + 4}" class="vname sm">c</text>`;
    const hl = {};
    let text = 'Kéo thanh trượt để thay đổi α. Chọn một nhóm góc ở trên để xem quan hệ.';
    if (mode !== 'all') {
      PAIRS[mode].forEach((pair, i) => pair.forEach(([p, nm]) => { hl[p + nm] = i ? 'sb' : 'sa'; }));
      const [[a1, a2], [b1, b2]] = PAIRS[mode];
      const v = (x) => VAL[x[1]](al);
      if (mode === 'same') text = `Trong cùng phía: ${v(a1)}° + ${v(a2)}° = ${v(a1) + v(a2)}° và ${v(b1)}° + ${v(b2)}° = ${v(b1) + v(b2)}° — <b>bù nhau</b> (tổng 180°).`;
      else text = `${mode === 'alt' ? 'So le trong' : 'Đồng vị'} <b>bằng nhau</b>: ${v(a1)}° = ${v(a2)}° (🟠) và ${v(b1)}° = ${v(b2)}° (🟣).`;
    }
    ['A', 'B'].forEach((p) => ['NE', 'NW', 'SW', 'SE'].forEach((nm) => {
      const cls = hl[p + nm] || 'faint';
      s += sector(V[p], nm, hl[p + nm] ? 30 : 24, cls);
      if (mode === 'all' || hl[p + nm]) s += label(V[p], nm, 44);
    }));
    s += `<circle cx="${A.x}" cy="${A.y}" r="4" fill="#2b2850"/><circle cx="${B.x}" cy="${B.y}" r="4" fill="#2b2850"/>`;
    svg.innerHTML = s;
    info.innerHTML = text;
    box.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
  }
  box.querySelector('#pa-a').oninput = (e) => { al = Number(e.target.value); draw(); };
  box.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { mode = b.dataset.m; draw(); }; });
  draw();
}
