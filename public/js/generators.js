// Bộ tạo bài tập tự động (không cần AI/mạng). Dùng làm dự phòng và để luyện số lượng lớn.
// Mỗi hàm trả về một câu hỏi: {type:'mcq'|'input', q, options?, answer, hint, explain, reduced?}
import { gcd } from './lib/rational.js';
import { coverIds } from './data/curriculum.js';

const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[R(0, arr.length - 1)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function red(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
}
// LaTeX của số (đã rút gọn) / dạng "thô" giữ nguyên tử mẫu
const tex = (n, d = 1) => {
  [n, d] = red(n, d);
  return d === 1 ? String(n) : (n < 0 ? '-' : '') + `\\frac{${Math.abs(n)}}{${d}}`;
};
const raw = (n, d = 1) => (d === 1 ? String(n) : (n < 0 ? '-' : '') + `\\frac{${Math.abs(n)}}{${d}}`);
const txt = (n, d = 1) => { [n, d] = red(n, d); return d === 1 ? String(n) : `${n}/${d}`; };
const M = (n, d = 1) => `$${tex(n, d)}$`;     // toán, rút gọn
const MR = (n, d = 1) => `$${raw(n, d)}$`;    // toán, giữ nguyên
const lcm = (a, b) => (a * b) / gcd(a, b);
// Toán hạng thứ hai: tự thêm ngoặc nếu âm. E(): bọc cả biểu thức trong một cặp $...$
const P = (n, d = 1) => (n < 0 ? `\\left(${tex(n, d)}\\right)` : tex(n, d));
const PR = (n, d = 1) => (n < 0 ? `\\left(${raw(n, d)}\\right)` : raw(n, d));
const E = (x) => `$${x}$`;
const tail = (n, d) => (raw(n, d) !== tex(n, d) ? ` = ${tex(n, d)}` : '');

function mcq(q, correct, wrongs, hint, explain) {
  const options = shuffle([correct, ...wrongs]);
  return { type: 'mcq', q, options, answer: options.indexOf(correct), hint, explain };
}
const input = (q, answer, hint, explain) => ({
  type: 'input', q, answer, hint, explain, reduced: String(answer).includes('/'),
});

// ---------- Bài 1: Số hữu tỉ ----------
const b1 = [
  () => {
    let [a, b] = red(R(-7, 7), pick([2, 3, 4, 5, 6, 8]));
    let [c, d] = red(R(-7, 7), pick([2, 3, 4, 5, 6, 8]));
    if (a * d === c * b && R(0, 3)) c += 1;           // thỉnh thoảng cho bằng nhau
    const m = lcm(b, d), x = a * (m / b), y = c * (m / d);
    const ans = x > y ? '$>$' : x < y ? '$<$' : '$=$';
    return mcq(`So sánh hai số hữu tỉ: ${M(a, b)} và ${M(c, d)}`, ans,
      ['$>$', '$<$', '$=$'].filter((o) => o !== ans),
      'Quy đồng mẫu số (mẫu dương) rồi so sánh hai tử số.',
      `Quy đồng mẫu số chung ${m}: ${MR(x, m)} và ${MR(y, m)}. Ta có ${MR(x, m)} ${ans.replace(/\$/g, '')} ${MR(y, m)}.`);
  },
  () => {
    const n = R(1, 9) * pick([1, -1]), d = pick([2, 3, 4, 5, 7, 8, 9]);
    return input(`Số đối của ${M(n, d)} là số nào? (viết dạng a/b hoặc số nguyên)`, txt(-n, d),
      'Số đối của a là −a: chỉ đổi dấu, giữ nguyên độ lớn.',
      `Số đối của ${M(n, d)} là ${M(-n, d)}.`);
  },
  () => {
    const d = pick([3, 4, 5, 6, 7, 8]);
    const pos = () => { const dd = pick([2, 3, 4, 5, 7, 9]); return [R(1, 6), dd]; };
    const wrongs = [pos(), pos(), pos()].map(([n, dd]) => M(n, dd));
    const neg = M(-R(1, 6), d);
    return mcq('Số nào sau đây là số hữu tỉ ÂM?', neg, [...new Set(wrongs)].filter((w) => w !== neg).slice(0, 2).concat(['$0$']),
      'Số hữu tỉ âm là số nhỏ hơn 0 (có dấu "−" khi đã rút gọn).',
      `Chỉ có ${neg} là số nhỏ hơn 0.`);
  },
  () => {
    const d = pick([3, 4, 5, 6, 8]), k = R(1, d - 1);
    const [a, b] = red(k, d);
    return input(`Đoạn thẳng từ 0 đến 1 trên trục số được chia thành ${d} phần bằng nhau. Điểm thứ ${k} (tính từ 0) biểu diễn số hữu tỉ nào?`,
      txt(a, b), 'Mỗi phần có độ dài 1/' + d + '.', `Điểm thứ ${k} ứng với số ${M(k, d)}.`);
  },
];

// ---------- Bài 2: Cộng trừ nhân chia ----------
const nz = (lo, hi) => { let x = 0; while (x === 0) x = R(lo, hi); return x; };
const b2 = [
  () => {
    let d1 = pick([2, 3, 4, 5, 6]), d2 = pick([2, 3, 4, 5, 6]);
    let n1 = nz(-5, 5), n2 = nz(-5, 5);
    [n1, d1] = red(n1, d1); [n2, d2] = red(n2, d2);   // đề và lời giải cùng dùng dạng rút gọn
    const d = d1 * d2;
    const n = n1 * d2 + n2 * d1;
    return input(`Tính: ${E(`${tex(n1, d1)} + ${P(n2, d2)}`)}`, txt(n, d),
      'Quy đồng mẫu số rồi cộng hai tử số.',
      E(`${raw(n1, d1)} + ${PR(n2, d2)} = ${raw(n1 * d2, d)} + ${PR(n2 * d1, d)} = ${raw(n, d)}${tail(n, d)}`) + '.');
  },
  () => {
    let d1 = pick([2, 3, 4, 5, 6]), d2 = pick([2, 3, 4, 5, 6]);
    let n1 = nz(-5, 5), n2 = nz(-5, 5);
    [n1, d1] = red(n1, d1); [n2, d2] = red(n2, d2);   // đề và lời giải cùng dùng dạng rút gọn
    const d = d1 * d2;
    const n = n1 * d2 - n2 * d1;
    return input(`Tính: ${E(`${tex(n1, d1)} - ${P(n2, d2)}`)}`, txt(n, d),
      'Trừ cho một số bằng cộng với số đối của nó.',
      E(`${raw(n1, d1)} - ${PR(n2, d2)} = ${raw(n1 * d2, d)} - ${PR(n2 * d1, d)} = ${raw(n, d)}${tail(n, d)}`) + '.');
  },
  () => {
    let n1 = nz(-6, 6), d1 = pick([2, 3, 4, 5, 7]), n2 = nz(-6, 6), d2 = pick([2, 3, 4, 5, 7]);
    [n1, d1] = red(n1, d1); [n2, d2] = red(n2, d2);
    return input(`Tính: ${E(`${tex(n1, d1)} \\cdot ${P(n2, d2)}`)}`, txt(n1 * n2, d1 * d2),
      'Nhân tử với tử, mẫu với mẫu. Chú ý quy tắc dấu.',
      E(`${raw(n1, d1)} \\cdot ${PR(n2, d2)} = ${raw(n1 * n2, d1 * d2)}${tail(n1 * n2, d1 * d2)}`) + '.');
  },
  () => {
    let n1 = nz(-6, 6), d1 = pick([2, 3, 4, 5, 7]), n2 = nz(-6, 6), d2 = pick([2, 3, 4, 5, 7]);
    [n1, d1] = red(n1, d1); [n2, d2] = red(n2, d2);
    const sg = n2 < 0 ? -1 : 1;          // nghịch đảo của n2/d2 là (d2·sg)/|n2|
    const rn = n1 * d2 * sg, rd = d1 * Math.abs(n2);
    return input(`Tính: ${E(`${tex(n1, d1)} : ${P(n2, d2)}`)}`, txt(rn, rd),
      'Chia cho một số khác 0 bằng nhân với số nghịch đảo của nó.',
      E(`${raw(n1, d1)} : ${PR(n2, d2)} = ${raw(n1, d1)} \\cdot ${PR(d2 * sg, Math.abs(n2))} = ${raw(rn, rd)}${tail(rn, rd)}`) + '.');
  },
  () => {
    const d1 = pick([2, 3, 4, 5]), d2 = pick([2, 3, 4, 5]);
    const n1 = R(1, d1 - 1), n2 = R(1, d2 - 1), d = d1 * d2;
    const x = n1 * d2 - n2 * d1;
    return input(`An có ${M(n1, d1)} chiếc bánh. An ăn ${M(n2, d2)} chiếc bánh. Hỏi An còn lại bao nhiêu chiếc bánh? (nếu kết quả âm nghĩa là An ăn quá số bánh đang có)`,
      txt(x, d), 'Phép trừ: lấy số bánh có trừ số bánh đã ăn.',
      E(`${raw(n1, d1)} - ${raw(n2, d2)} = ${raw(n1 * d2, d)} - ${raw(n2 * d1, d)} = ${raw(x, d)}${tail(x, d)}`) + '.');
  },
];

// ---------- Bài 3: Luỹ thừa ----------
const b3 = [
  () => {
    const a = pick([-3, -2, 2, 3, 4, 5]), n = a === 2 || a === -2 ? R(2, 5) : R(2, 3);
    const v = Math.pow(a, n);
    const base = a < 0 ? `(${a})` : `${a}`;
    return input(`Tính: $${base}^{${n}}$`, String(v),
      `Luỹ thừa bậc ${n} là nhân ${n} thừa số bằng nhau. Số âm mũ chẵn cho kết quả dương.`,
      `$${base}^{${n}} = ${Array(n).fill(base).join(' \\cdot ')} = ${v}$.`);
  },
  () => {
    const a = R(1, 4) * pick([1, -1]), b = pick([2, 3, 5]), n = R(2, 3);
    return input(`Tính: $\\left(${raw(a, b)}\\right)^{${n}}$`, txt(Math.pow(a, n), Math.pow(b, n)),
      'Luỹ thừa của phân số: luỹ thừa cả tử và cả mẫu.',
      `$\\left(${raw(a, b)}\\right)^{${n}} = ${raw(Math.pow(a, n), Math.pow(b, n))}$.`);
  },
  () => {
    const x = pick([2, 3, 5]), m = R(2, 5);
    let n = R(2, 5);
    while (n === m) n = R(2, 5);   // m ≠ n để m+n khác m·n
    const ok = `$${x}^{${m + n}}$`;
    return mcq(`Viết $${x}^{${m}} \\cdot ${x}^{${n}}$ dưới dạng một luỹ thừa:`, ok,
      [`$${x}^{${m * n}}$`, `$${x * x}^{${m + n}}$`, `$${x}^{${Math.abs(m - n) || 1}}$`],
      'Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, CỘNG các số mũ.',
      `$${x}^{${m}} \\cdot ${x}^{${n}} = ${x}^{${m}+${n}} = ${x}^{${m + n}}$.`);
  },
];

// ---------- Bài 4: Thứ tự phép tính, chuyển vế ----------
const b4 = [
  () => {
    const a = R(2, 9), b = R(2, 6), c = R(2, 6), d = R(1, 9);
    return input(`Tính: $${a} + ${b} \\cdot ${c} - ${d}$`, String(a + b * c - d),
      'Nhân chia trước, cộng trừ sau.',
      `$${a} + ${b} \\cdot ${c} - ${d} = ${a} + ${b * c} - ${d} = ${a + b * c - d}$.`);
  },
  () => {
    const x = R(-9, 9), a = R(1, 9), b = x + a;
    return input(`Tìm $x$, biết: $x + ${a} = ${b}$`, String(x), 'Chuyển vế: số hạng đổi vế thì đổi dấu.',
      `$x = ${b} - ${a} = ${x}$.`);
  },
  () => {
    const x = R(-9, 9), a = R(1, 9), b = x - a;
    return input(`Tìm $x$, biết: $x - ${a} = ${b}$`, String(x), 'Chuyển vế: số hạng đổi vế thì đổi dấu.',
      `$x = ${b} + ${a} = ${x}$.`);
  },
];

// ---------- Bài 6: Căn bậc hai ----------
const b6 = [
  () => {
    const k = R(2, 15);
    return input(`Tính: $\\sqrt{${k * k}}$`, String(k), `Tìm số dương mà bình phương bằng ${k * k}.`, `$${k}^2 = ${k * k}$ nên $\\sqrt{${k * k}} = ${k}$.`);
  },
  () => {
    const a = R(1, 9), b = R(a + 1, 12);
    return input(`Tính: $\\sqrt{${raw(a * a, b * b)}}$`, txt(a, b), 'Lấy căn bậc hai của tử và của mẫu.',
      `$\\sqrt{${raw(a * a, b * b)}} = ${raw(a, b)}${tail(a, b)}$.`);
  },
];

// ---------- Bài 12: Tổng ba góc tam giác ----------
const b12 = [
  () => {
    const A = R(30, 90), B = R(25, 150 - A);
    return input(`Tam giác ABC có $\\widehat{A}=${A}^\\circ$, $\\widehat{B}=${B}^\\circ$. Tính số đo $\\widehat{C}$ (đơn vị: độ).`, String(180 - A - B),
      'Tổng ba góc của một tam giác bằng 180°.', `$\\widehat{C} = 180^\\circ - ${A}^\\circ - ${B}^\\circ = ${180 - A - B}^\\circ$.`);
  },
  () => {
    const B = R(20, 70);
    return input(`Tam giác ABC vuông tại A có $\\widehat{B}=${B}^\\circ$. Tính $\\widehat{C}$ (đơn vị: độ).`, String(90 - B),
      'Trong tam giác vuông, hai góc nhọn có tổng bằng 90°.', `$\\widehat{C} = 90^\\circ - ${B}^\\circ = ${90 - B}^\\circ$.`);
  },
  () => {
    const A = R(30, 80), B = R(30, 80);
    return input(`Tam giác ABC có $\\widehat{A}=${A}^\\circ$, $\\widehat{B}=${B}^\\circ$. Góc ngoài tại đỉnh C bằng bao nhiêu độ?`, String(A + B),
      'Góc ngoài bằng tổng hai góc trong không kề với nó.', `Góc ngoài tại C $= \\widehat{A}+\\widehat{B} = ${A}^\\circ+${B}^\\circ = ${A + B}^\\circ$.`);
  },
];

const GEN = { b1, b2, b3, b4, b6, b12 };

export function hasGenerator(lesson) {
  return coverIds(lesson).some((id) => GEN[id]);
}

/** Tạo `count` câu hỏi, không trùng đề. */
export function generate(lesson, count = 6) {
  const pool = coverIds(lesson).flatMap((id) => GEN[id] || []);
  if (!pool.length) return [];
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < count && guard++ < count * 12) {
    const q = pick(pool)();
    if (!seen.has(q.q)) { seen.add(q.q); out.push(q); }
  }
  return out;
}
