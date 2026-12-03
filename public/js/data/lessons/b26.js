// Bài b26 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b26",
  "goals": [
    "Cộng hai đa thức một biến",
    "Trừ hai đa thức một biến",
    "Biết tính chất của phép cộng đa thức"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🧮",
      "title": "Cộng trừ như với số",
      "html": "<p>Ta đã cộng, trừ số. Với <b>đa thức</b> cũng vậy: kết quả của phép cộng, trừ hai đa thức vẫn là một đa thức!</p>"
    },
    {
      "type": "concept",
      "title": "Cộng hai đa thức",
      "html": "<p>Cho $P=x^4+3x^3-5x^2+7x$ và $Q=-x^3+4x^2-2x+1$.</p>\n   <p><b>Cách 1:</b> bỏ dấu ngoặc rồi nhóm các hạng tử cùng bậc:</p>\n   <div class=\"example\">$P+Q=x^4+(3x^3-x^3)+(-5x^2+4x^2)+(7x-2x)+1=x^4+2x^3-x^2+5x+1$</div>\n   <p><b>Cách 2:</b> đặt tính cột, các hạng tử cùng bậc thẳng cột (đa thức khuyết bậc nào thì để trống).</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tìm hệ số của $x$ trong tổng $(x^2-3x+2)+(4x^3-x^2+x-1)$.",
        "answer": "-2",
        "hint": "Gộp các hạng tử bậc 1: $-3x+x$.",
        "explain": "Tổng $=4x^3-2x+1$, hệ số của $x$ là $-2$."
      }
    },
    {
      "type": "concept",
      "title": "Trừ hai đa thức",
      "html": "<div class=\"formula\">$P-Q=P+(-Q)$: bỏ ngoặc có dấu “−” đằng trước thì <b>đổi dấu mọi hạng tử</b> trong ngoặc.</div>\n   <div class=\"example\">$P-Q=x^4+3x^3-5x^2+7x+x^3-4x^2+2x-1=x^4+4x^3-9x^2+9x-1$</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Với $P=x^4+3x^3-5x^2+7x$ và $Q=-x^3+4x^2-2x+1$, hệ số của $x^2$ trong $P-Q$ là bao nhiêu?",
        "answer": "-9",
        "hint": "$-5x^2-4x^2$.",
        "explain": "$-5-4=-9$."
      }
    },
    {
      "type": "concept",
      "title": "Tính chất phép cộng đa thức",
      "html": "<ul><li>Giao hoán: $A+B=B+A$.</li><li>Kết hợp: $(A+B)+C=A+(B+C)$.</li><li>Cộng với đa thức không: $A+0=A$.</li></ul>\n   <p>Chú ý: nếu $Q+R=P$ thì $R=P-Q$.</p>\n   <div class=\"example\"><b>Tìm nghiệm:</b> $F=x^3-x^2-3x-5$, $G=3x^2-2x-1$ có $F+G=x^3+2x^2-5x-6$. Tại $x=-1$: $-1+2+5-6=0$ nên $-1$ là nghiệm.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Cho $H(x)=x^3+2x^2-5x-6$. Tính $H(2)$.",
        "answer": "0",
        "hint": "Thay $x=2$.",
        "explain": "$8+8-10-6=0$, vậy $2$ là một nghiệm của $H(x)$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Cộng/trừ đa thức: bỏ ngoặc, nhóm hạng tử cùng bậc, rồi tính.",
        "Trừ một đa thức = cộng với đa thức đối (đổi dấu mọi hạng tử).",
        "Phép cộng đa thức có tính chất giao hoán, kết hợp."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tìm hệ số của $x$ trong $(2x^2+3x)+(x^2-5x)$.",
      "answer": "-2",
      "hint": "Gộp $3x-5x$.",
      "explain": "Tổng là $3x^2-2x$."
    },
    {
      "type": "input",
      "q": "Tìm hệ số tự do của $(x^2-3x+2)-(x^2-x+5)$.",
      "answer": "-3",
      "hint": "$2-5$.",
      "explain": "Hiệu là $-2x-3$."
    },
    {
      "type": "input",
      "q": "Cho $A=3x^2-2x+1$ và $B=x^2+4x-3$. Tính giá trị của $A+B$ tại $x=1$.",
      "answer": "4",
      "hint": "Tìm $A+B=4x^2+2x-2$ trước.",
      "explain": "$A+B=4x^2+2x-2$, tại $x=1$: $4+2-2=4$."
    },
    {
      "type": "mcq",
      "q": "Kết quả của $(x^3+x)-(x^3-x)$ là:",
      "options": [
        "$2x$",
        "$0$",
        "$2x^3$",
        "$2x^3+2x$"
      ],
      "answer": 0,
      "hint": "Đổi dấu trong ngoặc thứ hai.",
      "explain": "$x^3+x-x^3+x=2x$."
    },
    {
      "type": "input",
      "q": "Nam mua $x$ cuốn sách khoa học ($21\\,500$ đ), $x+8$ cuốn sách tham khảo ($12\\,500$ đ), $x+5$ cuốn truyện tranh ($15\\,000$ đ). Tổng tiền là $49\\,000x+175\\,000$ (đồng). Tính khi $x=2$.",
      "answer": "273000",
      "hint": "Thay $x=2$.",
      "explain": "$49\\,000\\cdot2+175\\,000=273\\,000$ (đồng)."
    },
    {
      "type": "mcq",
      "q": "Phép cộng đa thức có tính chất nào?",
      "options": [
        "Chỉ giao hoán",
        "Giao hoán và kết hợp",
        "Chỉ kết hợp",
        "Không có tính chất nào"
      ],
      "answer": 1,
      "hint": "Giống phép cộng số.",
      "explain": "Phép cộng đa thức có tính chất giao hoán và kết hợp."
    },
    {
      "type": "input",
      "q": "Bậc của tổng $(x^3+2x)+(-x^3+x^2)$ là bao nhiêu?",
      "answer": "2",
      "hint": "Tổng $=x^2+2x$.",
      "explain": "$x^3$ triệt tiêu, còn $x^2+2x$ có bậc $2$."
    },
    {
      "type": "input",
      "q": "Cho $A=x^4+x^3-2x-2$ và $A+B=x^3+3x+1$. Hệ số của $x^4$ trong $B$ là bao nhiêu?",
      "answer": "-1",
      "hint": "$B=(A+B)-A$.",
      "explain": "$B=-x^4+5x+3$, hệ số $x^4$ là $-1$."
    }
  ]
};
