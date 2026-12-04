// Bài h4 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "h4",
  "goals": [
    "Hiểu xác suất thực nghiệm",
    "So sánh xác suất thực nghiệm với xác suất lí thuyết"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🎡",
      "title": "Trò chơi vòng quay",
      "html": "<p>Vòng quay có $6$ ô bằng nhau: $3$ ô Xanh, $2$ ô Đỏ, $1$ ô Vàng. Bạn quay, mũi tên chỉ vào ô nào thì nhận màu đó. Màu nào dễ ra nhất?</p>"
    },
    {
      "type": "concept",
      "title": "Xác suất lí thuyết và xác suất thực nghiệm",
      "html": "<p><b>Lí thuyết:</b> $6$ ô đồng khả năng nên $P(\\text{Xanh})=\\dfrac{3}{6}=\\dfrac{1}{2}$, $P(\\text{Đỏ})=\\dfrac{2}{6}=\\dfrac{1}{3}$, $P(\\text{Vàng})=\\dfrac{1}{6}$.</p>\n   <div class=\"formula\"><b>Thực nghiệm:</b> quay $n$ lần, biến cố $A$ xảy ra $m$ lần thì <b>tần suất</b> (xác suất thực nghiệm) của $A$ là $\\dfrac{m}{n}$.</div>\n   <p>Khi số lần quay $n$ <b>càng lớn</b>, xác suất thực nghiệm càng gần xác suất lí thuyết.</p>"
    },
    {
      "type": "widget",
      "widget": "probability",
      "title": "Quay thử",
      "html": "<p>Bấm “Quay 100 lần” nhiều lần và so sánh tần suất với $50\\%$, $33{,}3\\%$, $16{,}7\\%$.</p>",
      "props": {
        "sectors": [
          {
            "label": "Xanh",
            "color": "#4d96ff"
          },
          {
            "label": "Đỏ",
            "color": "#ff6b6b"
          },
          {
            "label": "Xanh",
            "color": "#4d96ff"
          },
          {
            "label": "Vàng",
            "color": "#ffd166"
          },
          {
            "label": "Xanh",
            "color": "#4d96ff"
          },
          {
            "label": "Đỏ",
            "color": "#ff6b6b"
          }
        ]
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Quay vòng quay $60$ lần, màu Xanh xuất hiện $28$ lần. Xác suất thực nghiệm của Xanh là bao nhiêu? (nhập a/b)",
        "answer": "7/15",
        "hint": "$\\frac{m}{n}=\\frac{28}{60}$.",
        "explain": "$\\dfrac{28}{60}=\\dfrac{7}{15}$.",
        "reduced": true
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Xác suất lí thuyết: tính từ các kết quả đồng khả năng.",
        "Xác suất thực nghiệm $=\\frac{\\text{số lần xảy ra}}{\\text{tổng số lần thử}}$.",
        "Số lần thử càng lớn, hai giá trị càng gần nhau."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Vòng quay $6$ ô bằng nhau gồm $3$ ô Xanh, $2$ ô Đỏ, $1$ ô Vàng. Xác suất (lí thuyết) quay vào ô Đỏ là bao nhiêu? (nhập a/b)",
      "answer": "1/3",
      "hint": "$\\frac{2}{6}$.",
      "explain": "$\\dfrac{2}{6}=\\dfrac{1}{3}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Xác suất (lí thuyết) quay vào ô Vàng là bao nhiêu? (nhập a/b)",
      "answer": "1/6",
      "hint": "Có $1$ ô Vàng trong $6$ ô.",
      "explain": "$\\dfrac{1}{6}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Quay $50$ lần thấy ô Đỏ xuất hiện $20$ lần. Xác suất thực nghiệm của Đỏ là bao nhiêu? (nhập a/b)",
      "answer": "2/5",
      "hint": "$\\frac{20}{50}$.",
      "explain": "$\\dfrac{20}{50}=\\dfrac{2}{5}$.",
      "reduced": true
    },
    {
      "type": "mcq",
      "q": "Màu nào có khả năng xuất hiện cao nhất?",
      "options": [
        "Đỏ",
        "Xanh",
        "Vàng",
        "Cả ba như nhau"
      ],
      "answer": 1,
      "hint": "Màu có nhiều ô nhất.",
      "explain": "Xanh có $3$ ô, nhiều nhất."
    },
    {
      "type": "mcq",
      "q": "Để xác suất thực nghiệm gần với xác suất lí thuyết, ta nên:",
      "options": [
        "Chỉ quay 1 lần",
        "Quay đến khi ra màu mình thích",
        "Quay thật nhiều lần",
        "Không cần quay"
      ],
      "answer": 2,
      "hint": "Số lần thử lớn hơn thì ổn định hơn.",
      "explain": "Càng nhiều lần thử, tần suất càng gần xác suất lí thuyết."
    }
  ]
};
