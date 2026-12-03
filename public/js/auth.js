import { fb } from './firebase.js';
import { store } from './store.js';

function need() {
  if (!fb.ready) throw Object.assign(new Error('Firebase chưa được cấu hình'), { code: 'app/not-configured' });
}

export async function register({ name, email, password }) {
  need();
  const { createUserWithEmailAndPassword, updateProfile } = fb.authMod;
  const cred = await createUserWithEmailAndPassword(fb.auth, email, password);
  if (name) {
    await updateProfile(cred.user, { displayName: name });
    store.setName(name);
  }
  return cred.user;
}

export async function login({ email, password }) {
  need();
  return (await fb.authMod.signInWithEmailAndPassword(fb.auth, email, password)).user;
}

export async function loginGoogle() {
  need();
  const { GoogleAuthProvider, signInWithPopup } = fb.authMod;
  return (await signInWithPopup(fb.auth, new GoogleAuthProvider())).user;
}

export async function resetPassword(email) {
  need();
  await fb.authMod.sendPasswordResetEmail(fb.auth, email);
}

export async function logout() {
  if (fb.ready) await fb.authMod.signOut(fb.auth);
  store.reset();
}

export function authErrorMessage(err) {
  const map = {
    'auth/invalid-email': 'Email chưa đúng định dạng.',
    'auth/missing-password': 'Bạn chưa nhập mật khẩu.',
    'auth/weak-password': 'Mật khẩu quá yếu, hãy dùng ít nhất 6 ký tự.',
    'auth/email-already-in-use': 'Email này đã được đăng ký. Hãy đăng nhập nhé.',
    'auth/invalid-credential': 'Email hoặc mật khẩu chưa đúng.',
    'auth/user-not-found': 'Không tìm thấy tài khoản với email này.',
    'auth/wrong-password': 'Mật khẩu chưa đúng.',
    'auth/too-many-requests': 'Bạn thử quá nhiều lần, hãy chờ một lát rồi thử lại.',
    'auth/network-request-failed': 'Mất kết nối mạng, hãy kiểm tra Internet.',
    'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
    'auth/cancelled-popup-request': 'Bạn đã đóng cửa sổ đăng nhập.',
    'auth/unauthorized-domain': 'Tên miền này chưa được thêm vào Firebase (Authentication → Settings → Authorized domains).',
    'auth/operation-not-allowed': 'Cách đăng nhập này chưa được bật trong Firebase Console.',
    'app/not-configured': 'Ứng dụng chưa được cấu hình Firebase.',
  };
  return map[err?.code] || 'Có lỗi xảy ra, bạn thử lại nhé.';
}
