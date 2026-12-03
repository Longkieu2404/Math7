// Bài b28 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b28",
  "goals": [
    "Chia đơn thức cho đơn thức",
    "Chia đa thức cho đơn thức",
    "Chia đa thức cho đa thức (đặt tính), phép chia có dư"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "➗",
      "title": "Tìm đa thức P sao cho A = B·P",
      "html": "<p>Với số, ta có thể lấy $A:B$. Với <b>đa thức</b> thì sao? Trước hết ta làm quen từ những đơn thức đơn giản nhất.</p>"
    },
    {
      "type": "concept",
      "title": "Chia đơn thức cho đơn thức",
      "html": "<div class=\"formula\">Với $m\\ge n$: $\\;ax^m : bx^n=\\dfrac{a}{b}x^{m-n}$ ($b\\ne0$).</div>\n   <div class=\"example\">$6x^4:(-2x^3)$: chia hệ số $6:(-2)=-3$; chia luỹ thừa $x^4:x^3=x$. Kết quả: $-3x$.</div>\n   <p>Khi $m<n$ thì phép chia không cho kết quả là đa thức (đơn thức này không chia hết cho đơn thức kia).</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $12x^5:(-4x^2)$. Hệ số của kết quả là bao nhiêu?",
        "answer": "-3",
        "hint": "$12:(-4)$.",
        "explain": "$12x^5:(-4x^2)=-3x^3$."
      }
    },
    {
      "type": "concept",
      "title": "Chia đa thức cho đơn thức",
      "html": "<div class=\"formula\">Chia <b>từng hạng tử</b> của đa thức cho đơn thức rồi cộng các kết quả.</div>\n   <div class=\"example\">$(6x^3-9x^2+3x):3x=2x^2-3x+1$</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $(10x^3-5x^2):5x^2$ rồi tìm giá trị của kết quả tại $x=3$.",
        "answer": "5",
        "hint": "$10x^3:5x^2=2x$ và $-5x^2:5x^2=-1$.",
        "explain": "Kết quả $=2x-1$; tại $x=3$: $6-1=5$."
      }
    },
    {
      "type": "concept",
      "title": "Chia đa thức cho đa thức (đặt tính chia)",
      "html": "<p>Các bước: ① chia hạng tử bậc cao nhất của số bị chia cho hạng tử bậc cao nhất của số chia → được hạng tử thương; ② nhân hạng tử đó với số chia rồi trừ đi; ③ lặp lại với “dư” vừa được cho đến khi dư bằng $0$ hoặc có bậc nhỏ hơn bậc số chia.</p>\n   <div class=\"example\"><b>Ví dụ:</b> $(2x^4-13x^3+15x^2+11x-3):(x^2-4x-3)=2x^2-5x+1$ (dư $0$).<br>\n   Kiểm tra: $(x^2-4x-3)(2x^2-5x+1)=2x^4-13x^3+15x^2+11x-3$ ✓.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $(x^2+5x+6):(x+2)=x+3$. Hệ số tự do của thương là bao nhiêu?",
        "answer": "3",
        "hint": "Kiểm tra $(x+2)(x+3)$.",
        "explain": "$(x+2)(x+3)=x^2+5x+6$ nên thương là $x+3$."
      }
    },
    {
      "type": "concept",
      "title": "Phép chia có dư",
      "html": "<div class=\"formula\">Nếu $A:B$ có thương $Q$ và dư $R$ thì $A=B\\cdot Q+R$, trong đó $R=0$ hoặc bậc của $R$ <b>nhỏ hơn</b> bậc của $B$.</div>\n   <div class=\"example\">$(5x^3-3x^2-x+7):(x^2+1)$ có thương $5x-3$ và dư $-6x+10$.<br>\n   Kiểm tra: $(x^2+1)(5x-3)+(-6x+10)=5x^3-3x^2+5x-3-6x+10$ ✓.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Chia $(x^2+3x+5)$ cho $(x+1)$ được thương $x+2$. Dư là bao nhiêu?",
        "answer": "3",
        "hint": "Dư $=A-B\\cdot Q$.",
        "explain": "$(x+1)(x+2)=x^2+3x+2$ nên dư là $5-2=3$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$ax^m:bx^n=\\frac{a}{b}x^{m-n}$ khi $m\\ge n$.",
        "Chia đa thức cho đơn thức: chia từng hạng tử.",
        "Chia đa thức cho đa thức: đặt tính chia theo từng bước.",
        "Phép chia có dư: $A=B\\cdot Q+R$, bậc $R<$ bậc $B$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tính $15x^4:(-5x^2)$. Hệ số của kết quả là bao nhiêu?",
      "answer": "-3",
      "hint": "$15:(-5)$.",
      "explain": "$15x^4:(-5x^2)=-3x^2$."
    },
    {
      "type": "input",
      "q": "Tính $(4x^3+2x^2):2x$ rồi tìm giá trị của kết quả tại $x=2$.",
      "answer": "10",
      "hint": "Kết quả $=2x^2+x$.",
      "explain": "$2\\cdot4+2=10$."
    },
    {
      "type": "input",
      "q": "Tính $(6x^3-2x^2-9x+3):(3x-1)=2x^2-3$. Giá trị của thương tại $x=2$ là bao nhiêu?",
      "answer": "5",
      "hint": "Thay $x=2$ vào $2x^2-3$.",
      "explain": "$2\\cdot4-3=5$."
    },
    {
      "type": "mcq",
      "q": "Đơn thức $ax^m$ chia hết cho đơn thức $bx^n$ ($b\\ne0$) khi:",
      "options": [
        "$m<n$",
        "$m=n+1$ thôi",
        "$a>b$",
        "$m\\ge n$"
      ],
      "answer": 3,
      "hint": "Số mũ của thương là $m-n$.",
      "explain": "Cần $m-n\\ge0$ để thương là đơn thức."
    },
    {
      "type": "input",
      "q": "Tính $(x^2-1):(x-1)$ rồi tìm giá trị tại $x=4$.",
      "answer": "5",
      "hint": "Thương là $x+1$.",
      "explain": "$(x-1)(x+1)=x^2-1$; tại $x=4$: $5$."
    },
    {
      "type": "input",
      "q": "Chia $(x^2+3x+5)$ cho $(x+1)$. Tìm đa thức dư.",
      "answer": "3",
      "hint": "Thương $x+2$.",
      "explain": "Dư là $3$."
    },
    {
      "type": "mcq",
      "q": "Thương của phép chia $(x^3-1):(x-1)$ là:",
      "options": [
        "$x^2+x+1$",
        "$x^2-x+1$",
        "$x^2+1$",
        "$x^2-1$"
      ],
      "answer": 0,
      "hint": "Nhân thử $(x-1)(x^2+x+1)$.",
      "explain": "$(x-1)(x^2+x+1)=x^3-1$."
    },
    {
      "type": "input",
      "q": "Hộp có ba kích thước $x;\\ x+1;\\ x+2$ nên $V=x^3+3x^2+2x$. Tính $V:x$ rồi tìm giá trị của thương tại $x=2$.",
      "answer": "12",
      "hint": "$V:x=x^2+3x+2$.",
      "explain": "$4+6+2=12$."
    }
  ]
};
