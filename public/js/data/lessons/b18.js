// Bài b18 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b18",
  "goals": [
    "Đọc dữ liệu từ biểu đồ hình quạt tròn",
    "Tính tỉ lệ phần trăm các phần trong tổng",
    "Vẽ và mô tả biểu đồ hình quạt tròn"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏊",
      "title": "Học sinh bơi như thế nào?",
      "html": "<p>Khảo sát $500$ học sinh một trường: $250$ em bơi thành thạo, $175$ em biết bơi nhưng chưa thành thạo, $75$ em chưa biết bơi. Làm sao nhìn <b>một lần</b> là thấy mỗi nhóm chiếm bao nhiêu phần?</p>"
    },
    {
      "type": "concept",
      "title": "Biểu đồ hình quạt tròn",
      "html": "<div class=\"formula\">Biểu đồ hình quạt tròn dùng để biểu diễn <b>tỉ lệ phần trăm</b> của các phần trong một tổng. <b>Cả hình tròn là $100\\%$</b>, mỗi phần là một hình quạt.</div>\n   <p>Tỉ lệ của một nhóm $=\\dfrac{\\text{số lượng nhóm đó}}{\\text{tổng số}}\\cdot100\\%$.</p>\n   <p>Biểu đồ giúp so sánh nhanh: hình quạt càng lớn thì tỉ lệ càng lớn. Tổng các tỉ lệ luôn bằng $100\\%$.</p>"
    },
    {
      "type": "widget",
      "widget": "chart",
      "title": "Thử vẽ biểu đồ hình quạt tròn",
      "html": "<p>Kéo các thanh trượt để thay đổi số lượng, quan sát tỉ lệ và hình quạt thay đổi. Lúc đầu: $250$, $175$, $75$ em.</p>",
      "props": {
        "type": "pie"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Trong $500$ học sinh có $250$ em bơi thành thạo. Tỉ lệ học sinh bơi thành thạo là bao nhiêu phần trăm?",
        "answer": "50",
        "hint": "$\\frac{250}{500}\\cdot100\\%$.",
        "explain": "$\\dfrac{250}{500}=50\\%$."
      }
    },
    {
      "type": "concept",
      "title": "Đọc biểu đồ và vẽ biểu đồ",
      "html": "<ul><li><b>Đọc</b>: nhìn tiêu đề, chú giải (màu ↔ nhóm), tỉ lệ ghi trên mỗi hình quạt.</li>\n   <li><b>Tính số lượng từ tỉ lệ</b>: số lượng $=$ tổng $\\cdot$ tỉ lệ. Ví dụ $200$ học sinh, $30\\%$ thích bóng đá: $200\\cdot30\\%=60$ em.</li>\n   <li><b>Vẽ</b>: tính tỉ lệ từng nhóm (cộng lại $100\\%$), rồi chia hình tròn thành các hình quạt tương ứng.</li></ul>\n   <p>Mở rộng: cả hình tròn ứng với $360^\\circ$ nên $1\\%$ ứng với $3{,}6^\\circ$. Hình quạt $25\\%$ có góc ở tâm $90^\\circ$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Lớp có $200$ học sinh, $30\\%$ thích bóng đá. Có bao nhiêu em thích bóng đá?",
        "answer": "60",
        "hint": "$200\\cdot0{,}3$.",
        "explain": "$200\\cdot30\\%=60$ (em)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Cả hình tròn $=100\\%$; các hình quạt có tổng tỉ lệ $100\\%$.",
        "Tỉ lệ $=\\frac{\\text{số lượng}}{\\text{tổng}}\\cdot100\\%$.",
        "Số lượng $=$ tổng $\\cdot$ tỉ lệ.",
        "Góc ở tâm $=$ tỉ lệ $\\cdot360^\\circ$ (mở rộng)."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "$500$ học sinh, $250$ em bơi thành thạo. Tỉ lệ phần trăm là bao nhiêu?",
      "answer": "50",
      "hint": "$250:500$.",
      "explain": "$50\\%$."
    },
    {
      "type": "input",
      "q": "$500$ học sinh, $175$ em biết bơi nhưng chưa thành thạo. Tỉ lệ phần trăm là bao nhiêu?",
      "answer": "35",
      "hint": "$175:500$.",
      "explain": "$35\\%$."
    },
    {
      "type": "input",
      "q": "Trong biểu đồ hình quạt, các nhóm chiếm $10\\%$, $20\\%$, $20\\%$ và nhóm còn lại. Nhóm còn lại chiếm bao nhiêu phần trăm?",
      "answer": "50",
      "hint": "Tổng là $100\\%$.",
      "explain": "$100\\%-(10+20+20)\\%=50\\%$."
    },
    {
      "type": "input",
      "q": "Lớp có $200$ học sinh, $30\\%$ thích bóng đá. Có bao nhiêu em thích bóng đá?",
      "answer": "60",
      "hint": "$200\\cdot0{,}3$.",
      "explain": "$60$ em."
    },
    {
      "type": "mcq",
      "q": "Hình quạt chiếm $25\\%$ hình tròn. Nó là bao nhiêu phần của hình tròn?",
      "options": [
        "Một nửa",
        "Một phần tư",
        "Một phần ba",
        "Ba phần tư"
      ],
      "answer": 1,
      "hint": "$25\\%=\\frac{25}{100}$.",
      "explain": "$25\\%=\\dfrac{1}{4}$."
    },
    {
      "type": "input",
      "q": "Thư viện có $500$ quyển, sách giáo khoa chiếm $40\\%$. Có bao nhiêu quyển sách giáo khoa?",
      "answer": "200",
      "hint": "$500\\cdot0{,}4$.",
      "explain": "$200$ quyển."
    },
    {
      "type": "mcq",
      "q": "Biểu đồ hình quạt tròn thích hợp để:",
      "options": [
        "Biểu diễn sự thay đổi theo thời gian",
        "Đo chiều cao",
        "So sánh tỉ lệ các phần trong một tổng",
        "Vẽ đồ thị hàm số"
      ],
      "answer": 2,
      "hint": "Cả hình tròn là $100\\%$.",
      "explain": "Dùng để so sánh tỉ lệ các phần."
    },
    {
      "type": "input",
      "q": "Hình quạt $25\\%$ có góc ở tâm bằng bao nhiêu độ?",
      "answer": "90",
      "hint": "$25\\%\\cdot360^\\circ$.",
      "explain": "$0{,}25\\cdot360^\\circ=90^\\circ$."
    }
  ]
};
