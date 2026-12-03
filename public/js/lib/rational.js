// Xử lý số hữu tỉ: đọc đáp án học sinh nhập ("-3/4", "0,75", "−2"...) và so sánh đúng/sai.

export function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function reduce(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}

/** Đọc chuỗi thành phân số tối giản {n, d}; trả null nếu không phải số. */
export function parseRational(input) {
  let s = String(input ?? '').trim()
    .replace(/[−–—]/g, '-')       // dấu trừ unicode -> '-'
    .replace(/\s+/g, '')
    .replace(/,/g, '.');
  if (!s) return null;
  let m = s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (m) {
    const d = parseInt(m[2], 10);
    if (d === 0) return null;
    return reduce(parseInt(m[1], 10), d);
  }
  m = s.match(/^([+-]?)(\d+)(?:\.(\d+))?$/);
  if (m) {
    const frac = m[3] || '';
    if (frac.length > 9) return null;
    const n = parseInt(m[2] + frac, 10) * (m[1] === '-' ? -1 : 1);
    return reduce(n, Math.pow(10, frac.length));
  }
  return null;
}

/** Đã tối giản chưa? (chỉ xét khi học sinh nhập dạng a/b) */
export function isReducedInput(input) {
  const s = String(input ?? '').replace(/[−–—]/g, '-').replace(/\s+/g, '');
  const m = s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (!m) return true;
  return gcd(parseInt(m[1], 10), parseInt(m[2], 10)) === 1;
}

const norm = (s) => String(s ?? '').toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/,/g, '.');

/**
 * Chấm đáp án. answer có thể là chuỗi hoặc mảng các đáp án chấp nhận.
 * Trả {ok:boolean, reason?:'notReduced'}
 */
export function checkAnswer(user, answer, opts = {}) {
  const answers = Array.isArray(answer) ? answer : [answer];
  const pu = parseRational(user);
  for (const a of answers) {
    const pa = parseRational(a);
    if (pa && pu) {
      if (pa.n === pu.n && pa.d === pu.d) {
        if (opts.reduced && !isReducedInput(user)) return { ok: false, reason: 'notReduced' };
        return { ok: true };
      }
    } else if (!pa && norm(user) === norm(a) && norm(user) !== '') {
      return { ok: true };
    }
  }
  return { ok: false };
}

/** Viết LaTeX cho phân số (tự rút gọn). */
export function texFrac(n, d = 1) {
  ({ n, d } = reduce(n, d));
  if (d === 1) return String(n);
  return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
}
