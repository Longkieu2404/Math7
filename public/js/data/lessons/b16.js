// Bài b16 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b16",
  "goals": [
    "Nhận biết tam giác cân và tính chất",
    "Nhận biết đường trung trực của đoạn thẳng và tính chất"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏠",
      "title": "Đỉnh ngôi nhà nằm ở đâu?",
      "html": "<p>Kiến trúc sư vẽ bản thiết kế ngôi nhà hình tam giác: bề ngang mặt sàn rộng $4$ m, hai mái nghiêng như nhau, nhà cao $5$ m. Làm sao xác định chính xác đỉnh nhà $C$? Câu trả lời nằm ở <b>tam giác cân</b> và <b>đường trung trực</b>.</p>"
    },
    {
      "type": "concept",
      "title": "Tam giác cân và tính chất",
      "html": "<div class=\"formula\">Tam giác cân là tam giác có <b>hai cạnh bằng nhau</b>. Tam giác $ABC$ có $AB=AC$ cân tại $A$ ($A$ là đỉnh, $BC$ là đáy, $AB, AC$ là cạnh bên, $\\widehat{B},\\widehat{C}$ là góc ở đáy).</div>\n   <div class=\"formula\">Trong tam giác cân, <b>hai góc ở đáy bằng nhau</b>. Ngược lại, tam giác có hai góc bằng nhau thì cân.</div>\n   <p>Tam giác <b>đều</b> có ba cạnh bằng nhau, ba góc bằng nhau và đều $60^\\circ$.</p>"
    },
    {
      "type": "widget",
      "widget": "isosceles",
      "title": "Tam giác cân",
      "html": "<p>Kéo góc ở đỉnh và xem hai góc ở đáy luôn bằng nhau. Thử đặt góc ở đỉnh bằng $60^\\circ$!</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tam giác cân có góc ở đỉnh bằng $40^\\circ$. Mỗi góc ở đáy bằng bao nhiêu độ?",
        "answer": "70",
        "hint": "Hai góc đáy bằng nhau, tổng ba góc $180^\\circ$.",
        "explain": "$\\dfrac{180^\\circ-40^\\circ}{2}=70^\\circ$."
      }
    },
    {
      "type": "concept",
      "title": "Đường trung trực của đoạn thẳng",
      "html": "<div class=\"formula\">Đường thẳng <b>vuông góc</b> với đoạn thẳng tại <b>trung điểm</b> của nó gọi là <b>đường trung trực</b> của đoạn thẳng đó.</div>\n   <p>Gấp giấy sao cho hai điểm $A$ và $B$ trùng nhau: nếp gấp chính là đường trung trực của $AB$.</p>\n   <div class=\"formula\"><b>Tính chất:</b> điểm nằm trên đường trung trực của đoạn thẳng thì cách đều hai mút của đoạn thẳng. Ngược lại, điểm cách đều hai mút thì nằm trên đường trung trực.</div>\n   <p>Áp dụng cho nhà: đỉnh $C$ cách đều hai đầu mặt sàn ($CA=CB$) nên nằm trên trung trực của đoạn $AB$, cách mặt sàn $5$ m.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Điểm $M$ nằm trên đường trung trực của đoạn thẳng $AB$ và $MA=6$ cm. Tính $MB$ (cm).",
        "answer": "6",
        "hint": "$M$ cách đều $A$ và $B$.",
        "explain": "$MB=MA=6$ cm."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Tam giác cân: hai cạnh bằng nhau; hai góc đáy bằng nhau; hai góc bằng nhau thì cân.",
        "Tam giác đều: ba góc $60^\\circ$.",
        "Trung trực: vuông góc tại trung điểm; điểm trên trung trực cách đều hai mút."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tam giác cân có góc ở đỉnh $50^\\circ$. Góc ở đáy bằng bao nhiêu độ?",
      "answer": "65",
      "hint": "$(180^\\circ-50^\\circ):2$.",
      "explain": "$65^\\circ$."
    },
    {
      "type": "input",
      "q": "Tam giác cân có góc ở đáy $70^\\circ$. Góc ở đỉnh bằng bao nhiêu độ?",
      "answer": "40",
      "hint": "$180^\\circ-2\\cdot70^\\circ$.",
      "explain": "$40^\\circ$."
    },
    {
      "type": "input",
      "q": "Mỗi góc của tam giác đều bằng bao nhiêu độ?",
      "answer": "60",
      "hint": "$180^\\circ:3$.",
      "explain": "$60^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Tam giác có hai góc bằng $55^\\circ$ và $55^\\circ$ là tam giác gì?",
      "options": [
        "Tam giác vuông",
        "Tam giác cân",
        "Tam giác đều",
        "Tam giác tù"
      ],
      "answer": 1,
      "hint": "Hai góc bằng nhau thì cân.",
      "explain": "Hai góc bằng nhau nên tam giác cân (góc còn lại $70^\\circ$)."
    },
    {
      "type": "input",
      "q": "$M$ thuộc đường trung trực của đoạn thẳng $AB$, $MA=8$ cm. Tính $MB$ (cm).",
      "answer": "8",
      "hint": "Cách đều hai mút.",
      "explain": "$MB=8$ cm."
    },
    {
      "type": "mcq",
      "q": "Đường trung trực của đoạn thẳng $AB$ là:",
      "options": [
        "Đường thẳng song song với $AB$",
        "Đường thẳng đi qua $A$",
        "Đường thẳng vuông góc với $AB$ tại trung điểm của $AB$",
        "Đoạn thẳng bằng $AB$"
      ],
      "answer": 2,
      "hint": "Vuông góc và đi qua trung điểm.",
      "explain": "Đúng như định nghĩa."
    },
    {
      "type": "input",
      "q": "Tam giác $ABC$ cân tại $A$ có $\\widehat{B}=65^\\circ$. Tính $\\widehat{A}$ (độ).",
      "answer": "50",
      "hint": "$\\widehat{C}=\\widehat{B}$.",
      "explain": "$180^\\circ-2\\cdot65^\\circ=50^\\circ$."
    },
    {
      "type": "input",
      "q": "Tam giác cân có chu vi $20$ cm và cạnh đáy $6$ cm. Cạnh bên dài bao nhiêu cm?",
      "answer": "7",
      "hint": "Hai cạnh bên bằng nhau.",
      "explain": "$(20-6):2=7$ cm."
    }
  ]
};
