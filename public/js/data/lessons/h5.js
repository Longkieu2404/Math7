// Bài h5 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "h5",
  "goals": [
    "Biết hình khai triển của hình lập phương, hình hộp, lăng trụ",
    "Tính diện tích bìa và thể tích khi làm hộp quà, chân đế lịch"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🎀",
      "title": "Tự làm hộp quà và chân đế lịch",
      "html": "<p>Cắt bìa, gấp và dán để làm một <b>hộp quà</b> (hình lập phương hoặc hình hộp chữ nhật) và một <b>chân đế lịch để bàn</b> (hình lăng trụ đứng tam giác). Trước khi cắt, cần tính <b>diện tích bìa</b> cần dùng.</p>"
    },
    {
      "type": "concept",
      "title": "Hình khai triển",
      "html": "<ul><li><b>Hình lập phương</b> cạnh $a$: gồm $6$ hình vuông cạnh $a$ → diện tích bìa $=6a^2$.</li>\n   <li><b>Hình hộp chữ nhật</b> $a\\times b\\times c$: diện tích bìa $=2(ab+bc+ca)$.</li>\n   <li><b>Lăng trụ đứng tam giác</b>: gồm $2$ tam giác đáy và $3$ hình chữ nhật mặt bên → diện tích $=S_{xq}+2S_{đáy}$.</li></ul>\n   <p>Thực tế còn cần thêm <b>mép dán</b>, nên chuẩn bị bìa lớn hơn một chút.</p>"
    },
    {
      "type": "widget",
      "widget": "box3d",
      "title": "Kích thước hộp quà",
      "html": "<p>Thử các kích thước khác nhau để xem diện tích toàn phần và thể tích của hộp.</p>",
      "props": {
        "mode": "box"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hộp quà hình lập phương cạnh $10$ cm. Diện tích bìa để làm hộp (không tính mép dán) là bao nhiêu cm²?",
        "answer": "600",
        "hint": "$6a^2$.",
        "explain": "$6\\cdot10^2=600$ (cm²)."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hộp quà hình hộp chữ nhật $20\\times10\\times5$ cm. Diện tích bìa (không tính mép) là bao nhiêu cm²?",
        "answer": "700",
        "hint": "$2(ab+bc+ca)$.",
        "explain": "$2(200+50+100)=700$ (cm²)."
      }
    },
    {
      "type": "widget",
      "widget": "box3d",
      "title": "Chân đế lịch",
      "html": "<p>Chân đế lịch là lăng trụ đứng có đáy là tam giác vuông. Chọn đáy $6\\times8$ cm và chiều cao $20$ cm.</p>",
      "props": {
        "mode": "prism"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Chân đế lịch là lăng trụ đứng có đáy là tam giác vuông cạnh $6$ cm, $8$ cm, $10$ cm; chiều cao $20$ cm. Tính diện tích xung quanh (cm²).",
        "answer": "480",
        "hint": "$C=6+8+10$.",
        "explain": "$S_{xq}=24\\cdot20=480$ (cm²)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Hình lập phương: $S_{tp}=6a^2$.",
        "Hình hộp chữ nhật: $S_{tp}=2(ab+bc+ca)$.",
        "Lăng trụ đứng: $S_{tp}=S_{xq}+2S_{đáy}$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Hộp quà hình lập phương cạnh $12$ cm. Diện tích toàn phần (cm²)?",
      "answer": "864",
      "hint": "$6a^2$.",
      "explain": "$6\\cdot144=864$."
    },
    {
      "type": "input",
      "q": "Hộp hình hộp chữ nhật $20\\times10\\times5$ cm. Thể tích (cm³)?",
      "answer": "1000",
      "hint": "$abc$.",
      "explain": "$20\\cdot10\\cdot5=1000$."
    },
    {
      "type": "input",
      "q": "Lăng trụ đứng tam giác có đáy vuông $6$, $8$, $10$ cm, chiều cao $20$ cm. Thể tích (cm³)?",
      "answer": "480",
      "hint": "$S_{đáy}=\\frac{6\\cdot8}{2}=24$.",
      "explain": "$24\\cdot20=480$."
    },
    {
      "type": "input",
      "q": "Cùng lăng trụ đó, diện tích toàn phần (cm²)?",
      "answer": "528",
      "hint": "$S_{tp}=S_{xq}+2S_{đáy}$.",
      "explain": "$480+2\\cdot24=528$."
    },
    {
      "type": "mcq",
      "q": "Hình khai triển của một hình lập phương gồm:",
      "options": [
        "$4$ hình vuông",
        "$6$ hình chữ nhật khác nhau",
        "$8$ hình vuông",
        "$6$ hình vuông bằng nhau"
      ],
      "answer": 3,
      "hint": "Hình lập phương có mấy mặt?",
      "explain": "Có $6$ mặt đều là hình vuông."
    }
  ]
};
