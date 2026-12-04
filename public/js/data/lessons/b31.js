// Bài b31 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b31",
  "goals": [
    "Biết góc đối diện với cạnh lớn hơn thì lớn hơn",
    "Biết cạnh đối diện với góc lớn hơn thì lớn hơn",
    "Xác định cạnh lớn nhất, góc lớn nhất trong tam giác"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "📐",
      "title": "Chiếc ê ke bí ẩn",
      "html": "<p>Quan sát ê ke có các góc $90^\\circ, 60^\\circ, 30^\\circ$: cạnh nào dài nhất? Góc nào lớn nhất? Bạn sẽ thấy cạnh dài nhất luôn đối diện với góc lớn nhất!</p>"
    },
    {
      "type": "widget",
      "widget": "triineq",
      "title": "Kéo thanh độ dài, xem góc",
      "html": "<p>Thay đổi độ dài ba cạnh và quan sát: <b>cạnh dài hơn thì góc đối diện lớn hơn</b>.</p>"
    },
    {
      "type": "concept",
      "title": "Định lí 1: góc đối diện với cạnh lớn hơn",
      "html": "<div class=\"formula\">Trong một tam giác, <b>góc đối diện với cạnh lớn hơn</b> là <b>góc lớn hơn</b>.</div>\n   <p>Ví dụ: tam giác $ABC$ có $AB=3$ cm, $AC=5$ cm. Vì $AC>AB$ nên góc đối diện với $AC$ (là $\\widehat{B}$) lớn hơn góc đối diện với $AB$ (là $\\widehat{C}$): $\\widehat{B}>\\widehat{C}$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Tam giác $ABC$ có $AB=4$ cm, $BC=7$ cm, $CA=5$ cm. Góc lớn nhất là góc nào?",
        "options": [
          "$\\widehat{A}$",
          "$\\widehat{B}$",
          "$\\widehat{C}$",
          "Ba góc bằng nhau"
        ],
        "answer": 0,
        "hint": "Cạnh lớn nhất là $BC$, đối diện đỉnh nào?",
        "explain": "$BC$ lớn nhất, đối diện với đỉnh $A$ nên $\\widehat{A}$ lớn nhất."
      }
    },
    {
      "type": "concept",
      "title": "Định lí 2: cạnh đối diện với góc lớn hơn",
      "html": "<div class=\"formula\">Trong một tam giác, <b>cạnh đối diện với góc lớn hơn</b> là <b>cạnh lớn hơn</b>.</div>\n   <ul><li>Tam giác vuông: góc vuông là góc lớn nhất nên <b>cạnh huyền</b> là cạnh lớn nhất.</li>\n   <li>Tam giác tù: cạnh đối diện với <b>góc tù</b> là cạnh lớn nhất.</li></ul>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Tam giác $ABC$ có $\\widehat{A}=105^\\circ$, $\\widehat{B}=35^\\circ$. Cạnh lớn nhất là cạnh nào?",
        "options": [
          "$AB$",
          "$AC$",
          "$AB$ và $AC$ bằng nhau",
          "$BC$"
        ],
        "answer": 3,
        "hint": "$\\widehat{A}$ là góc tù, cạnh nào đối diện với $\\widehat{A}$?",
        "explain": "$\\widehat{A}$ là góc lớn nhất nên cạnh đối diện $BC$ lớn nhất."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Tam giác $ABC$ có $\\widehat{A}=80^\\circ$, $\\widehat{B}=55^\\circ$. Cạnh nhỏ nhất là cạnh nào?",
        "options": [
          "$AB$",
          "$BC$",
          "$CA$",
          "Không xác định được"
        ],
        "answer": 0,
        "hint": "Tính $\\widehat{C}=180^\\circ-80^\\circ-55^\\circ$.",
        "explain": "$\\widehat{C}=45^\\circ$ là góc nhỏ nhất nên cạnh đối diện với nó, tức $AB$, nhỏ nhất."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Góc đối diện cạnh lớn hơn thì lớn hơn, và ngược lại.",
        "Tam giác vuông: cạnh huyền lớn nhất.",
        "Tam giác tù: cạnh đối diện góc tù lớn nhất."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Tam giác $ABC$ có $AB=6$ cm, $AC=9$ cm. So sánh $\\widehat{B}$ và $\\widehat{C}$:",
      "options": [
        "$\\widehat{B}<\\widehat{C}$",
        "$\\widehat{B}>\\widehat{C}$",
        "$\\widehat{B}=\\widehat{C}$",
        "Không so sánh được"
      ],
      "answer": 1,
      "hint": "$AC$ đối diện với góc nào?",
      "explain": "$AC>AB$; $AC$ đối diện $\\widehat{B}$, $AB$ đối diện $\\widehat{C}$ nên $\\widehat{B}>\\widehat{C}$."
    },
    {
      "type": "mcq",
      "q": "Tam giác có ba góc $50^\\circ, 60^\\circ, 70^\\circ$. Cạnh nhỏ nhất đối diện với góc nào?",
      "options": [
        "Góc $60^\\circ$",
        "Góc $70^\\circ$",
        "Góc $50^\\circ$",
        "Ba cạnh bằng nhau"
      ],
      "answer": 2,
      "hint": "Góc nhỏ nhất ↔ cạnh nhỏ nhất.",
      "explain": "Cạnh nhỏ nhất đối diện góc nhỏ nhất, tức $50^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Tam giác cân có một góc bằng $96^\\circ$. Cạnh lớn nhất là cạnh nào?",
      "options": [
        "Cạnh bên",
        "Cả hai cạnh bên",
        "Không xác định được",
        "Cạnh đáy"
      ],
      "answer": 3,
      "hint": "Góc $96^\\circ$ là góc tù, nó phải là góc ở đỉnh.",
      "explain": "Góc tù là góc ở đỉnh nên cạnh đối diện là cạnh đáy, lớn nhất."
    },
    {
      "type": "mcq",
      "q": "Trong tam giác vuông, cạnh lớn nhất là:",
      "options": [
        "Cạnh huyền",
        "Một cạnh góc vuông",
        "Cạnh nào cũng được",
        "Hai cạnh góc vuông bằng nhau"
      ],
      "answer": 0,
      "hint": "Góc vuông là góc lớn nhất.",
      "explain": "Cạnh đối diện góc vuông (cạnh huyền) lớn nhất."
    },
    {
      "type": "mcq",
      "q": "Tam giác $ABC$ có $AB<BC<CA$. Góc lớn nhất là góc ở đỉnh nào?",
      "options": [
        "Đỉnh $A$",
        "Đỉnh $B$",
        "Đỉnh $C$",
        "Cả ba như nhau"
      ],
      "answer": 1,
      "hint": "Cạnh lớn nhất là $CA$, đối diện đỉnh nào?",
      "explain": "$CA$ lớn nhất, đối diện với $B$ nên $\\widehat{B}$ lớn nhất."
    },
    {
      "type": "mcq",
      "q": "Tam giác $ABC$ có $\\widehat{B}>\\widehat{C}$. So sánh hai cạnh $AB$ và $AC$:",
      "options": [
        "$AC<AB$",
        "$AC=AB$",
        "$AC>AB$",
        "Không so sánh được"
      ],
      "answer": 2,
      "hint": "$\\widehat{B}$ đối diện cạnh nào?",
      "explain": "Góc $B$ lớn hơn nên cạnh đối diện $AC$ lớn hơn $AB$."
    },
    {
      "type": "input",
      "q": "Tam giác có ba góc là $x;\\ 2x;\\ 3x$ (độ). Số đo góc lớn nhất là bao nhiêu độ?",
      "answer": "90",
      "hint": "$x+2x+3x=180^\\circ$.",
      "explain": "$6x=180^\\circ$, $x=30^\\circ$; góc lớn nhất $=3x=90^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Trong tam giác tù, cạnh lớn nhất là cạnh:",
      "options": [
        "Đối diện với góc nhọn nhỏ nhất",
        "Kề với góc tù",
        "Bất kì",
        "Đối diện với góc tù"
      ],
      "answer": 3,
      "hint": "Góc tù là góc lớn nhất.",
      "explain": "Cạnh đối diện góc lớn nhất là cạnh lớn nhất."
    }
  ]
};
