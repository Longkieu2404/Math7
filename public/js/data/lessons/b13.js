// Bài b13 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b13",
  "goals": [
    "Nhận biết hai tam giác bằng nhau",
    "Biết trường hợp bằng nhau cạnh – cạnh – cạnh (c.c.c)",
    "Vận dụng để chứng minh hai tam giác bằng nhau"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🔺",
      "title": "Khi nào hai tam giác bằng nhau?",
      "html": "<p>Hai đoạn thẳng bằng nhau nếu có cùng độ dài, hai góc bằng nhau nếu cùng số đo. Còn hai <b>tam giác</b> thì sao? Và có cần kiểm tra cả 3 cạnh lẫn 3 góc không?</p>"
    },
    {
      "type": "concept",
      "title": "Hai tam giác bằng nhau",
      "html": "<div class=\"formula\">Hai tam giác <b>bằng nhau</b> nếu chúng có các <b>cạnh tương ứng bằng nhau</b> và các <b>góc tương ứng bằng nhau</b>.</div>\n   <p>$\\triangle ABC=\\triangle A'B'C'$ nghĩa là: $AB=A'B'$, $BC=B'C'$, $CA=C'A'$ và $\\widehat{A}=\\widehat{A'}$, $\\widehat{B}=\\widehat{B'}$, $\\widehat{C}=\\widehat{C'}$.</p>\n   <p>Các cặp đỉnh $A$ và $A'$, $B$ và $B'$, $C$ và $C'$ gọi là các <b>đỉnh tương ứng</b>. Khi viết kí hiệu bằng nhau, các đỉnh tương ứng phải viết <b>cùng thứ tự</b>.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "$\\triangle ABC=\\triangle DEF$, $BC=4$ cm, $\\widehat{ABC}=40^\\circ$, $\\widehat{ACB}=60^\\circ$. Tính $\\widehat{EDF}$ (độ).",
        "answer": "80",
        "hint": "Góc $D$ tương ứng với góc $A$. Tính $\\widehat{A}$ từ tổng ba góc.",
        "explain": "$\\widehat{A}=180^\\circ-40^\\circ-60^\\circ=80^\\circ$ nên $\\widehat{EDF}=\\widehat{BAC}=80^\\circ$ (và $EF=BC=4$ cm)."
      }
    },
    {
      "type": "concept",
      "title": "Trường hợp bằng nhau thứ nhất: cạnh – cạnh – cạnh (c.c.c)",
      "html": "<div class=\"formula\">Nếu <b>ba cạnh</b> của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó <b>bằng nhau</b> (c.c.c).</div>\n   <p>Vì sao đủ? Dùng compa, vẽ tam giác có ba cạnh $5; 4; 6$ cm hai lần: hai tam giác trùng khít, các góc tự bằng nhau.</p>"
    },
    {
      "type": "widget",
      "widget": "congruence",
      "title": "Trường hợp c.c.c",
      "html": "<p>Các gạch ngang giống nhau đánh dấu các cạnh bằng nhau. Xoay tam giác thứ hai: nó vẫn bằng tam giác thứ nhất.</p>",
      "props": {
        "case": "ccc"
      }
    },
    {
      "type": "concept",
      "title": "Ví dụ vận dụng",
      "html": "<div class=\"example\">Cho $AC=BD$ và $AD=BC$. Chứng minh $\\triangle ACB=\\triangle BDA$.<br>\n   Hai tam giác $ACB$ và $BDA$ có: $AC=BD$ (GT); $BC=AD$ (GT); $AB$ là <b>cạnh chung</b>.<br>Vậy $\\triangle ACB=\\triangle BDA$ (c.c.c). ∎</div>\n   <p>Cách vẽ tia phân giác bằng compa: vẽ đường tròn tâm $O$ cắt $Ox,Oy$ tại $A,B$; vẽ hai đường tròn tâm $A$ và $B$ cùng bán kính cắt nhau tại $M$. Ta có $\\triangle OAM=\\triangle OBM$ (c.c.c) nên $OM$ là tia phân giác.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tam giác có các cạnh $3$ cm, $4$ cm, $5$ cm và $4$ cm, $5$ cm, $3$ cm (tương ứng đôi một). Hai tam giác đó:",
        "options": [
          "Bằng nhau (c.c.c)",
          "Không bằng nhau",
          "Chưa biết được",
          "Chỉ bằng nhau khi biết các góc"
        ],
        "answer": 0,
        "hint": "Ba cạnh tương ứng bằng nhau.",
        "explain": "Theo trường hợp c.c.c, hai tam giác bằng nhau."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$\\triangle ABC=\\triangle A'B'C'$: các cạnh, các góc tương ứng bằng nhau.",
        "c.c.c: ba cạnh bằng ba cạnh ⇒ hai tam giác bằng nhau.",
        "Hai tam giác bằng nhau thì chu vi bằng nhau."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Cho $\\triangle ABC=\\triangle MNP$. Cách viết các đỉnh nào là đúng thứ tự?",
      "options": [
        "$A\\leftrightarrow N$",
        "$A\\leftrightarrow M,\\ B\\leftrightarrow N,\\ C\\leftrightarrow P$",
        "$A\\leftrightarrow P$",
        "Thứ tự nào cũng được"
      ],
      "answer": 1,
      "hint": "Viết cùng thứ tự.",
      "explain": "$A,B,C$ tương ứng $M,N,P$."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle DEF$, $AB=5$ cm. Tính $DE$ (cm).",
      "answer": "5",
      "hint": "Cạnh tương ứng bằng nhau.",
      "explain": "$DE=AB=5$ cm."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle MNP$, $\\widehat{A}=50^\\circ$, $\\widehat{B}=60^\\circ$. Tính $\\widehat{P}$ (độ).",
      "answer": "70",
      "hint": "$\\widehat{P}=\\widehat{C}$.",
      "explain": "$\\widehat{C}=180^\\circ-50^\\circ-60^\\circ=70^\\circ$ nên $\\widehat{P}=70^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Trường hợp c.c.c nói rằng:",
      "options": [
        "Ba góc bằng nhau thì hai tam giác bằng nhau",
        "Hai cạnh bằng nhau là đủ",
        "Ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác bằng nhau",
        "Một cạnh và một góc bằng nhau là đủ"
      ],
      "answer": 2,
      "hint": "c.c.c = cạnh – cạnh – cạnh.",
      "explain": "Đó là nội dung c.c.c."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle A'B'C'$ và chu vi $\\triangle ABC$ là $12$ cm. Chu vi $\\triangle A'B'C'$ là bao nhiêu cm?",
      "answer": "12",
      "hint": "Các cạnh tương ứng bằng nhau.",
      "explain": "Chu vi bằng nhau: $12$ cm."
    },
    {
      "type": "mcq",
      "q": "Khi chứng minh hai tam giác có chung một cạnh, ta ghi cạnh đó là:",
      "options": [
        "Cạnh đáy",
        "Cạnh huyền",
        "Cạnh bên",
        "Cạnh chung"
      ],
      "answer": 3,
      "hint": "Cạnh thuộc cả hai tam giác.",
      "explain": "“$AB$ là cạnh chung”."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle DEF$, $\\widehat{B}=45^\\circ$, $\\widehat{C}=65^\\circ$. Tính $\\widehat{D}$ (độ).",
      "answer": "70",
      "hint": "$\\widehat{D}=\\widehat{A}$.",
      "explain": "$\\widehat{A}=180^\\circ-45^\\circ-65^\\circ=70^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Để dựng tia phân giác của góc $xOy$ bằng compa, ta chứng minh tia $OM$ là phân giác nhờ:",
      "options": [
        "Hai tam giác $OAM$ và $OBM$ bằng nhau (c.c.c)",
        "Hai góc đối đỉnh",
        "Hai góc so le trong",
        "Tiên đề Euclid"
      ],
      "answer": 0,
      "hint": "$OA=OB$, $AM=BM$, $OM$ chung.",
      "explain": "$\\triangle OAM=\\triangle OBM$ (c.c.c) nên $\\widehat{AOM}=\\widehat{BOM}$."
    }
  ]
};
