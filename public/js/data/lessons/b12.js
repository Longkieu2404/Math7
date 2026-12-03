// Bài 12. Tổng các góc trong một tam giác  (SGK Toán 7 tập 1, trang 60)
export default {
  id: 'b12',
  goals: ['Biết định lí tổng ba góc của tam giác', 'Tính góc trong tam giác vuông', 'Hiểu và dùng góc ngoài của tam giác'],
  steps: [
    { type: 'story', emoji: '✂️', title: 'Khởi động',
      html: `<p>Hãy tưởng tượng: vẽ một tam giác bất kì trên giấy, cắt rời ba góc rồi ghép ba góc đó cạnh nhau — chúng tạo thành một <b>góc bẹt</b> (180°)!</p>
             <p>Điều này đúng với <b>mọi</b> tam giác. Hãy tự kiểm tra bên dưới!</p>` },

    { type: 'widget', widget: 'triangle', title: 'Kéo thả tam giác', props: { exterior: false },
      html: `<p>Kéo các đỉnh, quan sát tổng ba góc.</p>` },

    { type: 'concept', title: 'Định lí tổng ba góc',
      html: `<div class="formula">Tổng ba góc của một tam giác bằng $180^\\circ$.</div>
             <p>Tam giác $ABC$: $\\;\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$</p>
             <div class="example"><b>Ví dụ:</b> $\\widehat{A}=50^\\circ,\\ \\widehat{B}=60^\\circ$ thì $\\widehat{C} = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.</div>` },

    { type: 'check', q: {
        type: 'input', q: 'Tam giác $ABC$ có $\\widehat{A}=80^\\circ$, $\\widehat{B}=45^\\circ$. Tính $\\widehat{C}$ (đơn vị: độ).', answer: '55',
        hint: 'Lấy 180 trừ đi hai góc đã biết.', explain: '$\\widehat{C} = 180^\\circ - 80^\\circ - 45^\\circ = 55^\\circ$.' } },

    { type: 'concept', title: 'Tam giác vuông',
      html: `<div class="formula">Trong tam giác vuông, hai góc nhọn <b>phụ nhau</b> (tổng bằng $90^\\circ$).</div>
             <p>Vì góc vuông đã chiếm $90^\\circ$, hai góc còn lại phải cộng đủ $180^\\circ - 90^\\circ = 90^\\circ$.</p>` },

    { type: 'check', q: {
        type: 'input', q: 'Tam giác $ABC$ vuông tại $A$, có $\\widehat{B}=35^\\circ$. Tính $\\widehat{C}$ (đơn vị: độ).', answer: '55',
        hint: 'Hai góc nhọn có tổng 90°.', explain: '$\\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ$.' } },

    { type: 'concept', title: 'Góc ngoài của tam giác',
      html: `<p>Kéo dài cạnh $BC$ về phía $C$. Góc tạo bởi cạnh $CA$ và tia kéo dài gọi là <b>góc ngoài tại đỉnh $C$</b>.</p>
             <div class="formula">Góc ngoài bằng <b>tổng hai góc trong không kề</b> với nó: $\\;\\widehat{C}_{ngoài} = \\widehat{A} + \\widehat{B}$</div>` },

    { type: 'widget', widget: 'triangle', title: 'Quan sát góc ngoài', props: { exterior: true },
      html: `<p>Bật "Hiện góc ngoài", kéo đỉnh và so sánh góc ngoài với $\\widehat{A}+\\widehat{B}$.</p>` },

    { type: 'check', q: {
        type: 'input', q: 'Tam giác $ABC$ có $\\widehat{A}=40^\\circ$, $\\widehat{B}=65^\\circ$. Góc ngoài tại đỉnh $C$ bằng bao nhiêu độ?', answer: '105',
        hint: 'Góc ngoài = tổng hai góc trong không kề.', explain: 'Góc ngoài tại $C$ $= 40^\\circ + 65^\\circ = 105^\\circ$.' } },

    { type: 'summary', title: 'Ghi nhớ',
      items: ['Tổng ba góc của tam giác bằng $180^\\circ$.',
              'Tam giác vuông: hai góc nhọn phụ nhau (tổng $90^\\circ$).',
              'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.'] },
  ],

  questions: [
    { type: 'input', q: 'Tam giác $ABC$ có $\\widehat{A}=80^\\circ$, $\\widehat{B}=45^\\circ$. Tính $\\widehat{C}$ (độ).', answer: '55',
      hint: '180° trừ hai góc đã biết.', explain: '$180^\\circ - 80^\\circ - 45^\\circ = 55^\\circ$.' },
    { type: 'mcq', q: 'Tổng ba góc của một tam giác bằng:', options: ['$90^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'], answer: 1,
      hint: 'Nhớ lại góc bẹt.', explain: 'Định lí: tổng ba góc của tam giác bằng $180^\\circ$.' },
    { type: 'input', q: 'Tam giác $ABC$ vuông tại $A$, có $\\widehat{C}=28^\\circ$. Tính $\\widehat{B}$ (độ).', answer: '62',
      hint: 'Hai góc nhọn tổng 90°.', explain: '$\\widehat{B} = 90^\\circ - 28^\\circ = 62^\\circ$.' },
    { type: 'input', q: 'Tam giác $ABC$ có góc ngoài tại đỉnh $C$ bằng $120^\\circ$ và $\\widehat{A}=50^\\circ$. Tính $\\widehat{B}$ (độ).', answer: '70',
      hint: 'Góc ngoài tại C = $\\widehat A + \\widehat B$.', explain: '$\\widehat{B} = 120^\\circ - 50^\\circ = 70^\\circ$.' },
    { type: 'mcq', q: 'Bộ ba số đo nào có thể là ba góc của một tam giác?',
      options: ['$60^\\circ, 60^\\circ, 70^\\circ$', '$90^\\circ, 45^\\circ, 45^\\circ$', '$100^\\circ, 50^\\circ, 40^\\circ$', '$30^\\circ, 60^\\circ, 80^\\circ$'], answer: 1,
      hint: 'Cộng ba số, tổng phải bằng 180.', explain: '$90+45+45 = 180$. Các bộ còn lại có tổng 190, 190 và 170.' },
    { type: 'input', q: 'Tam giác $ABC$ có $\\widehat{A}=x$, $\\widehat{B}=2x$, $\\widehat{C}=3x$. Tìm $x$ (độ).', answer: '30',
      hint: 'Viết phương trình $x + 2x + 3x = 180$.', explain: '$6x = 180^\\circ$ nên $x = 30^\\circ$.' },
  ],
};
