// Danh sách bài đã có nội dung tương tác. Thêm bài mới: tạo file <id>.js rồi thêm id vào đây.
export const AVAILABLE = new Set(['b1', 'b2', 'b12']);

export async function loadLesson(id) {
  if (!AVAILABLE.has(id)) return null;
  try {
    return (await import(`./${id}.js`)).default;
  } catch (e) {
    console.error('Không tải được bài', id, e);
    return null;
  }
}
