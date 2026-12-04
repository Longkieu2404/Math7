// Bài b37 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b37",
  "goals": [
    "Nhận biết hình lăng trụ đứng tam giác, tứ giác",
    "Tính diện tích xung quanh và thể tích của hình lăng trụ đứng"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏕️",
      "title": "Lều chữ A",
      "html": "<p>Chiếc lều trại hình “chữ A”, thanh chặn giấy, mái nhà… có dạng <b>hình lăng trụ đứng</b> với đáy là tam giác hoặc tứ giác.</p>"
    },
    {
      "type": "concept",
      "title": "Các yếu tố của hình lăng trụ đứng",
      "html": "<ul><li>Hai <b>mặt đáy</b> song song và bằng nhau (tam giác hoặc tứ giác).</li>\n   <li>Các <b>mặt bên</b> đều là <b>hình chữ nhật</b>.</li>\n   <li>Các <b>cạnh bên</b> song song, bằng nhau và vuông góc với đáy; độ dài cạnh bên là <b>chiều cao</b> $h$ của lăng trụ.</li></ul>\n   <p>Lăng trụ đứng tam giác: 6 đỉnh, 9 cạnh, 5 mặt (2 đáy + 3 mặt bên). Lăng trụ đứng tứ giác: 8 đỉnh, 12 cạnh, 6 mặt.</p>\n   <p>Hình hộp chữ nhật và hình lập phương cũng là những lăng trụ đứng tứ giác.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hình lăng trụ đứng tam giác có bao nhiêu đỉnh?",
        "answer": "6",
        "hint": "Hai đáy tam giác, mỗi đáy có 3 đỉnh.",
        "explain": "$3+3=6$ đỉnh."
      }
    },
    {
      "type": "concept",
      "title": "Diện tích xung quanh và thể tích",
      "html": "<div class=\"formula\">$S_{xq}=C_{\\text{đáy}}\\cdot h$ &nbsp;&nbsp;(chu vi đáy × chiều cao)<br>\n   $V=S_{\\text{đáy}}\\cdot h$ &nbsp;&nbsp;(diện tích đáy × chiều cao)</div>\n   <p>Diện tích toàn phần: $S_{tp}=S_{xq}+2S_{\\text{đáy}}$.</p>"
    },
    {
      "type": "widget",
      "widget": "box3d",
      "title": "Lăng trụ đứng tam giác",
      "html": "<p>Chọn tam giác đáy, kéo chiều cao $h$ và xem $S_{xq}$, $V$ thay đổi.</p>",
      "props": {
        "mode": "prism"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Lăng trụ đứng có đáy là tam giác ba cạnh $3$ cm, $4$ cm, $5$ cm và chiều cao $10$ cm. Tính diện tích xung quanh (cm²).",
        "answer": "120",
        "hint": "Chu vi đáy $=3+4+5$.",
        "explain": "$S_{xq}=12\\cdot10=120$ (cm²)."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Lăng kính thuỷ tinh đáy là tam giác có cạnh đáy $10$ cm, chiều cao tương ứng $8{,}7$ cm; chiều cao lăng kính $20$ cm. Tính thể tích (cm³).",
        "answer": "870",
        "hint": "$S_{đáy}=\\frac{10\\cdot8{,}7}{2}=43{,}5$.",
        "explain": "$V=43{,}5\\cdot20=870$ (cm³)."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Khối gỗ lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông $60$ cm và $90$ cm, chiều cao $70$ cm. Tính thể tích (cm³).",
        "answer": "189000",
        "hint": "$S_{đáy}=\\frac{60\\cdot90}{2}=2700$.",
        "explain": "$V=2700\\cdot70=189\\,000$ (cm³)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Lăng trụ đứng: 2 đáy song song bằng nhau, mặt bên là hình chữ nhật.",
        "$S_{xq}=C_{đáy}\\cdot h$; $S_{tp}=S_{xq}+2S_{đáy}$.",
        "$V=S_{đáy}\\cdot h$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Hình lăng trụ đứng tứ giác có bao nhiêu đỉnh?",
      "answer": "8",
      "hint": "Hai đáy, mỗi đáy $4$ đỉnh.",
      "explain": "$4+4=8$."
    },
    {
      "type": "input",
      "q": "Lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông $6$ cm và $8$ cm, chiều cao $10$ cm. Tính thể tích (cm³).",
      "answer": "240",
      "hint": "$S_{đáy}=\\frac{6\\cdot8}{2}=24$.",
      "explain": "$V=24\\cdot10=240$."
    },
    {
      "type": "input",
      "q": "Lăng trụ đứng có chu vi đáy $18$ cm và chiều cao $5$ cm. Tính diện tích xung quanh (cm²).",
      "answer": "90",
      "hint": "$S_{xq}=C\\cdot h$.",
      "explain": "$18\\cdot5=90$."
    },
    {
      "type": "input",
      "q": "Con mương dài $20$ m, mặt cắt là hình thang cân: miệng rộng $1{,}8$ m, đáy $1{,}2$ m, sâu $1{,}5$ m. Tính thể tích mương (m³).",
      "answer": "45",
      "hint": "Diện tích đáy lăng trụ là diện tích hình thang.",
      "explain": "$S=\\dfrac{(1{,}8+1{,}2)\\cdot1{,}5}{2}=2{,}25$; $V=2{,}25\\cdot20=45$ (m³)."
    },
    {
      "type": "mcq",
      "q": "Các mặt bên của hình lăng trụ đứng là hình gì?",
      "options": [
        "Hình tam giác",
        "Hình thoi",
        "Hình chữ nhật",
        "Hình bình hành bất kì"
      ],
      "answer": 2,
      "hint": "Cạnh bên vuông góc với đáy.",
      "explain": "Mặt bên của lăng trụ đứng đều là hình chữ nhật."
    },
    {
      "type": "input",
      "q": "Lều trại hình lăng trụ đứng, đáy là tam giác cân đáy $3$ m, cao $2$ m; lều dài $4$ m. Thể tích lều là bao nhiêu m³?",
      "answer": "12",
      "hint": "$S_{đáy}=\\frac{3\\cdot2}{2}=3$.",
      "explain": "$V=3\\cdot4=12$ (m³)."
    },
    {
      "type": "input",
      "q": "Chân đế hình lăng trụ đứng, đáy là hình thang có đáy $30$ cm, $40$ cm và cao $20$ cm; lăng trụ cao $15$ cm. Tính thể tích (cm³).",
      "answer": "10500",
      "hint": "$S_{đáy}=\\frac{(30+40)\\cdot20}{2}=700$.",
      "explain": "$V=700\\cdot15=10\\,500$ (cm³)."
    },
    {
      "type": "mcq",
      "q": "Công thức tính thể tích hình lăng trụ đứng là:",
      "options": [
        "$V=C_{đáy}\\cdot h$",
        "$V=\\dfrac{1}{3}S_{đáy}\\cdot h$",
        "$V=S_{xq}\\cdot h$",
        "$V=S_{đáy}\\cdot h$"
      ],
      "answer": 3,
      "hint": "Diện tích đáy nhân chiều cao.",
      "explain": "$V=S_{đáy}\\cdot h$."
    }
  ]
};
