// Bài b36 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b36",
  "goals": [
    "Nhận biết các yếu tố của hình hộp chữ nhật, hình lập phương",
    "Tính diện tích xung quanh, diện tích toàn phần",
    "Tính thể tích"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🎁",
      "title": "Những chiếc hộp quanh ta",
      "html": "<p>Hộp quà, viên gạch, thùng hàng, khối rubik… đều có dạng <b>hình hộp chữ nhật</b> hoặc <b>hình lập phương</b>. Hình lập phương là hình hộp chữ nhật đặc biệt có ba kích thước bằng nhau.</p>"
    },
    {
      "type": "concept",
      "title": "Các yếu tố của hình hộp chữ nhật",
      "html": "<p>Hình hộp chữ nhật có <b>6 mặt</b> (đều là hình chữ nhật), <b>8 đỉnh</b>, <b>12 cạnh</b> và <b>4 đường chéo</b> (nối hai đỉnh không cùng nằm trên một mặt).</p>\n   <p>Ba kích thước: <b>chiều dài $a$, chiều rộng $b$, chiều cao $c$</b>. Hình lập phương có $a=b=c$ và 6 mặt đều là hình vuông.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một hình hộp chữ nhật có bao nhiêu đường chéo?",
        "answer": "4",
        "hint": "Mỗi đường chéo nối hai đỉnh “đối diện”.",
        "explain": "Hình hộp chữ nhật có $4$ đường chéo."
      }
    },
    {
      "type": "widget",
      "widget": "box3d",
      "title": "Thay đổi kích thước hộp",
      "html": "<p>Kéo các thanh trượt để thay đổi $a, b, c$ và xem diện tích, thể tích thay đổi thế nào. Thử làm $a=b=c$ để được hình lập phương!</p>",
      "props": {
        "mode": "box"
      }
    },
    {
      "type": "concept",
      "title": "Công thức",
      "html": "<div class=\"formula\">Hình hộp chữ nhật (dài $a$, rộng $b$, cao $c$):<br>\n   Diện tích xung quanh: $S_{xq}=2(a+b)\\cdot c$<br>\n   Diện tích toàn phần: $S_{tp}=S_{xq}+2ab$<br>\n   Thể tích: $V=a\\cdot b\\cdot c$</div>\n   <div class=\"formula\">Hình lập phương cạnh $a$: $S_{xq}=4a^2$,&nbsp; $S_{tp}=6a^2$,&nbsp; $V=a^3$</div>\n   <p>⚠️ Các kích thước phải cùng đơn vị đo. $1\\ \\text{dm}^3=1$ lít $=1000\\ \\text{cm}^3$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Khay đựng thức ăn dạng hình hộp chữ nhật dài $27$ cm, rộng $20$ cm, cao $10$ cm. Tính diện tích xung quanh (cm²).",
        "answer": "940",
        "hint": "$S_{xq}=2(a+b)c$.",
        "explain": "$2(27+20)\\cdot10=940$ (cm²)."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hộp sữa hình hộp chữ nhật có đáy $10\\times10$ cm và cao $15$ cm. Tính thể tích (cm³).",
        "answer": "1500",
        "hint": "$V=abc$.",
        "explain": "$10\\cdot10\\cdot15=1500$ (cm³)."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hình lập phương có diện tích xung quanh $100$ cm². Tính thể tích (cm³).",
        "answer": "125",
        "hint": "$4a^2=100\\Rightarrow a=?$",
        "explain": "$a^2=25$ nên $a=5$ cm; $V=5^3=125$ (cm³)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Hình hộp chữ nhật: 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.",
        "$S_{xq}=2(a+b)c$; $S_{tp}=S_{xq}+2ab$; $V=abc$.",
        "Hình lập phương: $S_{xq}=4a^2$; $S_{tp}=6a^2$; $V=a^3$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tính thể tích hình hộp chữ nhật có kích thước $6\\times5\\times4$ (cm³).",
      "answer": "120",
      "hint": "$V=abc$.",
      "explain": "$6\\cdot5\\cdot4=120$."
    },
    {
      "type": "input",
      "q": "Tính diện tích xung quanh hình hộp chữ nhật có $a=4$, $b=3$, $c=5$ (cm²).",
      "answer": "70",
      "hint": "$2(a+b)c$.",
      "explain": "$2(4+3)\\cdot5=70$."
    },
    {
      "type": "input",
      "q": "Tính diện tích toàn phần của hình lập phương cạnh $3$ cm (cm²).",
      "answer": "54",
      "hint": "$S_{tp}=6a^2$.",
      "explain": "$6\\cdot9=54$."
    },
    {
      "type": "input",
      "q": "Thùng xe đông lạnh hình hộp chữ nhật dài $5{,}6$ m, rộng $2$ m, cao $2$ m. Tính thể tích (m³).",
      "answer": "22.4",
      "hint": "$V=abc$.",
      "explain": "$5{,}6\\cdot2\\cdot2=22{,}4$ (m³)."
    },
    {
      "type": "input",
      "q": "Bể nước dài $2$ m, rộng $1{,}5$ m. Đổ vào $1{,}2$ m³ nước. Mực nước cao bao nhiêu mét?",
      "answer": "0.4",
      "hint": "Thể tích nước $=$ dài × rộng × chiều cao mực nước.",
      "explain": "$h=\\dfrac{1{,}2}{2\\cdot1{,}5}=0{,}4$ (m)."
    },
    {
      "type": "input",
      "q": "Hộp sữa $1$ lít ($1000$ cm³) hình hộp chữ nhật, cao $20$ cm, dài $10$ cm. Chiều rộng là bao nhiêu cm?",
      "answer": "5",
      "hint": "$abc=1000$.",
      "explain": "$b=\\dfrac{1000}{10\\cdot20}=5$ (cm)."
    },
    {
      "type": "mcq",
      "q": "Một lít bằng bao nhiêu xăng-ti-mét khối?",
      "options": [
        "$100$ cm³",
        "$1000$ cm³",
        "$10$ cm³",
        "$10\\,000$ cm³"
      ],
      "answer": 1,
      "hint": "$1\\ \\text{dm}^3=1$ lít, $1\\ \\text{dm}=10\\ \\text{cm}$.",
      "explain": "$1\\ \\text{dm}^3=10\\cdot10\\cdot10=1000\\ \\text{cm}^3$."
    },
    {
      "type": "input",
      "q": "Khay làm đá có $18$ ngăn, mỗi ngăn là hình lập phương cạnh $2$ cm. Tổng thể tích các ngăn là bao nhiêu cm³?",
      "answer": "144",
      "hint": "Thể tích mỗi ngăn $=2^3$.",
      "explain": "$18\\cdot8=144$ (cm³)."
    }
  ]
};
