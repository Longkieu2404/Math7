// Bài b24 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b24",
  "goals": [
    "Phân biệt biểu thức số và biểu thức đại số",
    "Hiểu khái niệm biến",
    "Tính giá trị của biểu thức đại số"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🚗",
      "title": "Dùng chữ thay cho số",
      "html": "<p>Ô tô đi với vận tốc <b>50 km/h</b>. Sau $t$ giờ, quãng đường đi được là <b>$50t$</b> (km).</p>\n   <p>Thay $t=2$ ta được $100$ km. Chỉ một biểu thức mà tính được nhiều trường hợp – đó là sức mạnh của <b>Đại số</b>!</p>\n   <p>Chữ “đại” trong “đại số” nghĩa là <b>đại diện</b> (thay thế cho số), không phải “to lớn”.</p>"
    },
    {
      "type": "concept",
      "title": "Biểu thức số và biểu thức đại số",
      "html": "<ul><li><b>Biểu thức số</b>: chỉ chứa số, ví dụ $(3+5):8$.</li>\n   <li><b>Biểu thức đại số</b>: chứa số, chữ hoặc cả hai, ví dụ $50t$; $2(x+y)$.</li></ul>\n   <p>Các chữ trong biểu thức đại số gọi là các <b>biến số</b> (biến). Khi viết, ta thường <b>không viết dấu nhân</b> giữa số và chữ hoặc giữa các chữ: $2\\cdot x = 2x$; $a\\cdot b = ab$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Biểu thức nào sau đây là biểu thức số?",
        "options": [
          "$3\\cdot 5+2$",
          "$2x+1$",
          "$a\\cdot b$",
          "$\\dfrac{y-3}{2}$"
        ],
        "answer": 0,
        "hint": "Biểu thức số không chứa chữ.",
        "explain": "Chỉ $3\\cdot5+2$ không chứa chữ."
      }
    },
    {
      "type": "concept",
      "title": "Giá trị của biểu thức đại số",
      "html": "<div class=\"formula\">Muốn tính giá trị của biểu thức đại số tại các giá trị cho trước của biến: <b>thay giá trị đã cho vào biểu thức rồi thực hiện phép tính</b>.</div>\n   <div class=\"example\"><b>Ví dụ:</b> Bác Hoà mua $x$ kg cam (40 nghìn đồng/kg) và một túi rau 15 nghìn đồng. Số tiền phải trả: $40x+15$ (nghìn đồng).<br>\n   Khi $x=2{,}5$: $40\\cdot 2{,}5+15=115$ nghìn đồng.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính giá trị của biểu thức $40x+15$ tại $x=3$.",
        "answer": "135",
        "hint": "Thay $x=3$.",
        "explain": "$40\\cdot 3+15=135$."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hình chữ nhật có chiều rộng $x$ cm và chiều dài hơn chiều rộng $3$ cm có chu vi $2\\big(x+(x+3)\\big)=4x+6$. Tính chu vi khi $x=5$ cm.",
        "answer": "26",
        "hint": "Thay $x=5$ vào $4x+6$.",
        "explain": "$4\\cdot 5+6=26$ (cm)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Biểu thức số: chỉ có số. Biểu thức đại số: có chữ (biến).",
        "Không viết dấu nhân giữa số và chữ, giữa các chữ.",
        "Tính giá trị: thay giá trị của biến rồi tính."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Biểu thức đại số biểu thị “nửa tổng của $x$ và $y$” là:",
      "options": [
        "$\\dfrac{x+y}{2}$",
        "$x+\\dfrac{y}{2}$",
        "$\\dfrac{x}{2}+\\dfrac{y}{2}\\cdot 2$",
        "$2(x+y)$"
      ],
      "answer": 0,
      "hint": "Tổng trước, rồi lấy một nửa.",
      "explain": "Nửa của $x+y$ là $\\frac{x+y}{2}$."
    },
    {
      "type": "input",
      "q": "Tính giá trị của $3x-2$ tại $x=4$.",
      "answer": "10",
      "hint": "Thay $x=4$.",
      "explain": "$3\\cdot 4-2=10$."
    },
    {
      "type": "input",
      "q": "Tính giá trị của $2x^2-x$ tại $x=-3$.",
      "answer": "21",
      "hint": "$(-3)^2=9$.",
      "explain": "$2\\cdot 9-(-3)=18+3=21$."
    },
    {
      "type": "input",
      "q": "Tính giá trị của $ab+a^2$ tại $a=2,\\ b=-1$.",
      "answer": "2",
      "hint": "Thay $a=2$, $b=-1$.",
      "explain": "$2\\cdot(-1)+2^2=-2+4=2$."
    },
    {
      "type": "mcq",
      "q": "Diện tích hình thang có hai đáy $a, b$ và chiều cao $h$ được biểu thị bởi:",
      "options": [
        "$(a+b)h$",
        "$\\dfrac{(a+b)h}{2}$",
        "$\\dfrac{ab\\,h}{2}$",
        "$a+b+h$"
      ],
      "answer": 1,
      "hint": "Nhớ công thức: (đáy lớn + đáy bé) × chiều cao : 2.",
      "explain": "$S=\\frac{(a+b)h}{2}$."
    },
    {
      "type": "input",
      "q": "Bác Hoà mua $3{,}5$ kg cam (40 nghìn đồng/kg) và một túi rau $15$ nghìn đồng. Bác trả bao nhiêu nghìn đồng?",
      "answer": "155",
      "hint": "Dùng biểu thức $40x+15$.",
      "explain": "$40\\cdot3{,}5+15=140+15=155$."
    },
    {
      "type": "mcq",
      "q": "Trong biểu thức $5xy+2z$, các biến là:",
      "options": [
        "$5$ và $2$",
        "$x$ và $y$ thôi",
        "$x,\\ y,\\ z$",
        "$5xy$ và $2z$"
      ],
      "answer": 2,
      "hint": "Biến là chữ đại diện cho số.",
      "explain": "Các chữ $x, y, z$ là biến."
    },
    {
      "type": "input",
      "q": "Người đi ô tô $40$ km/h trong $x$ giờ, rồi đi xe đạp $15$ km/h trong $y$ giờ có quãng đường $40x+15y$. Tính khi $x=2{,}5$ và $y=0{,}5$.",
      "answer": "107.5",
      "hint": "Thay vào $40x+15y$.",
      "explain": "$40\\cdot2{,}5+15\\cdot0{,}5=100+7{,}5=107{,}5$ (km)."
    }
  ]
};
