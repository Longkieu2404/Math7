// Bài b29 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b29",
  "goals": [
    "Nhận biết biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🎲",
      "title": "Chắc xảy ra hay may rủi?",
      "html": "<p>Có những sự việc ta <b>không thể biết trước</b> có xảy ra hay không: “Ngày mai trời mưa”, “Gieo xúc xắc được mặt 6”.</p>\n   <p>Nhưng cũng có những việc ta <b>biết chắc</b>: “Nước đun tới $100^\\circ$C (điều kiện thường) sẽ sôi”.</p>\n   <p>Các hiện tượng, sự kiện trong tự nhiên và cuộc sống gọi chung là <b>biến cố</b>.</p>"
    },
    {
      "type": "concept",
      "title": "Ba loại biến cố",
      "html": "<ul><li><b>Biến cố chắc chắn</b>: biết trước được <b>luôn xảy ra</b>.</li>\n   <li><b>Biến cố không thể</b>: biết trước được <b>không bao giờ xảy ra</b>.</li>\n   <li><b>Biến cố ngẫu nhiên</b>: <b>không thể biết trước</b> được có xảy ra hay không.</li></ul>\n   <div class=\"example\"><b>Ví dụ:</b> Rút một thẻ từ hộp có 4 thẻ ghi $1;2;3;6$. “Rút được thẻ ghi số nhỏ hơn 7” là biến cố chắc chắn; “Rút được thẻ ghi số lớn hơn 10” là biến cố không thể; “Rút được thẻ ghi số nguyên tố” là biến cố ngẫu nhiên (chỉ thẻ $2$ và $3$ thoả).</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Biến cố: “Ngày mai Mặt Trời mọc ở phía tây.”",
        "options": [
          "Chắc chắn",
          "Không thể",
          "Ngẫu nhiên"
        ],
        "answer": 1,
        "hint": "Mặt Trời luôn mọc ở hướng nào?",
        "explain": "Mặt Trời không bao giờ mọc ở phía tây nên đây là biến cố không thể."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Gieo một con xúc xắc. Biến cố: “Số chấm xuất hiện bé hơn 7.”",
        "options": [
          "Chắc chắn",
          "Không thể",
          "Ngẫu nhiên"
        ],
        "answer": 0,
        "hint": "Số chấm lớn nhất là mấy?",
        "explain": "Số chấm chỉ có thể là $1,\\dots,6$, luôn bé hơn $7$: biến cố chắc chắn."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Gieo hai con xúc xắc. Biến cố: “Tổng số chấm bằng 7.”",
        "options": [
          "Chắc chắn",
          "Không thể",
          "Ngẫu nhiên"
        ],
        "answer": 2,
        "hint": "Có thể xảy ra, nhưng không chắc.",
        "explain": "Có lần được tổng $7$ (ví dụ $3+4$), có lần không: biến cố ngẫu nhiên."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Biến cố chắc chắn: luôn xảy ra.",
        "Biến cố không thể: không bao giờ xảy ra.",
        "Biến cố ngẫu nhiên: không biết trước có xảy ra hay không.",
        "Muốn phân loại: liệt kê các kết quả có thể xảy ra rồi so với điều kiện của biến cố."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Một túi có $5$ bi trắng và $5$ bi đen. Lấy ngẫu nhiên $1$ viên. Biến cố “Lấy được bi đỏ” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 1,
      "hint": "Trong túi có bi đỏ không?",
      "explain": "Túi không có bi đỏ nên không bao giờ xảy ra."
    },
    {
      "type": "mcq",
      "q": "Một túi có $5$ bi trắng và $5$ bi đen. Lấy $1$ viên. Biến cố “Lấy được bi trắng hoặc bi đen” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 0,
      "hint": "Mọi viên bi trong túi đều có màu gì?",
      "explain": "Mọi viên bi đều là trắng hoặc đen nên luôn xảy ra."
    },
    {
      "type": "mcq",
      "q": "Một túi có $5$ bi trắng và $5$ bi đen. Lấy $1$ viên. Biến cố “Lấy được bi trắng” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 2,
      "hint": "Có cả bi trắng và bi đen.",
      "explain": "Có thể lấy được bi trắng hoặc bi đen, không biết trước."
    },
    {
      "type": "mcq",
      "q": "Gieo một con xúc xắc. Biến cố “Số chấm lớn hơn 6” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 1,
      "hint": "Số chấm tối đa là mấy?",
      "explain": "Không có mặt nào nhiều hơn $6$ chấm."
    },
    {
      "type": "mcq",
      "q": "Biến cố “Tháng Hai năm sau có 31 ngày” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 1,
      "hint": "Tháng Hai có tối đa bao nhiêu ngày?",
      "explain": "Tháng Hai chỉ có $28$ hoặc $29$ ngày."
    },
    {
      "type": "mcq",
      "q": "Biến cố “Trong điều kiện thường, nước đun đến $100^\\circ$C thì sôi” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 0,
      "hint": "Đây là hiện tượng vật lí quen thuộc.",
      "explain": "Điều kiện thường, nước luôn sôi ở $100^\\circ$C."
    },
    {
      "type": "mcq",
      "q": "Hai bạn mỗi người gieo một con xúc xắc. Biến cố “Tổng số chấm lớn hơn 1” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 0,
      "hint": "Tổng nhỏ nhất là $1+1$.",
      "explain": "Tổng nhỏ nhất bằng $2$, luôn lớn hơn $1$."
    },
    {
      "type": "mcq",
      "q": "Hộp có $4$ thẻ ghi $1;2;3;6$. Rút ngẫu nhiên một thẻ. Biến cố “Rút được thẻ ghi số nguyên tố” là biến cố:",
      "options": [
        "Chắc chắn",
        "Không thể",
        "Ngẫu nhiên"
      ],
      "answer": 2,
      "hint": "Thẻ nào ghi số nguyên tố?",
      "explain": "Thẻ $2$, $3$ là số nguyên tố, thẻ $1$, $6$ thì không nên biến cố ngẫu nhiên."
    }
  ]
};
