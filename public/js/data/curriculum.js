// Mục lục SGK Toán 7 – Tập một và Tập hai (Kết nối tri thức với cuộc sống), theo đúng thứ tự trong sách.
// Mỗi chương có `vol` (1 hoặc 2) và `label` (nhãn hiển thị: Chương I, Thực hành...).
// `topic` dùng làm ngữ cảnh cho AI khi tạo bài tập; `covers` dùng cho bài Luyện tập chung / Bài tập cuối chương.

export const CHAPTERS = [
  {
    id: 1, vol: 1, label: 'Chương I', title: 'Số hữu tỉ', sub: 'Số học', icon: '➗', color: '#ff7f50',
    lessons: [
      { id: 'b1', no: 'Bài 1', title: 'Tập hợp các số hữu tỉ', page: 5,
        topic: 'Số hữu tỉ và tập hợp ℚ; biểu diễn số hữu tỉ trên trục số; số đối; so sánh hai số hữu tỉ' },
      { id: 'b2', no: 'Bài 2', title: 'Cộng, trừ, nhân, chia số hữu tỉ', page: 10,
        topic: 'Cộng, trừ, nhân, chia số hữu tỉ; quy tắc dấu; tính chất giao hoán, kết hợp, phân phối; số nghịch đảo' },
      { id: 'c1lt1', no: '', title: 'Luyện tập chung', page: 14, type: 'review', covers: ['b1', 'b2'] },
      { id: 'b3', no: 'Bài 3', title: 'Luỹ thừa với số mũ tự nhiên của một số hữu tỉ', page: 16,
        topic: 'Luỹ thừa với số mũ tự nhiên của số hữu tỉ; tích và thương của hai luỹ thừa cùng cơ số; luỹ thừa của luỹ thừa' },
      { id: 'b4', no: 'Bài 4', title: 'Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', page: 20,
        topic: 'Thứ tự thực hiện các phép tính; quy tắc dấu ngoặc; quy tắc chuyển vế' },
      { id: 'c1lt2', no: '', title: 'Luyện tập chung', page: 23, type: 'review', covers: ['b3', 'b4'] },
      { id: 'c1end', no: '', title: 'Bài tập cuối chương I', page: 25, type: 'review', covers: ['b1', 'b2', 'b3', 'b4'] },
    ],
  },
  {
    id: 2, vol: 1, label: 'Chương II', title: 'Số thực', sub: 'Số học', icon: '🔢', color: '#f6a500',
    lessons: [
      { id: 'b5', no: 'Bài 5', title: 'Làm quen với số thập phân vô hạn tuần hoàn', page: 26,
        topic: 'Số thập phân hữu hạn, số thập phân vô hạn tuần hoàn; chu kì; viết phân số dưới dạng số thập phân; làm tròn số' },
      { id: 'b6', no: 'Bài 6', title: 'Số vô tỉ. Căn bậc hai số học', page: 29,
        topic: 'Số vô tỉ; căn bậc hai số học; tính căn bậc hai của số chính phương; ước lượng căn bậc hai' },
      { id: 'b7', no: 'Bài 7', title: 'Tập hợp các số thực', page: 33,
        topic: 'Tập hợp số thực ℝ; biểu diễn số thực trên trục số; số đối; so sánh số thực; giá trị tuyệt đối' },
      { id: 'c2lt', no: '', title: 'Luyện tập chung', page: 37, type: 'review', covers: ['b5', 'b6', 'b7'] },
      { id: 'c2end', no: '', title: 'Bài tập cuối chương II', page: 39, type: 'review', covers: ['b5', 'b6', 'b7'] },
    ],
  },
  {
    id: 3, vol: 1, label: 'Chương III', title: 'Góc và đường thẳng song song', sub: 'Hình học', icon: '📐', color: '#12b5a6',
    lessons: [
      { id: 'b8', no: 'Bài 8', title: 'Góc ở vị trí đặc biệt. Tia phân giác của một góc', page: 40,
        topic: 'Hai góc kề bù, hai góc đối đỉnh; tia phân giác của một góc; tính số đo góc' },
      { id: 'b9', no: 'Bài 9', title: 'Hai đường thẳng song song và dấu hiệu nhận biết', page: 46,
        topic: 'Hai đường thẳng song song; góc so le trong, góc đồng vị; dấu hiệu nhận biết hai đường thẳng song song' },
      { id: 'c3lt1', no: '', title: 'Luyện tập chung', page: 50, type: 'review', covers: ['b8', 'b9'] },
      { id: 'b10', no: 'Bài 10', title: 'Tiên đề Euclid. Tính chất của hai đường thẳng song song', page: 51,
        topic: 'Tiên đề Euclid; tính chất hai đường thẳng song song (góc so le trong, đồng vị, trong cùng phía); quan hệ vuông góc và song song' },
      { id: 'b11', no: 'Bài 11', title: 'Định lí và chứng minh định lí', page: 55,
        topic: 'Định lí; giả thiết và kết luận của định lí; chứng minh định lí' },
      { id: 'c3lt2', no: '', title: 'Luyện tập chung', page: 58, type: 'review', covers: ['b10', 'b11'] },
      { id: 'c3end', no: '', title: 'Bài tập cuối chương III', page: 59, type: 'review', covers: ['b8', 'b9', 'b10', 'b11'] },
    ],
  },
  {
    id: 4, vol: 1, label: 'Chương IV', title: 'Tam giác bằng nhau', sub: 'Hình học', icon: '🔺', color: '#2fb44a',
    lessons: [
      { id: 'b12', no: 'Bài 12', title: 'Tổng các góc trong một tam giác', page: 60,
        topic: 'Định lí tổng ba góc của tam giác bằng 180°; tam giác vuông; góc ngoài của tam giác' },
      { id: 'b13', no: 'Bài 13', title: 'Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác', page: 63,
        topic: 'Hai tam giác bằng nhau; trường hợp bằng nhau thứ nhất (cạnh – cạnh – cạnh)' },
      { id: 'c4lt1', no: '', title: 'Luyện tập chung', page: 68, type: 'review', covers: ['b12', 'b13'] },
      { id: 'b14', no: 'Bài 14', title: 'Trường hợp bằng nhau thứ hai và thứ ba của tam giác', page: 70,
        topic: 'Trường hợp bằng nhau thứ hai (cạnh – góc – cạnh) và thứ ba (góc – cạnh – góc) của tam giác' },
      { id: 'c4lt2', no: '', title: 'Luyện tập chung', page: 74, type: 'review', covers: ['b14'] },
      { id: 'b15', no: 'Bài 15', title: 'Các trường hợp bằng nhau của tam giác vuông', page: 75,
        topic: 'Các trường hợp bằng nhau của hai tam giác vuông (cạnh huyền – cạnh góc vuông, cạnh huyền – góc nhọn, hai cạnh góc vuông, cạnh góc vuông – góc nhọn)' },
      { id: 'b16', no: 'Bài 16', title: 'Tam giác cân. Đường trung trực của đoạn thẳng', page: 80,
        topic: 'Tam giác cân và tính chất; đường trung trực của đoạn thẳng và tính chất' },
      { id: 'c4lt3', no: '', title: 'Luyện tập chung', page: 85, type: 'review', covers: ['b15', 'b16'] },
      { id: 'c4end', no: '', title: 'Bài tập cuối chương IV', page: 87, type: 'review', covers: ['b12', 'b13', 'b14', 'b15', 'b16'] },
    ],
  },
  {
    id: 5, vol: 1, label: 'Chương V', title: 'Thu thập và biểu diễn dữ liệu', sub: 'Thống kê', icon: '📊', color: '#7b61ff',
    lessons: [
      { id: 'b17', no: 'Bài 17', title: 'Thu thập và phân loại dữ liệu', page: 88,
        topic: 'Thu thập dữ liệu; phân loại dữ liệu định tính và định lượng; tính hợp lí của dữ liệu' },
      { id: 'b18', no: 'Bài 18', title: 'Biểu đồ hình quạt tròn', page: 93,
        topic: 'Đọc và vẽ biểu đồ hình quạt tròn; tính tỉ lệ phần trăm của từng phần' },
      { id: 'b19', no: 'Bài 19', title: 'Biểu đồ đoạn thẳng', page: 100,
        topic: 'Đọc, mô tả và biểu diễn dữ liệu bằng biểu đồ đoạn thẳng' },
      { id: 'c5lt', no: '', title: 'Luyện tập chung', page: 106, type: 'review', covers: ['b17', 'b18', 'b19'] },
      { id: 'c5end', no: '', title: 'Bài tập cuối chương V', page: 108, type: 'review', covers: ['b17', 'b18', 'b19'] },
    ],
  },
  {
    id: 'th1', vol: 1, label: 'Thực hành', title: 'Hoạt động thực hành trải nghiệm', sub: 'Trải nghiệm', icon: '🧪', color: '#ec5f8c',
    lessons: [
      { id: 'h1', no: 'Hoạt động 1', title: 'Vẽ hình đơn giản với phần mềm GeoGebra', page: 110, type: 'activity',
        topic: 'Dùng phần mềm GeoGebra để vẽ điểm, đoạn thẳng, tam giác, đường thẳng song song và đo góc' },
      { id: 'h2', no: 'Hoạt động 2', title: 'Dân số và cơ cấu dân số Việt Nam', page: 115, type: 'activity',
        topic: 'Đọc số liệu và biểu đồ về dân số Việt Nam; tính tỉ lệ phần trăm; nhận xét cơ cấu dân số' },
    ],
  },

  // =================== TẬP HAI ===================
  {
    id: 6, vol: 2, label: 'Chương VI', title: 'Tỉ lệ thức và đại lượng tỉ lệ', sub: 'Đại số', icon: '⚖️', color: '#e5586d',
    lessons: [
      { id: 'b20', no: 'Bài 20', title: 'Tỉ lệ thức', page: 4,
        topic: 'Tỉ lệ thức; tính chất của tỉ lệ thức (tích chéo, lập các tỉ lệ thức); tìm số hạng chưa biết của tỉ lệ thức' },
      { id: 'b21', no: 'Bài 21', title: 'Tính chất của dãy tỉ số bằng nhau', page: 8,
        topic: 'Tính chất của dãy tỉ số bằng nhau, mở rộng cho dãy nhiều tỉ số; bài toán chia một số theo tỉ lệ cho trước' },
      { id: 'c6lt1', no: '', title: 'Luyện tập chung', page: 10, type: 'review', covers: ['b20', 'b21'] },
      { id: 'b22', no: 'Bài 22', title: 'Đại lượng tỉ lệ thuận', page: 11,
        topic: 'Đại lượng tỉ lệ thuận, hệ số tỉ lệ y = ax; tính chất; giải bài toán về đại lượng tỉ lệ thuận' },
      { id: 'b23', no: 'Bài 23', title: 'Đại lượng tỉ lệ nghịch', page: 15,
        topic: 'Đại lượng tỉ lệ nghịch, hệ số tỉ lệ y = a/x; tính chất; giải bài toán về đại lượng tỉ lệ nghịch' },
      { id: 'c6lt2', no: '', title: 'Luyện tập chung', page: 19, type: 'review', covers: ['b22', 'b23'] },
      { id: 'c6end', no: '', title: 'Bài tập cuối chương VI', page: 21, type: 'review', covers: ['b20', 'b21', 'b22', 'b23'] },
    ],
  },
  {
    id: 7, vol: 2, label: 'Chương VII', title: 'Biểu thức đại số và đa thức một biến', sub: 'Đại số', icon: '🔤', color: '#00a8e8',
    lessons: [
      { id: 'b24', no: 'Bài 24', title: 'Biểu thức đại số', page: 22,
        topic: 'Biểu thức số, biểu thức đại số, biến; tính giá trị của biểu thức đại số' },
      { id: 'b25', no: 'Bài 25', title: 'Đa thức một biến', page: 25,
        topic: 'Đơn thức một biến; đa thức một biến, thu gọn và sắp xếp; bậc, hệ số cao nhất, hệ số tự do; giá trị và nghiệm của đa thức' },
      { id: 'b26', no: 'Bài 26', title: 'Phép cộng và phép trừ đa thức một biến', page: 31,
        topic: 'Cộng và trừ hai đa thức một biến (nhóm hạng tử cùng bậc, đặt tính); tính chất phép cộng đa thức' },
      { id: 'c7lt1', no: '', title: 'Luyện tập chung', page: 34, type: 'review', covers: ['b24', 'b25', 'b26'] },
      { id: 'b27', no: 'Bài 27', title: 'Phép nhân đa thức một biến', page: 36,
        topic: 'Nhân đơn thức với đa thức; nhân đa thức với đa thức; tính chất phép nhân đa thức' },
      { id: 'b28', no: 'Bài 28', title: 'Phép chia đa thức một biến', page: 39,
        topic: 'Chia đơn thức cho đơn thức; chia đa thức cho đơn thức; chia đa thức cho đa thức (đặt tính); phép chia có dư' },
      { id: 'c7lt2', no: '', title: 'Luyện tập chung', page: 44, type: 'review', covers: ['b27', 'b28'] },
      { id: 'c7end', no: '', title: 'Bài tập cuối chương VII', page: 46, type: 'review', covers: ['b24', 'b25', 'b26', 'b27', 'b28'] },
    ],
  },
  {
    id: 8, vol: 2, label: 'Chương VIII', title: 'Làm quen với biến cố và xác suất của biến cố', sub: 'Xác suất', icon: '🎲', color: '#6a994e',
    lessons: [
      { id: 'b29', no: 'Bài 29', title: 'Làm quen với biến cố', page: 47,
        topic: 'Biến cố; biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên' },
      { id: 'b30', no: 'Bài 30', title: 'Làm quen với xác suất của biến cố', page: 51,
        topic: 'Xác suất của biến cố; xác suất của biến cố chắc chắn và không thể; các biến cố đồng khả năng; tính xác suất bằng tỉ số kết quả thuận lợi' },
      { id: 'c8lt', no: '', title: 'Luyện tập chung', page: 56, type: 'review', covers: ['b29', 'b30'] },
      { id: 'c8end', no: '', title: 'Bài tập cuối chương VIII', page: 58, type: 'review', covers: ['b29', 'b30'] },
    ],
  },
  {
    id: 9, vol: 2, label: 'Chương IX', title: 'Quan hệ giữa các yếu tố trong một tam giác', sub: 'Hình học', icon: '📏', color: '#e07a5f',
    lessons: [
      { id: 'b31', no: 'Bài 31', title: 'Quan hệ giữa góc và cạnh đối diện trong một tam giác', page: 59,
        topic: 'Góc đối diện với cạnh lớn hơn thì lớn hơn và ngược lại; cạnh lớn nhất trong tam giác vuông, tam giác tù' },
      { id: 'b32', no: 'Bài 32', title: 'Quan hệ giữa đường vuông góc và đường xiên', page: 63,
        topic: 'Đường vuông góc và đường xiên; đường vuông góc là đường ngắn nhất; khoảng cách từ một điểm đến một đường thẳng' },
      { id: 'b33', no: 'Bài 33', title: 'Quan hệ giữa ba cạnh của một tam giác', page: 66,
        topic: 'Bất đẳng thức tam giác; kiểm tra ba độ dài có là ba cạnh tam giác; tìm độ dài cạnh thứ ba' },
      { id: 'c9lt1', no: '', title: 'Luyện tập chung', page: 70, type: 'review', covers: ['b31', 'b32', 'b33'] },
      { id: 'b34', no: 'Bài 34', title: 'Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác', page: 72,
        topic: 'Đường trung tuyến, trọng tâm (AG = 2/3 AM); đường phân giác của tam giác, điểm cách đều ba cạnh' },
      { id: 'b35', no: 'Bài 35', title: 'Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác', page: 77,
        topic: 'Đường trung trực của tam giác, điểm cách đều ba đỉnh; đường cao, trực tâm; tam giác cân và tam giác đều' },
      { id: 'c9lt2', no: '', title: 'Luyện tập chung', page: 82, type: 'review', covers: ['b34', 'b35'] },
      { id: 'c9end', no: '', title: 'Bài tập cuối chương IX', page: 84, type: 'review', covers: ['b31', 'b32', 'b33', 'b34', 'b35'] },
    ],
  },
  {
    id: 10, vol: 2, label: 'Chương X', title: 'Một số hình khối trong thực tiễn', sub: 'Hình học', icon: '📦', color: '#3a86ff',
    lessons: [
      { id: 'b36', no: 'Bài 36', title: 'Hình hộp chữ nhật và hình lập phương', page: 85,
        topic: 'Hình hộp chữ nhật, hình lập phương: đỉnh, cạnh, đường chéo, mặt; diện tích xung quanh, diện tích toàn phần, thể tích' },
      { id: 'c10lt1', no: '', title: 'Luyện tập', page: 92, type: 'review', covers: ['b36'] },
      { id: 'b37', no: 'Bài 37', title: 'Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác', page: 94,
        topic: 'Hình lăng trụ đứng tam giác, tứ giác: các yếu tố; diện tích xung quanh S = C·h; thể tích V = S đáy · h' },
      { id: 'c10lt2', no: '', title: 'Luyện tập', page: 100, type: 'review', covers: ['b37'] },
      { id: 'c10end', no: '', title: 'Bài tập cuối chương X', page: 102, type: 'review', covers: ['b36', 'b37'] },
    ],
  },
  {
    id: 'th2', vol: 2, label: 'Thực hành', title: 'Hoạt động thực hành trải nghiệm', sub: 'Trải nghiệm', icon: '🧪', color: '#f15bb5',
    lessons: [
      { id: 'h3', no: 'Hoạt động 1', title: 'Đại lượng tỉ lệ trong đời sống', page: 103, type: 'activity',
        topic: 'Đổi đơn vị đo chiều dài, khối lượng (inch, foot, pound...); tăng giảm theo phần trăm; lãi suất tiết kiệm và Quy tắc 72' },
      { id: 'h4', no: 'Hoạt động 2', title: 'Vòng quay may mắn', page: 106, type: 'activity',
        topic: 'Biến cố, xác suất; xác suất thực nghiệm qua trò chơi vòng quay' },
      { id: 'h5', no: 'Hoạt động 3', title: 'Hộp quà và chân đế lịch để bàn', page: 108, type: 'activity',
        topic: 'Hình khai triển của hình lập phương và lăng trụ đứng; diện tích bìa, thể tích' },
    ],
  },
  {
    id: 'cuoinam', vol: 2, label: 'Ôn tập', title: 'Ôn tập cuối năm', sub: 'Tổng hợp', icon: '🏁', color: '#845ef7',
    lessons: [
      { id: 'ontap', no: '', title: 'Bài tập ôn tập cuối năm', page: 110, type: 'review',
        covers: ['b2', 'b6', 'b21', 'b22', 'b23', 'b26', 'b28', 'b30', 'b12', 'b33', 'b36'],
        topic: 'Ôn tập tổng hợp Toán 7: số hữu tỉ và số thực, tỉ lệ thức và đại lượng tỉ lệ, đa thức một biến, thống kê, xác suất, tam giác, hình hộp chữ nhật và lăng trụ đứng' },
    ],
  },
];

export const VOLUMES = [
  { vol: 1, title: 'Toán 7 – Tập một', icon: '📘' },
  { vol: 2, title: 'Toán 7 – Tập hai', icon: '📗' },
];

export function allLessons() {
  return CHAPTERS.flatMap((c) => c.lessons.map((l) => ({ chapter: c, lesson: l })));
}

export function findLesson(id) {
  for (const chapter of CHAPTERS) {
    const lesson = chapter.lessons.find((l) => l.id === id);
    if (lesson) return { chapter, lesson };
  }
  return null;
}

/** Danh sách id bài gốc mà một bài (kể cả bài ôn tập) bao phủ. */
export function coverIds(lesson) {
  return lesson.covers && lesson.covers.length ? lesson.covers : [lesson.id];
}

/** Mô tả nội dung trọng tâm gửi cho AI. */
export function topicFor(lesson) {
  if (lesson.topic) return lesson.topic;
  return coverIds(lesson)
    .map((id) => findLesson(id)?.lesson.topic)
    .filter(Boolean)
    .join(' | ');
}
