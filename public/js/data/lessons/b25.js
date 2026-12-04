// Bài b25 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b25",
  "goals": [
    "Nhận biết đơn thức, đa thức một biến",
    "Thu gọn, sắp xếp đa thức; tìm bậc, hệ số cao nhất, hệ số tự do",
    "Tính giá trị và nhận biết nghiệm của đa thức"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏀",
      "title": "Ném vật lên cao",
      "html": "<p>Độ cao của một vật ném lên từ mặt đất sau $x$ giây là $H=-5x^2+15x$ (mét).</p>\n   <p>Sau bao lâu vật rơi lại mặt đất? Biểu thức $H$ là một <b>đa thức một biến</b>. Cuối bài ta sẽ giải bài toán này!</p>"
    },
    {
      "type": "concept",
      "title": "Đơn thức một biến",
      "html": "<div class=\"formula\">Đơn thức một biến là biểu thức có dạng $ax^n$ ($a$ là số, $n$ là số tự nhiên): tích của một số với một luỹ thừa của biến.</div>\n   <p>Ví dụ: $-0{,}5x$; $3x^2$; $7$. Số mũ của $x$ gọi là <b>bậc</b>.</p>\n   <ul><li>Cộng (trừ) hai đơn thức <b>cùng bậc</b>: cộng (trừ) hệ số, giữ nguyên $x^n$: $-3x^2+x^2=-2x^2$.</li>\n   <li>Nhân hai đơn thức: nhân hệ số, nhân luỹ thừa: $(0{,}5x)(6x^2)=3x^3$.</li></ul>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hệ số của đơn thức $(-3x^2)\\cdot(2x^3)$ sau khi nhân là bao nhiêu?",
        "answer": "-6",
        "hint": "Nhân hai hệ số: $-3\\cdot 2$.",
        "explain": "$(-3x^2)(2x^3)=-6x^5$, hệ số là $-6$."
      }
    },
    {
      "type": "concept",
      "title": "Đa thức một biến, thu gọn và sắp xếp",
      "html": "<div class=\"formula\">Đa thức một biến là <b>tổng của những đơn thức</b> cùng một biến. Mỗi đơn thức trong tổng là một <b>hạng tử</b>.</div>\n   <p><b>Thu gọn</b>: cộng các đơn thức cùng bậc. Ví dụ: $6x^3-5x^2-4x^3+7=2x^3-5x^2+7$.</p>\n   <p><b>Sắp xếp</b> theo luỹ thừa giảm dần của biến: $5x^2-2x+1-3x^4=-3x^4+5x^2-2x+1$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Thu gọn đa thức $x^2+3x-x^2+5$ ta được:",
        "options": [
          "$2x^2+3x+5$",
          "$3x+6$",
          "$x^2+8x$",
          "$3x+5$"
        ],
        "answer": 3,
        "hint": "$x^2-x^2=?$",
        "explain": "$x^2$ và $-x^2$ triệt tiêu nhau, còn $3x+5$."
      }
    },
    {
      "type": "concept",
      "title": "Bậc, hệ số cao nhất, hệ số tự do",
      "html": "<p>Trong đa thức thu gọn $P=-3x^4+5x^2-2x+1$:</p>\n   <ul><li><b>Bậc</b> của đa thức = bậc của hạng tử bậc cao nhất → bậc $4$.</li>\n   <li><b>Hệ số cao nhất</b> = hệ số của hạng tử bậc cao nhất → $-3$.</li>\n   <li><b>Hệ số tự do</b> = hệ số của hạng tử bậc $0$ → $1$.</li></ul>\n   <p>⚠️ Muốn tìm bậc của đa thức chưa thu gọn, phải thu gọn trước.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tìm bậc của đa thức $P=-x^4-2x^2+x^3+4x+5$.",
        "answer": "4",
        "hint": "Hạng tử có số mũ lớn nhất.",
        "explain": "Bậc cao nhất là $4$ (hạng tử $-x^4$)."
      }
    },
    {
      "type": "concept",
      "title": "Giá trị và nghiệm của đa thức",
      "html": "<p>Giá trị của $G(x)$ tại $x=a$ kí hiệu là $G(a)$. Với $G(x)=x^2-4$: $G(3)=3^2-4=5$.</p>\n   <div class=\"formula\">Nếu $F(a)=0$ thì $a$ gọi là một <b>nghiệm</b> của đa thức $F(x)$.</div>\n   <p>Ví dụ: $G(2)=0$ và $G(-2)=0$ nên $2$ và $-2$ là hai nghiệm của $x^2-4$. Một đa thức có thể không có nghiệm hoặc có nhiều nghiệm.</p>\n   <div class=\"example\"><b>Bài mở đầu:</b> $H=-5x^2+15x=0\\Rightarrow -5x(x-3)=0\\Rightarrow x=0$ hoặc $x=3$. Vật rơi lại mặt đất sau <b>3 giây</b>.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $F(-1)$ với $F(x)=2x^2-3x-2$.",
        "answer": "3",
        "hint": "Thay $x=-1$.",
        "explain": "$2\\cdot1-3\\cdot(-1)-2=2+3-2=3$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Đa thức một biến là tổng các đơn thức của cùng một biến.",
        "Bậc, hệ số cao nhất, hệ số tự do xác định trên đa thức đã thu gọn.",
        "$a$ là nghiệm của $F(x)$ nếu $F(a)=0$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tìm bậc của đa thức $7x^5-x^2+3$.",
      "answer": "5",
      "hint": "Số mũ lớn nhất của $x$.",
      "explain": "Bậc là $5$."
    },
    {
      "type": "input",
      "q": "Tìm hệ số tự do của đa thức $x^3-4x+9$.",
      "answer": "9",
      "hint": "Hạng tử không chứa $x$.",
      "explain": "Hệ số tự do là $9$."
    },
    {
      "type": "input",
      "q": "Cho $P(x)=2x^2-x+1$. Tính $P(2)$.",
      "answer": "7",
      "hint": "Thay $x=2$.",
      "explain": "$2\\cdot4-2+1=7$."
    },
    {
      "type": "mcq",
      "q": "Thu gọn $5x^3-2x^2+x^3+2x^2$ ta được:",
      "options": [
        "$6x^3$",
        "$6x^6$",
        "$4x^3$",
        "$6x^3+4x^2$"
      ],
      "answer": 0,
      "hint": "Cộng các đơn thức cùng bậc.",
      "explain": "$5x^3+x^3=6x^3$ và $-2x^2+2x^2=0$."
    },
    {
      "type": "mcq",
      "q": "Nghiệm của đa thức $2x-6$ là:",
      "options": [
        "$x=-3$",
        "$x=3$",
        "$x=6$",
        "$x=0$"
      ],
      "answer": 1,
      "hint": "Giải $2x-6=0$.",
      "explain": "$2x=6$ nên $x=3$."
    },
    {
      "type": "mcq",
      "q": "Trong ba số $1; -1; 2$, số nào là nghiệm của $Q(x)=x^2+x-2$?",
      "options": [
        "$-1$",
        "$2$",
        "$1$",
        "Không có số nào"
      ],
      "answer": 2,
      "hint": "Tính $Q(1), Q(-1), Q(2)$.",
      "explain": "$Q(1)=1+1-2=0$; $Q(-1)=-2$; $Q(2)=4$."
    },
    {
      "type": "input",
      "q": "Tìm hệ số cao nhất của đa thức $x^2-3x^4+2$.",
      "answer": "-3",
      "hint": "Sắp xếp theo luỹ thừa giảm dần trước.",
      "explain": "Sắp xếp: $-3x^4+x^2+2$, hệ số cao nhất $-3$."
    },
    {
      "type": "mcq",
      "q": "Đa thức $x^2+1$ có nghiệm không?",
      "options": [
        "Có, $x=1$",
        "Có, $x=-1$",
        "Có, $x=0$",
        "Không có nghiệm, vì $x^2+1\\ge 1>0$ với mọi $x$"
      ],
      "answer": 3,
      "hint": "$x^2\\ge 0$ với mọi $x$.",
      "explain": "$x^2\\ge0$ nên $x^2+1\\ge1$, không bao giờ bằng $0$."
    }
  ]
};
