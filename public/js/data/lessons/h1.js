// Bài h1 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "h1",
  "goals": [
    "Làm quen với phần mềm hình học GeoGebra",
    "Vẽ điểm, đoạn thẳng, đường thẳng song song, vuông góc, phân giác, trung trực, tam giác"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "💻",
      "title": "Vẽ hình bằng máy tính",
      "html": "<p><b>GeoGebra</b> là phần mềm miễn phí giúp vẽ hình, đo độ dài, đo góc và <b>kéo thả để kiểm tra tính chất</b>. Bạn có thể dùng trên máy tính, điện thoại hoặc trình duyệt tại <a href=\"https://www.geogebra.org/geometry\" target=\"_blank\" rel=\"noopener\">geogebra.org/geometry</a>.</p>\n   <p>Hãy mở GeoGebra song song với bài học này và làm theo các bước nhé!</p>"
    },
    {
      "type": "concept",
      "title": "Các công cụ cơ bản",
      "html": "<ul><li><b>Điểm</b>: bấm vào vị trí muốn đặt điểm.</li><li><b>Đoạn thẳng / Đường thẳng</b>: chọn công cụ, bấm hai điểm.</li>\n   <li><b>Trung điểm</b>: chọn hai điểm (hoặc một đoạn thẳng).</li><li><b>Đường vuông góc</b>: chọn một điểm rồi một đường thẳng.</li>\n   <li><b>Đường thẳng song song</b>: chọn một điểm rồi một đường thẳng.</li><li><b>Đường phân giác</b>: chọn ba điểm $A,O,B$ ($O$ là đỉnh góc).</li>\n   <li><b>Góc / Góc với độ lớn cho trước</b>: đo hoặc tạo góc có số đo cho trước.</li></ul>\n   <p class=\"soft\">Tên chính xác của các công cụ có thể khác đôi chút tuỳ phiên bản.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Muốn vẽ đường thẳng đi qua điểm $C$ và song song với đường thẳng $d$ bằng GeoGebra, ta chọn:",
        "options": [
          "Công cụ “Đường thẳng song song”, bấm điểm $C$ rồi bấm đường thẳng $d$",
          "Công cụ “Điểm” rồi bấm hai lần",
          "Công cụ “Trung điểm”",
          "Công cụ “Đường tròn”"
        ],
        "answer": 0,
        "hint": "Cần một điểm và một đường thẳng cho trước.",
        "explain": "Chọn điểm và đường thẳng để vẽ đường song song."
      }
    },
    {
      "type": "concept",
      "title": "Vẽ đường trung trực và tam giác",
      "html": "<ul><li><b>Đường trung trực của $AB$</b>: dựng <b>trung điểm</b> $M$ của $AB$, rồi dựng <b>đường vuông góc</b> với $AB$ tại $M$.</li>\n   <li><b>Tam giác biết ba cạnh</b>: vẽ đoạn $AB$; vẽ đường tròn tâm $A$ bán kính $b$ và đường tròn tâm $B$ bán kính $a$; giao điểm của hai đường tròn là $C$. Nối $A,B,C$.</li>\n   <li><b>Tam giác biết hai cạnh và góc xen giữa</b>: vẽ $AB$; dùng “Góc với độ lớn cho trước” tại $A$ để vẽ tia; lấy $C$ trên tia với $AC$ đúng độ dài cho trước.</li></ul>\n   <p>Sau khi vẽ, hãy <b>kéo các điểm</b> để xem tính chất vẫn đúng: ví dụ điểm trên trung trực luôn cách đều $A$ và $B$.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Để dựng đường trung trực của đoạn thẳng $AB$ trong GeoGebra, ta làm như sau:",
        "options": [
          "Dựng đường thẳng song song với $AB$",
          "Dựng đường tròn tâm $A$",
          "Đo độ dài $AB$ rồi viết ra giấy",
          "Dựng trung điểm của $AB$ rồi dựng đường thẳng vuông góc với $AB$ tại trung điểm đó"
        ],
        "answer": 3,
        "hint": "Trung trực: vuông góc tại trung điểm.",
        "explain": "Đó là định nghĩa của đường trung trực."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "GeoGebra: vẽ, đo, kéo thả để kiểm tra tính chất.",
        "Song song / vuông góc: chọn một điểm rồi một đường thẳng.",
        "Trung trực $=$ trung điểm $+$ đường vuông góc.",
        "Tam giác biết ba cạnh: dùng hai đường tròn."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Công cụ nào dùng để tìm điểm giữa của đoạn thẳng $AB$?",
      "options": [
        "Trung điểm",
        "Đường tròn",
        "Góc",
        "Đường song song"
      ],
      "answer": 0,
      "hint": "Điểm chia đoạn thành hai phần bằng nhau.",
      "explain": "Công cụ “Trung điểm”."
    },
    {
      "type": "mcq",
      "q": "Để vẽ đường vuông góc với đường thẳng $d$ qua điểm $M$, ta chọn:",
      "options": [
        "Công cụ “Điểm”",
        "Công cụ “Đường vuông góc”, bấm $M$ rồi bấm $d$",
        "Công cụ “Trung điểm”",
        "Công cụ “Góc”"
      ],
      "answer": 1,
      "hint": "Một điểm và một đường thẳng.",
      "explain": "Đường vuông góc."
    },
    {
      "type": "mcq",
      "q": "Đường phân giác của góc $AOB$ được dựng bằng cách chọn ba điểm theo thứ tự:",
      "options": [
        "$O,\\ A,\\ B$",
        "$A,\\ B,\\ O$",
        "$A,\\ O,\\ B$ (đỉnh $O$ ở giữa)",
        "Chỉ cần chọn $O$"
      ],
      "answer": 2,
      "hint": "Đỉnh góc nằm ở giữa.",
      "explain": "$A,O,B$."
    },
    {
      "type": "mcq",
      "q": "Sau khi vẽ xong hình, kéo các điểm để:",
      "options": [
        "Xoá hình",
        "Đổi màu nền",
        "Tính diện tích",
        "Kiểm tra tính chất có luôn đúng không"
      ],
      "answer": 3,
      "hint": "GeoGebra cho phép thay đổi hình tự do.",
      "explain": "Quan sát tính chất có luôn đúng."
    },
    {
      "type": "mcq",
      "q": "Dựng tam giác biết độ dài ba cạnh bằng GeoGebra, ta dùng:",
      "options": [
        "Hai đường tròn có tâm ở hai đầu một cạnh",
        "Hai đường thẳng song song",
        "Hai tia phân giác",
        "Hai trung điểm"
      ],
      "answer": 0,
      "hint": "Giao điểm hai đường tròn cho đỉnh còn lại.",
      "explain": "Hai đường tròn."
    },
    {
      "type": "mcq",
      "q": "Điểm nằm trên đường trung trực của đoạn $AB$ thì:",
      "options": [
        "Nằm trên $AB$",
        "Cách đều $A$ và $B$",
        "Cách $A$ gấp đôi cách $B$",
        "Trùng với $A$"
      ],
      "answer": 1,
      "hint": "Tính chất đã học ở Bài 16.",
      "explain": "Cách đều $A$ và $B$."
    }
  ]
};
