// Bài b35 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b35",
  "goals": [
    "Nhận biết đường trung trực, đường cao của tam giác",
    "Biết ba đường trung trực, ba đường cao của tam giác đồng quy",
    "Biết tính chất trong tam giác cân, tam giác đều"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏡",
      "title": "Khoan giếng chung cho ba ngôi nhà",
      "html": "<p>Ba anh em có ba ngôi nhà tạo thành một tam giác trong khu vườn. Họ muốn khoan giếng <b>cách đều</b> ba nhà. Giếng nên đặt ở đâu?</p>"
    },
    {
      "type": "concept",
      "title": "Đường trung trực và điểm cách đều ba đỉnh",
      "html": "<p>Trong một tam giác, đường trung trực của mỗi cạnh gọi là <b>đường trung trực</b> của tam giác.</p>\n   <div class=\"formula\">Ba đường trung trực của một tam giác đồng quy tại một điểm $O$. Điểm này <b>cách đều ba đỉnh</b>: $OA=OB=OC$.</div>\n   <p>Vậy giếng nên đặt tại giao điểm ba đường trung trực của tam giác (có ba ngôi nhà ở ba đỉnh).</p>"
    },
    {
      "type": "widget",
      "widget": "centroid",
      "title": "Giao ba đường trung trực",
      "html": "<p>Bấm “Trung trực”: vòng tròn nét đứt tâm $O$ đi qua cả ba đỉnh.</p>",
      "props": {
        "mode": "perp"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Giếng cách đều ba ngôi nhà (ba đỉnh tam giác) nên đặt tại:",
        "options": [
          "Giao điểm ba đường trung trực",
          "Giao điểm ba đường phân giác",
          "Trung điểm một cạnh",
          "Một đỉnh"
        ],
        "answer": 0,
        "hint": "Điểm cách đều ba đỉnh.",
        "explain": "Giao điểm ba đường trung trực cách đều ba đỉnh."
      }
    },
    {
      "type": "concept",
      "title": "Đường cao và trực tâm",
      "html": "<p>Đoạn vuông góc kẻ từ đỉnh của tam giác đến đường thẳng chứa cạnh đối diện gọi là <b>đường cao</b>.</p>\n   <div class=\"formula\">Ba đường cao của một tam giác đồng quy tại một điểm $H$, gọi là <b>trực tâm</b>.</div>\n   <ul><li>Tam giác <b>nhọn</b>: $H$ nằm <b>trong</b> tam giác.</li>\n   <li>Tam giác <b>vuông</b> tại $A$: $H$ <b>trùng</b> với $A$.</li>\n   <li>Tam giác <b>tù</b>: $H$ nằm <b>ngoài</b> tam giác.</li></ul>"
    },
    {
      "type": "widget",
      "widget": "centroid",
      "title": "Tìm trực tâm",
      "html": "<p>Bấm “Đường cao”, kéo đỉnh để tam giác thành nhọn, vuông, tù và xem $H$ di chuyển.</p>",
      "props": {
        "mode": "altitude"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Tam giác $ABC$ vuông tại $A$. Trực tâm của nó nằm ở đâu?",
        "options": [
          "Trung điểm $BC$",
          "Trùng với đỉnh $A$",
          "Trùng với $B$",
          "Nằm ngoài tam giác"
        ],
        "answer": 1,
        "hint": "Hai cạnh góc vuông đã là hai đường cao.",
        "explain": "$AB\\perp AC$ nên $AB$, $AC$ là hai đường cao, cắt nhau tại $A$."
      }
    },
    {
      "type": "concept",
      "title": "Tam giác cân và tam giác đều",
      "html": "<ul><li>Tam giác <b>cân tại $A$</b>: đường cao xuất phát từ $A$ đồng thời là đường trung tuyến, đường phân giác và đường trung trực của cạnh $BC$.</li>\n   <li>Tam giác <b>đều</b>: trọng tâm, giao ba phân giác, giao ba trung trực, trực tâm <b>trùng nhau</b>, nên điểm này cách đều ba đỉnh và ba cạnh.</li></ul>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tam giác $ABC$ có $\\widehat{A}=100^\\circ$ và trực tâm $H$. Tính $\\widehat{BHC}$ (độ).",
        "answer": "80",
        "hint": "Góc $\\widehat{BHC}$ bù với $\\widehat{A}$.",
        "explain": "$\\widehat{BHC}=180^\\circ-\\widehat{A}=80^\\circ$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Ba trung trực đồng quy tại điểm cách đều ba đỉnh.",
        "Ba đường cao đồng quy tại trực tâm.",
        "Tam giác cân: đường cao từ đỉnh cũng là trung tuyến, phân giác, trung trực.",
        "Tam giác đều: bốn điểm đặc biệt trùng nhau."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Điểm cách đều ba đỉnh của một tam giác là giao điểm của ba đường:",
      "options": [
        "Trung tuyến",
        "Phân giác",
        "Trung trực",
        "Cao"
      ],
      "answer": 2,
      "hint": "Điểm $O$ có $OA=OB=OC$.",
      "explain": "Giao ba đường trung trực."
    },
    {
      "type": "mcq",
      "q": "Giao điểm của ba đường cao của một tam giác gọi là:",
      "options": [
        "Trọng tâm",
        "Tâm cách đều ba cạnh",
        "Điểm cách đều ba đỉnh",
        "Trực tâm"
      ],
      "answer": 3,
      "hint": "Tên bắt đầu bằng chữ “trực”.",
      "explain": "Điểm đó gọi là trực tâm."
    },
    {
      "type": "mcq",
      "q": "Với tam giác tù, trực tâm nằm:",
      "options": [
        "Ngoài tam giác",
        "Trong tam giác",
        "Trùng một đỉnh",
        "Trên một cạnh"
      ],
      "answer": 0,
      "hint": "Quan sát hình khi kéo đỉnh thành góc tù.",
      "explain": "Tam giác tù có trực tâm nằm bên ngoài."
    },
    {
      "type": "mcq",
      "q": "Trong tam giác đều, trọng tâm có tính chất nào?",
      "options": [
        "Chỉ cách đều hai đỉnh",
        "Cách đều ba đỉnh",
        "Trùng với một đỉnh",
        "Nằm ngoài tam giác"
      ],
      "answer": 1,
      "hint": "Các điểm đặc biệt trong tam giác đều trùng nhau.",
      "explain": "Trong tam giác đều trọng tâm trùng với giao ba trung trực nên cách đều ba đỉnh."
    },
    {
      "type": "input",
      "q": "Tam giác nhọn $ABC$ có $\\widehat{A}=70^\\circ$, $H$ là trực tâm. Tính $\\widehat{BHC}$ (độ).",
      "answer": "110",
      "hint": "$\\widehat{BHC}=180^\\circ-\\widehat{A}$.",
      "explain": "$180^\\circ-70^\\circ=110^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Điểm $O$ cách đều ba đỉnh và nằm trên cạnh $BC$ của tam giác $ABC$. Khi đó tam giác $ABC$ là:",
      "options": [
        "Tam giác nhọn",
        "Tam giác tù",
        "Tam giác vuông",
        "Tam giác đều"
      ],
      "answer": 2,
      "hint": "$O$ là trung điểm $BC$ và $OA=OB=OC$.",
      "explain": "Tam giác có đường trung tuyến bằng nửa cạnh đối diện là tam giác vuông."
    },
    {
      "type": "mcq",
      "q": "Tam giác $ABC$ cân tại $A$. Đường trung trực của $BC$ đi qua:",
      "options": [
        "Đỉnh $B$",
        "Đỉnh $C$",
        "Không đỉnh nào",
        "Đỉnh $A$"
      ],
      "answer": 3,
      "hint": "$AB=AC$ nên $A$ cách đều $B$ và $C$.",
      "explain": "$A$ cách đều $B,C$ nên nằm trên đường trung trực của $BC$."
    },
    {
      "type": "mcq",
      "q": "Để tìm tâm của một mảnh tôn hình tròn, ta có thể:",
      "options": [
        "Vẽ hai dây cung, dựng trung trực của chúng, giao điểm là tâm",
        "Đo chu vi rồi chia đôi",
        "Chọn một điểm bất kì trên mép",
        "Gấp mảnh tôn theo đường tuỳ ý"
      ],
      "answer": 0,
      "hint": "Tâm cách đều mọi điểm trên đường tròn.",
      "explain": "Tâm nằm trên trung trực của mọi dây cung nên là giao điểm hai trung trực."
    }
  ]
};
