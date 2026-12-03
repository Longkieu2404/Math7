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
