// Bài b34 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b34",
  "goals": [
    "Nhận biết đường trung tuyến, trọng tâm của tam giác",
    "Nhận biết đường phân giác của tam giác và điểm cách đều ba cạnh"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "⚖️",
      "title": "Điểm thăng bằng của miếng bìa",
      "html": "<p>Đặt một miếng bìa hình tam giác lên mũi nhọn của một cây bút. Chỗ nào để miếng bìa nằm thăng bằng? Điểm đặc biệt đó chính là <b>trọng tâm</b> của tam giác.</p>"
    },
    {
      "type": "concept",
      "title": "Đường trung tuyến và trọng tâm",
      "html": "<p>Đoạn thẳng nối đỉnh của tam giác với trung điểm cạnh đối diện gọi là <b>đường trung tuyến</b>. Mỗi tam giác có <b>ba</b> đường trung tuyến.</p>\n   <div class=\"formula\">Ba đường trung tuyến của một tam giác cùng đi qua một điểm $G$ (gọi là <b>trọng tâm</b>). Điểm đó cách mỗi đỉnh một khoảng bằng $\\dfrac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy.</div>\n   <p>Với trung tuyến $AM$: $\\;AG=\\dfrac{2}{3}AM,\\quad GM=\\dfrac{1}{3}AM$.</p>"
    },
    {
      "type": "widget",
      "widget": "centroid",
      "title": "Tìm trọng tâm",
      "html": "<p>Kéo các đỉnh và quan sát ba đường trung tuyến luôn cắt nhau tại một điểm $G$.</p>",
      "props": {
        "mode": "median"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Trong tam giác $ABC$, trung tuyến $AM=9$ cm và $G$ là trọng tâm. Tính $AG$ (cm).",
        "answer": "6",
        "hint": "$AG=\\frac{2}{3}AM$.",
        "explain": "$AG=\\dfrac{2}{3}\\cdot9=6$ cm."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Với $AM=9$ cm, tính $GM$ (cm).",
        "answer": "3",
        "hint": "$GM=\\frac{1}{3}AM$.",
        "explain": "$GM=\\dfrac{1}{3}\\cdot9=3$ cm."
      }
    },
    {
      "type": "concept",
      "title": "Đường phân giác và điểm cách đều ba cạnh",
      "html": "<p>Tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$ thì đoạn $AD$ gọi là <b>đường phân giác</b> của tam giác. Mỗi tam giác có <b>ba</b> đường phân giác.</p>\n   <div class=\"formula\">Ba đường phân giác của một tam giác cùng đi qua một điểm $I$. Điểm này <b>cách đều ba cạnh</b> của tam giác.</div>\n   <p>Trong tam giác cân tại $A$, giao điểm ba đường phân giác nằm trên đường trung tuyến xuất phát từ $A$.</p>"
    },
    {
      "type": "widget",
      "widget": "centroid",
      "title": "Tìm giao điểm ba phân giác",
      "html": "<p>Bấm “Phân giác”: vòng tròn nét đứt có tâm $I$ chạm cả ba cạnh – chứng tỏ $I$ cách đều ba cạnh.</p>",
      "props": {
        "mode": "bisector"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Gọi $I$ là giao điểm ba đường phân giác của tam giác $ABC$ có $\\widehat{A}=100^\\circ$. Tính số đo góc $BIC$ (độ).",
        "answer": "140",
        "hint": "$\\widehat{B}+\\widehat{C}=80^\\circ$, nên $\\widehat{IBC}+\\widehat{ICB}=40^\\circ$.",
        "explain": "$\\widehat{BIC}=180^\\circ-40^\\circ=140^\\circ$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Trung tuyến nối đỉnh với trung điểm cạnh đối diện.",
        "Ba trung tuyến đồng quy tại trọng tâm $G$: $AG=\\frac{2}{3}AM$.",
        "Ba phân giác đồng quy tại điểm cách đều ba cạnh."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "$AM$ là trung tuyến, $G$ là trọng tâm, $GM=4$ cm. Tính $AG$ (cm).",
      "answer": "8",
      "hint": "$AG=2GM$.",
      "explain": "$AG=2\\cdot4=8$ cm."
    },
    {
      "type": "input",
      "q": "$G$ là trọng tâm, $AG=10$ cm. Tính độ dài trung tuyến $AM$ (cm).",
      "answer": "15",
      "hint": "$AG=\\frac{2}{3}AM$.",
      "explain": "$AM=\\dfrac{3}{2}\\cdot10=15$ cm."
    },
    {
      "type": "mcq",
      "q": "Trọng tâm của tam giác cách mỗi đỉnh một khoảng bằng:",
      "options": [
        "$\\dfrac{1}{3}$ độ dài trung tuyến",
        "$\\dfrac{2}{3}$ độ dài trung tuyến đi qua đỉnh đó",
        "$\\dfrac{1}{2}$ độ dài trung tuyến",
        "Độ dài cả trung tuyến"
      ],
      "answer": 1,
      "hint": "Nhớ tỉ lệ $2:1$.",
      "explain": "$AG=\\frac{2}{3}AM$."
    },
    {
      "type": "mcq",
      "q": "Giao điểm ba đường phân giác của một tam giác:",
      "options": [
        "Cách đều ba đỉnh",
        "Là trung điểm một cạnh",
        "Cách đều ba cạnh của tam giác",
        "Luôn nằm ngoài tam giác"
      ],
      "answer": 2,
      "hint": "Vòng tròn nội tiếp chạm ba cạnh.",
      "explain": "Điểm $I$ cách đều ba cạnh."
    },
    {
      "type": "input",
      "q": "Tam giác $ABC$ có $\\widehat{A}=120^\\circ$, $I$ là giao điểm ba phân giác. Tính $\\widehat{BIC}$ (độ).",
      "answer": "150",
      "hint": "$\\widehat{IBC}+\\widehat{ICB}=\\frac{180^\\circ-120^\\circ}{2}$.",
      "explain": "$30^\\circ$ nên $\\widehat{BIC}=150^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Trong tam giác cân tại $A$, giao điểm ba đường phân giác nằm trên:",
      "options": [
        "Cạnh $BC$",
        "Cạnh $AB$",
        "Ngoài tam giác",
        "Đường trung tuyến xuất phát từ $A$"
      ],
      "answer": 3,
      "hint": "Tam giác cân có tính đối xứng qua đường trung tuyến từ đỉnh.",
      "explain": "Phân giác từ $A$ cũng là trung tuyến nên chứa giao điểm đó."
    },
    {
      "type": "input",
      "q": "Ba trung tuyến của tam giác dài $9;12;15$ cm. Tổng khoảng cách từ trọng tâm đến ba đỉnh là bao nhiêu cm?",
      "answer": "24",
      "hint": "Mỗi khoảng cách bằng $\\frac{2}{3}$ trung tuyến.",
      "explain": "$\\dfrac{2}{3}(9+12+15)=24$ cm."
    },
    {
      "type": "mcq",
      "q": "Miếng bìa hình tam giác đặt thăng bằng trên giá nhọn khi đặt tại:",
      "options": [
        "Trọng tâm",
        "Trung điểm một cạnh",
        "Một đỉnh",
        "Giao điểm ba đường cao"
      ],
      "answer": 0,
      "hint": "Điểm này nằm ở $\\frac{2}{3}$ mỗi trung tuyến.",
      "explain": "Trọng tâm là điểm cân bằng của miếng bìa."
    }
  ]
};
