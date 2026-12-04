// Tam giác cân: hai góc ở đáy bằng nhau; đường cao từ đỉnh là trung tuyến, phân giác, trung trực.
import { renderMath } from '../ui.js';

export function mount(box) {
  let apex = 50;
  box.innerHTML = `
    <div class="wg-controls grid3"><label>Góc ở đỉnh Â: <b class="v-a"></b>°<input type="range" id="is-a" min="20" max="140" step="2" value="${apex}"></label></div>
    <svg viewBox="0 0 420 260" class="wg-svg" role="img" aria-label="Tam giác cân"></svg><div class="wg-info"></div>`;
  const svg = box.querySelector('svg'), info = box.querySelector('.wg-info');

  function draw() {
    box.querySelector('.v-a').textContent = apex;
    const L = 190, h = apex * Math.PI / 360;                     // nửa góc ở đỉnh
    const half = Math.min(170, L * Math.sin(h)), ht = L * Math.cos(h) * (half / (L * Math.sin(h)));
    const sc = Math.min(1, 200 / ht);
    const hh = ht * sc, hw = half * sc;
    const A = [210, 25], B = [210 - hw, 25 + hh], C = [210 + hw, 25 + hh], D = [210, 25 + hh];
    const base = (180 - apex) / 2;
    svg.innerHTML = `<polygon points="${A} ${B} ${C}" class="tri-fill"/>
      <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" class="seg dash"/>
      <path d="M ${D[0] - 10} ${D[1]} V ${D[1] - 10} H ${D[0]}" fill="none" stroke="#2b2850" stroke-width="2"/>
      <text x="${A[0] + 10}" y="${A[1] + 34}" class="ang a">${apex}°</text>
      <text x="${B[0] + 26}" y="${B[1] - 8}" class="ang b">${base}°</text><text x="${C[0] - 26}" y="${C[1] - 8}" class="ang b">${base}°</text>
      <text x="${A[0]}" y="${A[1] - 8}" class="vname">A</text><text x="${B[0] - 12}" y="${B[1] + 18}" class="vname">B</text>
      <text x="${C[0] + 12}" y="${C[1] + 18}" class="vname">C</text><text x="${D[0]}" y="${D[1] + 18}" class="vname sm">D</text>
      <line x1="${(A[0] + B[0]) / 2 - 7}" y1="${(A[1] + B[1]) / 2 - 4}" x2="${(A[0] + B[0]) / 2 + 7}" y2="${(A[1] + B[1]) / 2 + 4}" class="mark"/>
      <line x1="${(A[0] + C[0]) / 2 - 7}" y1="${(A[1] + C[1]) / 2 + 4}" x2="${(A[0] + C[0]) / 2 + 7}" y2="${(A[1] + C[1]) / 2 - 4}" class="mark"/>`;
    info.innerHTML = `Tam giác $ABC$ cân tại $A$ ($AB=AC$): hai góc ở đáy <b>bằng nhau</b> $\\widehat{B}=\\widehat{C}=\\dfrac{180^\\circ-${apex}^\\circ}{2}=${base}^\\circ$.<br>
      ${apex === 60 ? '🎉 Với Â = 60° cả ba góc đều 60°: tam giác <b>đều</b>!' : '$AD\\perp BC$ tại trung điểm $D$: đường cao cũng là trung tuyến, phân giác, trung trực.'}`;
    renderMath(info);
  }
  box.querySelector('#is-a').oninput = (e) => { apex = Number(e.target.value); draw(); };
  draw();
}
