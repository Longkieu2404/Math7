// Mục lục SGK Toán 7 – Tập một (Kết nối tri thức với cuộc sống), theo đúng thứ tự trong sách.
// `topic` dùng làm ngữ cảnh cho AI khi tạo bài tập; `covers` dùng cho bài Luyện tập chung / Bài tập cuối chương.

export const CHAPTERS = [
  {
    id: 1, title: 'Số hữu tỉ', sub: 'Số học', icon: '➗', color: '#ff7f50',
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
    id: 2, title: 'Số thực', sub: 'Số học', icon: '🔢', color: '#f6a500',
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
    id: 3, title: 'Góc và đường thẳng song song', sub: 'Hình học', icon: '📐', color: '#12b5a6',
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
    id: 4, title: 'Tam giác bằng nhau', sub: 'Hình học', icon: '🔺', color: '#2fb44a',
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
    id: 5, title: 'Thu thập và biểu diễn dữ liệu', sub: 'Thống kê', icon: '📊', color: '#7b61ff',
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
    id: 6, title: 'Hoạt động thực hành trải nghiệm', sub: 'Thực hành', icon: '🧪', color: '#ec5f8c',
    lessons: [
      { id: 'h1', no: 'Hoạt động 1', title: 'Vẽ hình đơn giản với phần mềm GeoGebra', page: 110, type: 'activity',
        topic: 'Dùng phần mềm GeoGebra để vẽ điểm, đoạn thẳng, tam giác, đường thẳng song song và đo góc' },
      { id: 'h2', no: 'Hoạt động 2', title: 'Dân số và cơ cấu dân số Việt Nam', page: 115, type: 'activity',
        topic: 'Đọc số liệu và biểu đồ về dân số Việt Nam; tính tỉ lệ phần trăm; nhận xét cơ cấu dân số' },
    ],
  },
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
