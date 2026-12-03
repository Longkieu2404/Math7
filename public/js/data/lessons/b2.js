// Bài 2. Cộng, trừ, nhân, chia số hữu tỉ  (SGK Toán 7 tập 1, trang 10)
export default {
  id: 'b2',
  goals: ['Cộng, trừ số hữu tỉ', 'Nhân, chia số hữu tỉ', 'Vận dụng tính chất của các phép tính'],
  steps: [
    { type: 'story', emoji: '🍰', title: 'Khởi động',
      html: `<p>Mẹ mua $\\frac{1}{2}$ kg cam và $\\frac{3}{4}$ kg quýt. Hỏi mẹ mua tất cả bao nhiêu ki-lô-gam trái cây?</p>
             <p>Cần cộng hai phân số khác mẫu. Cách làm với số hữu tỉ <b>y hệt</b> với phân số lớp dưới, chỉ thêm quy tắc về dấu!</p>` },

    { type: 'concept', title: 'Cộng, trừ số hữu tỉ',
      html: `<p>Viết hai số dưới dạng phân số có <b>cùng mẫu dương</b>, rồi cộng (trừ) hai tử:</p>
             <div class="formula">$\\dfrac{a}{m} + \\dfrac{b}{m} = \\dfrac{a+b}{m}$ &nbsp;&nbsp; $\\dfrac{a}{m} - \\dfrac{b}{m} = \\dfrac{a-b}{m}$</div>
             <div class="example"><b>Ví dụ:</b> $-\\dfrac{1}{3} + \\dfrac{1}{2} = -\\dfrac{2}{6} + \\dfrac{3}{6} = \\dfrac{1}{6}$</div>` },

    { type: 'check', q: {
        type: 'input', q: 'Tính: $\\frac{1}{4} + \\frac{1}{6}$ (nhập dạng a/b)', answer: '5/12', reduced: true,
        hint: 'Mẫu chung nhỏ nhất của 4 và 6 là 12.', explain: '$\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$.' } },

    { type: 'concept', title: 'Phép trừ = cộng với số đối',
      html: `<div class="formula">$x - y = x + (-y)$</div>
             <div class="example"><b>Ví dụ:</b> $\\dfrac{1}{2} - \\dfrac{3}{4} = \\dfrac{1}{2} + \\left(-\\dfrac{3}{4}\\right) = \\dfrac{2}{4} - \\dfrac{3}{4} = -\\dfrac{1}{4}$</div>
             <p>⚠️ Cẩn thận: trừ cho số <b>âm</b> thì thành <b>cộng</b>: $\\;a - (-b) = a + b$.</p>` },

    { type: 'concept', title: 'Nhân, chia số hữu tỉ',
      html: `<div class="formula">$\\dfrac{a}{b}\\cdot\\dfrac{c}{d} = \\dfrac{a\\cdot c}{b\\cdot d}$ &nbsp;&nbsp;
               $x : y = x\\cdot\\dfrac{1}{y}$ ($y\\neq 0$)</div>
             <p>Chia cho một số = nhân với <b>số nghịch đảo</b> của nó (lật ngược phân số).</p>
             <p><b>Quy tắc dấu:</b> cùng dấu → kết quả dương; khác dấu → kết quả âm.</p>
             <div class="example"><b>Ví dụ:</b> $\\dfrac{3}{4} : \\left(-\\dfrac{9}{8}\\right) = \\dfrac{3}{4}\\cdot\\left(-\\dfrac{8}{9}\\right) = -\\dfrac{24}{36} = -\\dfrac{2}{3}$</div>` },

    { type: 'check', q: {
        type: 'input', q: 'Tính: $\\frac{-2}{5}\\cdot\\frac{10}{3}$ (nhập dạng a/b)', answer: '-4/3', reduced: true,
        hint: 'Nhân tử với tử, mẫu với mẫu, rồi rút gọn. Khác dấu nên kết quả âm.', explain: '$\\frac{-2}{5}\\cdot\\frac{10}{3} = \\frac{-20}{15} = -\\frac{4}{3}$.' } },

    { type: 'check', q: {
        type: 'input', q: 'Tính: $\\frac{5}{6} : \\frac{-5}{12}$', answer: '-2',
        hint: 'Nhân với nghịch đảo của $\\frac{-5}{12}$, tức là $\\frac{12}{-5}$.', explain: '$\\frac{5}{6}\\cdot\\frac{12}{-5} = \\frac{60}{-30} = -2$.' } },

    { type: 'summary', title: 'Ghi nhớ',
      items: ['Cộng, trừ: quy đồng về cùng mẫu dương, rồi cộng (trừ) tử số.',
              '$x - y = x + (-y)$.',
              'Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với số nghịch đảo.',
              'Các tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng vẫn đúng với số hữu tỉ.'] },
  ],

  questions: [
    { type: 'input', q: 'Tính: $\\frac{1}{3} + \\frac{1}{6}$', answer: '1/2', reduced: true,
      hint: 'Quy đồng mẫu 6.', explain: '$\\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$.' },
    { type: 'input', q: 'Tính: $\\frac{3}{5} - \\frac{7}{10}$', answer: '-1/10', reduced: true,
      hint: 'Mẫu chung là 10.', explain: '$\\frac{6}{10} - \\frac{7}{10} = -\\frac{1}{10}$.' },
    { type: 'input', q: 'Tính: $-\\frac{2}{3} + \\frac{3}{4}$', answer: '1/12', reduced: true,
      hint: 'Mẫu chung của 3 và 4 là 12.', explain: '$-\\frac{8}{12} + \\frac{9}{12} = \\frac{1}{12}$.' },
    { type: 'input', q: 'Tính: $\\frac{-3}{4}\\cdot\\frac{8}{9}$', answer: '-2/3', reduced: true,
      hint: 'Nhân tử với tử, mẫu với mẫu rồi rút gọn.', explain: '$\\frac{-24}{36} = -\\frac{2}{3}$.' },
    { type: 'input', q: 'Tính: $\\frac{-7}{8} : \\frac{-7}{4}$', answer: '1/2', reduced: true,
      hint: 'Chia = nhân với nghịch đảo. Hai số âm chia nhau cho kết quả dương.', explain: '$\\frac{-7}{8}\\cdot\\frac{-4}{7} = \\frac{28}{56} = \\frac{1}{2}$.' },
    { type: 'mcq', q: 'Kết quả của $-\\frac{1}{2} - \\left(-\\frac{1}{3}\\right)$ là:',
      options: ['$-\\frac{5}{6}$', '$-\\frac{1}{6}$', '$\\frac{1}{6}$', '$\\frac{5}{6}$'], answer: 1,
      hint: 'Trừ cho số âm thì thành cộng: $-\\frac12 + \\frac13$.', explain: '$-\\frac{3}{6} + \\frac{2}{6} = -\\frac{1}{6}$.' },
    { type: 'input', q: 'Tính: $0{,}5 + \\frac{1}{4}$ (nhập dạng a/b)', answer: '3/4', reduced: true,
      hint: 'Đổi $0{,}5$ thành $\\frac12$.', explain: '$\\frac{1}{2} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$.' },
    { type: 'input', q: 'Tìm $x$, biết: $x - \\frac{1}{2} = \\frac{1}{3}$', answer: '5/6', reduced: true,
      hint: 'Chuyển $-\\frac12$ sang vế phải thì đổi dấu thành $+\\frac12$.', explain: '$x = \\frac{1}{3} + \\frac{1}{2} = \\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}$.' },
    { type: 'mcq', q: 'An có $\\frac{3}{4}$ chiếc bánh, An ăn $\\frac{1}{3}$ chiếc bánh. An còn lại:',
      options: ['$\\frac{5}{12}$ chiếc', '$\\frac{2}{3}$ chiếc', '$\\frac{1}{2}$ chiếc', '$\\frac{7}{12}$ chiếc'], answer: 0,
      hint: 'Làm phép trừ $\\frac34 - \\frac13$.', explain: '$\\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$.' },
  ],
};
