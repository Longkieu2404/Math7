// Đường vuông góc ngắn nhất: kéo điểm M trên đường thẳng d, so sánh AM với AH.
export function mount(box) {
  const W = 420, H = 230, DY = 190, PX = 40;                 // 40 px = 1 cm
  let A = { x: 210, y: 60 };
  let mx = 320;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="wg-svg" role="img" aria-label="Đường vuông góc và đường xiên"></svg>
    <div class="wg-info"></div><p class="wg-tip">👆 Kéo điểm M (xanh) dọc theo đường thẳng d, hoặc kéo điểm A.</p>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');
  const cm = (v) => (v / PX).toFixed(1).replace('.', ',');

  function draw() {
    const H0 = { x: A.x, y: DY };
    const am = Math.hypot(A.x - mx, A.y - DY), ah = DY - A.y;
    svg.innerHTML = `
      <line x1="10" y1="${DY}" x2="${W - 10}" y2="${DY}" class="axis"/><text x="${W - 22}" y="${DY + 20}" class="vname sm">d</text>
      <line x1="${A.x}" y1="${A.y}" x2="${H0.x}" y2="${H0.y}" class="seg s1"/>
      <line x1="${A.x}" y1="${A.y}" x2="${mx}" y2="${DY}" class="seg s2"/>
      <path d="M ${H0.x - 12} ${DY} L ${H0.x - 12} ${DY - 12} L ${H0.x} ${DY - 12}" fill="none" stroke="#2b2850" stroke-width="2" transform="${mx > A.x ? `translate(${H0.x * 2} 0) scale(-1 1)` : ''}"/>
      <circle cx="${H0.x}" cy="${DY}" r="5" fill="#2b2850"/>
      <text x="${H0.x}" y="${DY + 20}" class="vname sm">H</text>
      <text x="${A.x + 10}" y="${A.y - 6}" class="vname sm">A</text>
      <text x="${mx}" y="${DY + 20}" class="vname sm">M</text>
      <circle cx="${A.x}" cy="${A.y}" r="11" class="vtx" data-v="A"/>
      <circle cx="${mx}" cy="${DY}" r="11" class="vtx m" data-v="M"/>`;
    info.innerHTML = `Đường vuông góc <b>AH = ${cm(ah)} cm</b> &nbsp;|&nbsp; Đường xiên <b>AM = ${cm(am)} cm</b><br>
      ${am > ah + 0.01 ? 'AH &lt; AM: đường vuông góc ngắn hơn ✅' : 'M trùng H: AM = AH (nhỏ nhất)'}`;
  }
  let active = null;
  const pos = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  svg.addEventListener('pointerdown', (e) => { const v = e.target.dataset && e.target.dataset.v; if (v) { active = v; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => {
    if (!active) return;
    const p = pos(e);
    if (active === 'M') mx = Math.max(20, Math.min(W - 20, p.x));
    else A = { x: Math.max(30, Math.min(W - 30, p.x)), y: Math.max(25, Math.min(DY - 30, p.y)) };
    draw();
  });
  svg.addEventListener('pointerup', () => { active = null; });
  draw();
}
