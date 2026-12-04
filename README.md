# 🧮 Toán 7 – Học vui (Kết nối tri thức với cuộc sống, Tập 1 và Tập 2)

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
│     ├─ widgets/               trục số · thanh phân số · tam giác kéo thả · tỉ lệ thuận/nghịch · vòng quay xác suất ·
│     │                         bất đẳng thức tam giác · đường vuông góc · điểm đồng quy · hình hộp & lăng trụ
│     ├─ views/                 trang chủ · chương · bài học · đăng nhập · hồ sơ
│     └─ data/
│        ├─ curriculum.js       mục lục cả 2 tập: Tập 1 (Chương I–V, Bài 1–19), Tập 2 (Chương VI–X, Bài 20–37),
│        │                      hoạt động trải nghiệm và ôn tập cuối năm
│        └─ lessons/            nội dung bài: b1–b19, b20–b37, h1–h5 (mỗi bài một file)
├─ functions/                   ← Python (Cloud Functions)
│  ├─ main.py                   generate_exercises: xác thực, giới hạn lượt/ngày, gọi AI, kiểm tra kết quả
│  └─ requirements.txt
├─ firestore.rules              mỗi học sinh chỉ đọc/ghi dữ liệu của mình
├─ firebase.json
└─ .github/workflows/deploy.yml tự động đưa public/ lên GitHub Pages
```

## Đã có gì trong bản này
- **Mục lục đầy đủ cả hai tập** theo đúng sách: Tập 1 (Chương I–V, Bài 1–19, 2 hoạt động) và Tập 2
  (Chương VI–X, Bài 20–37, 3 hoạt động trải nghiệm, ôn tập cuối năm). Trang chủ chia theo “Tập một / Tập hai”.
- **Bài giảng tương tác từng bước cho TẤT CẢ 37 bài và 5 hoạt động trải nghiệm** (khởi động → khái niệm → ví dụ →
  câu hỏi nhỏ xen kẽ → tóm tắt → luyện tập 6–9 câu có gợi ý và lời giải): tổng 42 bài, hơn 340 bước học, hơn 440 câu hỏi.
- **18 hình minh họa tương tác**: trục số, thanh phân số, tam giác kéo thả, luỹ thừa, cân thăng bằng (chuyển vế),
  số thập phân tuần hoàn, căn bậc hai, góc đối đỉnh/kề bù/phân giác, đường thẳng song song và các cặp góc,
  tam giác bằng nhau (c.c.c, c.g.c, g.c.g), tam giác cân, biểu đồ hình quạt và đoạn thẳng, tỉ lệ thuận/nghịch,
  vòng quay xác suất, bất đẳng thức tam giác, đường vuông góc, trọng tâm/phân giác/trung trực/trực tâm, hình hộp & lăng trụ.
- **Bài Luyện tập chung / Bài tập cuối chương / Ôn tập cuối năm** trộn câu hỏi biên soạn sẵn của các bài gốc với câu hỏi sinh tự động.
- **Bài tập tự động không cần AI** cho nhiều bài (Bài 1–10, 12, 16, 18, 20–28, 30, 33, 36, 37). Đã kiểm tra: hơn 60.000 câu sinh
  ngẫu nhiên đúng cấu trúc; hơn 27.000 câu dạng tính toán được tính lại độc lập bằng Python (sympy/Fraction), không có câu sai đáp án.
- **Bài tập AI** (cần triển khai Cloud Function – Bước 7). Khi AI chưa chạy, ứng dụng báo rõ nguyên nhân và đưa học sinh sang bài luyện tập.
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

## Sửa hoặc thêm bài giảng
1. Mỗi bài là một file trong `public/js/data/lessons/` (ví dụ `b9.js`), gồm `goals`, `steps` (story / concept / widget / check / summary) và `questions`.
   Công thức viết bằng LaTeX trong `$...$` (trong chuỗi JS phải viết `\\frac`, hai dấu `\`).
2. Bài mới: tạo file `<id>.js` theo mẫu, thêm id vào `AVAILABLE` trong `data/lessons/index.js` (và vào `curriculum.js` nếu chưa có).
3. Muốn minh họa mới: tạo `widgets/ten.js` (xuất hàm `mount(box, props)`), đăng ký trong `widgets/index.js`.
   Các widget dùng lại được với `props`: `proportion` (`mode: 'direct'|'inverse'`), `centroid` (`mode: 'median'|'bisector'|'perp'|'altitude'`),
   `box3d` (`mode: 'box'|'prism'`), `probability` (`sectors: [{label, color}, ...]`), `triangle` (`exterior: true|false`),
   `angles` (`mode: 'intersect'|'bisector'`), `parallel` (`mode: 'alt'|'corr'|'same'|'all'`), `congruence` (`case: 'ccc'|'cgc'|'gcg'`),
   `power` (`mode: 'power'|'rules'`), `chart` (`type: 'pie'|'line'` + dữ liệu).
4. Muốn bài tập tự động cho bài mới: thêm mảng hàm sinh đề vào `generators.js` rồi đăng ký trong `GEN`.

## Lưu ý
- **Bản quyền:** nội dung bài giảng, câu hỏi trong dự án này do mình soạn lại theo mục lục và kiến thức của chương trình,
  không sao chép nguyên văn sách. Nếu đưa nội dung/hình ảnh của SGK vào, hãy kiểm tra quyền sử dụng của NXB Giáo dục Việt Nam.
- **AI có thể sai.** Server đã kiểm tra cấu trúc đề (đủ 4 phương án, đáp án hợp lệ…) nhưng không thể kiểm chứng phép tính.
  Nên giáo viên/phụ huynh xem thử một số bộ đề; hướng nâng cấp: thêm bước kiểm tra đáp án bằng `sympy` ở `main.py`.
- Nội dung cả hai tập được soạn lại dựa trên mục lục và nội dung từng bài của sách (đọc bằng OCR), không chép nguyên văn;
  giáo viên nên đọc lướt để chắc các cách diễn đạt khớp với lớp mình. Một số bài tập/ví dụ là đề mới, không phải đề trong sách.
- Chưa cấu hình sẵn: đồng bộ ngoại tuyến nâng cao, bảng xếp hạng, thông báo nhắc học, phụ huynh/giáo viên theo dõi.

## Lộ trình gợi ý
1. Nhờ giáo viên đọc duyệt nội dung; bổ sung bài tập thêm cho những chỗ học sinh hay sai.
2. Bài kiểm tra chẩn đoán đầu vào để xác định lỗ hổng, gợi ý lộ trình học riêng.
3. Thêm minh họa cho các bài còn dùng chữ và công thức là chính (Bài 11, 14–15, 17).
4. Trang cho giáo viên/phụ huynh xem tiến độ.
