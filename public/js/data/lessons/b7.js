// Bài b7 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b7",
  "goals": [
    "Nhận biết số thực, số đối và giá trị tuyệt đối",
    "So sánh các số thực",
    "Hiểu mỗi điểm trên trục số biểu diễn một số thực"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🔢",
      "title": "Gia đình các loại số",
      "html": "<p>Ta đã học số tự nhiên $\\mathbb{N}$, số nguyên $\\mathbb{Z}$, số hữu tỉ $\\mathbb{Q}$, rồi số vô tỉ $\\mathbb{I}$. Hôm nay gộp tất cả vào một tập lớn: <b>số thực</b>!</p>"
    },
    {
      "type": "concept",
      "title": "Số thực và trục số thực",
      "html": "<div class=\"formula\">Số hữu tỉ và số vô tỉ gọi chung là <b>số thực</b>. Tập hợp các số thực kí hiệu là $\\mathbb{R}$.</div>\n   <p>Ta có $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$ và $\\mathbb{I}\\subset\\mathbb{R}$.</p>\n   <p>Mỗi số thực được biểu diễn bởi <b>một điểm</b> trên trục số, và mỗi điểm trên trục số biểu diễn <b>một số thực</b>. Các số thực lấp đầy trục số nên trục số còn gọi là <b>trục số thực</b>.</p>\n   <p>Số vô tỉ cũng biểu diễn được: vẽ hình vuông cạnh $1$, đường chéo dài $\\sqrt{2}$, quay compa đặt lên trục số.</p>"
    },
    {
      "type": "widget",
      "widget": "numberline",
      "title": "Trục số",
      "html": "<p>Mỗi điểm trên trục là một số thực. Kéo điểm để xem các số hữu tỉ; giữa chúng còn có vô số số vô tỉ!</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Tập hợp $\\mathbb{R}$ gồm các số nào?",
        "options": [
          "Số hữu tỉ và số vô tỉ",
          "Chỉ số hữu tỉ",
          "Chỉ số vô tỉ",
          "Chỉ số nguyên"
        ],
        "answer": 0,
        "hint": "Tên “số thực” gọi chung hai loại số.",
        "explain": "$\\mathbb{R}$ gồm cả số hữu tỉ và số vô tỉ."
      }
    },
    {
      "type": "concept",
      "title": "So sánh các số thực",
      "html": "<ul><li>Với hai số thực $a,b$ bất kì: $a=b$ hoặc $a<b$ hoặc $a>b$.</li><li>Bắc cầu: $a<b$ và $b<c$ thì $a<c$.</li>\n   <li>Nếu $0<a<b$ thì $\\sqrt{a}<\\sqrt{b}$ — dùng để so sánh căn bậc hai.</li></ul>\n   <div class=\"example\">So sánh $\\sqrt{5}$ và $2{,}36$: $2{,}36^2=5{,}5696>5$ nên $2{,}36>\\sqrt{5}$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "So sánh $\\sqrt{10}$ và $3$.",
        "options": [
          "$\\sqrt{10}<3$",
          "$\\sqrt{10}=3$",
          "Không so sánh được",
          "$\\sqrt{10}>3$"
        ],
        "answer": 3,
        "hint": "$3=\\sqrt{9}$.",
        "explain": "$10>9$ nên $\\sqrt{10}>\\sqrt{9}=3$."
      }
    },
    {
      "type": "concept",
      "title": "Số đối và giá trị tuyệt đối",
      "html": "<p>Số đối của $x$ là $-x$. Giá trị tuyệt đối $|x|$ là <b>khoảng cách từ $x$ đến điểm $0$</b> trên trục số.</p>\n   <div class=\"formula\">$|x|=x$ khi $x\\ge0$ &nbsp;&nbsp;và&nbsp;&nbsp; $|x|=-x$ khi $x<0$</div>\n   <p>Ví dụ: $|-2|=2$; $|5|=5$; $|0|=0$. Giá trị tuyệt đối luôn <b>không âm</b>, và hai số đối nhau có cùng giá trị tuyệt đối.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $|-3{,}5|$.",
        "answer": "3.5",
        "hint": "Số âm: lấy số đối của nó.",
        "explain": "$|-3{,}5|=3{,}5$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Số thực = số hữu tỉ + số vô tỉ; kí hiệu $\\mathbb{R}$.",
        "Mỗi điểm trên trục số ↔ một số thực.",
        "$0<a<b\\Rightarrow\\sqrt{a}<\\sqrt{b}$.",
        "$|x|=x$ nếu $x\\ge0$; $|x|=-x$ nếu $x<0$."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Tập hợp số thực gồm:",
      "options": [
        "Số hữu tỉ và số vô tỉ",
        "Chỉ số tự nhiên",
        "Chỉ số thập phân hữu hạn",
        "Chỉ số vô tỉ"
      ],
      "answer": 0,
      "hint": "$\\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}$.",
      "explain": "Số thực gồm hai loại."
    },
    {
      "type": "input",
      "q": "Tính $|-7{,}2|$.",
      "answer": "7.2",
      "hint": "Số đối của $-7{,}2$.",
      "explain": "$7{,}2$."
    },
    {
      "type": "input",
      "q": "Tính $|0|$.",
      "answer": "0",
      "hint": "Khoảng cách từ $0$ đến $0$.",
      "explain": "$|0|=0$."
    },
    {
      "type": "mcq",
      "q": "So sánh $\\sqrt{7}$ và $2{,}6$.",
      "options": [
        "$\\sqrt{7}<2{,}6$",
        "$\\sqrt{7}>2{,}6$",
        "$\\sqrt{7}=2{,}6$",
        "Không so sánh được"
      ],
      "answer": 1,
      "hint": "Tính $2{,}6^2=6{,}76$.",
      "explain": "$6{,}76<7$ nên $2{,}6<\\sqrt{7}$."
    },
    {
      "type": "mcq",
      "q": "Số đối của $-\\sqrt{3}$ là:",
      "options": [
        "$-\\sqrt{3}$",
        "$\\dfrac{1}{\\sqrt{3}}$",
        "$\\sqrt{3}$",
        "$0$"
      ],
      "answer": 2,
      "hint": "Đổi dấu.",
      "explain": "Số đối của $-\\sqrt{3}$ là $\\sqrt{3}$."
    },
    {
      "type": "input",
      "q": "Có bao nhiêu số nguyên $x$ thoả mãn $|x|\\le2$?",
      "answer": "5",
      "hint": "$x\\in\\{-2;-1;0;1;2\\}$.",
      "explain": "Có $5$ số nguyên."
    },
    {
      "type": "mcq",
      "q": "Sắp xếp theo thứ tự tăng dần: $1{,}5;\\ \\sqrt{2};\\ -2;\\ 0$",
      "options": [
        "$0;\\ -2;\\ 1{,}5;\\ \\sqrt{2}$",
        "$-2;\\ 0;\\ 1{,}5;\\ \\sqrt{2}$",
        "$\\sqrt{2};\\ 1{,}5;\\ 0;\\ -2$",
        "$-2;\\ 0;\\ \\sqrt{2};\\ 1{,}5$"
      ],
      "answer": 3,
      "hint": "$\\sqrt{2}=1{,}414\\ldots<1{,}5$.",
      "explain": "$-2<0<1{,}414\\ldots<1{,}5$."
    },
    {
      "type": "input",
      "q": "Tính $|-5|+|3|$.",
      "answer": "8",
      "hint": "Tính từng giá trị tuyệt đối.",
      "explain": "$5+3=8$."
    }
  ]
};
