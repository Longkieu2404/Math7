// Bài b6 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b6",
  "goals": [
    "Nhận biết số vô tỉ",
    "Hiểu căn bậc hai số học của một số không âm",
    "Tính căn bậc hai số học và làm tròn kết quả"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🟧",
      "title": "Cạnh của hình vuông có diện tích 2 dm²",
      "html": "<p>Cắt một hình vuông cạnh $2$ dm thành bốn tam giác vuông bằng nhau rồi ghép hai tam giác lại: ta được hình vuông có diện tích $2$ dm². Cạnh hình vuông ấy dài bao nhiêu?</p>\n   <p>Không có số hữu tỉ nào bình phương lên bằng $2$! Cần một loại số mới: <b>số vô tỉ</b>.</p>"
    },
    {
      "type": "concept",
      "title": "Số vô tỉ",
      "html": "<div class=\"formula\">Số vô tỉ là số viết được dưới dạng <b>số thập phân vô hạn không tuần hoàn</b>. Tập hợp các số vô tỉ kí hiệu là $\\mathbb{I}$.</div>\n   <ul><li>$\\pi=3{,}14159265358\\ldots$ (tỉ số giữa chu vi và đường kính của đường tròn).</li>\n   <li>$-0{,}10100100010000\\ldots$ (sau dấu phẩy viết liên tiếp $10; 100; 1000;\\ldots$) cũng là số vô tỉ.</li></ul>"
    },
    {
      "type": "concept",
      "title": "Căn bậc hai số học",
      "html": "<div class=\"formula\">Căn bậc hai số học của số $a\\ge0$, kí hiệu $\\sqrt{a}$, là <b>số $x$ không âm</b> sao cho $x^2=a$.</div>\n   <p>Ví dụ: $\\sqrt{9}=3$ vì $3\\ge0$ và $3^2=9$. $\\sqrt{0}=0$. $\\sqrt{\\dfrac{4}{9}}=\\dfrac{2}{3}$.</p>\n   <p>Căn bậc hai số học của một số tự nhiên <b>không chính phương</b> luôn là số vô tỉ, ví dụ $\\sqrt{2},\\sqrt{3},\\sqrt{5}$.</p>"
    },
    {
      "type": "widget",
      "widget": "sqrt",
      "title": "Hình vuông và căn bậc hai",
      "html": "<p>Kéo diện tích hình vuông: khi nào cạnh là số tự nhiên, khi nào là số vô tỉ?</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $\\sqrt{49}$.",
        "answer": "7",
        "hint": "Tìm số không âm có bình phương bằng $49$.",
        "explain": "$7^2=49$ nên $\\sqrt{49}=7$."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Số nào sau đây là số vô tỉ?",
        "options": [
          "$\\sqrt{2}$",
          "$\\sqrt{16}$",
          "$\\sqrt{25}$",
          "$\\sqrt{49}$"
        ],
        "answer": 0,
        "hint": "Số nào không là căn của số chính phương?",
        "explain": "$\\sqrt{16}=4$, $\\sqrt{25}=5$, $\\sqrt{49}=7$ đều là số tự nhiên; còn $\\sqrt{2}=1{,}41421\\ldots$ là số vô tỉ."
      }
    },
    {
      "type": "concept",
      "title": "Dùng máy tính và làm tròn",
      "html": "<p>Máy tính cầm tay có phím $\\sqrt{\\ }$. Màn hình chỉ hiển thị hữu hạn chữ số nên kết quả vô tỉ luôn được làm tròn.</p>\n   <div class=\"example\">$\\sqrt{91}=9{,}539392\\ldots$ Làm tròn đến chữ số thập phân thứ tư: $9{,}5394$; với độ chính xác $0{,}05$ (hàng phần mười): $9{,}5$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Làm tròn $\\sqrt{2}=1{,}41421\\ldots$ đến chữ số thập phân thứ hai.",
        "answer": "1.41",
        "hint": "Nhìn chữ số thứ ba sau dấu phẩy.",
        "explain": "Chữ số thứ ba là $4<5$ nên được $1{,}41$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Số vô tỉ: thập phân vô hạn không tuần hoàn (ví dụ $\\pi$, $\\sqrt{2}$).",
        "$\\sqrt{a}=x$ khi $x\\ge0$ và $x^2=a$.",
        "$\\sqrt{}$ của số tự nhiên không chính phương là số vô tỉ.",
        "Kết quả vô tỉ trên máy tính được làm tròn."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tính $\\sqrt{81}$.",
      "answer": "9",
      "hint": "$9^2=81$.",
      "explain": "$\\sqrt{81}=9$."
    },
    {
      "type": "input",
      "q": "Tính $\\sqrt{\\dfrac{25}{49}}$ (nhập dạng a/b).",
      "answer": "5/7",
      "hint": "Lấy căn của tử và của mẫu.",
      "explain": "$\\dfrac{\\sqrt{25}}{\\sqrt{49}}=\\dfrac{5}{7}$.",
      "reduced": true
    },
    {
      "type": "mcq",
      "q": "Số nào sau đây là số vô tỉ?",
      "options": [
        "$\\sqrt{4}$",
        "$\\sqrt{3}$",
        "$\\sqrt{9}$",
        "$\\sqrt{25}$"
      ],
      "answer": 1,
      "hint": "$3$ có phải số chính phương không?",
      "explain": "$3$ không là số chính phương nên $\\sqrt{3}$ là số vô tỉ."
    },
    {
      "type": "input",
      "q": "Hình vuông có diện tích $144$ dm². Độ dài cạnh là bao nhiêu dm?",
      "answer": "12",
      "hint": "Cạnh $=\\sqrt{\\text{diện tích}}$.",
      "explain": "$\\sqrt{144}=12$ (dm)."
    },
    {
      "type": "input",
      "q": "Sân vuông diện tích $100$ m². Cạnh sân dài bao nhiêu mét?",
      "answer": "10",
      "hint": "$\\sqrt{100}$.",
      "explain": "$10$ m."
    },
    {
      "type": "input",
      "q": "Làm tròn $\\sqrt{5}$ đến hàng phần mười.",
      "answer": "2.2",
      "hint": "$\\sqrt{5}=2{,}236\\ldots$",
      "explain": "Chữ số thứ hai sau dấu phẩy là $3<5$ nên được $2{,}2$."
    },
    {
      "type": "mcq",
      "q": "Căn bậc hai số học của $16$ là:",
      "options": [
        "$-4$",
        "$\\pm4$",
        "$4$",
        "$8$"
      ],
      "answer": 2,
      "hint": "Căn bậc hai số học là số KHÔNG ÂM.",
      "explain": "$\\sqrt{16}=4$."
    },
    {
      "type": "input",
      "q": "Hình chữ nhật dài $8$ dm, rộng $5$ dm có bình phương đường chéo bằng $8^2+5^2=89$. Đường chéo dài bao nhiêu dm (làm tròn đến hàng phần mười)?",
      "answer": "9.4",
      "hint": "$\\sqrt{89}=9{,}43\\ldots$",
      "explain": "Làm tròn được $9{,}4$ dm."
    }
  ]
};
