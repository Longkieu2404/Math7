// Bài b9 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b9",
  "goals": [
    "Nhận biết góc so le trong, đồng vị, trong cùng phía",
    "Biết dấu hiệu nhận biết hai đường thẳng song song",
    "Biết vẽ hai đường thẳng song song bằng êke"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏠",
      "title": "Thanh ngang trên mái nhà có song song không?",
      "html": "<p>Người thợ muốn kiểm tra các thanh ngang trên mái nhà có <b>song song</b> không. Chỉ cần kiểm tra chúng có cùng vuông góc với một thanh dọc hay không. Vì sao đúng? Bài học sẽ cho câu trả lời.</p>"
    },
    {
      "type": "concept",
      "title": "Các góc tạo bởi một đường thẳng cắt hai đường thẳng",
      "html": "<p>Đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ tạo ra <b>8 góc</b>. Có ba loại cặp góc đáng chú ý:</p>\n   <ul><li><b>So le trong</b>: nằm trong hai đường thẳng $a,b$, ở hai phía của $c$.</li>\n   <li><b>Đồng vị</b>: cùng vị trí ở mỗi đỉnh (ví dụ cùng ở phía trên-phải).</li>\n   <li><b>Trong cùng phía</b>: nằm trong $a,b$ và cùng một phía của $c$.</li></ul>"
    },
    {
      "type": "widget",
      "widget": "parallel",
      "title": "Khám phá các cặp góc",
      "html": "<p>Bấm từng nhóm góc rồi kéo $\\alpha$. Chú ý: khi hai đường thẳng $a$, $b$ song song thì <b>so le trong bằng nhau, đồng vị bằng nhau, trong cùng phía bù nhau</b>.</p>",
      "props": {
        "mode": "alt"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Trong hình, hai góc so le trong khi $a\\parallel b$ có quan hệ nào?",
        "options": [
          "Bằng nhau",
          "Bù nhau (tổng $180^\\circ$)",
          "Phụ nhau (tổng $90^\\circ$)",
          "Không có quan hệ"
        ],
        "answer": 0,
        "hint": "Dùng nút “So le trong” trong hình.",
        "explain": "Hai góc so le trong bằng nhau."
      }
    },
    {
      "type": "concept",
      "title": "Dấu hiệu nhận biết hai đường thẳng song song",
      "html": "<div class=\"formula\">Nếu đường thẳng $c$ cắt hai đường thẳng $a, b$ và trong các góc tạo thành có <b>một cặp góc so le trong bằng nhau</b> (hoặc <b>một cặp góc đồng vị bằng nhau</b>) thì $a\\parallel b$.</div>\n   <p><b>Nhận xét:</b> hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau — đó là lí do người thợ chỉ cần kiểm tra thanh ngang cùng vuông góc với thanh dọc.</p>\n   <p><b>Vẽ đường thẳng đi qua $A$ song song với $a$ bằng êke:</b> áp một cạnh êke vào đường thẳng $a$, trượt theo thước thẳng đến khi cạnh ấy đi qua $A$ rồi vẽ.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Đường thẳng $c$ cắt $a,b$ và có cặp góc so le trong bằng nhau (cùng bằng $55^\\circ$). Hai đường thẳng $a, b$:",
        "options": [
          "Cắt nhau",
          "Song song với nhau",
          "Vuông góc với nhau",
          "Chưa biết được"
        ],
        "answer": 1,
        "hint": "Dùng dấu hiệu nhận biết hai đường thẳng song song.",
        "explain": "Có một cặp so le trong bằng nhau nên $a\\parallel b$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Một đường thẳng cắt hai đường thẳng tạo 8 góc: so le trong, đồng vị, trong cùng phía.",
        "Cặp so le trong bằng nhau hoặc cặp đồng vị bằng nhau ⇒ hai đường thẳng song song.",
        "Hai đường thẳng cùng vuông góc với đường thứ ba ⇒ song song."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Dấu hiệu nhận biết hai đường thẳng song song:",
      "options": [
        "Có một cặp góc kề bù",
        "Có một cặp góc đối đỉnh",
        "Có một cặp góc phụ nhau",
        "Có một cặp góc so le trong bằng nhau"
      ],
      "answer": 3,
      "hint": "Xem phần “Dấu hiệu nhận biết”.",
      "explain": "Cặp so le trong (hoặc đồng vị) bằng nhau ⇒ song song."
    },
    {
      "type": "input",
      "q": "Biết $a\\parallel b$. Một góc đồng vị có số đo $70^\\circ$. Góc đồng vị tương ứng bằng bao nhiêu độ?",
      "answer": "70",
      "hint": "Hai góc đồng vị bằng nhau.",
      "explain": "$70^\\circ$."
    },
    {
      "type": "input",
      "q": "Biết $a\\parallel b$. Tổng hai góc trong cùng phía bằng bao nhiêu độ?",
      "answer": "180",
      "hint": "Trong cùng phía bù nhau.",
      "explain": "$180^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì:",
      "options": [
        "Song song với nhau",
        "Cắt nhau",
        "Trùng nhau",
        "Vuông góc với nhau"
      ],
      "answer": 0,
      "hint": "Đây là nhận xét sau dấu hiệu.",
      "explain": "Chúng song song với nhau."
    },
    {
      "type": "input",
      "q": "Biết $a\\parallel b$, một góc đồng vị bằng $65^\\circ$. Góc kề bù với một trong các góc đó bằng bao nhiêu độ?",
      "answer": "115",
      "hint": "$180^\\circ-65^\\circ$.",
      "explain": "$115^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Người ta dùng dụng cụ nào để vẽ đường thẳng đi qua một điểm và song song với một đường thẳng cho trước?",
      "options": [
        "Chỉ compa",
        "Êke và thước thẳng",
        "Thước đo độ chia khoảng cách",
        "Máy tính cầm tay"
      ],
      "answer": 1,
      "hint": "Áp êke vào đường thẳng đã cho rồi trượt theo thước.",
      "explain": "Dùng êke và thước thẳng."
    },
    {
      "type": "mcq",
      "q": "Đường thẳng $c$ cắt $a,b$ và có hai góc đồng vị bằng nhau. Kết luận:",
      "options": [
        "$a\\perp b$",
        "$a$ cắt $b$",
        "$a\\parallel b$",
        "Không kết luận được"
      ],
      "answer": 2,
      "hint": "Dấu hiệu đồng vị.",
      "explain": "$a\\parallel b$."
    },
    {
      "type": "input",
      "q": "Biết $a\\parallel b$, hai góc so le trong, một góc bằng $125^\\circ$. Góc còn lại bằng bao nhiêu độ?",
      "answer": "125",
      "hint": "So le trong bằng nhau.",
      "explain": "$125^\\circ$."
    }
  ]
};
