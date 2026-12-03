// Bài h3 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "h3",
  "goals": [
    "Đổi đơn vị đo bằng tỉ lệ thuận",
    "Tính phần trăm tăng, giảm",
    "Hiểu lãi suất và Quy tắc 72"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🌍",
      "title": "Toán học trong đời sống",
      "html": "<p>Đi du lịch nước ngoài bạn gặp inch, foot, pound; đi mua sắm bạn gặp giảm giá $15\\%$; gửi tiền tiết kiệm bạn gặp lãi suất. Tất cả đều dùng <b>đại lượng tỉ lệ thuận</b>!</p>"
    },
    {
      "type": "concept",
      "title": "Đổi đơn vị đo",
      "html": "<p>Hai cách đo của cùng một đại lượng tỉ lệ thuận với nhau, ví dụ:</p>\n   <ul><li>$1$ inch (in) $=2{,}54$ cm; &nbsp; $1$ foot (ft) $=12$ in.</li>\n   <li>$1$ pound (lb) $\\approx0{,}4536$ kg.</li></ul>\n   <div class=\"example\">Cầu thủ cao $6$ ft: $6\\cdot12=72$ in; $72\\cdot2{,}54=182{,}88$ cm.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một cầu thủ cao $6$ ft. Chiều cao của cầu thủ đó là bao nhiêu cm? (làm tròn đến hàng phần trăm nếu cần)",
        "answer": "182.88",
        "hint": "$6\\text{ ft}=6\\cdot12$ in.",
        "explain": "$72\\cdot2{,}54=182{,}88$ (cm)."
      }
    },
    {
      "type": "concept",
      "title": "Tăng, giảm theo phần trăm",
      "html": "<div class=\"formula\">Giảm giá $p\\%$: giá mới $=$ giá cũ $\\cdot\\left(1-\\dfrac{p}{100}\\right)$.<br>Tăng $p\\%$: giá mới $=$ giá cũ $\\cdot\\left(1+\\dfrac{p}{100}\\right)$.</div>\n   <div class=\"example\">Áo giá $300$ nghìn, giảm $15\\%$: $300\\cdot0{,}85=255$ nghìn đồng.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một mặt hàng giá $250$ nghìn đồng được tăng giá $8\\%$. Giá mới là bao nhiêu nghìn đồng?",
        "answer": "270",
        "hint": "$250\\cdot(1+0{,}08)$.",
        "explain": "$250\\cdot1{,}08=270$ (nghìn đồng)."
      }
    },
    {
      "type": "concept",
      "title": "Lãi suất và Quy tắc 72",
      "html": "<p>Gửi tiết kiệm với lãi suất $r\\%$/năm thì sau $1$ năm, số tiền (gốc + lãi) $=$ gốc $\\cdot\\left(1+\\dfrac{r}{100}\\right)$.</p>\n   <div class=\"formula\"><b>Quy tắc 72:</b> với lãi suất $r\\%$/năm, sau khoảng $t=\\dfrac{72}{r}$ năm thì số tiền gấp đôi.</div>\n   <div class=\"example\">Lãi suất $6\\%$/năm: sau khoảng $\\dfrac{72}{6}=12$ năm tiền gấp đôi.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Gửi tiết kiệm với lãi suất $9\\%$/năm. Theo Quy tắc 72, sau khoảng bao nhiêu năm thì số tiền gấp đôi?",
        "answer": "8",
        "hint": "$t=\\frac{72}{r}$.",
        "explain": "$t=\\dfrac{72}{9}=8$ (năm)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Đổi đơn vị: nhân với hệ số tỉ lệ ($1$ in $=2{,}54$ cm).",
        "Giảm $p\\%$: nhân $(1-\\frac{p}{100})$; tăng $p\\%$: nhân $(1+\\frac{p}{100})$.",
        "Quy tắc 72: $t\\approx\\frac{72}{r}$ năm để tiền gấp đôi."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Một đoạn dây dài $10$ in. Đổi ra xăng-ti-mét (cm).",
      "answer": "25.4",
      "hint": "$1$ in $=2{,}54$ cm.",
      "explain": "$10\\cdot2{,}54=25{,}4$ (cm)."
    },
    {
      "type": "input",
      "q": "Một bao gạo nặng $50$ lb. Đổi ra ki-lô-gam (lấy $1$ lb $=0{,}4536$ kg).",
      "answer": "22.68",
      "hint": "Nhân với $0{,}4536$.",
      "explain": "$50\\cdot0{,}4536=22{,}68$ (kg)."
    },
    {
      "type": "input",
      "q": "Áo giá $300$ nghìn đồng được giảm $15\\%$. Giá sau khi giảm là bao nhiêu nghìn đồng?",
      "answer": "255",
      "hint": "$300\\cdot0{,}85$.",
      "explain": "$300\\cdot0{,}85=255$."
    },
    {
      "type": "input",
      "q": "Theo Quy tắc 72, lãi suất $6\\%$/năm thì sau khoảng bao nhiêu năm tiền gấp đôi?",
      "answer": "12",
      "hint": "$\\frac{72}{6}$.",
      "explain": "$12$ năm."
    },
    {
      "type": "input",
      "q": "Muốn số tiền gấp đôi sau $5$ năm, lãi suất mỗi năm khoảng bao nhiêu phần trăm? (theo Quy tắc 72)",
      "answer": "14.4",
      "hint": "$r=\\frac{72}{t}$.",
      "explain": "$r=\\dfrac{72}{5}=14{,}4\\%$."
    },
    {
      "type": "input",
      "q": "Gửi $120$ triệu đồng với lãi suất $5{,}6\\%$/năm. Sau $1$ năm tổng số tiền (gốc và lãi) là bao nhiêu triệu đồng?",
      "answer": "126.72",
      "hint": "$120\\cdot(1+0{,}056)$.",
      "explain": "$120\\cdot1{,}056=126{,}72$ (triệu đồng)."
    },
    {
      "type": "mcq",
      "q": "Giảm giá $20\\%$ nghĩa là giá mới bằng bao nhiêu phần trăm giá cũ?",
      "options": [
        "$80\\%$",
        "$20\\%$",
        "$120\\%$",
        "$100\\%$"
      ],
      "answer": 0,
      "hint": "$100\\%-20\\%$.",
      "explain": "Giá mới $=100\\%-20\\%=80\\%$ giá cũ."
    }
  ]
};
