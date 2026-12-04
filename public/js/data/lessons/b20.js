// Bài b20 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b20",
  "goals": [
    "Nhận biết tỉ lệ thức",
    "Biết tính chất của tỉ lệ thức (tích chéo)",
    "Tìm số hạng chưa biết trong tỉ lệ thức"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🚩",
      "title": "Lá cờ nào cũng cùng “dáng”",
      "html": "<p>Lá quốc kì trên cột cờ Lũng Cú rộng <b>6 m</b>, dài <b>9 m</b>. Lá cờ nhỏ ở nhà bạn Linh rộng <b>0,8 m</b>, dài <b>1,2 m</b>.</p>\n   <p>Tỉ số rộng : dài của cờ lớn là $\\dfrac{6}{9}=\\dfrac{2}{3}$. Của cờ nhỏ là $\\dfrac{0{,}8}{1{,}2}=\\dfrac{2}{3}$.</p>\n   <p>Hai tỉ số <b>bằng nhau</b> – đó là bí mật khiến cờ lớn hay nhỏ đều có cùng hình dạng!</p>"
    },
    {
      "type": "concept",
      "title": "Tỉ lệ thức là gì?",
      "html": "<div class=\"formula\">Đẳng thức của hai tỉ số $\\dfrac{a}{b}=\\dfrac{c}{d}$ gọi là một <b>tỉ lệ thức</b> ($b,d\\neq 0$).</div>\n   <p>Còn được viết là $a:b=c:d$. Trong đó $a, d$ là các <b>ngoại tỉ</b>, còn $b, c$ là các <b>trung tỉ</b>.</p>\n   <div class=\"example\"><b>Ví dụ:</b> $10:15=\\dfrac{2}{3}$ và $\\dfrac{4}{6}=\\dfrac{2}{3}$ nên $\\dfrac{10}{15}=\\dfrac{4}{6}$ là một tỉ lệ thức.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tỉ số nào sau đây lập thành một tỉ lệ thức?",
        "options": [
          "$\\dfrac{3}{4}=\\dfrac{9}{12}$",
          "$\\dfrac{3}{4}=\\dfrac{9}{16}$",
          "$\\dfrac{3}{4}=\\dfrac{12}{9}$",
          "$\\dfrac{3}{4}=\\dfrac{4}{3}$"
        ],
        "answer": 0,
        "hint": "Rút gọn tỉ số $\\frac{9}{12}$ rồi so sánh với $\\frac34$.",
        "explain": "$\\frac{9}{12}=\\frac{3}{4}$ nên hai tỉ số bằng nhau."
      }
    },
    {
      "type": "concept",
      "title": "Tính chất 1: tích chéo",
      "html": "<div class=\"formula\">Nếu $\\dfrac{a}{b}=\\dfrac{c}{d}$ thì $a\\cdot d=b\\cdot c$ (tích hai ngoại tỉ bằng tích hai trung tỉ).</div>\n   <p>Ví dụ: $\\dfrac{6}{9}=\\dfrac{0{,}8}{1{,}2}$ có $6\\cdot 1{,}2 = 7{,}2$ và $9\\cdot 0{,}8 = 7{,}2$. ✓</p>"
    },
    {
      "type": "concept",
      "title": "Tính chất 2: lập các tỉ lệ thức từ tích chéo",
      "html": "<div class=\"formula\">Nếu $ad=bc$ (với $a,b,c,d\\neq 0$) thì lập được 4 tỉ lệ thức:<br>\n   $\\dfrac{a}{b}=\\dfrac{c}{d}$, &nbsp; $\\dfrac{a}{c}=\\dfrac{b}{d}$, &nbsp; $\\dfrac{d}{b}=\\dfrac{c}{a}$, &nbsp; $\\dfrac{d}{c}=\\dfrac{b}{a}$</div>\n   <div class=\"example\"><b>Ví dụ:</b> Từ $2\\cdot 45=6\\cdot 15$ (cùng bằng 90) ta có $\\dfrac{2}{6}=\\dfrac{15}{45}$, $\\dfrac{2}{15}=\\dfrac{6}{45}$, $\\dfrac{45}{6}=\\dfrac{15}{2}$, $\\dfrac{45}{15}=\\dfrac{6}{2}$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tìm $x$ trong tỉ lệ thức: $\\dfrac{x}{6}=\\dfrac{10}{15}$",
        "answer": "4",
        "hint": "Tích chéo: $15x = 6\\cdot 10$.",
        "explain": "$x=\\dfrac{6\\cdot 10}{15}=4$."
      }
    },
    {
      "type": "concept",
      "title": "Tìm số hạng chưa biết",
      "html": "<div class=\"formula\">Từ $\\dfrac{x}{b}=\\dfrac{c}{d}$ suy ra $x=\\dfrac{b\\cdot c}{d}$.</div>\n   <div class=\"example\"><b>Ví dụ (làm cờ):</b> Cờ tỉ lệ rộng : dài $=2:3$, rộng $14$ cm. Gọi dài là $x$: $\\dfrac{14}{x}=\\dfrac{2}{3}$ nên $x=\\dfrac{14\\cdot 3}{2}=21$ cm.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một lá cờ có tỉ lệ rộng : dài $=2:3$. Nếu chiều rộng là $12$ cm thì chiều dài là bao nhiêu cm?",
        "answer": "18",
        "hint": "Lập tỉ lệ thức $\\frac{12}{x}=\\frac{2}{3}$.",
        "explain": "$x=\\dfrac{12\\cdot 3}{2}=18$ (cm)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Tỉ lệ thức là đẳng thức của hai tỉ số: $\\frac{a}{b}=\\frac{c}{d}$.",
        "Tính chất: $\\frac{a}{b}=\\frac{c}{d}\\Rightarrow ad=bc$ (tích chéo bằng nhau).",
        "Từ $ad=bc$ lập được 4 tỉ lệ thức bằng cách đổi chỗ ngoại tỉ hoặc trung tỉ.",
        "Tìm số hạng chưa biết: nhân chéo rồi chia."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Tỉ số nào lập với tỉ số $2:5$ thành một tỉ lệ thức?",
      "options": [
        "$4:10$",
        "$4:5$",
        "$6:10$",
        "$2:10$"
      ],
      "answer": 0,
      "hint": "Hai tỉ số phải bằng nhau.",
      "explain": "$4:10=\\frac{4}{10}=\\frac{2}{5}$."
    },
    {
      "type": "input",
      "q": "Tìm $x$: $x:3=10:6$",
      "answer": "5",
      "hint": "$x = \\frac{3\\cdot 10}{6}$.",
      "explain": "$x=\\dfrac{3\\cdot 10}{6}=5$."
    },
    {
      "type": "input",
      "q": "Tìm $x$: $\\dfrac{21}{x}=\\dfrac{7}{4}$",
      "answer": "12",
      "hint": "Tích chéo: $7x = 21\\cdot 4$.",
      "explain": "$x=\\dfrac{21\\cdot 4}{7}=12$."
    },
    {
      "type": "mcq",
      "q": "Từ đẳng thức $3\\cdot 8=4\\cdot 6$, tỉ lệ thức nào dưới đây KHÔNG đúng?",
      "options": [
        "$\\dfrac{3}{4}=\\dfrac{6}{8}$",
        "$\\dfrac{3}{8}=\\dfrac{4}{6}$",
        "$\\dfrac{3}{6}=\\dfrac{4}{8}$",
        "$\\dfrac{8}{4}=\\dfrac{6}{3}$"
      ],
      "answer": 1,
      "hint": "Thử nhân chéo từng tỉ lệ thức xem có ra $24$ ở cả hai bên không.",
      "explain": "$\\frac38=\\frac46$ cho $3\\cdot 6=18\\ne 8\\cdot 4=32$."
    },
    {
      "type": "input",
      "q": "Để pha nước muối sinh lí, cứ $3$ lít nước tinh khiết thì pha với $27$ g muối. Nếu có $45$ g muối thì cần bao nhiêu lít nước?",
      "answer": "5",
      "hint": "Lập $\\frac{3}{27}=\\frac{x}{45}$.",
      "explain": "$x=\\dfrac{3\\cdot 45}{27}=5$ (lít)."
    },
    {
      "type": "input",
      "q": "Viết tỉ số $0{,}6:1{,}5$ dưới dạng phân số tối giản (nhập a/b).",
      "answer": "2/5",
      "hint": "Nhân cả hai số với 10 để bỏ dấu phẩy.",
      "explain": "$\\dfrac{0{,}6}{1{,}5}=\\dfrac{6}{15}=\\dfrac{2}{5}$.",
      "reduced": true
    },
    {
      "type": "mcq",
      "q": "Từ đẳng thức $2\\cdot 15=5\\cdot 6$ suy ra tỉ lệ thức nào?",
      "options": [
        "$\\dfrac{2}{5}=\\dfrac{15}{6}$",
        "$\\dfrac{2}{6}=\\dfrac{15}{5}$",
        "$\\dfrac{2}{5}=\\dfrac{6}{15}$",
        "$\\dfrac{5}{2}=\\dfrac{6}{15}$"
      ],
      "answer": 2,
      "hint": "Ngoại tỉ 2 và 15 đứng ở đâu? Trung tỉ là 5 và 6.",
      "explain": "$\\frac{2}{5}=\\frac{6}{15}$ vì $2\\cdot 15=5\\cdot 6$."
    },
    {
      "type": "input",
      "q": "Sân vận động Mỹ Đình dài $105$ m, rộng $68$ m. Nam vẽ mô phỏng với chiều dài $21$ cm. Chiều rộng cần vẽ bao nhiêu cm để đúng tỉ lệ?",
      "answer": "13.6",
      "hint": "$\\frac{105}{68}=\\frac{21}{x}$.",
      "explain": "$x=\\dfrac{68\\cdot 21}{105}=13{,}6$ (cm)."
    }
  ]
};
