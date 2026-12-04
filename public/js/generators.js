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


// =====================================================================
//                              TẬP HAI
// =====================================================================
const coprime = (a, b) => gcd(a, b) === 1;
function coprimePair(lo, hi) {
  let p, q;
  do { p = R(lo, hi); q = R(lo, hi); } while (p === q || !coprime(p, q));
  return [p, q];
}

// ---------- Bài 20: Tỉ lệ thức ----------
const b20 = [
  () => {
    const [p, q] = coprimePair(2, 7), u = R(2, 6), w = R(2, 6);
    const A = q * u, B = p * w, C = q * w;
    return input(`Tìm $x$ trong tỉ lệ thức: $\\dfrac{x}{${A}}=\\dfrac{${B}}{${C}}$`, String(p * u),
      'Nhân chéo rồi chia: $x = \\frac{\\text{trung tỉ}\\cdot\\text{trung tỉ}}{\\text{ngoại tỉ còn lại}}$.',
      `$x=\\dfrac{${A}\\cdot${B}}{${C}}=${p * u}$.`);
  },
  () => {
    const [p, q] = coprimePair(2, 7), u = R(2, 6), w = R(2, 6);
    const A = p * u, B = p * w, C = q * w;
    return input(`Tìm $x$ trong tỉ lệ thức: $\\dfrac{${A}}{x}=\\dfrac{${B}}{${C}}$`, String(q * u),
      'Tích chéo: $B\\cdot x = A\\cdot C$.',
      `$x=\\dfrac{${A}\\cdot${C}}{${B}}=${q * u}$.`);
  },
  () => {
    let p, q, m, n, a, b, c, d;
    do {
      [p, q] = coprimePair(2, 6); m = R(2, 5); n = R(2, 5);
      a = p * m; b = q * m; c = p * n; d = q * n;           // a·d = b·c
    } while (m === n || b === c || a === d);                 // tránh các phương án nhiễu trùng nhau
    const ok = `$\\dfrac{${a}}{${b}}=\\dfrac{${c}}{${d}}$`;
    return mcq(`Từ đẳng thức $${a}\\cdot${d}=${b}\\cdot${c}$ có thể suy ra tỉ lệ thức nào?`, ok,
      [`$\\dfrac{${a}}{${b}}=\\dfrac{${d}}{${c}}$`, `$\\dfrac{${a}}{${c}}=\\dfrac{${d}}{${b}}$`, `$\\dfrac{${b}}{${a}}=\\dfrac{${c}}{${d}}$`],
      'Hai ngoại tỉ là hai số của tích ở đầu; hai trung tỉ là hai số còn lại.',
      `Ngoại tỉ ${a}, ${d}; trung tỉ ${b}, ${c}. Tỉ lệ thức đúng: ${ok}.`);
  },
  () => {
    const a = R(2, 5), k = pick([5, 6, 8, 9, 10]), s = R(2, 4);
    const b = a * k, c = b * s;
    return input(`Để pha dung dịch, cứ ${a} lít nước thì cần ${b} g muối. Nếu có ${c} g muối thì cần bao nhiêu lít nước?`, String(a * s),
      `Lập tỉ lệ thức $\\frac{${a}}{${b}}=\\frac{x}{${c}}$.`, `$x=\\dfrac{${a}\\cdot${c}}{${b}}=${a * s}$ (lít).`);
  },
];

// ---------- Bài 21: Dãy tỉ số bằng nhau ----------
const b21 = [
  () => {
    const [a, b] = coprimePair(2, 9), k = R(2, 9), S = k * (a + b);
    return input(`Biết $\\dfrac{x}{${a}}=\\dfrac{y}{${b}}$ và $x+y=${S}$. Tìm $x$.`, String(k * a),
      `Tính $\\frac{x+y}{${a}+${b}}$ trước.`, `$\\dfrac{x}{${a}}=\\dfrac{y}{${b}}=\\dfrac{${S}}{${a + b}}=${k}$ nên $x=${k * a}$, $y=${k * b}$.`);
  },
  () => {
    let [a, b] = coprimePair(2, 9); if (a < b) [a, b] = [b, a];
    const k = R(2, 8), D = k * (a - b);
    return input(`Biết $\\dfrac{x}{${a}}=\\dfrac{y}{${b}}$ và $x-y=${D}$. Tìm $x$.`, String(k * a),
      `Dùng $\\frac{x-y}{${a}-${b}}$.`, `$\\dfrac{x-y}{${a}-${b}}=\\dfrac{${D}}{${a - b}}=${k}$ nên $x=${k * a}$.`);
  },
  () => {
    const a = R(2, 5), b = R(a + 1, 7), c = R(b + 1, 9), k = R(2, 8), S = k * (a + b + c);
    return input(`Chia ${S} quyển vở cho ba bạn theo tỉ lệ $${a}:${b}:${c}$. Bạn nhận nhiều nhất bao nhiêu quyển?`, String(k * c),
      `Mỗi phần bằng $${S}:(${a}+${b}+${c})$.`, `Mỗi phần ${k} quyển nên ba bạn nhận ${k * a}; ${k * b}; ${k * c} quyển.`);
  },
  () => {
    const t = pick([[3, 4, 5], [2, 3, 4], [4, 5, 6], [5, 6, 7]]), k = R(2, 6), P = k * (t[0] + t[1] + t[2]);
    return input(`Tam giác có chu vi ${P} cm, độ dài ba cạnh tỉ lệ với $${t.join(';')}$. Cạnh lớn nhất dài bao nhiêu cm?`, String(k * t[2]),
      `Mỗi phần bằng $${P}:(${t.join('+')})$.`, `Mỗi phần ${k} cm nên cạnh lớn nhất là ${k * t[2]} cm.`);
  },
];

// ---------- Bài 22: Tỉ lệ thuận ----------
const b22 = [
  () => {
    const a = pick([-4, -3, -2, 2, 3, 4, 5, 6]), x = R(-6, 6) || 3;
    return input(`$y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $${a}$. Khi $x=${x}$ thì $y$ bằng bao nhiêu?`, String(a * x),
      'Dùng công thức $y=ax$.', `$y=${a}\\cdot${x < 0 ? `(${x})` : x}=${a * x}$.`);
  },
  () => {
    const a = R(2, 9), x1 = R(2, 6); let x2 = R(2, 9); while (x2 === x1) x2 = R(2, 9);
    return input(`$x$ và $y$ là hai đại lượng tỉ lệ thuận. Khi $x=${x1}$ thì $y=${a * x1}$. Tìm $y$ khi $x=${x2}$.`, String(a * x2),
      'Tìm hệ số $a=\\frac{y}{x}$ trước.', `$a=\\dfrac{${a * x1}}{${x1}}=${a}$ nên $y=${a}\\cdot${x2}=${a * x2}$.`);
  },
  () => {
    const a = R(2, 5), b = R(a + 1, 7), c = R(b + 1, 9), k = R(2, 9), S = k * (a + b + c);
    return input(`Chia ${S} viên kẹo cho ba bạn theo tỉ lệ thuận với tuổi $${a};${b};${c}$. Bạn lớn nhất nhận bao nhiêu viên?`, String(k * c),
      `Mỗi phần bằng $${S}:(${a}+${b}+${c})$.`, `Mỗi phần ${k} viên nên bạn lớn nhất nhận ${k * c} viên.`);
  },
  () => {
    const m = pick([2, 3, 4, 5]), r = R(3, 9), s = R(2, 6);
    return input(`Cứ ${m} kg gạo nấu được ${m * r} bát cơm. ${m * s} kg gạo nấu được bao nhiêu bát cơm?`, String(m * r * s),
      'Số bát cơm tỉ lệ thuận với khối lượng gạo.', `Gạo tăng ${s} lần nên số bát tăng ${s} lần: ${m * r}·${s}=${m * r * s} (bát).`);
  },
];

// ---------- Bài 23: Tỉ lệ nghịch ----------
const b23 = [
  () => {
    const x = R(2, 9), y = R(2, 9);
    return input(`$x$ và $y$ tỉ lệ nghịch; khi $x=${x}$ thì $y=${y}$. Hệ số tỉ lệ $a$ bằng bao nhiêu?`, String(x * y),
      '$a=x\\cdot y$.', `$a=${x}\\cdot${y}=${x * y}$.`);
  },
  () => {
    let m, d, N, divs;
    do {
      m = pick([4, 6, 8, 10, 12]); d = pick([3, 5, 6, 9, 10, 12]); N = m * d;
      divs = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24].filter((v) => N % v === 0 && v !== m);
    } while (!divs.length);
    const n = pick(divs);
    return input(`${m} người làm xong một công việc trong ${d} ngày. Hỏi ${n} người (cùng năng suất) làm xong trong bao nhiêu ngày?`, String(N / n),
      'Số người và số ngày tỉ lệ nghịch: $m\\cdot d$ không đổi.', `$${m}\\cdot${d}=${n}\\cdot x\\Rightarrow x=\\dfrac{${N}}{${n}}=${N / n}$ (ngày).`);
  },
  () => {
    let v, t, S, cand;
    do {
      v = pick([30, 40, 45, 50, 60]); t = pick([2, 3, 4, 6]); S = v * t;
      cand = [20, 30, 40, 45, 50, 60, 90, 120].filter((q) => S % q === 0 && q !== v);
    } while (!cand.length);
    const v2 = pick(cand);
    return input(`Ô tô đi quãng đường ${S} km với vận tốc ${v} km/h hết ${t} giờ. Nếu đi với vận tốc ${v2} km/h thì hết bao nhiêu giờ?`, String(S / v2),
      'Với quãng đường cố định, vận tốc và thời gian tỉ lệ nghịch.', `$${v}\\cdot${t}=${v2}\\cdot x\\Rightarrow x=\\dfrac{${S}}{${v2}}=${S / v2}$ (giờ).`);
  },
];

// ---------- Bài 24: Biểu thức đại số ----------
const sg = (n) => (n < 0 ? `(${n})` : String(n));
const b24 = [
  () => {
    const a = R(2, 9), b = R(-9, 9) || 4, x = R(-5, 6);
    const expr = `${a}x${b > 0 ? '+' : '-'}${Math.abs(b)}`;
    return input(`Tính giá trị của biểu thức $${expr}$ tại $x=${x}$.`, String(a * x + b),
      'Thay giá trị của $x$ rồi tính.', `$${a}\\cdot${sg(x)}${b > 0 ? '+' : '-'}${Math.abs(b)}=${a * x + b}$.`);
  },
  () => {
    const a = R(2, 4), b = R(1, 5), x = R(-4, 5);
    return input(`Tính giá trị của biểu thức $${a}x^2-${b}x$ tại $x=${x}$.`, String(a * x * x - b * x),
      'Tính $x^2$ trước, chú ý dấu khi $x$ âm.', `$${a}\\cdot${sg(x)}^2-${b}\\cdot${sg(x)}=${a * x * x}-${sg(b * x)}=${a * x * x - b * x}$.`);
  },
  () => {
    const a = R(-4, 5) || 2, b = R(-4, 5) || -3;
    return input(`Tính giá trị của biểu thức $ab+a^2$ tại $a=${a}$, $b=${b}$.`, String(a * b + a * a),
      'Thay $a$ và $b$ vào.', `$${sg(a)}\\cdot${sg(b)}+${sg(a)}^2=${a * b}+${a * a}=${a * b + a * a}$.`);
  },
  () => {
    const x = R(1, 9), y = R(1, 9), a = R(2, 8) * 2;
    const X = x * 2, Y = y * 2;
    return input(`Tính giá trị của biểu thức $\\dfrac{x+y}{2}$ tại $x=${X}$, $y=${Y}$.`, String((X + Y) / 2),
      'Cộng $x+y$ rồi chia cho $2$.', `$\\dfrac{${X}+${Y}}{2}=${(X + Y) / 2}$.`);
  },
];

// ---------- Tiện ích đa thức: mảng [[bậc, hệ số], ...] ----------
const pNorm = (m) => [...m].filter(([, c]) => c !== 0).sort((u, v) => v[0] - u[0]);
const pAdd = (a, b, s = 1) => { const m = new Map(); a.forEach(([e, c]) => m.set(e, (m.get(e) || 0) + c)); b.forEach(([e, c]) => m.set(e, (m.get(e) || 0) + s * c)); return pNorm(m); };
const pMul = (a, b) => { const m = new Map(); a.forEach(([e1, c1]) => b.forEach(([e2, c2]) => m.set(e1 + e2, (m.get(e1 + e2) || 0) + c1 * c2))); return pNorm(m); };
const pVal = (p, x) => p.reduce((s, [e, c]) => s + c * Math.pow(x, e), 0);
const pCoef = (p, e) => (p.find((t) => t[0] === e) || [0, 0])[1];
function pTex(p) {
  if (!p.length) return '0';
  return p.map(([e, c], i) => {
    const ab = Math.abs(c), sign = c < 0 ? '-' : (i ? '+' : '');
    const body = e === 0 ? String(ab) : (ab === 1 ? '' : String(ab)) + (e === 1 ? 'x' : `x^{${e}}`);
    return sign + body;
  }).join('');
}
function randPoly(deg, lo = -5, hi = 5) {
  const t = [];
  for (let e = deg; e >= 0; e--) { let c = R(lo, hi); if (e === deg && c === 0) c = R(1, hi); if (c) t.push([e, c]); }
  return t;
}
const Ep = (p) => `$${pTex(p)}$`;
const coefLabel = (e) => (e === 0 ? 'số hạng tự do' : e === 1 ? 'hệ số của $x$' : `hệ số của $x^{${e}}$`);
const xp = (e) => (e === 0 ? '1' : e === 1 ? 'x' : `x^{${e}}`);

// ---------- Bài 25: Đa thức một biến ----------
const b25 = [
  () => {
    const P = randPoly(R(2, 4)), x = R(-3, 3);
    return input(`Cho $P(x)=${pTex(P)}$. Tính $P(${x})$.`, String(pVal(P, x)), 'Thay $x$ rồi tính từng hạng tử.',
      `$P(${x})=${P.map(([e, c]) => `${c < 0 ? '(' + c + ')' : c}\\cdot${sg(x)}^{${e}}`).join('+')}=${pVal(P, x)}$.`);
  },
  () => {
    const P = randPoly(R(2, 4));
    return input(`Tìm bậc của đa thức $${pTex(P)}$.`, String(P[0][0]), 'Số mũ lớn nhất của $x$.', `Bậc là ${P[0][0]}.`);
  },
  () => {
    const P = randPoly(R(2, 4));
    return input(`Tìm hệ số cao nhất của đa thức $${pTex(P)}$.`, String(P[0][1]), 'Hệ số của hạng tử bậc cao nhất.', `Hệ số cao nhất là ${P[0][1]}.`);
  },
  () => {
    const c0 = R(-8, 8) || 5, P = pAdd(randPoly(R(2, 3)).filter(([e]) => e > 0), [[0, c0]]);
    return input(`Tìm hệ số tự do của đa thức $${pTex(P)}$.`, String(c0), 'Hạng tử không chứa $x$.', `Hệ số tự do là ${c0}.`);
  },
  () => {
    const r = R(-4, 4) || 2, s = R(-4, 4) || 3;
    const P = pMul([[1, 1], [0, -r]], [[1, 1], [0, -s]]);       // (x-r)(x-s)
    return input(`Cho $P(x)=${pTex(P)}$. Tính $P(${r})$.`, '0', `Thử thay $x=${r}$.`, `$P(${r})=0$ nên ${r} là một nghiệm của $P(x)$.`);
  },
];

// ---------- Bài 26: Cộng, trừ đa thức ----------
const b26 = [
  () => {
    const A = randPoly(R(2, 3)), B = randPoly(R(2, 3)), e = R(0, 2), S = pAdd(A, B);
    return input(`Cho $A=${pTex(A)}$ và $B=${pTex(B)}$. Tìm ${e === 0 ? 'số hạng tự do' : coefLabel(e)} của $A+B$.`, String(pCoef(S, e)),
      'Cộng các hạng tử cùng bậc.', `$A+B=${pTex(S) || '0'}$.`);
  },
  () => {
    const A = randPoly(R(2, 3)), B = randPoly(R(2, 3)), e = R(0, 2), D = pAdd(A, B, -1);
    return input(`Cho $A=${pTex(A)}$ và $B=${pTex(B)}$. Tìm ${e === 0 ? 'số hạng tự do' : coefLabel(e)} của $A-B$.`, String(pCoef(D, e)),
      'Đổi dấu mọi hạng tử của $B$ rồi cộng.', `$A-B=${pTex(D) || '0'}$.`);
  },
  () => {
    const A = randPoly(R(2, 3)), B = randPoly(R(2, 3)), x = R(-2, 3), S = pAdd(A, B);
    return input(`Cho $A=${pTex(A)}$ và $B=${pTex(B)}$. Tính giá trị của $A+B$ tại $x=${x}$.`, String(pVal(S, x)),
      'Có thể cộng hai đa thức trước rồi thay $x$, hoặc thay $x$ vào từng đa thức rồi cộng.', `$A+B=${pTex(S) || '0'}$, tại $x=${x}$ ta được ${pVal(S, x)}.`);
  },
];

// ---------- Bài 27: Nhân đa thức ----------
const b27 = [
  () => {
    const a = R(-5, 5) || 2, b = R(-5, 5) || 3, P = pMul([[1, 1], [0, a]], [[1, 1], [0, b]]);
    return input(`Khai triển $(x${a > 0 ? '+' : '-'}${Math.abs(a)})(x${b > 0 ? '+' : '-'}${Math.abs(b)})$. Hệ số của $x$ là bao nhiêu?`, String(a + b),
      'Nhân từng hạng tử với nhau: hệ số của $x$ là $a+b$.', `Kết quả: $${pTex(P)}$.`);
  },
  () => {
    const a = R(-5, 5) || 2, b = R(-5, 5) || 3, P = pMul([[1, 1], [0, a]], [[1, 1], [0, b]]);
    return input(`Khai triển $(x${a > 0 ? '+' : '-'}${Math.abs(a)})(x${b > 0 ? '+' : '-'}${Math.abs(b)})$. Hệ số tự do là bao nhiêu?`, String(a * b),
      'Nhân hai hạng tử tự do.', `Kết quả: $${pTex(P)}$.`);
  },
  () => {
    const a = R(2, 4), b = R(-3, 3) || 1, c = R(1, 3), d = R(-4, 4) || 2;
    const P = pMul([[1, a], [0, b]], [[1, c], [0, d]]);
    return input(`Khai triển $(${a}x${b > 0 ? '+' : '-'}${Math.abs(b)})(${c}x${d > 0 ? '+' : '-'}${Math.abs(d)})$. Hệ số của $x$ là bao nhiêu?`, String(a * d + b * c),
      'Hệ số của $x$ lấy từ $ax\\cdot d$ và $b\\cdot cx$.', `Kết quả: $${pTex(P)}$.`);
  },
  () => {
    const k = R(2, 4), P = randPoly(2, -4, 4).filter(([, c]) => c !== 0), M = [[1, k]];
    const R_ = pMul(M, P), e = pick(R_.map(([e]) => e));
    return input(`Khai triển $${k}x\\,(${pTex(P)})$. Tìm ${coefLabel(e)} của kết quả.`, String(pCoef(R_, e)),
      'Nhân $' + k + 'x$ với từng hạng tử.', `Kết quả: $${pTex(R_)}$.`);
  },
];

// ---------- Bài 28: Chia đa thức ----------
const b28 = [
  () => {
    const a = R(-6, 6) || 4, b = R(-3, 3) || 2, m = R(2, 5), n = R(1, m - 1);
    const k = a * b;
    return input(`Tính $${k}${xp(m)}:(${b}${xp(n)})$. Hệ số của kết quả là bao nhiêu?`, String(a),
      'Chia hệ số cho hệ số, chia luỹ thừa cùng cơ số.', `$${k}:(${b})=${a}$ nên kết quả là $${a}${xp(m - n)}$.`);
  },
  () => {
    const a = R(1, 5), b = R(1, 5), c = R(1, 4), x = R(1, 4), k = R(1, 3) || 1;
    // (a·x² + b·x)·k : (k·x)  →  chia từng hạng tử
    const num = [[2, a * k], [1, b * k]], q = [[1, a], [0, b]];
    return input(`Tính $(${pTex(num)}):${k === 1 ? '' : k}x$ rồi tìm giá trị của kết quả tại $x=${x}$.`, String(pVal(q, x)),
      'Chia từng hạng tử cho đơn thức.', `Kết quả: $${pTex(q)}$; tại $x=${x}$ được ${pVal(q, x)}.`);
  },
  () => {
    const a = R(-4, 4) || 1, b = R(-4, 4) || 2, x = R(-2, 4);
    const num = pMul([[1, 1], [0, a]], [[1, 1], [0, b]]);
    return input(`Tính $(${pTex(num)}):(x${a > 0 ? '+' : '-'}${Math.abs(a)})$ rồi tìm giá trị của thương tại $x=${x}$.`, String(x + b),
      `Thương có dạng $x+b$. Thử nhân $(x${a > 0 ? '+' : '-'}${Math.abs(a)})(x+b)$.`, `Thương là $x${b > 0 ? '+' : '-'}${Math.abs(b)}$; tại $x=${x}$ được ${x + b}.`);
  },
];

// ---------- Bài 30: Xác suất ----------
const b30 = [
  () => {
    const r = R(2, 9), g = R(2, 9), y = R(1, 9), n = r + g + y;
    const target = pick([['đỏ', r], ['xanh', g], ['vàng', y]]);
    return input(`Hộp có ${r} quả bóng đỏ, ${g} quả bóng xanh và ${y} quả bóng vàng (cùng kích thước). Lấy ngẫu nhiên 1 quả. Xác suất lấy được quả bóng ${target[0]} là bao nhiêu? (nhập a/b)`,
      txt(target[1], n), 'Số kết quả thuận lợi chia cho tổng số kết quả.', `Có ${target[1]} quả ${target[0]} trong ${n} quả: ${M(target[1], n)}.`);
  },
  () => {
    const N = pick([10, 12, 15, 20]), m = pick([2, 3, 4, 5]);
    const k = Math.floor(N / m);
    return input(`Hộp có ${N} tấm thẻ ghi các số từ 1 đến ${N}. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ ghi số chia hết cho ${m} là bao nhiêu? (nhập a/b)`,
      txt(k, N), `Liệt kê các số chia hết cho ${m}.`, `Có ${k} số chia hết cho ${m} trong ${N} số: ${M(k, N)}.`);
  },
  () => {
    const t = pick([['chẵn', 3], ['lẻ', 3], ['chia hết cho 3', 2], ['lớn hơn 4', 2], ['nhỏ hơn 3', 2], ['là số nguyên tố', 3]]);
    return input(`Gieo một con xúc xắc cân đối. Xác suất để số chấm xuất hiện ${t[0]} là bao nhiêu? (nhập a/b)`, txt(t[1], 6),
      'Liệt kê các mặt thoả điều kiện trong 6 mặt.', `Có ${t[1]} mặt thoả mãn trong 6 mặt: ${M(t[1], 6)}.`);
  },
];

// ---------- Bài 33: Bất đẳng thức tam giác ----------
const b33 = [
  () => {
    const ok = R(0, 1) === 1;
    let a, b, c;
    do { a = R(2, 9); b = R(2, 9); c = R(2, 15); } while ((a + b > c && a + c > b && b + c > a) !== ok);
    return mcq(`Ba độ dài $${a}$ cm, $${b}$ cm, $${c}$ cm có phải là ba cạnh của một tam giác không?`, ok ? 'Có' : 'Không', [ok ? 'Không' : 'Có'],
      'So sánh cạnh dài nhất với tổng hai cạnh còn lại.',
      (() => { const s = [a, b, c].sort((x, y) => x - y); return `Cạnh dài nhất ${s[2]} ${ok ? '<' : '≥'} ${s[0]}+${s[1]}=${s[0] + s[1]} nên ${ok ? 'ghép được' : 'không ghép được'} tam giác.`; })());
  },
  () => {
    let a = R(2, 9), b = R(2, 9); while (a === b) b = R(2, 9);
    return input(`Hai cạnh của một tam giác dài ${a} cm và ${b} cm. Cạnh thứ ba là số nguyên lớn nhất có thể bằng bao nhiêu cm?`, String(a + b - 1),
      '$|a-b|<c<a+b$.', `$${Math.abs(a - b)}<c<${a + b}$ nên số nguyên lớn nhất là ${a + b - 1}.`);
  },
  () => {
    let a = R(2, 9), b = R(2, 9); while (a === b) b = R(2, 9);
    return input(`Hai cạnh của một tam giác dài ${a} cm và ${b} cm. Cạnh thứ ba là số nguyên nhỏ nhất có thể bằng bao nhiêu cm?`, String(Math.abs(a - b) + 1),
      '$|a-b|<c<a+b$.', `$${Math.abs(a - b)}<c<${a + b}$ nên số nguyên nhỏ nhất là ${Math.abs(a - b) + 1}.`);
  },
];

// ---------- Bài 36: Hình hộp chữ nhật, hình lập phương ----------
const b36 = [
  () => { const a = R(2, 9), b = R(2, 8), c = R(2, 8);
    return input(`Tính thể tích hình hộp chữ nhật có kích thước ${a} cm × ${b} cm × ${c} cm (cm³).`, String(a * b * c), '$V=abc$.', `$${a}\\cdot${b}\\cdot${c}=${a * b * c}$ (cm³).`); },
  () => { const a = R(3, 9), b = R(2, 8), c = R(2, 8);
    return input(`Tính diện tích xung quanh hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, chiều cao ${c} cm (cm²).`, String(2 * (a + b) * c), '$S_{xq}=2(a+b)c$.', `$2(${a}+${b})\\cdot${c}=${2 * (a + b) * c}$ (cm²).`); },
  () => { const a = R(2, 9);
    return input(`Tính thể tích hình lập phương cạnh ${a} cm (cm³).`, String(a ** 3), '$V=a^3$.', `$${a}^3=${a ** 3}$.`); },
  () => { const a = R(2, 9);
    return input(`Tính diện tích toàn phần của hình lập phương cạnh ${a} cm (cm²).`, String(6 * a * a), '$S_{tp}=6a^2$.', `$6\\cdot${a}^2=${6 * a * a}$.`); },
  () => { const a = R(2, 6), b = R(2, 6), c = R(2, 6);
    return input(`Tính diện tích toàn phần hình hộp chữ nhật ${a} cm × ${b} cm × ${c} cm (cm²).`, String(2 * (a * b + b * c + c * a)), '$S_{tp}=2(ab+bc+ca)$.', `$2(${a * b}+${b * c}+${c * a})=${2 * (a * b + b * c + c * a)}$ (cm²).`); },
];

// ---------- Bài 37: Lăng trụ đứng ----------
const b37 = [
  () => { const p = pick([2, 4, 6, 8, 10]), q = R(3, 9), h = R(2, 9);
    return input(`Lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông ${p} cm và ${q} cm, chiều cao ${h} cm. Tính thể tích (cm³).`, String(p * q / 2 * h),
      '$V=S_{đáy}\\cdot h$ với $S_{đáy}=\\frac{pq}{2}$.', `$S_{đáy}=\\dfrac{${p}\\cdot${q}}{2}=${p * q / 2}$; $V=${p * q / 2}\\cdot${h}=${p * q / 2 * h}$ (cm³).`); },
  () => { const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = R(2, 10), C = t[0] + t[1] + t[2];
    return input(`Lăng trụ đứng có đáy là tam giác ba cạnh ${t.join(' cm, ')} cm, chiều cao ${h} cm. Tính diện tích xung quanh (cm²).`, String(C * h),
      '$S_{xq}=C_{đáy}\\cdot h$.', `$(${t.join('+')})\\cdot${h}=${C * h}$ (cm²).`); },
  () => { const C = R(8, 24), h = R(3, 12);
    return input(`Lăng trụ đứng có chu vi đáy ${C} cm và chiều cao ${h} cm. Tính diện tích xung quanh (cm²).`, String(C * h), '$S_{xq}=C\\cdot h$.', `$${C}\\cdot${h}=${C * h}$ (cm²).`); },
  () => { const S = R(5, 30), h = R(2, 10);
    return input(`Lăng trụ đứng có diện tích đáy ${S} cm² và chiều cao ${h} cm. Tính thể tích (cm³).`, String(S * h), '$V=S_{đáy}\\cdot h$.', `$${S}\\cdot${h}=${S * h}$ (cm³).`); },
];

// =====================================================================
//                       BỔ SUNG CHO TẬP MỘT
// =====================================================================
function expandDec(n, d) {
  const ip = Math.floor(n / d); let r = n % d;
  const seen = new Map(), digits = []; let rep = -1;
  while (r !== 0 && digits.length < 80) {
    if (seen.has(r)) { rep = seen.get(r); break; }
    seen.set(r, digits.length); r *= 10; digits.push(Math.floor(r / d)); r %= d;
  }
  return { ip, digits, rep };
}
const dec2 = (v) => String(v).replace('.', ',');

// ---------- Bài 5: số thập phân vô hạn tuần hoàn ----------
const b5 = [
  () => {
    let d, n, e;
    do { d = pick([3, 6, 7, 9, 11, 12, 13, 14, 15, 18, 21, 22]); n = R(1, d - 1); e = expandDec(n, d); } while (!coprime(n, d) || e.rep === -1);
    const per = e.digits.length - e.rep;
    return input(`Viết $\\dfrac{${n}}{${d}}$ dưới dạng số thập phân vô hạn tuần hoàn. Chu kì gồm bao nhiêu chữ số?`, String(per),
      'Thực hiện phép chia và tìm nhóm chữ số lặp lại.', `$\\dfrac{${n}}{${d}}=${e.ip},${e.digits.slice(0, e.rep).join('')}(${e.digits.slice(e.rep).join('')})$ nên chu kì có ${per} chữ số.`);
  },
  () => {
    const pool = [[1, 2], [3, 4], [3, 8], [7, 20], [9, 25], [1, 3], [5, 6], [2, 9], [7, 12], [4, 11], [5, 7], [1, 6]];
    const [n, d] = pick(pool), e = expandDec(n, d), fin = e.rep === -1;
    return mcq(`Số $\\dfrac{${n}}{${d}}$ viết được dưới dạng số thập phân nào?`, fin ? 'Số thập phân hữu hạn' : 'Số thập phân vô hạn tuần hoàn',
      [fin ? 'Số thập phân vô hạn tuần hoàn' : 'Số thập phân hữu hạn'], 'Thực hiện phép chia: có dừng lại không?',
      fin ? `Phép chia dừng lại: ${e.ip},${e.digits.join('')}.` : `Phép chia không dừng, có chu kì lặp lại: ${e.ip},${e.digits.slice(0, e.rep).join('')}(${e.digits.slice(e.rep).join('')}).`);
  },
  () => {
    let d, n, e, k;
    do { d = pick([3, 6, 7, 9, 11, 12, 13, 15, 22]); n = R(1, d - 1); e = expandDec(n, d); } while (!coprime(n, d) || e.rep === -1 || e.digits.length < 4);
    k = R(4, Math.min(8, e.digits.length + 2));
    const dg = []; for (let i = 0; i < k; i++) dg.push(i < e.rep ? e.digits[i] : e.digits[e.rep + ((i - e.rep) % (e.digits.length - e.rep))]);
    return input(`Tìm chữ số thập phân thứ ${k} của số $\\dfrac{${n}}{${d}}$ khi viết dưới dạng số thập phân.`, String(dg[k - 1]),
      'Viết ra vài chữ số thập phân đầu rồi tìm quy luật lặp lại.', `$\\dfrac{${n}}{${d}}=${e.ip},${dg.join('')}\\ldots$ nên chữ số thập phân thứ ${k} là ${dg[k - 1]}.`);
  },
  () => {
    const d = pick([3, 6, 7, 9, 11, 13]), n = R(1, d - 1);
    const val = Math.floor((n * 200 + d) / (2 * d));               // làm tròn nửa lên đến 2 chữ số thập phân
    return input(`Làm tròn số $\\dfrac{${n}}{${d}}$ đến chữ số thập phân thứ hai.`, (val / 100).toFixed(2),
      'Tính vài chữ số thập phân rồi nhìn chữ số thứ ba.', `$\\dfrac{${n}}{${d}}\\approx${(n / d).toFixed(5)}\\ldots$ nên làm tròn được ${dec2((val / 100).toFixed(2))}.`);
  },
];

// ---------- Bài 7: số thực, giá trị tuyệt đối ----------
const isSq = (a) => Number.isInteger(Math.sqrt(a));
const b7 = [
  () => { const v = (R(1, 99) / 10) * pick([-1, 1]);
    return input(`Tính $|${String(v).replace('.', '{,}')}|$.`, String(Math.abs(v)), 'Giá trị tuyệt đối luôn không âm.', `$|${String(v).replace('.', '{,}')}|=${String(Math.abs(v)).replace('.', '{,}')}$.`); },
  () => { let a; do { a = R(2, 60); } while (isSq(a));
    const k = Math.floor(Math.sqrt(a)) + R(0, 1), gt = k * k < a;
    return mcq(`So sánh $\\sqrt{${a}}$ và $${k}$.`, gt ? `$\\sqrt{${a}}>${k}$` : `$\\sqrt{${a}}<${k}$`, [gt ? `$\\sqrt{${a}}<${k}$` : `$\\sqrt{${a}}>${k}$`],
      `Viết $${k}=\\sqrt{${k * k}}$ rồi so sánh các số trong căn.`, `$${k}=\\sqrt{${k * k}}$ và ${a} ${gt ? '>' : '<'} ${k * k} nên $\\sqrt{${a}}${gt ? '>' : '<'}${k}$.`); },
  () => { const k = R(1, 6);
    return input(`Có bao nhiêu số nguyên $x$ thoả mãn $|x|\\le ${k}$?`, String(2 * k + 1), `Liệt kê từ $-${k}$ đến $${k}$.`, `$x\\in\\{-${k};\\ldots;${k}\\}$ nên có ${2 * k + 1} số.`); },
  () => { const a = R(1, 20) * pick([-1, 1]), b = R(1, 20) * pick([-1, 1]);
    return input(`Tính $|${a}|+|${b}|$.`, String(Math.abs(a) + Math.abs(b)), 'Tính từng giá trị tuyệt đối.', `$${Math.abs(a)}+${Math.abs(b)}=${Math.abs(a) + Math.abs(b)}$.`); },
];

// ---------- Bài 8: góc kề bù, đối đỉnh, phân giác ----------
const b8 = [
  () => { const x = R(20, 160);
    return input(`Hai góc kề bù, một góc bằng $${x}^\\circ$. Góc còn lại bằng bao nhiêu độ?`, String(180 - x), 'Tổng hai góc kề bù là $180^\\circ$.', `$180^\\circ-${x}^\\circ=${180 - x}^\\circ$.`); },
  () => { const x = R(20, 160);
    return input(`Hai góc đối đỉnh, một góc bằng $${x}^\\circ$. Góc còn lại bằng bao nhiêu độ?`, String(x), 'Hai góc đối đỉnh bằng nhau.', `$${x}^\\circ$.`); },
  () => { const x = R(10, 85) * 2;
    return input(`Tia $Om$ là tia phân giác của góc $xOy=${x}^\\circ$. Tính góc $xOm$ (độ).`, String(x / 2), 'Chia đôi góc.', `$${x}^\\circ:2=${x / 2}^\\circ$.`); },
  () => { const x = R(10, 85);
    return input(`Tia $Am$ là tia phân giác của góc $xAy$ và $\\widehat{xAm}=${x}^\\circ$. Tính $\\widehat{xAy}$ (độ).`, String(2 * x), 'Gấp đôi.', `$2\\cdot${x}^\\circ=${2 * x}^\\circ$.`); },
  () => { const k = pick([2, 3, 4, 5, 8, 9, 11]), x = 180 / (k + 1);
    return input(`Hai góc kề bù, một góc gấp ${k} lần góc kia. Góc nhỏ bằng bao nhiêu độ?`, String(x), `$x+${k}x=180^\\circ$.`, `$${k + 1}x=180^\\circ\\Rightarrow x=${x}^\\circ$.`); },
];

// ---------- Bài 9, 10: đường thẳng song song ----------
const b9 = [
  () => { const x = R(30, 150);
    return input(`Biết $a\\parallel b$ và một cặp góc so le trong, một góc bằng $${x}^\\circ$. Góc còn lại bằng bao nhiêu độ?`, String(x), 'So le trong bằng nhau.', `$${x}^\\circ$.`); },
  () => { const x = R(30, 150);
    return input(`Biết $a\\parallel b$ và một cặp góc đồng vị, một góc bằng $${x}^\\circ$. Góc còn lại bằng bao nhiêu độ?`, String(x), 'Đồng vị bằng nhau.', `$${x}^\\circ$.`); },
  () => { const x = R(30, 150);
    return input(`Biết $a\\parallel b$ và hai góc trong cùng phía, một góc bằng $${x}^\\circ$. Góc còn lại bằng bao nhiêu độ?`, String(180 - x), 'Trong cùng phía bù nhau.', `$180^\\circ-${x}^\\circ=${180 - x}^\\circ$.`); },
  () => { const x = R(10, 40), m = R(2, 4), c = R(0, 20), v = m * x + c;
    return input(`Đường thẳng $c$ cắt hai đường thẳng song song. Hai góc đồng vị có số đo $${m}x+${c}^\\circ$ và $${v}^\\circ$. Tìm $x$.`, String(x), 'Hai góc đồng vị bằng nhau.', `$${m}x+${c}=${v}\\Rightarrow x=${x}$.`); },
];

// ---------- Bài 16: tam giác cân ----------
const b16 = [
  () => { const a = R(10, 70) * 2;
    return input(`Tam giác cân có góc ở đỉnh bằng $${a}^\\circ$. Mỗi góc ở đáy bằng bao nhiêu độ?`, String((180 - a) / 2), 'Hai góc đáy bằng nhau.', `$(180^\\circ-${a}^\\circ):2=${(180 - a) / 2}^\\circ$.`); },
  () => { const b = R(25, 80);
    return input(`Tam giác cân có góc ở đáy bằng $${b}^\\circ$. Góc ở đỉnh bằng bao nhiêu độ?`, String(180 - 2 * b), '$180^\\circ-2\\cdot$ góc đáy.', `$180^\\circ-2\\cdot${b}^\\circ=${180 - 2 * b}^\\circ$.`); },
  () => { const e = R(6, 20), s = R(3, e + 5);
    return input(`Tam giác cân có chu vi ${2 * e + s} cm và cạnh đáy ${s} cm. Cạnh bên dài bao nhiêu cm?`, String(e), 'Hai cạnh bên bằng nhau.', `$(${2 * e + s}-${s}):2=${e}$ (cm).`); },
  () => { const m = R(3, 30);
    return input(`Điểm $M$ nằm trên đường trung trực của đoạn $AB$ và $MA=${m}$ cm. Tính $MB$ (cm).`, String(m), 'Điểm trên trung trực cách đều hai mút.', `$MB=MA=${m}$ cm.`); },
];

// ---------- Bài 18: biểu đồ hình quạt tròn ----------
const b18 = [
  () => { const T = pick([100, 200, 250, 400, 500]), p = R(1, 19) * 5 / 1, a = T * p / 100;
    if (!Number.isInteger(a)) return b18[0]();
    return input(`Khảo sát ${T} học sinh có ${a} em thích môn Toán. Tỉ lệ học sinh thích Toán là bao nhiêu phần trăm?`, String(p), 'Tỉ lệ $=\\frac{\\text{số em thích}}{\\text{tổng}}\\cdot100\\%$.', `$\\dfrac{${a}}{${T}}\\cdot100\\%=${p}\\%$.`); },
  () => { const T = pick([100, 200, 300, 400, 500, 600]), p = R(1, 18) * 5, a = T * p / 100;
    return input(`Lớp học có ${T} học sinh, ${p}% thích bóng đá. Có bao nhiêu em thích bóng đá?`, String(a), 'Số lượng $=$ tổng $\\cdot$ tỉ lệ.', `$${T}\\cdot${p}\\%=${a}$ (em).`); },
  () => { const a = R(1, 9) * 5, b = R(1, 9) * 5, c = a + b < 95 ? R(1, 9) * 5 : 5; const rest = 100 - a - b - c;
    if (rest <= 0) return b18[2]();
    return input(`Trong biểu đồ hình quạt tròn, ba nhóm chiếm ${a}%, ${b}% và ${c}%. Nhóm còn lại chiếm bao nhiêu phần trăm?`, String(rest), 'Tổng các tỉ lệ là $100\\%$.', `$100\\%-(${a}+${b}+${c})\\%=${rest}\\%$.`); },
  () => { const p = R(1, 20) * 5;
    return input(`Hình quạt chiếm ${p}% hình tròn có góc ở tâm bằng bao nhiêu độ?`, String((p / 5) * 18), 'Cả hình tròn ứng với $360^\\circ$.', `$${p}\\%\\cdot360^\\circ=${(p / 5) * 18}^\\circ$.`); },
];

const GEN = { b1, b2, b3, b4, b5, b6, b7, b8, b9, b10: b9, b12, b16, b18, b20, b21, b22, b23, b24, b25, b26, b27, b28, b30, b33, b36, b37 };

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
