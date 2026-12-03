// Tam giác kéo thả: tổng ba góc luôn bằng 180°, góc ngoài bằng tổng hai góc trong không kề.
export function mount(box, props = {}) {
  const W = 600, H = 340;
  const P = { A: { x: 300, y: 60 }, B: { x: 130, y: 270 }, C: { x: 470, y: 270 } };
  let showExt = !!props.exterior;

  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg tri" role="img" aria-label="Tam giác ABC"></svg>
    <div class="tri-chips"></div>
    <label class="switch"><input type="checkbox" id="tri-ext" ${showExt ? 'checked' : ''}> Hiện góc ngoài tại đỉnh C</label>
    <p class="wg-tip">👆 Kéo ba đỉnh A, B, C để thay đổi tam giác.</p>`;
  const svg = box.querySelector('svg');
  const chips = box.querySelector('.tri-chips');

  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  const len = (v) => Math.hypot(v.x, v.y);
  const unit = (v) => { const l = len(v) || 1; return { x: v.x / l, y: v.y / l }; };
  const add = (a, b, k = 1) => ({ x: a.x + b.x * k, y: a.y + b.y * k });
  const angleAt = (v, p, q) => {
    const a = unit(sub(p, v)), b = unit(sub(q, v));
    return Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y))) * 180 / Math.PI;
  };
  function sector(v, d1, d2, r, cls) {
    const p1 = add(v, d1, r), p2 = add(v, d2, r);
    const cross = d1.x * d2.y - d1.y * d2.x;
    return `<path d="M ${v.x} ${v.y} L ${p1.x} ${p1.y} A ${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${p2.x} ${p2.y} Z" class="sec ${cls}"/>`;
  }

  function draw() {
    const { A, B, C } = P;
    const a = Math.round(angleAt(A, B, C)), b = Math.round(angleAt(B, A, C));
    const c = 180 - a - b;                       // ba góc luôn cộng đủ 180°
    const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
    let s = `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" class="tri-fill"/>`;

    s += sector(A, unit(sub(B, A)), unit(sub(C, A)), 34, 'sa');
    s += sector(B, unit(sub(A, B)), unit(sub(C, B)), 34, 'sb');
    s += sector(C, unit(sub(A, C)), unit(sub(B, C)), 34, 'sc');

    if (showExt) {
      const e = unit(sub(C, B));                 // tia kéo dài BC về phía C
      const ua = unit(sub(A, C));
      s += `<line x1="${C.x}" y1="${C.y}" x2="${C.x + e.x * 110}" y2="${C.y + e.y * 110}" class="ext-line"/>`;
      s += sector(C, ua, e, 44, 'se');
      const mid = unit({ x: ua.x + e.x, y: ua.y + e.y });
      const lp = add(C, mid, 78);
      s += `<text x="${lp.x}" y="${lp.y}" class="ang e">${a + b}°</text>`;
    }
    for (const [name, v, ang, cls] of [['A', A, a, 'a'], ['B', B, b, 'b'], ['C', C, c, 'c']]) {
      const dir = unit(sub(G, v));
      const out = add(v, dir, -22), inn = add(v, dir, 58);
      s += `<text x="${out.x}" y="${out.y + 6}" class="vname">${name}</text>`;
      s += `<text x="${inn.x}" y="${inn.y + 5}" class="ang ${cls}">${ang}°</text>`;
      s += `<circle cx="${v.x}" cy="${v.y}" r="13" class="vtx" data-v="${name}"/>`;
    }
    svg.innerHTML = s;

    chips.innerHTML = `<span class="chip a">Góc A = ${a}°</span><span class="chip b">Góc B = ${b}°</span><span class="chip c">Góc C = ${c}°</span>
      <span class="chip sum">${a}° + ${b}° + ${c}° = <b>180°</b></span>
      ${showExt ? `<span class="chip e">Góc ngoài tại C = ${a + b}° = ${a}° + ${b}° (= Â + B̂)</span>` : ''}`;
  }

  let active = null;
  const toSvg = (e) => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  svg.addEventListener('pointerdown', (e) => {
    const v = e.target.dataset && e.target.dataset.v;
    if (v) { active = v; svg.setPointerCapture(e.pointerId); }
  });
  svg.addEventListener('pointermove', (e) => {
    if (!active) return;
    const p = toSvg(e);
    const next = { x: Math.max(24, Math.min(W - 24, p.x)), y: Math.max(24, Math.min(H - 24, p.y)) };
    const old = P[active];
    P[active] = next;
    const { A, B, C } = P;
    const area = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2;
    if (area < 2500) P[active] = old;            // tránh tam giác bị "dẹt"
    draw();
  });
  svg.addEventListener('pointerup', () => { active = null; });
  box.querySelector('#tri-ext').onchange = (e) => { showExt = e.target.checked; draw(); };
  draw();
}
