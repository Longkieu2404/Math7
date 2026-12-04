// Bài b30 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b30",
  "goals": [
    "Hiểu xác suất là số đo khả năng xảy ra của biến cố",
    "Biết xác suất của biến cố chắc chắn và biến cố không thể",
    "Tính xác suất khi các kết quả đồng khả năng"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🌦️",
      "title": "“Nhiều khả năng” là bao nhiêu?",
      "html": "<p>Ta hay nói: “Nhiều khả năng ngày mai có mưa”, “Ít khả năng xảy ra động đất ở Hà Nội”. Toán học cho ta cách <b>đo</b> khả năng đó bằng một con số: <b>xác suất</b>.</p>"
    },
    {
      "type": "concept",
      "title": "Xác suất của biến cố",
      "html": "<ul><li>Xác suất đo khả năng xảy ra của biến cố, là một số từ $0$ đến $1$ (hay từ $0\\%$ đến $100\\%$).</li>\n   <li>Xác suất càng <b>gần 1</b> thì biến cố càng nhiều khả năng xảy ra; càng <b>gần 0</b> thì càng ít khả năng.</li>\n   <li>Biến cố <b>chắc chắn</b> có xác suất bằng $\\mathbf{1}$; biến cố <b>không thể</b> có xác suất bằng $\\mathbf{0}$.</li></ul>\n   <div class=\"example\">Dự báo: khả năng (xác suất) có mưa là $90\\%$ → rất nhiều khả năng mưa. Xác suất mặt sấp khi gieo đồng xu cân đối là $\\dfrac{1}{2}=50\\%$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Dự báo thời tiết nói xác suất có mưa là $90\\%$. Điều nào đúng?",
        "options": [
          "Rất nhiều khả năng sẽ mưa",
          "Chắc chắn sẽ mưa",
          "Rất ít khả năng mưa",
          "Không thể mưa"
        ],
        "answer": 0,
        "hint": "$90\\%$ gần $100\\%$ nhưng chưa phải $100\\%$.",
        "explain": "$90\\%$ rất gần $1$ nhưng nhỏ hơn $1$, nên rất nhiều khả năng chứ không chắc chắn."
      }
    },
    {
      "type": "concept",
      "title": "Các biến cố đồng khả năng",
      "html": "<div class=\"formula\">Nếu có $k$ biến cố <b>đồng khả năng</b> (khả năng xảy ra như nhau) và <b>luôn xảy ra duy nhất một</b> trong $k$ biến cố đó thì xác suất của mỗi biến cố bằng $\\dfrac{1}{k}$.</div>\n   <p>Đồng xu cân đối: $k=2$ nên mỗi mặt có xác suất $\\dfrac{1}{2}$. Xúc xắc cân đối: $k=6$ nên mỗi mặt có xác suất $\\dfrac{1}{6}$.</p>\n   <div class=\"example\">Hộp có 10 lá phiếu ghi số từ 1 đến 10. Rút ngẫu nhiên một lá: xác suất rút được số $5$ là $\\dfrac{1}{10}$.</div>"
    },
    {
      "type": "widget",
      "widget": "probability",
      "title": "Thử quay vòng quay",
      "html": "<p>Vòng quay có 6 ô bằng nhau, mỗi ô có xác suất $\\frac{1}{6}$. Hãy quay nhiều lần để xem tần suất thực tế tiến gần tới giá trị này!</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hộp có $10$ lá phiếu ghi số từ $1$ đến $10$. Rút ngẫu nhiên $1$ lá. Xác suất rút được phiếu ghi số $5$ là bao nhiêu? (nhập a/b)",
        "answer": "1/10",
        "hint": "Có mấy biến cố đồng khả năng?",
        "explain": "Có $10$ kết quả đồng khả năng nên xác suất là $\\frac{1}{10}$.",
        "reduced": true
      }
    },
    {
      "type": "concept",
      "title": "Biến cố gồm nhiều kết quả",
      "html": "<div class=\"formula\">Nếu có $k$ kết quả đồng khả năng và biến cố $A$ xảy ra ở $m$ kết quả trong đó thì $\\;P(A)=\\dfrac{m}{k}$.</div>\n   <div class=\"example\">Gieo xúc xắc, biến cố “số chấm là số chẵn” xảy ra ở $3$ kết quả ($2,4,6$) trong $6$ kết quả: $P=\\dfrac{3}{6}=\\dfrac{1}{2}$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Gieo một con xúc xắc cân đối. Xác suất để số chấm lớn hơn $4$ là bao nhiêu? (nhập a/b)",
        "answer": "1/3",
        "hint": "Có mấy mặt thoả mãn: $5$ và $6$.",
        "explain": "$\\dfrac{2}{6}=\\dfrac{1}{3}$.",
        "reduced": true
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Xác suất của biến cố nằm giữa $0$ và $1$.",
        "Chắc chắn: $1$. Không thể: $0$.",
        "$k$ biến cố đồng khả năng, luôn xảy ra một: mỗi biến cố có xác suất $\\frac{1}{k}$.",
        "$P(A)=\\frac{m}{k}$ ($m$ kết quả thuận lợi trong $k$ kết quả đồng khả năng)."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Xác suất của một biến cố chắc chắn bằng bao nhiêu?",
      "answer": "1",
      "hint": "Khả năng xảy ra là $100\\%$.",
      "explain": "Biến cố chắc chắn có xác suất $1$."
    },
    {
      "type": "input",
      "q": "Xác suất của một biến cố không thể bằng bao nhiêu?",
      "answer": "0",
      "hint": "Khả năng xảy ra là $0\\%$.",
      "explain": "Biến cố không thể có xác suất $0$."
    },
    {
      "type": "input",
      "q": "Hộp có $15$ quả cầu xanh và $15$ quả cầu đỏ. Lấy ngẫu nhiên $1$ quả. Xác suất lấy được quả đỏ là bao nhiêu? (nhập a/b)",
      "answer": "1/2",
      "hint": "$\\frac{15}{30}$.",
      "explain": "$\\dfrac{15}{30}=\\dfrac{1}{2}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Chọn ngẫu nhiên một số trong bốn số $11;12;13;14$. Xác suất chọn được số nguyên tố là bao nhiêu? (nhập a/b)",
      "answer": "1/2",
      "hint": "Số nguyên tố: $11$ và $13$.",
      "explain": "Có $2$ số nguyên tố trong $4$ số: $\\dfrac{2}{4}=\\dfrac{1}{2}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Thùng có $5$ bóng đỏ, $10$ bóng xanh, $20$ bóng vàng. Lấy ngẫu nhiên $1$ bóng. Xác suất lấy được bóng vàng là bao nhiêu? (nhập a/b)",
      "answer": "4/7",
      "hint": "Tổng số bóng là $35$.",
      "explain": "$\\dfrac{20}{35}=\\dfrac{4}{7}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Hộp có $7$ thẻ ghi các số $2;3;4;5;6;7;8$. Rút ngẫu nhiên $1$ thẻ. Xác suất rút được thẻ ghi số chẵn là bao nhiêu? (nhập a/b)",
      "answer": "4/7",
      "hint": "Số chẵn: $2,4,6,8$.",
      "explain": "$\\dfrac{4}{7}$.",
      "reduced": true
    },
    {
      "type": "mcq",
      "q": "Giá trị nào KHÔNG thể là xác suất của một biến cố?",
      "options": [
        "$0{,}3$",
        "$1{,}2$",
        "$1$",
        "$0$"
      ],
      "answer": 1,
      "hint": "Xác suất luôn nằm trong đoạn từ $0$ đến $1$.",
      "explain": "Xác suất không vượt quá $1$."
    },
    {
      "type": "mcq",
      "q": "Chuyên gia nhận định: đội A thắng $60\\%$, hoà $5\\%$, thua $35\\%$. Kết quả nào nhiều khả năng nhất?",
      "options": [
        "Hoà",
        "Đội A thua",
        "Đội A thắng",
        "Cả ba như nhau"
      ],
      "answer": 2,
      "hint": "So sánh $60\\%, 5\\%, 35\\%$.",
      "explain": "$60\\%$ lớn nhất nên “thắng” có khả năng cao nhất."
    }
  ]
};
