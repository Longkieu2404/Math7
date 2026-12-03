// Kho dữ liệu tiến độ học: lưu localStorage (khách) và đồng bộ Firestore khi đã đăng nhập.
import { fb } from './firebase.js';

const KEY = 'toan7.profile.v1';
const emptyProfile = () => ({ name: '', xp: 0, streak: 0, lastDay: '', progress: {}, lastLesson: null });

function loadLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && typeof raw === 'object') return { ...emptyProfile(), ...raw, progress: raw.progress || {} };
  } catch { /* bỏ qua */ }
  return emptyProfile();
}

const dayStr = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

function mergeProfiles(a, b) {
  if (!b) return a;
  const progress = { ...b.progress };
  for (const [id, pa] of Object.entries(a.progress || {})) {
    const pb = progress[id];
    if (!pb) { progress[id] = pa; continue; }
    progress[id] = {
      stars: Math.max(pa.stars || 0, pb.stars || 0),
      best: Math.max(pa.best || 0, pb.best || 0),
      attempts: Math.max(pa.attempts || 0, pb.attempts || 0),
      learned: !!(pa.learned || pb.learned),
    };
  }
  const newer = (a.lastDay || '') >= (b.lastDay || '') ? a : b;
  return {
    name: b.name || a.name || '',
    xp: Math.max(a.xp || 0, b.xp || 0),
    streak: newer.streak || 0,
    lastDay: newer.lastDay || '',
    progress,
    lastLesson: a.lastLesson || b.lastLesson || null,
  };
}

let profile = loadLocal();
let user = null;
let pushTimer = null;
const subs = new Set();

function emit() { subs.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } }); }
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch { /* đầy bộ nhớ */ } }

function schedulePush() {
  if (!user || !fb.ready) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, 800);
}

async function pushNow() {
  if (!user || !fb.ready) return;
  try {
    const { doc, setDoc, serverTimestamp } = fb.fsMod;
    await setDoc(doc(fb.db, 'users', user.uid), { ...profile, updatedAt: serverTimestamp() }, { merge: true });
  } catch (e) { console.error('Đồng bộ lỗi:', e); }
}

function touchDay() {
  const today = dayStr();
  if (profile.lastDay === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  profile.streak = profile.lastDay === dayStr(y) ? (profile.streak || 0) + 1 : 1;
  profile.lastDay = today;
}

function commit() { saveLocal(); schedulePush(); emit(); }

export const store = {
  get profile() { return profile; },
  get user() { return user; },
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },

  /** Gọi khi trạng thái đăng nhập thay đổi. */
  async setUser(u) {
    user = u;
    if (u && fb.ready) {
      try {
        const { doc, getDoc } = fb.fsMod;
        const snap = await getDoc(doc(fb.db, 'users', u.uid));
        profile = mergeProfiles(profile, snap.exists() ? snap.data() : null);
        if (!profile.name) profile.name = u.displayName || (u.email || '').split('@')[0];
        saveLocal();
        await pushNow();
      } catch (e) { console.error('Không tải được dữ liệu từ đám mây:', e); }
    }
    emit();
  },

  setName(name) { profile.name = name; commit(); },
  setLast(id) { if (profile.lastLesson !== id) { profile.lastLesson = id; commit(); } },

  reset() { profile = emptyProfile(); user = null; saveLocal(); emit(); },

  getStars(id) { return profile.progress[id]?.stars || 0; },
  isLearned(id) { return !!profile.progress[id]?.learned; },

  markLearned(id) {
    const p = (profile.progress[id] ||= { stars: 0, best: 0, attempts: 0 });
    if (!p.learned) { p.learned = true; profile.xp += 20; }
    touchDay(); commit();
  },

  /** Ghi kết quả luyện tập của một bài. Trả {stars, xpGain, improved}. */
  recordQuiz(id, correct, total) {
    const ratio = total ? correct / total : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
    const p = (profile.progress[id] ||= { stars: 0, best: 0, attempts: 0 });
    const improved = stars > p.stars;
    p.stars = Math.max(p.stars, stars);
    p.best = Math.max(p.best || 0, Math.round(ratio * 100));
    p.attempts = (p.attempts || 0) + 1;
    const xpGain = correct * 10;
    profile.xp += xpGain;
    touchDay(); commit();
    return { stars, xpGain, improved };
  },

  /** Bài tập AI / tự động: chỉ cộng XP. */
  recordPractice(correct) {
    const xpGain = correct * 5;
    profile.xp += xpGain;
    touchDay(); commit();
    return xpGain;
  },

  chapterProgress(chapter) {
    const done = chapter.lessons.filter((l) => (profile.progress[l.id]?.stars || 0) >= 1).length;
    return { done, total: chapter.lessons.length, pct: Math.round((done / chapter.lessons.length) * 100) };
  },

  totalStars() {
    return Object.values(profile.progress).reduce((s, p) => s + (p.stars || 0), 0);
  },
};
