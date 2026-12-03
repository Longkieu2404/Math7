# 🧮 Toán 7 – Học vui (Kết nối tri thức với cuộc sống, Tập 1)

Web app học Toán lớp 7 dành cho học sinh bị hổng kiến thức: bài giảng từng bước, hình minh họa tương tác,
luyện tập có gợi ý + làm lại câu sai, và **bài tập do AI tạo**. Chạy trên trình duyệt (máy tính / điện thoại),
cài được lên màn hình chính như một ứng dụng (PWA).

## Công nghệ
| Phần | Công nghệ |
|---|---|
| Giao diện | HTML + CSS + JavaScript thuần (ES modules, không cần build) |
| Công thức toán | KaTeX (CDN) |
| Đăng nhập / đồng bộ | Firebase Authentication (Email + Google) + Firestore |
| AI tạo bài tập | Python – Firebase Cloud Functions → gọi API Claude (khoá bí mật nằm ở server) |
| Lưu mã & triển khai web | GitHub + GitHub Pages (workflow có sẵn) |

## Cấu trúc dự án
```
toan7-ketnoi/
├─ public/                      ← toàn bộ website (đây là thư mục được triển khai)
│  ├─ index.html · manifest.webmanifest · sw.js · icon.svg
│  ├─ css/style.css
│  └─ js/
│     ├─ app.js                 router + khởi động
│     ├─ firebase-config.js     ⚙️ DÁN CẤU HÌNH FIREBASE VÀO ĐÂY
│     ├─ firebase.js · auth.js  đăng nhập / đăng ký / Google / quên mật khẩu
│     ├─ store.js               tiến độ, XP, chuỗi ngày; localStorage + đồng bộ Firestore
│     ├─ ai.js                  gọi Cloud Function tạo bài tập AI
│     ├─ generators.js          bài tập tự động (không cần AI) cho Bài 1,2,3,4,6,12
│     ├─ quiz.js                bộ máy làm bài (trắc nghiệm, nhập đáp án, gợi ý, làm lại câu sai)
│     ├─ lib/rational.js        chấm đáp án phân số/thập phân ("-3/4" = "−0,75")
│     ├─ widgets/               trục số · thanh phân số · tam giác kéo thả
│     ├─ views/                 trang chủ · chương · bài học · đăng nhập · hồ sơ
│     └─ data/
│        ├─ curriculum.js       mục lục sách: 5 chương, 19 bài + 2 hoạt động trải nghiệm
│        └─ lessons/            nội dung bài: b1.js, b2.js, b12.js (mẫu)
├─ functions/                   ← Python (Cloud Functions)
│  ├─ main.py                   generate_exercises: xác thực, giới hạn lượt/ngày, gọi AI, kiểm tra kết quả
│  └─ requirements.txt
├─ firestore.rules              mỗi học sinh chỉ đọc/ghi dữ liệu của mình
├─ firebase.json
└─ .github/workflows/deploy.yml tự động đưa public/ lên GitHub Pages
```

## Đã có gì trong bản này
- **Mục lục đầy đủ** theo sách (Chương I–V + 2 hoạt động), mỗi bài có ô tiến độ, sao ⭐ (tối đa 3).
- **3 bài giảng mẫu đầy đủ**: Bài 1, Bài 2 (Chương I) và Bài 12 (Chương IV) – có khởi động, khái niệm, ví dụ,
  câu hỏi nhỏ xen kẽ, widget tương tác, tóm tắt, bài luyện tập.
- **Mọi bài** (kể cả chưa có bài giảng) đều có tab *Luyện tập* và *Bài tập AI*; bài ôn tập/cuối chương gộp kiến thức các bài liên quan.
- Bài tập tự động không cần AI cho Bài 1, 2, 3, 4, 6, 12 (đã kiểm tra tự động hơn 20.000 câu sinh ngẫu nhiên: đáp án đều đúng).
- Chế độ khách: học ngay không cần tài khoản; khi đăng nhập, tiến độ khách được gộp vào tài khoản.
- Gamification: XP, chuỗi ngày học, sao, pháo giấy, câu sai được hỏi lại ở cuối bài.

## Cài đặt & chạy

### 1. Chạy thử trên máy (không cần Firebase)
```bash
python -m http.server -d public 8000
# mở http://localhost:8000
```
Chưa cấu hình Firebase thì app chạy ở chế độ khách (không đăng nhập, không dùng AI, vẫn có bài tập tự động).

### 2. Tạo Firebase
1. <https://console.firebase.google.com> → *Add project*.
2. **Build → Authentication → Sign-in method**: bật **Email/Password** và **Google**.
3. **Build → Firestore Database** → *Create database* (chọn vùng `asia-southeast1` hoặc gần Việt Nam).
4. **Project settings → Your apps → Web (`</>`)** → copy `firebaseConfig` dán vào `public/js/firebase-config.js`.
5. Cài công cụ và liên kết dự án:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add          # chọn project vừa tạo
   firebase deploy --only firestore:rules
   ```

### 3. Triển khai AI (Python Cloud Function)
Cloud Functions yêu cầu nâng cấp dự án lên gói **Blaze** (trả theo mức dùng, có hạn mức miễn phí).
```bash
firebase functions:secrets:set ANTHROPIC_API_KEY     # dán khoá API (lấy tại console.anthropic.com)
firebase deploy --only functions
```
- Mô hình mặc định `claude-sonnet-5-5`; đổi bằng biến môi trường `ANTHROPIC_MODEL`.
- Giới hạn mặc định **20 lượt tạo bài/ngày/học sinh** (`AI_DAILY_LIMIT`) để kiểm soát chi phí.
- Vùng hàm là `asia-southeast1`; nếu đổi, sửa đồng thời `region` trong `main.py` và `functionsRegion` trong `firebase-config.js`.
- Khi đã có tên miền chính thức, đổi `cors_origins="*"` trong `main.py` thành tên miền của bạn.

### 4. Đưa lên GitHub Pages
```bash
git init && git add . && git commit -m "Toán 7"
git branch -M main
git remote add origin https://github.com/<ban>/<repo>.git
git push -u origin main
```
Trên GitHub: **Settings → Pages → Source: GitHub Actions**. Mỗi lần push, web tự cập nhật tại
`https://<ban>.github.io/<repo>/`.
**Quan trọng:** vào Firebase **Authentication → Settings → Authorized domains** và thêm `<ban>.github.io`,
nếu không đăng nhập sẽ báo lỗi tên miền.

## Thêm bài giảng mới
1. Sao chép `public/js/data/lessons/b1.js` thành `b3.js` (đúng `id` trong `curriculum.js`).
2. Sửa nội dung: `steps` (story / concept / widget / check / summary) và `questions`.
   Công thức viết bằng LaTeX trong `$...$` (nhớ viết `\\frac` – hai dấu `\` trong chuỗi JS).
3. Thêm id vào `AVAILABLE` trong `public/js/data/lessons/index.js`.
4. Muốn minh họa mới: tạo `widgets/ten.js` (xuất hàm `mount(box, props)`), đăng ký trong `widgets/index.js`.
5. Muốn bài tập tự động cho bài mới: thêm mảng hàm sinh đề vào `generators.js`.

## Lưu ý
- **Bản quyền:** nội dung bài giảng, câu hỏi trong dự án này do mình soạn lại theo mục lục và kiến thức của chương trình,
  không sao chép nguyên văn sách. Nếu đưa nội dung/hình ảnh của SGK vào, hãy kiểm tra quyền sử dụng của NXB Giáo dục Việt Nam.
- **AI có thể sai.** Server đã kiểm tra cấu trúc đề (đủ 4 phương án, đáp án hợp lệ…) nhưng không thể kiểm chứng phép tính.
  Nên giáo viên/phụ huynh xem thử một số bộ đề; hướng nâng cấp: thêm bước kiểm tra đáp án bằng `sympy` ở `main.py`.
- Chưa cấu hình sẵn: đồng bộ ngoại tuyến nâng cao, bảng xếp hạng, thông báo nhắc học, phụ huynh/giáo viên theo dõi.

## Lộ trình gợi ý
1. Viết nốt bài giảng cho 19 bài (ưu tiên Chương I, III, IV – nơi học sinh thường hổng).
2. Bài kiểm tra chẩn đoán đầu vào để xác định lỗ hổng, gợi ý lộ trình học riêng.
3. Thêm widget: biểu đồ quạt tròn (Bài 18), góc so le trong/đồng vị (Bài 9), tam giác bằng nhau (Bài 13–15).
4. Trang cho giáo viên/phụ huynh xem tiến độ.
