// Bài b3 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b3",
  "goals": [
    "Hiểu luỹ thừa với số mũ tự nhiên của một số hữu tỉ",
    "Tính tích, thương hai luỹ thừa cùng cơ số",
    "Tính luỹ thừa của luỹ thừa, của một tích, của một thương"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🌍",
      "title": "Bao nhiêu nước trên Trái Đất?",
      "html": "<p>Nếu gom hết nước trên Trái Đất vào một bể hình lập phương thì cạnh bể khoảng <b>1111,34 km</b>. Thể tích nước là $1111{,}34\\times1111{,}34\\times1111{,}34$ (km³).</p>\n   <p>Viết tích của nhiều thừa số bằng nhau rất dài. Người ta viết gọn bằng <b>luỹ thừa</b>: $1111{,}34^3$.</p>"
    },
    {
      "type": "concept",
      "title": "Luỹ thừa với số mũ tự nhiên",
      "html": "<div class=\"formula\">Luỹ thừa bậc $n$ của $x$: $\\;x^n=\\underbrace{x\\cdot x\\cdots x}_{n\\text{ thừa số}}$ ($x$ là số hữu tỉ, $n$ là số tự nhiên $n>1$).</div>\n   <p>$x$ gọi là <b>cơ số</b>, $n$ gọi là <b>số mũ</b>. Quy ước: $x^1=x$ và $x^0=1$ (với $x\\ne0$).</p>\n   <div class=\"example\">$(-3)^3=(-3)(-3)(-3)=-27$ &nbsp;&nbsp; $\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{2}{3}\\cdot\\dfrac{2}{3}=\\dfrac{4}{9}$</div>"
    },
    {
      "type": "widget",
      "widget": "power",
      "title": "Khai triển luỹ thừa",
      "html": "<p>Chọn cơ số và kéo số mũ. Chú ý dấu của kết quả khi cơ số âm.</p>",
      "props": {
        "mode": "power"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $(-2)^4$.",
        "answer": "16",
        "hint": "Nhân bốn thừa số $-2$. Số âm, số mũ chẵn.",
        "explain": "$(-2)^4=(-2)(-2)(-2)(-2)=16$."
      }
    },
    {
      "type": "concept",
      "title": "Luỹ thừa của một tích, một thương",
      "html": "<div class=\"formula\">$(x\\cdot y)^n=x^n\\cdot y^n$ &nbsp;&nbsp;&nbsp; $\\left(\\dfrac{x}{y}\\right)^n=\\dfrac{x^n}{y^n}$ ($y\\ne0$)</div>\n   <p>Ví dụ: $(2\\cdot3)^2=36=2^2\\cdot3^2=4\\cdot9$ ✓. Và $\\left(\\dfrac{-14}{2}\\right)^2=49=\\dfrac{196}{4}$ ✓.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $\\left(\\dfrac{2}{3}\\right)^3$ (nhập dạng a/b).",
        "answer": "8/27",
        "hint": "Luỹ thừa cả tử và mẫu.",
        "explain": "$\\dfrac{2^3}{3^3}=\\dfrac{8}{27}$.",
        "reduced": true
      }
    },
    {
      "type": "concept",
      "title": "Nhân và chia hai luỹ thừa cùng cơ số",
      "html": "<div class=\"formula\">$x^m\\cdot x^n=x^{m+n}$ &nbsp;&nbsp;&nbsp; $x^m:x^n=x^{m-n}$ ($x\\ne0$, $m\\ge n$)</div>\n   <p>Nhân: <b>giữ nguyên cơ số, cộng số mũ</b>. Chia: <b>giữ nguyên cơ số, trừ số mũ</b>.</p>"
    },
    {
      "type": "widget",
      "widget": "power",
      "title": "Kiểm tra các quy tắc",
      "html": "<p>Chọn cơ số, kéo $m$ và $n$: kết quả hai cách tính luôn bằng nhau.</p>",
      "props": {
        "mode": "rules"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Viết $3^4\\cdot3^2$ dưới dạng $3^k$. Tìm $k$.",
        "answer": "6",
        "hint": "Cộng hai số mũ.",
        "explain": "$3^4\\cdot3^2=3^{4+2}=3^6$."
      }
    },
    {
      "type": "concept",
      "title": "Luỹ thừa của luỹ thừa",
      "html": "<div class=\"formula\">$(x^m)^n=x^{m\\cdot n}$ &nbsp; (giữ nguyên cơ số, <b>nhân</b> hai số mũ).</div>\n   <p>Ví dụ: $(2^3)^2=2^3\\cdot2^3=2^6=64$.</p>\n   <p><b>Mở rộng:</b> với $n$ nguyên dương, $x^{-n}=\\dfrac{1}{x^n}$. Ví dụ $10^{-3}=\\dfrac{1}{1000}=0{,}001$, dùng để viết các số rất nhỏ (1 micromét $=10^{-6}$ m).</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Viết $(2^3)^2$ dưới dạng $2^k$. Tìm $k$.",
        "answer": "6",
        "hint": "Nhân hai số mũ.",
        "explain": "$(2^3)^2=2^{3\\cdot2}=2^6$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$x^n=x\\cdot x\\cdots x$ ($n$ thừa số); $x^1=x$; $x^0=1$.",
        "$x^m\\cdot x^n=x^{m+n}$; $x^m:x^n=x^{m-n}$.",
        "$(x^m)^n=x^{mn}$; $(xy)^n=x^ny^n$; $(\\frac{x}{y})^n=\\frac{x^n}{y^n}$.",
        "$x^{-n}=\\frac{1}{x^n}$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tính $(-3)^3$.",
      "answer": "-27",
      "hint": "Số âm, số mũ lẻ → kết quả âm.",
      "explain": "$(-3)^3=-27$."
    },
    {
      "type": "input",
      "q": "Tính $\\left(\\dfrac{2}{3}\\right)^3$ (nhập dạng a/b).",
      "answer": "8/27",
      "hint": "Luỹ thừa cả tử và mẫu.",
      "explain": "$\\dfrac{8}{27}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Tính $2^5\\cdot2^3$.",
      "answer": "256",
      "hint": "$2^5\\cdot2^3=2^8$.",
      "explain": "$2^{5+3}=2^8=256$."
    },
    {
      "type": "input",
      "q": "Tính $3^4:3^2$.",
      "answer": "9",
      "hint": "Trừ hai số mũ.",
      "explain": "$3^{4-2}=3^2=9$."
    },
    {
      "type": "input",
      "q": "Tính $(2^3)^2$.",
      "answer": "64",
      "hint": "Nhân hai số mũ.",
      "explain": "$2^6=64$."
    },
    {
      "type": "mcq",
      "q": "Viết $125$ dưới dạng luỹ thừa của $5$:",
      "options": [
        "$5^3$",
        "$5^2$",
        "$5^4$",
        "$3^5$"
      ],
      "answer": 0,
      "hint": "$5\\cdot5\\cdot5=?$",
      "explain": "$5^3=125$."
    },
    {
      "type": "input",
      "q": "Tính $(0{,}5)^3\\cdot2^3$.",
      "answer": "1",
      "hint": "Dùng $(x\\cdot y)^n=x^n\\cdot y^n$.",
      "explain": "$(0{,}5\\cdot2)^3=1^3=1$."
    },
    {
      "type": "input",
      "q": "Một năm ánh sáng khoảng $9\\,460\\,000\\,000\\,000$ km $=9{,}46\\cdot10^k$ km. Tìm $k$.",
      "answer": "12",
      "hint": "Đếm số chữ số 0 và vị trí dấu phẩy.",
      "explain": "$9{,}46\\cdot10^{12}=9\\,460\\,000\\,000\\,000$."
    }
  ]
};
