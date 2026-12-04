// Gọi Cloud Function (Python) để AI tạo bài tập; kiểm tra lại dữ liệu trước khi hiển thị.
import { fb } from './firebase.js';
import { store } from './store.js';
import { topicFor } from './data/curriculum.js';

export function aiState() {
  if (!fb.ready) return 'not-configured';
  if (!store.user) return 'need-login';
  return 'ready';
}

function clean(q) {
  if (!q || typeof q.q !== 'string' || !q.q.trim()) return null;
  const base = { q: q.q, hint: String(q.hint || ''), explain: String(q.explain || ''), fromAI: true };
  if (q.type === 'mcq') {
    if (!Array.isArray(q.options) || q.options.length < 2 || !Number.isInteger(q.answer)
      || q.answer < 0 || q.answer >= q.options.length) return null;
    return { ...base, type: 'mcq', options: q.options.map(String), answer: q.answer };
  }
  if (q.type === 'input' && q.answer !== undefined && q.answer !== '') {
    return { ...base, type: 'input', answer: String(q.answer), reduced: !!q.reduced };
  }
  return null;
}

export async function generateAI({ chapter, lesson, count = 6, level = 'foundation' }) {
  if (aiState() !== 'ready') throw new Error('AI chưa sẵn sàng');
  const call = fb.fnMod.httpsCallable(fb.fns, 'generate_exercises');
  const res = await call({
    chapter: chapter.title, lessonId: lesson.id, lessonTitle: lesson.title,
    topic: topicFor(lesson), count, level,
  });
  const qs = (res.data?.questions || []).map(clean).filter(Boolean);
  if (!qs.length) throw new Error('AI trả về dữ liệu rỗng');
  return qs;
}

/** Thông báo lỗi dễ hiểu cho học sinh; chi tiết kĩ thuật in ra console để người quản trị xem. */
export function aiErrorMessage(e) {
  console.error('[AI]', e?.code, e?.message, e);
  const code = String(e?.code || '');
  if (code.endsWith('not-found')) return 'Máy chủ AI chưa được cài đặt. Bạn hãy luyện bằng “Bài luyện tập” nhé (thầy cô/phụ huynh: xem README, Bước 7).';
  if (code.endsWith('unauthenticated')) return 'Bạn cần đăng nhập để dùng bài tập AI.';
  if (code.endsWith('resource-exhausted') && e.message) return e.message;
  if (code.endsWith('permission-denied')) return 'Tài khoản chưa được phép dùng AI.';
  if (code.endsWith('invalid-argument')) return 'Yêu cầu chưa hợp lệ, bạn thử lại nhé.';
  if (code.endsWith('unavailable') || code.endsWith('internal') || code.endsWith('deadline-exceeded')) return 'AI đang bận hoặc chưa kết nối được. Bạn thử lại sau, hoặc làm “Bài luyện tập” trước nhé.';
  return 'Chưa tạo được bài tập AI. Bạn làm “Bài luyện tập” trước nhé.';
}
