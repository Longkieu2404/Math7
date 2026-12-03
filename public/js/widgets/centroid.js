// Bốn điểm đồng quy trong tam giác: trọng tâm, giao ba phân giác, giao ba trung trực, trực tâm.
const MODES = {
  median: { name: 'Trung tuyến', pt: 'G' },
  bisector: { name: 'Phân giác', pt: 'I' },
  perp: { name: 'Trung trực', pt: 'O' },
  altitude: { name: 'Đường cao', pt: 'H' },
};

export function mount(box, props = {}) {
  const W = 420, H = 300;
  const P = { A: { x: 210, y: 40 }, B: { x: 70, y: 250 }, C: { x: 350, y: 250 } };
  let mode = props.mode || 'median';

  box.innerHTML = `<div class="wg-btns">${Object.entries(MODES).map(([k, m]) => `<button class="btn small ghost" data-m="${k}">${m.name}</button>`).join('')}</div>
    <svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Tam giác và các đường đồng quy"></svg>
    <div class="wg-info"></div><p class="wg-tip">👆 Kéo các đỉnh A, B, C. Ba đường luôn cắt nhau tại một điểm!</p>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');

  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  const len = (v) => Math.hypot(v.x, v.y);
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const foot = (p, a, b) => { const d = sub(b, a), t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y); return lerp(a, b, t); };
  const seg = (a, b, cls) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="${cls}"/>`;
  const dot = (p, label, cls = 'pt-c') => `<circle cx="${p.x}" cy="${p.y}" r="6" class="${cls}"/><text x="${p.x + 9}" y="${p.y - 8}" class="vname sm">${label}</text>`;

  function circum(A, B, C) {
    const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    const a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
    return { x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d, y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d };
  }

  function draw() {
    const { A, B, C } = P;
    const a = len(sub(B, C)), b = len(sub(A, C)), c = len(sub(A, B));
    let s = `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" class="tri-fill"/>`;
    let text = '';
    if (mode === 'median') {
      const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
      [[A, mid(B, C), 'M'], [B, mid(A, C), 'N'], [C, mid(A, B), 'P']].forEach(([v, m, l]) => { s += seg(v, m, 'seg s1') + dot(m, l, 'pt-m'); });
      s += dot(G, 'G');
      text = '<b>Trọng tâm G</b>: giao ba đường trung tuyến. G cách mỗi đỉnh một khoảng bằng <b>2/3</b> độ dài đường trung tuyến đi qua đỉnh đó: AG = ⅔ AM, GM = ⅓ AM.';
    } else if (mode === 'bisector') {
      const I = { x: (a * A.x + b * B.x + c * C.x) / (a + b + c), y: (a * A.y + b * B.y + c * C.y) / (a + b + c) };
      const D = { x: (b * B.x + c * C.x) / (b + c), y: (b * B.y + c * C.y) / (b + c) };
      const E = { x: (a * A.x + c * C.x) / (a + c), y: (a * A.y + c * C.y) / (a + c) };
      const F = { x: (a * A.x + b * B.x) / (a + b), y: (a * A.y + b * B.y) / (a + b) };
      [[A, D], [B, E], [C, F]].forEach(([v, m]) => { s += seg(v, m, 'seg s2'); });
      const r = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / (a + b + c);
      s += `<circle cx="${I.x}" cy="${I.y}" r="${r}" class="incircle"/>` + dot(I, 'I');
      text = '<b>Điểm I</b>: giao ba đường phân giác. I <b>cách đều ba cạnh</b> của tam giác (vòng tròn nét đứt chạm cả ba cạnh).';
    } else if (mode === 'perp') {
      const O = circum(A, B, C);
      [[B, C], [A, C], [A, B]].forEach(([u, v]) => {
        const m = mid(u, v), d = sub(v, u), n = unit({ x: -d.y, y: d.x });
        const e = O; const t = ((e.x - m.x) * n.x + (e.y - m.y) * n.y);
        const far = Math.max(60, Math.abs(t) + 40);
        s += seg({ x: m.x - n.x * far, y: m.y - n.y * far }, { x: m.x + n.x * far, y: m.y + n.y * far }, 'seg s3') + dot(m, '', 'pt-m');
      });
      const R = len(sub(O, A));
      s += `<circle cx="${O.x}" cy="${O.y}" r="${R}" class="incircle"/>` + dot(O, 'O');
      text = '<b>Điểm O</b>: giao ba đường trung trực. O <b>cách đều ba đỉnh</b>: OA = OB = OC (vòng tròn nét đứt đi qua cả ba đỉnh).';
    } else {
      const O = circum(A, B, C);
      const Hh = { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
      [[A, B, C], [B, A, C], [C, A, B]].forEach(([v, u, w]) => {
        const f = foot(v, u, w);
        s += seg(v, f, 'seg s1') + dot(f, '', 'pt-m');
        const out = (f.x - u.x) * (w.x - u.x) + (f.y - u.y) * (w.y - u.y);
        const dd = sub(w, u), t = out / (dd.x * dd.x + dd.y * dd.y);
        if (t < 0) s += seg(f, u, 'seg dash'); else if (t > 1) s += seg(f, w, 'seg dash');
      });
      s += dot(Hh, 'H');
      const ang = (p, q, r) => { const u = sub(q, p), v = sub(r, p); return Math.acos((u.x * v.x + u.y * v.y) / (len(u) * len(v))) * 180 / Math.PI; };
      const mx = Math.max(ang(A, B, C), ang(B, A, C), ang(C, A, B));
      const kind = Math.abs(mx - 90) < 1.5 ? 'vuông → H trùng đỉnh góc vuông' : mx > 90 ? 'tù → H nằm ngoài tam giác' : 'nhọn → H nằm trong tam giác';
      text = `<b>Trực tâm H</b>: giao ba đường cao. Tam giác hiện tại là tam giác ${kind}.`;
    }
    ['A', 'B', 'C'].forEach((n) => {
      s += `<text x="${P[n].x + (n === 'B' ? -22 : n === 'C' ? 14 : 12)}" y="${P[n].y + (n === 'A' ? -12 : 22)}" class="vname">${n}</text><circle cx="${P[n].x}" cy="${P[n].y}" r="11" class="vtx" data-v="${n}"/>`;
    });
    svg.innerHTML = s;
    info.innerHTML = text;
    box.querySelectorAll('[data-m]').forEach((bt) => bt.classList.toggle('on', bt.dataset.m === mode));
  }
  function unit(v) { const l = len(v) || 1; return { x: v.x / l, y: v.y / l }; }

  let active = null;
  const pos = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  svg.addEventListener('pointerdown', (e) => { const v = e.target.dataset && e.target.dataset.v; if (v) { active = v; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => {
    if (!active) return;
    const p = pos(e), old = P[active];
    P[active] = { x: Math.max(24, Math.min(W - 24, p.x)), y: Math.max(24, Math.min(H - 24, p.y)) };
    const { A, B, C } = P;
    if (Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2 < 3000) P[active] = old;
    draw();
  });
  svg.addEventListener('pointerup', () => { active = null; });
  box.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { mode = b.dataset.m; draw(); }; });
  draw();
}
