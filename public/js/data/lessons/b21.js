// Bài b21 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b21",
  "goals": [
    "Biết tính chất của dãy tỉ số bằng nhau",
    "Giải bài toán chia một số theo tỉ lệ cho trước"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏫",
      "title": "Ba nhà từ thiện",
      "html": "<p>Cần <b>450 triệu</b> đồng để xây phòng học. Ba nhà từ thiện góp tiền theo tỉ lệ $3:5:7$.</p>\n   <p>Mỗi nhà góp bao nhiêu? Bài học này cho ta công cụ giải bài toán đó!</p>"
    },
    {
      "type": "concept",
      "title": "Tính chất của dãy hai tỉ số bằng nhau",
      "html": "<div class=\"formula\">Từ $\\dfrac{a}{b}=\\dfrac{c}{d}$ suy ra $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{a+c}{b+d}=\\dfrac{a-c}{b-d}$ (các tỉ số đều có nghĩa).</div>\n   <p>Ví dụ: $\\dfrac{2}{3}=\\dfrac{6}{9}$ và $\\dfrac{2+6}{3+9}=\\dfrac{8}{12}=\\dfrac{2}{3}$ ✓.</p>"
    },
    {
      "type": "concept",
      "title": "Ví dụ: tìm hai số",
      "html": "<div class=\"example\">Tìm $x, y$ biết $\\dfrac{x}{5}=\\dfrac{y}{11}$ và $x+y=32$.<br>\n   Ta có $\\dfrac{x}{5}=\\dfrac{y}{11}=\\dfrac{x+y}{5+11}=\\dfrac{32}{16}=2$.<br>\n   Suy ra $x=2\\cdot 5=10$ và $y=2\\cdot 11=22$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Biết $\\dfrac{x}{3}=\\dfrac{y}{4}$ và $x+y=21$. Tìm $x$.",
        "answer": "9",
        "hint": "Tính $\\frac{x+y}{3+4}$ trước.",
        "explain": "$\\dfrac{x}{3}=\\dfrac{y}{4}=\\dfrac{21}{7}=3$ nên $x=9$, $y=12$."
      }
    },
    {
      "type": "concept",
      "title": "Mở rộng cho dãy nhiều tỉ số",
      "html": "<div class=\"formula\">$\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=\\dfrac{a+c+e}{b+d+f}$</div>\n   <p>Nếu $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}$ ta còn nói $a,c,e$ tỉ lệ với $b,d,f$ và viết $a:c:e=b:d:f$.</p>\n   <div class=\"example\"><b>Bài toán mở đầu:</b> $x+y+z=450$ và $\\dfrac{x}{3}=\\dfrac{y}{5}=\\dfrac{z}{7}=\\dfrac{450}{15}=30$.<br>\n   Suy ra $x=90,\\ y=150,\\ z=210$ (triệu đồng).</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Ba nhà đầu tư góp vốn theo tỉ lệ $2:3:4$. Lợi nhuận $72$ triệu đồng chia theo tỉ lệ góp vốn. Nhà góp nhiều nhất nhận bao nhiêu triệu đồng?",
        "answer": "32",
        "hint": "Mỗi phần bằng $72:(2+3+4)$.",
        "explain": "$\\dfrac{72}{9}=8$ nên ba nhà nhận $16;\\ 24;\\ 32$ (triệu đồng)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$\\frac{a}{b}=\\frac{c}{d}=\\frac{a+c}{b+d}=\\frac{a-c}{b-d}$.",
        "Mở rộng: $\\frac{a}{b}=\\frac{c}{d}=\\frac{e}{f}=\\frac{a+c+e}{b+d+f}$.",
        "Chia số $S$ theo tỉ lệ $a:b:c$: mỗi phần bằng $\\frac{S}{a+b+c}$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Biết $\\dfrac{x}{2}=\\dfrac{y}{5}$ và $x+y=14$. Tìm $x$.",
      "answer": "4",
      "hint": "$\\frac{x+y}{2+5}=\\frac{14}{7}$.",
      "explain": "$\\dfrac{x}{2}=\\dfrac{y}{5}=2$ nên $x=4$, $y=10$."
    },
    {
      "type": "input",
      "q": "Biết $\\dfrac{x}{3}=\\dfrac{y}{7}$ và $y-x=20$. Tìm $y$.",
      "answer": "35",
      "hint": "Dùng tính chất với hiệu: $\\frac{y-x}{7-3}$.",
      "explain": "$\\dfrac{y-x}{7-3}=\\dfrac{20}{4}=5$ nên $y=35$, $x=15$."
    },
    {
      "type": "input",
      "q": "Biết $\\dfrac{x}{y}=\\dfrac{3}{4}$ và $x+y=28$. Tìm $x$.",
      "answer": "12",
      "hint": "Viết lại $\\frac{x}{3}=\\frac{y}{4}$.",
      "explain": "$\\dfrac{x}{3}=\\dfrac{y}{4}=\\dfrac{28}{7}=4$ nên $x=12$."
    },
    {
      "type": "input",
      "q": "Ba lớp 7A, 7B, 7C trồng $120$ cây theo tỉ lệ $7:8:9$. Lớp 7B trồng bao nhiêu cây?",
      "answer": "40",
      "hint": "$120:(7+8+9)=5$.",
      "explain": "Mỗi phần là $5$ cây nên 7A: $35$, 7B: $40$, 7C: $45$."
    },
    {
      "type": "mcq",
      "q": "Cho $\\dfrac{x}{2}=\\dfrac{y}{3}=\\dfrac{z}{4}$. Đẳng thức nào đúng?",
      "options": [
        "$\\dfrac{x}{2}=\\dfrac{x+y+z}{24}$",
        "$\\dfrac{y}{3}=\\dfrac{x+y+z}{6}$",
        "$\\dfrac{z}{4}=\\dfrac{x+y+z}{8}$",
        "$\\dfrac{x}{2}=\\dfrac{x+y+z}{9}$"
      ],
      "answer": 3,
      "hint": "Cộng ba mẫu: $2+3+4=?$",
      "explain": "Tổng các mẫu là $9$ nên $\\frac{x}{2}=\\frac{x+y+z}{9}$."
    },
    {
      "type": "input",
      "q": "Tam giác có chu vi $48$ cm, độ dài ba cạnh tỉ lệ với $3;4;5$. Cạnh lớn nhất dài bao nhiêu cm?",
      "answer": "20",
      "hint": "$48:(3+4+5)$.",
      "explain": "Mỗi phần $4$ cm nên ba cạnh là $12;16;20$ cm."
    },
    {
      "type": "input",
      "q": "Biết $\\dfrac{x}{5}=\\dfrac{y}{3}$ và $x-y=10$. Tìm $x$.",
      "answer": "25",
      "hint": "$\\frac{x-y}{5-3}$.",
      "explain": "$\\dfrac{x-y}{5-3}=5$ nên $x=25$, $y=15$."
    },
    {
      "type": "input",
      "q": "Tuổi mẹ và tuổi con tỉ lệ với $7$ và $2$; mẹ hơn con $25$ tuổi. Con bao nhiêu tuổi?",
      "answer": "10",
      "hint": "$\\frac{\\text{mẹ}}{7}=\\frac{\\text{con}}{2}=\\frac{25}{7-2}$.",
      "explain": "Mỗi phần $5$ tuổi nên con $10$ tuổi, mẹ $35$ tuổi."
    }
  ]
};
