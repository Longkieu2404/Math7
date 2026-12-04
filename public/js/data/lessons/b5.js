// Bài b5 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b5",
  "goals": [
    "Nhận biết số thập phân hữu hạn và vô hạn tuần hoàn",
    "Biết chu kì và viết gọn",
    "Làm tròn số theo độ chính xác cho trước"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "➗",
      "title": "Phép chia không bao giờ dừng",
      "html": "<p>Chia $1$ cho $3$ ta được $0{,}3333\\ldots$ mãi không hết. Chia $1$ cho $9$ được $0{,}1111\\ldots$. Còn $1:4=0{,}25$ thì dừng lại.</p>\n   <p>Các kết quả đó thuộc những loại số thập phân nào? Cùng khám phá!</p>"
    },
    {
      "type": "concept",
      "title": "Số thập phân hữu hạn và vô hạn tuần hoàn",
      "html": "<ul><li><b>Hữu hạn</b>: phép chia dừng lại (dư bằng 0), ví dụ $0{,}8$; $1{,}25$.</li>\n   <li><b>Vô hạn tuần hoàn</b>: một nhóm chữ số lặp lại mãi. Ví dụ $0{,}2777\\ldots=0{,}2(7)$, <b>chu kì</b> là $7$; $-1{,}545454\\ldots=-1{,}(54)$, chu kì là $54$.</li></ul>\n   <p>Chu kì có thể có nhiều chữ số: $\\dfrac{7}{22}=0{,}31818\\ldots=0{,}3(18)$, chu kì là $18$.</p>\n   <div class=\"formula\">Mọi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.</div>"
    },
    {
      "type": "widget",
      "widget": "decimal",
      "title": "Máy đổi phân số ra số thập phân",
      "html": "<p>Nhập tử số, mẫu số (hoặc bấm một phân số mẫu) để xem kết quả, chu kì được tô đỏ.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Phép chia $1:9$ cho số thập phân vô hạn tuần hoàn $0{,}(1)$. Chu kì là gì?",
        "answer": "1",
        "hint": "Chữ số nào lặp lại mãi?",
        "explain": "$1:9=0{,}111\\ldots=0{,}(1)$, chu kì là $1$."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Viết $\\dfrac{5}{6}=0{,}8333\\ldots=0{,}8(\\;\\;)$. Chu kì là bao nhiêu?",
        "answer": "3",
        "hint": "Phần lặp lại là chữ số nào?",
        "explain": "$\\dfrac{5}{6}=0{,}8(3)$, chu kì là $3$."
      }
    },
    {
      "type": "concept",
      "title": "Làm tròn số theo độ chính xác",
      "html": "<p>Làm tròn đúng quy tắc (chữ số bỏ đi $\\ge5$ thì tăng chữ số giữ lại thêm 1). <b>Độ chính xác</b> cho biết hàng làm tròn:</p>\n   <ul><li>Độ chính xác $50$ → làm tròn đến <b>hàng trăm</b>.</li><li>Độ chính xác $0{,}05$ → làm tròn đến <b>hàng phần mười</b>.</li><li>Độ chính xác $0{,}005$ → làm tròn đến <b>hàng phần trăm</b>.</li></ul>\n   <div class=\"example\">$12\\,591{,}27$ với độ chính xác $50$ → $12\\,600$; với độ chính xác $0{,}05$ → $12\\,591{,}3$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Làm tròn số $3{,}14159$ với độ chính xác $0{,}005$.",
        "answer": "3.14",
        "hint": "Làm tròn đến hàng phần trăm.",
        "explain": "Chữ số thứ ba sau dấu phẩy là $1<5$ nên được $3{,}14$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Số thập phân hữu hạn: phép chia dừng. Vô hạn tuần hoàn: có chu kì lặp lại.",
        "Viết gọn: $0{,}2(7)$ — chu kì đặt trong ngoặc.",
        "Mọi số hữu tỉ là thập phân hữu hạn hoặc vô hạn tuần hoàn.",
        "Độ chính xác $0{,}05\\to$ làm tròn đến phần mười; $0{,}005\\to$ phần trăm."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Trong các số sau, số nào là số thập phân vô hạn tuần hoàn?",
      "options": [
        "$0{,}1$",
        "$-6{,}725$",
        "$-1{,}(23)$",
        "$12{,}5$"
      ],
      "answer": 2,
      "hint": "Có chữ số lặp lại mãi.",
      "explain": "$-1{,}(23)=-1{,}2323\\ldots$ có chu kì $23$."
    },
    {
      "type": "input",
      "q": "Chu kì của số thập phân $0{,}(45)$ là gì?",
      "answer": "45",
      "hint": "Nhóm chữ số trong ngoặc.",
      "explain": "Chu kì là $45$."
    },
    {
      "type": "input",
      "q": "$\\dfrac{1}{3}=0{,}(\\;\\;)$. Chu kì là bao nhiêu?",
      "answer": "3",
      "hint": "$1:3=0{,}333\\ldots$",
      "explain": "Chu kì là $3$."
    },
    {
      "type": "mcq",
      "q": "Số $\\dfrac{7}{22}=0{,}31818\\ldots$ có chu kì là:",
      "options": [
        "$3$",
        "$31$",
        "$8$",
        "$18$"
      ],
      "answer": 3,
      "hint": "Phần lặp lại là “18”.",
      "explain": "$0{,}3(18)$, chu kì $18$."
    },
    {
      "type": "mcq",
      "q": "Phân số nào viết được dưới dạng số thập phân hữu hạn?",
      "options": [
        "$\\dfrac{3}{8}$",
        "$\\dfrac{1}{3}$",
        "$\\dfrac{5}{6}$",
        "$\\dfrac{2}{9}$"
      ],
      "answer": 0,
      "hint": "Thử chia: phép chia nào dừng lại?",
      "explain": "$3:8=0{,}375$. Các phân số còn lại cho số thập phân vô hạn tuần hoàn."
    },
    {
      "type": "input",
      "q": "Tìm chữ số thập phân thứ năm của số $3{,}2(31)=3{,}23131\\ldots$.",
      "answer": "1",
      "hint": "Viết ra: 2; 3; 1; 3; 1…",
      "explain": "Các chữ số sau dấu phẩy: $2,3,1,3,1,\\ldots$ nên chữ số thứ năm là $1$."
    },
    {
      "type": "input",
      "q": "Làm tròn $12\\,591{,}27$ với độ chính xác $0{,}05$.",
      "answer": "12591.3",
      "hint": "Làm tròn đến hàng phần mười.",
      "explain": "Chữ số phần trăm là $7\\ge5$ nên được $12\\,591{,}3$."
    },
    {
      "type": "input",
      "q": "Làm tròn $2{,}(7)=2{,}7777\\ldots$ đến chữ số thập phân thứ hai.",
      "answer": "2.78",
      "hint": "Nhìn chữ số thứ ba: $7\\ge5$.",
      "explain": "$2{,}77\\ldots\\to2{,}78$."
    }
  ]
};
