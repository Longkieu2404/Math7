// Bài b14 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b14",
  "goals": [
    "Biết trường hợp bằng nhau cạnh – góc – cạnh (c.g.c)",
    "Biết trường hợp bằng nhau góc – cạnh – góc (g.c.g)",
    "Nhận biết đúng trường hợp để chứng minh hai tam giác bằng nhau"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "📏",
      "title": "Không cần đo hết mọi thứ",
      "html": "<p>Trong thực tế nhiều khi không đo được hết các cạnh. Có cách nào chỉ cần kiểm tra <b>ít yếu tố hơn</b> mà vẫn kết luận hai tam giác bằng nhau không?</p>"
    },
    {
      "type": "concept",
      "title": "Trường hợp thứ hai: cạnh – góc – cạnh (c.g.c)",
      "html": "<p>Trong tam giác $ABC$, góc $\\widehat{A}$ gọi là <b>góc xen giữa</b> hai cạnh $AB$ và $AC$.</p>\n   <div class=\"formula\">Nếu <b>hai cạnh và góc xen giữa</b> của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau (c.g.c).</div>\n   <p>⚠️ Góc phải <b>xen giữa</b> hai cạnh. Hai cạnh và một góc <b>không</b> xen giữa thì chưa đủ để kết luận.</p>"
    },
    {
      "type": "widget",
      "widget": "congruence",
      "title": "Trường hợp c.g.c",
      "html": "<p>Hai cạnh được đánh dấu và cung góc ở giữa hai cạnh đó.</p>",
      "props": {
        "case": "cgc"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tam giác có $AB=DE$, $\\widehat{B}=\\widehat{E}$, $BC=EF$. Chúng bằng nhau theo trường hợp:",
        "options": [
          "c.g.c",
          "c.c.c",
          "g.c.g",
          "Chưa kết luận được"
        ],
        "answer": 0,
        "hint": "$\\widehat{B}$ nằm giữa hai cạnh $AB$ và $BC$.",
        "explain": "Hai cạnh và góc xen giữa bằng nhau: c.g.c."
      }
    },
    {
      "type": "concept",
      "title": "Trường hợp thứ ba: góc – cạnh – góc (g.c.g)",
      "html": "<div class=\"formula\">Nếu <b>một cạnh và hai góc kề cạnh ấy</b> của tam giác này bằng một cạnh và hai góc kề cạnh ấy của tam giác kia thì hai tam giác đó bằng nhau (g.c.g).</div>\n   <p>Ví dụ: $\\widehat{B}=\\widehat{B'}$, $BC=B'C'$, $\\widehat{C}=\\widehat{C'}$ ⇒ $\\triangle ABC=\\triangle A'B'C'$ (g.c.g).</p>"
    },
    {
      "type": "widget",
      "widget": "congruence",
      "title": "Trường hợp g.c.g",
      "html": "<p>Cạnh được đánh dấu nằm giữa hai góc được đánh dấu.</p>",
      "props": {
        "case": "gcg"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tam giác có $\\widehat{B}=\\widehat{E}$, $BC=EF$, $\\widehat{C}=\\widehat{F}$. Chúng bằng nhau theo trường hợp:",
        "options": [
          "c.c.c",
          "c.g.c",
          "g.c.g",
          "Không bằng nhau"
        ],
        "answer": 2,
        "hint": "Cạnh $BC$ nằm giữa hai góc $B$ và $C$.",
        "explain": "Một cạnh và hai góc kề bằng nhau: g.c.g."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "c.c.c: ba cạnh.",
        "c.g.c: hai cạnh và góc xen giữa.",
        "g.c.g: một cạnh và hai góc kề cạnh đó.",
        "Hai cạnh và góc KHÔNG xen giữa: chưa đủ để kết luận."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Hai tam giác có $AB=DE$, $\\widehat{B}=\\widehat{E}$, $BC=EF$ thì bằng nhau theo trường hợp:",
      "options": [
        "g.c.g",
        "c.g.c",
        "c.c.c",
        "Không đủ điều kiện"
      ],
      "answer": 1,
      "hint": "Góc nằm giữa hai cạnh bằng nhau.",
      "explain": "c.g.c."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác có $\\widehat{B}=\\widehat{E}$, $BC=EF$, $\\widehat{C}=\\widehat{F}$ thì bằng nhau theo trường hợp:",
      "options": [
        "c.g.c",
        "c.c.c",
        "g.c.g",
        "Không đủ điều kiện"
      ],
      "answer": 2,
      "hint": "Cạnh nằm giữa hai góc.",
      "explain": "g.c.g."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác có $AB=DE$, $BC=EF$ và $\\widehat{A}=\\widehat{D}$ (góc KHÔNG xen giữa hai cạnh đó). Có thể kết luận hai tam giác bằng nhau không?",
      "options": [
        "Có, theo c.g.c",
        "Có, theo g.c.g",
        "Có, theo c.c.c",
        "Chưa đủ điều kiện để kết luận"
      ],
      "answer": 3,
      "hint": "Góc $A$ không nằm giữa $AB$ và $BC$.",
      "explain": "Cần góc xen giữa."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle DEF$ (c.g.c), $\\widehat{A}=70^\\circ$, $\\widehat{B}=50^\\circ$. Tính $\\widehat{F}$ (độ).",
      "answer": "60",
      "hint": "$\\widehat{F}=\\widehat{C}$.",
      "explain": "$\\widehat{C}=180^\\circ-70^\\circ-50^\\circ=60^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Góc xen giữa hai cạnh $AB$ và $AC$ của tam giác $ABC$ là:",
      "options": [
        "Góc $A$",
        "Góc $B$",
        "Góc $C$",
        "Góc ngoài tại $A$"
      ],
      "answer": 0,
      "hint": "Góc có đỉnh là điểm chung của hai cạnh.",
      "explain": "$\\widehat{A}$."
    },
    {
      "type": "mcq",
      "q": "Cạnh xen giữa hai góc $\\widehat{B}$ và $\\widehat{C}$ của tam giác $ABC$ là:",
      "options": [
        "Cạnh $AB$",
        "Cạnh $BC$",
        "Cạnh $AC$",
        "Cạnh nào cũng được"
      ],
      "answer": 1,
      "hint": "Cạnh nối hai đỉnh $B$ và $C$.",
      "explain": "$BC$."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle MNP$ (g.c.g), $\\widehat{A}=40^\\circ$, $\\widehat{B}=60^\\circ$. Tính $\\widehat{P}$ (độ).",
      "answer": "80",
      "hint": "$\\widehat{P}=\\widehat{C}$.",
      "explain": "$\\widehat{C}=180^\\circ-40^\\circ-60^\\circ=80^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác vuông có hai cạnh góc vuông bằng nhau từng đôi một thì bằng nhau theo trường hợp:",
      "options": [
        "c.c.c",
        "g.c.g",
        "c.g.c",
        "Không bằng nhau"
      ],
      "answer": 2,
      "hint": "Góc vuông xen giữa hai cạnh góc vuông.",
      "explain": "Hai cạnh và góc vuông xen giữa: c.g.c."
    }
  ]
};
