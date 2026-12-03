// Bài b23 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b23",
  "goals": [
    "Nhận biết hai đại lượng tỉ lệ nghịch và hệ số tỉ lệ",
    "Biết tính chất của đại lượng tỉ lệ nghịch",
    "Giải bài toán đơn giản về đại lượng tỉ lệ nghịch"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🧱",
      "title": "Thợ xây tường",
      "html": "<p><b>4 người</b> thợ xây xong bức tường trong <b>9 ngày</b>. Nếu có <b>6 người</b> thì xây trong bao lâu?</p>\n   <p>Nhiều người hơn thì thời gian ít đi: hai đại lượng này <b>tỉ lệ nghịch</b>.</p>"
    },
    {
      "type": "widget",
      "widget": "proportion",
      "title": "Vận tốc và thời gian",
      "html": "<p>Ô tô đi quãng đường cố định. Chọn hệ số $a$ và xem: vận tốc tăng thì thời gian giảm, còn tích $x\\cdot y$ <b>không đổi</b>.</p>",
      "props": {
        "mode": "inverse",
        "a": 12
      }
    },
    {
      "type": "concept",
      "title": "Định nghĩa",
      "html": "<div class=\"formula\">Nếu $y=\\dfrac{a}{x}$ ($a$ là hằng số khác $0$) thì $y$ <b>tỉ lệ nghịch</b> với $x$ theo hệ số tỉ lệ $a$. Khi đó $xy=a$.</div>\n   <p>Nếu $y$ tỉ lệ nghịch với $x$ thì $x$ cũng tỉ lệ nghịch với $y$ (cùng hệ số $a$).</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "$x$ và $y$ tỉ lệ nghịch; khi $x=2$ thì $y=-4$. Tìm $y$ khi $x=4$.",
        "answer": "-2",
        "hint": "Hệ số $a=x\\cdot y$.",
        "explain": "$a=2\\cdot(-4)=-8$ nên $y=\\dfrac{-8}{4}=-2$."
      }
    },
    {
      "type": "concept",
      "title": "Tính chất",
      "html": "<ul><li>Tích hai giá trị tương ứng luôn không đổi: $x_1y_1=x_2y_2=\\dots=a$.</li>\n   <li>Tỉ số hai giá trị bất kì của đại lượng này bằng <b>nghịch đảo</b> tỉ số hai giá trị tương ứng của đại lượng kia: $\\dfrac{y_1}{y_2}=\\dfrac{x_2}{x_1}$.</li></ul>\n   <div class=\"example\"><b>Bài mở đầu:</b> $4\\cdot 9=6\\cdot x$ nên $x=\\dfrac{36}{6}=6$ ngày.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một nhà thầu hoàn thành hợp đồng trong $12$ tháng với $280$ công nhân. Để xong trong $10$ tháng thì cần bao nhiêu công nhân?",
        "answer": "336",
        "hint": "Số công nhân và thời gian tỉ lệ nghịch: $280\\cdot 12 = x\\cdot 10$.",
        "explain": "$x=\\dfrac{280\\cdot 12}{10}=336$ (công nhân)."
      }
    },
    {
      "type": "concept",
      "title": "Bài toán chia tỉ lệ nghịch",
      "html": "<div class=\"example\">Mua $65$ quả trứng gồm 3 loại giá $4$; $3$; $2$ nghìn đồng/quả, mỗi loại tốn số tiền như nhau. Mỗi loại mua bao nhiêu quả?<br>\n   Số quả tỉ lệ nghịch với giá: $4x=3y=2z$. Chia cho $12$ (BCNN của $4,3,2$): $\\dfrac{x}{3}=\\dfrac{y}{4}=\\dfrac{z}{6}=\\dfrac{65}{13}=5$.<br>\n   Suy ra $x=15;\\ y=20;\\ z=30$ quả.</div>"
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$y=\\frac{a}{x}$ ($a\\ne0$): $y$ tỉ lệ nghịch với $x$ theo hệ số $a$, tức $xy=a$.",
        "$x_1y_1=x_2y_2=\\dots=a$.",
        "$\\frac{y_1}{y_2}=\\frac{x_2}{x_1}$.",
        "Từ $4x=3y=2z$ chia cho BCNN để đưa về dãy tỉ số bằng nhau."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Công thức nào cho thấy $y$ tỉ lệ nghịch với $x$?",
      "options": [
        "$y=12x$",
        "$y=x-12$",
        "$y=\\dfrac{12}{x}$",
        "$y=x+12$"
      ],
      "answer": 2,
      "hint": "Tỉ lệ nghịch có dạng $y=\\frac{a}{x}$.",
      "explain": "Chỉ $y=\\frac{12}{x}$ có dạng $\\frac{a}{x}$."
    },
    {
      "type": "input",
      "q": "$x$ và $y$ tỉ lệ nghịch; khi $x=6$ thì $y=5$. Hệ số tỉ lệ $a$ bằng bao nhiêu?",
      "answer": "30",
      "hint": "$a=x\\cdot y$.",
      "explain": "$a=6\\cdot 5=30$."
    },
    {
      "type": "input",
      "q": "$y$ tỉ lệ nghịch với $x$ theo hệ số $24$. Khi $x=8$ thì $y$ bằng bao nhiêu?",
      "answer": "3",
      "hint": "$y=\\frac{a}{x}$.",
      "explain": "$y=\\dfrac{24}{8}=3$."
    },
    {
      "type": "input",
      "q": "Ô tô đi quãng đường $180$ km với vận tốc $60$ km/h. Thời gian đi là bao nhiêu giờ?",
      "answer": "3",
      "hint": "$t=\\frac{180}{v}$.",
      "explain": "$t=\\dfrac{180}{60}=3$ (giờ)."
    },
    {
      "type": "input",
      "q": "$8$ người làm xong một việc trong $6$ ngày. $12$ người (cùng năng suất) làm xong trong bao nhiêu ngày?",
      "answer": "4",
      "hint": "$8\\cdot 6=12\\cdot x$.",
      "explain": "$x=\\dfrac{48}{12}=4$ (ngày)."
    },
    {
      "type": "input",
      "q": "Mua $17$ tập giấy loại I. Giá loại II chỉ bằng $85\\%$ giá loại I. Cùng số tiền đó mua được bao nhiêu tập loại II?",
      "answer": "20",
      "hint": "Số tập và giá tiền tỉ lệ nghịch: $17\\cdot 1 = x\\cdot 0{,}85$.",
      "explain": "$x=\\dfrac{17}{0{,}85}=20$ (tập)."
    },
    {
      "type": "input",
      "q": "Ba đội máy cày làm ba cánh đồng cùng diện tích, xong lần lượt sau $4$; $6$; $8$ ngày. Số máy đội 1 hơn đội 2 là $2$ máy. Đội 1 có bao nhiêu máy?",
      "answer": "6",
      "hint": "Số máy tỉ lệ nghịch với số ngày: $4x=6y=8z$, chia cho $24$.",
      "explain": "$\\dfrac{x}{6}=\\dfrac{y}{4}=\\dfrac{z}{3}=\\dfrac{x-y}{2}=1$ nên $x=6$, $y=4$, $z=3$."
    },
    {
      "type": "mcq",
      "q": "Trường hợp nào dưới đây là hai đại lượng tỉ lệ NGHỊCH?",
      "options": [
        "Số quyển vở mua và số tiền phải trả (giá không đổi)",
        "Cạnh hình vuông và chu vi của nó",
        "Khối lượng và thể tích của thanh đồng chất",
        "Vận tốc và thời gian đi hết một quãng đường cố định"
      ],
      "answer": 3,
      "hint": "Đại lượng này tăng thì đại lượng kia giảm.",
      "explain": "Quãng đường cố định: $v\\cdot t$ không đổi nên $v$ và $t$ tỉ lệ nghịch. Ba trường hợp còn lại là tỉ lệ thuận."
    }
  ]
};
