// ⚙️  DÁN CẤU HÌNH FIREBASE CỦA BẠN VÀO ĐÂY
// Firebase Console → Project settings → General → Your apps → Web app → "firebaseConfig"
// (Các giá trị này là công khai, an toàn khi đưa lên GitHub. Bảo mật nằm ở Firestore Rules.)
export const firebaseConfig = {
   apiKey: "AIzaSyBfHEccswSmaTU5TtJPFXc5nCkwRkKTiWg",
  authDomain: "math7-6ec83.firebaseapp.com",
  projectId: "math7-6ec83",
  storageBucket: "math7-6ec83.firebasestorage.app",
  messagingSenderId: "769089008701",
  appId: "1:769089008701:web:aabd0b8b23889aae5ee654"
};

// Vùng đặt Cloud Function (phải khớp với region trong functions/main.py)
export const functionsRegion = 'asia-southeast1';

export function isConfigured() {
  return !!firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_');
}
