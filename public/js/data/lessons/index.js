// Danh sách bài đã có nội dung tương tác. Thêm bài mới: tạo file <id>.js rồi thêm id vào đây.
export const AVAILABLE = new Set([
  'b1', 'b2', 'b12',                                                    // Tập 1 (mẫu)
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
