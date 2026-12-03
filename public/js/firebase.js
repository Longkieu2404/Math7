// Khởi tạo Firebase bằng dynamic import: nếu chưa cấu hình hoặc mất mạng, app vẫn chạy ở chế độ khách.
import { firebaseConfig, functionsRegion, isConfigured } from './firebase-config.js';

const V = '10.14.1';
const BASE = `https://www.gstatic.com/firebasejs/${V}/`;

export const fb = { ready: false, auth: null, db: null, fns: null, authMod: null, fsMod: null, fnMod: null };

export async function initFirebase(onUser) {
  if (!isConfigured()) { onUser(null, false); return false; }
  try {
    const [app, auth, fs, fn] = await Promise.all([
      import(BASE + 'firebase-app.js'),
      import(BASE + 'firebase-auth.js'),
      import(BASE + 'firebase-firestore.js'),
      import(BASE + 'firebase-functions.js'),
    ]);
    const a = app.initializeApp(firebaseConfig);
    fb.auth = auth.getAuth(a);
    fb.db = fs.getFirestore(a);
    fb.fns = fn.getFunctions(a, functionsRegion);
    fb.authMod = auth; fb.fsMod = fs; fb.fnMod = fn;
    fb.ready = true;
    auth.onAuthStateChanged(fb.auth, (u) => onUser(u, true));
    return true;
  } catch (e) {
    console.error('Không khởi tạo được Firebase:', e);
    onUser(null, false);
    return false;
  }
}
