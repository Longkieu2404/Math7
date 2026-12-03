// Bài b22 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b22",
  "goals": [
    "Nhận biết hai đại lượng tỉ lệ thuận và hệ số tỉ lệ",
    "Biết tính chất của đại lượng tỉ lệ thuận",
    "Giải bài toán đơn giản về đại lượng tỉ lệ thuận"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🚗",
      "title": "Ô tô đi với vận tốc không đổi",
      "html": "<p>Một ô tô đi với vận tốc <b>60 km/h</b>. Gọi $t$ (h) là thời gian đi và $s$ (km) là quãng đường. Ta có $s=60t$.</p>\n   <p>Đi gấp đôi thời gian thì quãng đường cũng gấp đôi. Hai đại lượng như vậy gọi là <b>tỉ lệ thuận</b>.</p>"
    },
    {
      "type": "widget",
      "widget": "proportion",
      "title": "Quan sát bảng giá trị",
      "html": "<p>Chọn hệ số tỉ lệ $a$ và xem bảng giá trị của $y=ax$. Để ý hàng cuối: $y:x$ luôn <b>không đổi</b>.</p>",
      "props": {
        "mode": "direct",
        "a": 2
      }
    },
    {
      "type": "concept",
      "title": "Định nghĩa",
      "html": "<div class=\"formula\">Nếu $y=ax$ ($a$ là hằng số khác $0$) thì $y$ <b>tỉ lệ thuận</b> với $x$ theo <b>hệ số tỉ lệ</b> $a$.</div>\n   <p>Khi đó $x=\\dfrac{1}{a}y$, tức $x$ cũng tỉ lệ thuận với $y$ theo hệ số $\\dfrac{1}{a}$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "$y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $a=-2$. Khi $x=4$ thì $y$ bằng bao nhiêu?",
        "answer": "-8",
        "hint": "Dùng công thức $y=ax$.",
        "explain": "$y=(-2)\\cdot 4=-8$."
      }
    },
    {
      "type": "concept",
      "title": "Tính chất",
      "html": "<p>Nếu $y$ tỉ lệ thuận với $x$ thì:</p>\n   <ul><li>Tỉ số hai giá trị tương ứng luôn không đổi: $\\dfrac{y_1}{x_1}=\\dfrac{y_2}{x_2}=\\dots=a$.</li>\n   <li>Tỉ số hai giá trị bất kì của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: $\\dfrac{x_1}{x_2}=\\dfrac{y_1}{y_2}$.</li></ul>\n   <div class=\"example\"><b>Ví dụ:</b> $x=2$ thì $y=-4$ nên $a=\\dfrac{-4}{2}=-2$, công thức $y=-2x$. Khi $x=3$ thì $y=-6$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "$x$ và $y$ là hai đại lượng tỉ lệ thuận. Khi $x=5$ thì $y=15$. Tìm $y$ khi $x=8$.",
        "answer": "24",
        "hint": "Tìm hệ số $a=\\frac{y}{x}$ trước.",
        "explain": "$a=\\dfrac{15}{5}=3$ nên khi $x=8$ thì $y=3\\cdot 8=24$."
      }
    },
    {
      "type": "concept",
      "title": "Giải toán về đại lượng tỉ lệ thuận",
      "html": "<div class=\"example\">Xưởng 1 có $25$ công nhân, xưởng 2 có $30$ công nhân. Mỗi ngày xưởng 2 may nhiều hơn xưởng 1 là $20$ bộ. Mỗi xưởng may bao nhiêu bộ?<br>\n   Số bộ may tỉ lệ thuận với số công nhân: $\\dfrac{x}{25}=\\dfrac{y}{30}=\\dfrac{y-x}{30-25}=\\dfrac{20}{5}=4$.<br>\n   Suy ra $x=100$ bộ và $y=120$ bộ.</div>\n   <p>👉 Cách làm: nhận ra tỉ lệ thuận → lập dãy tỉ số bằng nhau → dùng tính chất.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Chia $1$ tấn gạo ($1000$ kg) thành ba phần tỉ lệ thuận với $2;3;5$. Phần lớn nhất nặng bao nhiêu kg?",
        "answer": "500",
        "hint": "$1000:(2+3+5)=100$.",
        "explain": "Mỗi phần $100$ kg nên ba phần là $200;300;500$ kg."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$y=ax$ ($a\\ne 0$): $y$ tỉ lệ thuận với $x$ theo hệ số $a$.",
        "Tỉ số $\\frac{y}{x}=a$ luôn không đổi.",
        "$\\frac{x_1}{x_2}=\\frac{y_1}{y_2}$.",
        "Bài toán chia tỉ lệ: lập dãy tỉ số bằng nhau rồi dùng tính chất."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Công thức nào cho thấy $y$ tỉ lệ thuận với $x$?",
      "options": [
        "$y=3x$",
        "$y=\\dfrac{3}{x}$",
        "$y=x+3$",
        "$y=3-x$"
      ],
      "answer": 0,
      "hint": "Tỉ lệ thuận có dạng $y=ax$.",
      "explain": "Chỉ $y=3x$ có dạng $y=ax$ với $a=3$."
    },
    {
      "type": "input",
      "q": "$y$ tỉ lệ thuận với $x$ theo hệ số $5$. Khi $x=-2$ thì $y$ bằng bao nhiêu?",
      "answer": "-10",
      "hint": "$y=5x$.",
      "explain": "$y=5\\cdot(-2)=-10$."
    },
    {
      "type": "input",
      "q": "$x$ và $y$ tỉ lệ thuận; khi $x=4$ thì $y=12$. Hệ số tỉ lệ $a$ bằng bao nhiêu?",
      "answer": "3",
      "hint": "$a=\\frac{y}{x}$.",
      "explain": "$a=\\dfrac{12}{4}=3$."
    },
    {
      "type": "mcq",
      "q": "Bảng nào cho hai đại lượng tỉ lệ thuận?",
      "options": [
        "$x=1;2;4$ và $y=3;6;10$",
        "$x=1;2;4$ và $y=3;6;12$",
        "$x=1;2;3$ và $y=6;5;4$",
        "$x=2;4;6$ và $y=3;5;7$"
      ],
      "answer": 1,
      "hint": "Kiểm tra $y:x$ có luôn bằng nhau không.",
      "explain": "$3:1=6:2=12:4=3$."
    },
    {
      "type": "input",
      "q": "Trong $100$ g đậu tương có $34$ g protein. Trong $250$ g đậu tương có bao nhiêu gam protein?",
      "answer": "85",
      "hint": "Khối lượng protein tỉ lệ thuận với khối lượng đậu: $250:100=2{,}5$ lần.",
      "explain": "$34\\cdot 2{,}5=85$ (g)."
    },
    {
      "type": "input",
      "q": "Cứ $4{,}5$ kg củ sắn dây tươi thu được $1$ kg bột. Từ $270$ kg củ tươi thu được bao nhiêu kg bột?",
      "answer": "60",
      "hint": "Lập tỉ lệ thức $\\frac{4{,}5}{270}=\\frac{1}{x}$.",
      "explain": "$x=\\dfrac{270}{4{,}5}=60$ (kg)."
    },
    {
      "type": "input",
      "q": "Hai thanh kim loại đồng chất có thể tích $10$ cm³ và $15$ cm³; một thanh nặng hơn thanh kia $40$ g. Thanh nặng hơn có khối lượng bao nhiêu gam?",
      "answer": "120",
      "hint": "Khối lượng tỉ lệ thuận với thể tích: $\\frac{x}{10}=\\frac{y}{15}=\\frac{40}{5}$.",
      "explain": "Mỗi phần $8$ g nên hai thanh nặng $80$ g và $120$ g."
    },
    {
      "type": "input",
      "q": "Chia $635$ quyển vở cho ba lớp 7A, 7B, 7C tỉ lệ thuận với sĩ số $40;42;45$. Lớp 7B được bao nhiêu quyển?",
      "answer": "210",
      "hint": "$635:(40+42+45)=5$.",
      "explain": "Lớp 7A: $200$, 7B: $210$, 7C: $225$ quyển."
    }
  ]
};
