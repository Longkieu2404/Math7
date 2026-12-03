// ⚙️  DÁN CẤU HÌNH FIREBASE CỦA BẠN VÀO ĐÂY
// Firebase Console → Project settings → General → Your apps → Web app → "firebaseConfig"
// (Các giá trị này là công khai, an toàn khi đưa lên GitHub. Bảo mật nằm ở Firestore Rules.)
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Vùng đặt Cloud Function (phải khớp với region trong functions/main.py)
export const functionsRegion = 'asia-southeast1';

export function isConfigured() {
  return !!firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_');
}
