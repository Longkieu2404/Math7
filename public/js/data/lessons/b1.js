// Bài 1. Tập hợp các số hữu tỉ  (SGK Toán 7 tập 1, trang 5)
export default {
  id: 'b1',
  goals: [
    'Nhận biết số hữu tỉ và tập hợp ℚ',
    'Biểu diễn số hữu tỉ trên trục số, tìm số đối',
    'So sánh hai số hữu tỉ',
  ],
  steps: [
    { type: 'story', emoji: '🌡️', title: 'Khởi động',
      html: `<p>Sáng nay ở Sa Pa nhiệt độ là <b>−2°C</b>, ở Hà Nội là <b>18,5°C</b>. Bạn nhỏ chia chiếc bánh được <b>3/4</b> cho em.</p>
             <p>Những con số như <b>−2</b>; <b>18,5</b>; <b>3/4</b> đều là <b>số hữu tỉ</b>. Cùng tìm hiểu nhé!</p>` },

    { type: 'concept', title: 'Số hữu tỉ là gì?',
      html: `<div class="formula">Số hữu tỉ là số viết được dưới dạng phân số $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z}$, $b \\neq 0$.</div>
             <p>Tập hợp các số hữu tỉ kí hiệu là $\\mathbb{Q}$.</p>
             <ul>
               <li>Số nguyên: $5 = \\dfrac{5}{1}$, $-3 = \\dfrac{-3}{1}$</li>
               <li>Số thập phân: $0{,}25 = \\dfrac{1}{4}$, $-1{,}5 = \\dfrac{-3}{2}$</li>
             </ul>
             <p>Vậy: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$ 🎯</p>` },

    { type: 'widget', widget: 'fractionbar', title: 'Một số – nhiều cách viết',
      html: `<p>Mỗi số hữu tỉ viết được dưới nhiều dạng phân số bằng nhau. Kéo các thanh trượt để xem!</p>` },

    { type: 'check', q: {
        type: 'mcq', q: 'Số nào sau đây KHÔNG phải là số hữu tỉ?',
        options: ['$\\frac{-2}{3}$', '$0{,}75$', '$\\frac{5}{0}$', '$-4$'], answer: 2,
        hint: 'Nhớ điều kiện của mẫu số trong định nghĩa.',
        explain: 'Phân số $\\frac{5}{0}$ có mẫu bằng 0 nên không có nghĩa, vì vậy không phải số hữu tỉ.' } },

    { type: 'concept', title: 'Biểu diễn trên trục số',
      html: `<p>Mỗi số hữu tỉ được biểu diễn bởi <b>một điểm</b> trên trục số.</p>
             <ul><li>Số <b>dương</b> nằm bên <b>phải</b> điểm 0.</li>
                 <li>Số <b>âm</b> nằm bên <b>trái</b> điểm 0.</li></ul>
             <p>Muốn biểu diễn $\\dfrac{a}{b}$: chia mỗi đơn vị thành $b$ phần bằng nhau rồi lấy $a$ phần.</p>` },

    { type: 'widget', widget: 'numberline', title: 'Trục số thần kì',
      html: `<p>Thử đổi cách chia đơn vị và kéo điểm. Để ý: <b>số đối</b> luôn nằm đối xứng qua 0!</p>` },

    { type: 'check', q: {
        type: 'mcq', q: 'Điểm biểu diễn số $-\\frac{1}{2}$ nằm ở đâu trên trục số?',
        options: ['Bên phải 0, giữa 0 và 1', 'Bên trái 0, giữa −1 và 0', 'Bên trái 0, giữa −2 và −1', 'Trùng với điểm 0'], answer: 1,
        hint: 'Số âm nằm bên trái 0. Còn $\\frac12$ có độ lớn nhỏ hơn 1.',
        explain: '$-\\frac{1}{2}$ là số âm nên ở bên trái 0, và $\\frac{1}{2} < 1$ nên nằm giữa −1 và 0.' } },

    { type: 'concept', title: 'Số đối',
      html: `<div class="formula">Hai số có tổng bằng 0 gọi là hai <b>số đối</b> nhau.</div>
             <p>Số đối của $\\dfrac{a}{b}$ là $-\\dfrac{a}{b}$. Đặc biệt: số đối của $0$ là $0$.</p>
             <p>Ví dụ: số đối của $\\dfrac{3}{4}$ là $-\\dfrac{3}{4}$; số đối của $-2$ là $2$.</p>` },

    { type: 'check', q: {
        type: 'input', q: 'Số đối của $-\\frac{5}{7}$ là số nào? (nhập dạng a/b)', answer: '5/7',
        hint: 'Chỉ cần đổi dấu: âm thành dương.', explain: 'Số đối của $-\\frac{5}{7}$ là $\\frac{5}{7}$ vì $-\\frac{5}{7} + \\frac{5}{7} = 0$.' } },

    { type: 'concept', title: 'So sánh hai số hữu tỉ',
      html: `<ol>
               <li>Viết hai số dưới dạng phân số có <b>cùng mẫu dương</b> (quy đồng).</li>
               <li>So sánh hai <b>tử số</b>: tử nào lớn hơn thì số đó lớn hơn.</li>
             </ol>
             <p>Nhớ: <b>số âm &lt; 0 &lt; số dương</b>.</p>
             <div class="example"><b>Ví dụ:</b> So sánh $-\\dfrac{2}{3}$ và $-\\dfrac{3}{4}$.<br>
               Quy đồng: $-\\dfrac{8}{12}$ và $-\\dfrac{9}{12}$. Vì $-8 > -9$ nên $-\\dfrac{2}{3} > -\\dfrac{3}{4}$.</div>` },

    { type: 'check', q: {
        type: 'mcq', q: 'So sánh: $-\\frac{2}{5}$ ... $-\\frac{1}{3}$', options: ['$>$', '$<$', '$=$'], answer: 1,
        hint: 'Quy đồng mẫu chung 15.',
        explain: '$-\\frac{2}{5} = -\\frac{6}{15}$ và $-\\frac{1}{3} = -\\frac{5}{15}$. Vì $-6 < -5$ nên $-\\frac{2}{5} < -\\frac{1}{3}$.' } },

    { type: 'summary', title: 'Ghi nhớ',
      items: ['Số hữu tỉ viết được dạng $\\frac{a}{b}$ ($a,b\\in\\mathbb{Z}$, $b\\ne0$); tập hợp kí hiệu $\\mathbb{Q}$.',
              'Số dương nằm bên phải 0, số âm nằm bên trái 0 trên trục số.',
              'Số đối của $\\frac{a}{b}$ là $-\\frac{a}{b}$.',
              'So sánh: quy đồng về cùng mẫu dương rồi so sánh tử số.'] },
  ],

  questions: [
    { type: 'mcq', q: 'Số nào sau đây là số hữu tỉ ÂM?', options: ['$\\frac{3}{5}$', '$\\frac{-4}{7}$', '$0$', '$\\frac{-2}{-9}$'], answer: 1,
      hint: 'Chú ý: $\\frac{-2}{-9}$ có cả tử và mẫu đều âm.', explain: '$\\frac{-2}{-9} = \\frac{2}{9}$ là số dương. Chỉ $\\frac{-4}{7}$ nhỏ hơn 0.' },
    { type: 'input', q: 'Số đối của $\\frac{3}{8}$ là số nào? (nhập dạng a/b)', answer: '-3/8',
      hint: 'Đổi dấu của số đã cho.', explain: 'Số đối của $\\frac{3}{8}$ là $-\\frac{3}{8}$.' },
    { type: 'mcq', q: 'Chọn khẳng định đúng:', options: ['$-5 \\notin \\mathbb{Q}$', '$0{,}3 \\in \\mathbb{Q}$', '$\\frac{2}{0} \\in \\mathbb{Q}$', '$\\mathbb{Q} \\subset \\mathbb{Z}$'], answer: 1,
      hint: 'Số thập phân hữu hạn viết được thành phân số.', explain: '$0{,}3 = \\frac{3}{10} \\in \\mathbb{Q}$. Còn $-5\\in\\mathbb{Q}$, $\\frac20$ vô nghĩa, và $\\mathbb{Z}\\subset\\mathbb{Q}$ (không ngược lại).' },
    { type: 'mcq', q: 'So sánh: $-\\frac{3}{4}$ ... $-\\frac{2}{3}$', options: ['$>$', '$<$', '$=$'], answer: 1,
      hint: 'Quy đồng mẫu chung 12.', explain: '$-\\frac{9}{12} < -\\frac{8}{12}$ nên $-\\frac{3}{4} < -\\frac{2}{3}$.' },
    { type: 'input', q: 'Viết $-0{,}6$ dưới dạng phân số tối giản (nhập a/b).', answer: '-3/5', reduced: true,
      hint: '$-0{,}6 = -\\frac{6}{10}$, rồi rút gọn.', explain: '$-0{,}6 = -\\frac{6}{10} = -\\frac{3}{5}$.' },
    { type: 'mcq', q: 'Trên trục số, điểm nằm bên phải 0 và cách 0 ba phần tư đơn vị biểu diễn số nào?',
      options: ['$-\\frac{3}{4}$', '$\\frac{3}{4}$', '$\\frac{4}{3}$', '$-\\frac{4}{3}$'], answer: 1,
      hint: 'Bên phải 0 là số dương.', explain: 'Bên phải 0 nên là số dương, độ dài $\\frac{3}{4}$ nên là $\\frac{3}{4}$.' },
    { type: 'mcq', q: 'Sắp xếp theo thứ tự TĂNG DẦN: $\\frac{1}{2};\\ -\\frac{1}{3};\\ 0;\\ -\\frac{3}{4}$',
      options: ['$-\\frac{3}{4};\\ -\\frac{1}{3};\\ 0;\\ \\frac{1}{2}$', '$-\\frac{1}{3};\\ -\\frac{3}{4};\\ 0;\\ \\frac{1}{2}$', '$0;\\ \\frac{1}{2};\\ -\\frac{1}{3};\\ -\\frac{3}{4}$', '$\\frac{1}{2};\\ 0;\\ -\\frac{1}{3};\\ -\\frac{3}{4}$'], answer: 0,
      hint: 'Số âm đứng trước. Trong hai số âm, số nào có độ lớn lớn hơn thì nhỏ hơn.', explain: 'Quy đồng: $-\\frac{9}{12} < -\\frac{4}{12} < 0 < \\frac{6}{12}$.' },
    { type: 'input', q: 'Tìm $x$, biết $x$ là số đối của $-2{,}5$.', answer: '2.5',
      hint: 'Đổi dấu $-2{,}5$.', explain: 'Số đối của $-2{,}5$ là $2{,}5$ (cũng là $\\frac{5}{2}$).' },
  ],
};
