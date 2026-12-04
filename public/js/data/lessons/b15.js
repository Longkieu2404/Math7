// Bài b15 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b15",
  "goals": [
    "Biết các trường hợp bằng nhau của hai tam giác vuông",
    "Vận dụng để giải thích và chứng minh"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏫",
      "title": "Bóng của hai cột cờ",
      "html": "<p>Hai chiếc cột dựng thẳng đứng, cao bằng nhau. Buổi chiều, tia nắng tạo với hai cột các góc xem như bằng nhau. Bạn Tròn nói bóng hai cột dài bằng nhau. Đúng không? Ta dùng tam giác vuông bằng nhau để giải thích!</p>"
    },
    {
      "type": "concept",
      "title": "Hai trường hợp suy ra từ trường hợp chung",
      "html": "<p>Tam giác vuông có góc vuông, nên chỉ cần thêm <b>hai yếu tố</b> là đủ:</p>\n   <ul><li><b>Hai cạnh góc vuông</b> bằng nhau từng đôi một (c.g.c: góc vuông xen giữa).</li>\n   <li><b>Một cạnh góc vuông và một góc nhọn kề cạnh ấy</b> bằng nhau (g.c.g).</li>\n   <li><b>Cạnh huyền và một góc nhọn</b> bằng nhau.</li></ul>\n   <p>Quay lại bài toán cột cờ: mỗi cột cùng bóng tạo thành tam giác vuông. Hai cột cao bằng nhau (cạnh góc vuông) và tia nắng làm với cột các góc nhọn bằng nhau ⇒ hai tam giác vuông bằng nhau ⇒ bóng dài bằng nhau. Bạn Tròn đúng!</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tam giác vuông có cạnh huyền bằng nhau và một góc nhọn bằng nhau. Hai tam giác đó:",
        "options": [
          "Bằng nhau",
          "Chưa chắc bằng nhau",
          "Không bằng nhau",
          "Chỉ bằng nhau khi biết cạnh góc vuông"
        ],
        "answer": 0,
        "hint": "Có ba trường hợp ở trên.",
        "explain": "Cạnh huyền – góc nhọn: bằng nhau."
      }
    },
    {
      "type": "concept",
      "title": "Trường hợp đặc biệt: cạnh huyền – cạnh góc vuông",
      "html": "<div class=\"formula\">Nếu <b>cạnh huyền và một cạnh góc vuông</b> của tam giác vuông này bằng cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.</div>\n   <p>Bốn trường hợp của tam giác vuông: <b>hai cạnh góc vuông</b>; <b>cạnh góc vuông – góc nhọn kề</b>; <b>cạnh huyền – góc nhọn</b>; <b>cạnh huyền – cạnh góc vuông</b>.</p>\n   <div class=\"example\"><b>Ví dụ:</b> $AB\\perp BC$, $AD\\perp CD$, $\\widehat{BAC}=\\widehat{DAC}$. Hai tam giác vuông $BAC$ và $DAC$ có $AC$ chung (cạnh huyền) và $\\widehat{BAC}=\\widehat{DAC}$ ⇒ $\\triangle BAC=\\triangle DAC$ (cạnh huyền – góc nhọn).</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai tam giác vuông có một cạnh góc vuông bằng nhau. Chỉ với điều đó:",
        "options": [
          "Chắc chắn bằng nhau",
          "Chắc chắn không bằng nhau",
          "Luôn có cạnh huyền bằng nhau",
          "Chưa đủ để kết luận bằng nhau"
        ],
        "answer": 3,
        "hint": "Cần thêm một yếu tố nữa.",
        "explain": "Cần thêm một yếu tố (cạnh góc vuông kia, góc nhọn, hoặc cạnh huyền)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Tam giác vuông bằng nhau khi: hai cạnh góc vuông; hoặc cạnh góc vuông – góc nhọn kề; hoặc cạnh huyền – góc nhọn; hoặc cạnh huyền – cạnh góc vuông.",
        "Vì đã có sẵn một góc vuông nên chỉ cần thêm hai yếu tố."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Hai tam giác vuông có hai cạnh góc vuông bằng nhau từng đôi một. Chúng:",
      "options": [
        "Bằng nhau",
        "Không bằng nhau",
        "Chưa chắc bằng nhau",
        "Chỉ bằng nhau khi có cạnh huyền"
      ],
      "answer": 0,
      "hint": "Hai cạnh và góc vuông xen giữa.",
      "explain": "Bằng nhau (c.g.c)."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác vuông có cạnh huyền và một góc nhọn bằng nhau. Chúng:",
      "options": [
        "Không bằng nhau",
        "Bằng nhau",
        "Chưa chắc bằng nhau",
        "Chỉ bằng nhau khi biết thêm hai cạnh góc vuông"
      ],
      "answer": 1,
      "hint": "Trường hợp cạnh huyền – góc nhọn.",
      "explain": "Bằng nhau."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác vuông có cạnh huyền bằng nhau và một cạnh góc vuông bằng nhau. Chúng:",
      "options": [
        "Chưa chắc bằng nhau",
        "Không bằng nhau",
        "Bằng nhau",
        "Chỉ bằng nhau khi các góc nhọn bằng nhau"
      ],
      "answer": 2,
      "hint": "Trường hợp đặc biệt.",
      "explain": "Bằng nhau."
    },
    {
      "type": "input",
      "q": "$\\triangle ABC=\\triangle DEF$ (vuông tại $A$ và $D$), $\\widehat{B}=35^\\circ$. Tính $\\widehat{F}$ (độ).",
      "answer": "55",
      "hint": "$\\widehat{F}=\\widehat{C}$ và hai góc nhọn phụ nhau.",
      "explain": "$\\widehat{C}=90^\\circ-35^\\circ=55^\\circ=\\widehat{F}$."
    },
    {
      "type": "mcq",
      "q": "Hai tam giác vuông có một cạnh góc vuông bằng nhau. Kết luận nào đúng?",
      "options": [
        "Chắc chắn bằng nhau",
        "Chắc chắn không bằng nhau",
        "Có cạnh huyền bằng nhau",
        "Chưa đủ điều kiện để kết luận"
      ],
      "answer": 3,
      "hint": "Cần thêm yếu tố.",
      "explain": "Chưa đủ."
    },
    {
      "type": "input",
      "q": "Hai tam giác vuông bằng nhau theo trường hợp cạnh huyền – cạnh góc vuông. Cạnh huyền của tam giác thứ nhất là $5$ cm. Cạnh huyền của tam giác thứ hai là bao nhiêu cm?",
      "answer": "5",
      "hint": "Cạnh huyền bằng cạnh huyền.",
      "explain": "$5$ cm."
    },
    {
      "type": "mcq",
      "q": "Bóng của hai cột cao bằng nhau, tia nắng tạo với cột các góc bằng nhau thì dài bằng nhau vì:",
      "options": [
        "Hai tam giác vuông tạo bởi cột và bóng bằng nhau",
        "Mặt Trời ở rất xa",
        "Hai cột song song",
        "Hai cột ở cạnh nhau"
      ],
      "answer": 0,
      "hint": "Cột và bóng là hai cạnh góc vuông.",
      "explain": "Hai tam giác vuông bằng nhau (cạnh góc vuông – góc nhọn kề)."
    },
    {
      "type": "input",
      "q": "Tam giác vuông có một góc nhọn $40^\\circ$. Góc nhọn còn lại bằng bao nhiêu độ?",
      "answer": "50",
      "hint": "Hai góc nhọn của tam giác vuông phụ nhau.",
      "explain": "$90^\\circ-40^\\circ=50^\\circ$."
    }
  ]
};
