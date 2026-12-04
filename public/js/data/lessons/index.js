// Danh sách bài đã có nội dung tương tác. Thêm bài mới: tạo file <id>.js rồi thêm id vào đây.
export const AVAILABLE = new Set([
  // Tập 1
  'b1', 'b2', 'b3', 'b4',                                               // Chương I
  'b5', 'b6', 'b7',                                                     // Chương II
  'b8', 'b9', 'b10', 'b11',                                             // Chương III
  'b12', 'b13', 'b14', 'b15', 'b16',                                    // Chương IV
  'b17', 'b18', 'b19',                                                  // Chương V
  'h1', 'h2',                                                           // Hoạt động trải nghiệm (Tập 1)
  // Tập 2
  'b20', 'b21', 'b22', 'b23',                                           // Chương VI
  'b24', 'b25', 'b26', 'b27', 'b28',                                    // Chương VII
  'b29', 'b30',                                                         // Chương VIII
  'b31', 'b32', 'b33', 'b34', 'b35',                                    // Chương IX
  'b36', 'b37',                                                         // Chương X
  'h3', 'h4', 'h5',                                                     // Hoạt động trải nghiệm (Tập 2)
]);

export async function loadLesson(id) {
  if (!AVAILABLE.has(id)) return null;
  try {
    return (await import(`./${id}.js`)).default;
  } catch (e) {
    console.error('Không tải được bài', id, e);
    return null;
  }
}
