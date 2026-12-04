// Bài h2 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "h2",
  "goals": [
    "Thu thập, sắp xếp số liệu về dân số",
    "Vẽ và đọc biểu đồ đoạn thẳng, biểu đồ hình quạt tròn",
    "Nhận xét về xu thế và cơ cấu dân số"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🇻🇳",
      "title": "Tìm hiểu dân số Việt Nam",
      "html": "<p>Dân số là một trong những số liệu quan trọng nhất của một quốc gia. Trong hoạt động này em sẽ <b>thu thập số liệu</b>, lập <b>bảng thống kê</b>, vẽ <b>biểu đồ</b> và đưa ra <b>nhận xét</b>, giống như một nhà thống kê thực thụ.</p>"
    },
    {
      "type": "concept",
      "title": "Quy trình tìm hiểu số liệu",
      "html": "<ol><li><b>Thu thập</b> số liệu: từ Cục Thống kê (gso.gov.vn) hoặc sách báo, Internet. Ghi lại <b>nguồn</b>.</li>\n   <li><b>Lập bảng</b> thống kê (năm – số dân; tỉ lệ nam, nữ; thành thị, nông thôn…).</li>\n   <li><b>Chọn biểu đồ</b>: sự thay đổi theo <b>thời gian</b> → biểu đồ <b>đoạn thẳng</b>; <b>cơ cấu</b> (tỉ lệ các phần của tổng) → biểu đồ <b>hình quạt tròn</b>.</li>\n   <li><b>Nhận xét</b>: xu thế (tăng/giảm), so sánh các phần, giải thích ý nghĩa.</li></ol>"
    },
    {
      "type": "widget",
      "widget": "chart",
      "title": "Số dân Việt Nam qua các năm",
      "html": "<p>Số dân Việt Nam từ năm 1979 đến 2019 (theo Tổng cục Thống kê). Chạm vào từng điểm để đọc số liệu.</p>",
      "props": {
        "type": "line",
        "xs": [
          "1979",
          "1989",
          "1999",
          "2009",
          "2019"
        ],
        "series": [
          {
            "name": "Số dân (triệu người)",
            "color": "#e5586d",
            "ys": [
              54.7,
              64.4,
              76.3,
              86.8,
              96.2
            ]
          }
        ],
        "unit": "triệu người"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Muốn thể hiện sự thay đổi dân số qua các năm, ta chọn loại biểu đồ nào?",
        "options": [
          "Biểu đồ đoạn thẳng",
          "Biểu đồ hình quạt tròn",
          "Biểu đồ cột tuỳ ý",
          "Không cần biểu đồ"
        ],
        "answer": 0,
        "hint": "Sự thay đổi theo thời gian.",
        "explain": "Biểu đồ đoạn thẳng."
      }
    },
    {
      "type": "concept",
      "title": "Cơ cấu dân số",
      "html": "<p>Cơ cấu dân số cho biết dân số được chia thành các nhóm (theo giới tính, theo nơi sống thành thị/nông thôn, theo độ tuổi…) với tỉ lệ phần trăm bao nhiêu. Vì tổng các tỉ lệ là $100\\%$ nên dùng <b>biểu đồ hình quạt tròn</b>.</p>\n   <div class=\"example\"><b>Ví dụ (số liệu giả định để luyện tập):</b> một vùng có $2\\,000\\,000$ dân, trong đó $37\\%$ sống ở thành thị. Dân số thành thị là $2\\,000\\,000\\cdot0{,}37=740\\,000$ người; nông thôn chiếm $100\\%-37\\%=63\\%$, tức $1\\,260\\,000$ người.</div>"
    },
    {
      "type": "widget",
      "widget": "chart",
      "title": "Cơ cấu dân số (ví dụ minh hoạ)",
      "html": "<p>Số liệu minh hoạ (không phải số liệu thật) để luyện đọc biểu đồ: kéo thanh trượt để xem tỉ lệ thay đổi.</p>",
      "props": {
        "type": "pie",
        "unit": "nghìn người",
        "items": [
          {
            "label": "Thành thị",
            "value": 370,
            "color": "#4d96ff"
          },
          {
            "label": "Nông thôn",
            "value": 630,
            "color": "#6bcb77"
          }
        ]
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Một vùng có $2\\,000\\,000$ dân, $37\\%$ sống ở thành thị. Có bao nhiêu người sống ở thành thị?",
        "answer": "740000",
        "hint": "Số lượng $=$ tổng $\\cdot$ tỉ lệ.",
        "explain": "$2\\,000\\,000\\cdot0{,}37=740\\,000$ (người)."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Quy trình: thu thập → lập bảng → chọn biểu đồ → nhận xét.",
        "Thay đổi theo thời gian: đoạn thẳng. Cơ cấu: hình quạt tròn.",
        "Số lượng một nhóm $=$ tổng $\\cdot$ tỉ lệ."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Theo biểu đồ, dân số Việt Nam năm 2009 là bao nhiêu triệu người?",
      "answer": "86.8",
      "hint": "Điểm thứ tư.",
      "explain": "$86{,}8$ triệu người."
    },
    {
      "type": "input",
      "q": "Dân số Việt Nam tăng bao nhiêu triệu người từ 1989 đến 1999?",
      "answer": "11.9",
      "hint": "$76{,}3-64{,}4$.",
      "explain": "$76{,}3-64{,}4=11{,}9$."
    },
    {
      "type": "mcq",
      "q": "Để biểu diễn tỉ lệ nam, nữ trong dân số, nên dùng:",
      "options": [
        "Biểu đồ đoạn thẳng",
        "Không dùng được biểu đồ nào",
        "Biểu đồ hình quạt tròn",
        "Chỉ dùng bảng"
      ],
      "answer": 2,
      "hint": "Cơ cấu — tổng là $100\\%$.",
      "explain": "Biểu đồ hình quạt tròn."
    },
    {
      "type": "input",
      "q": "Một thành phố có $1\\,000\\,000$ người, $52\\%$ là nữ. Có bao nhiêu nữ?",
      "answer": "520000",
      "hint": "$1\\,000\\,000\\cdot0{,}52$.",
      "explain": "$520\\,000$ người."
    },
    {
      "type": "input",
      "q": "Nếu thành thị chiếm $37\\%$ thì nông thôn chiếm bao nhiêu phần trăm?",
      "answer": "63",
      "hint": "$100\\%-37\\%$.",
      "explain": "$63\\%$."
    },
    {
      "type": "mcq",
      "q": "Nguồn số liệu thống kê chính thức về dân số Việt Nam là:",
      "options": [
        "Ý kiến một người bất kì",
        "Tin đồn trên mạng xã hội",
        "Số liệu đoán mò",
        "Cục Thống kê (Bộ Tài chính)"
      ],
      "answer": 3,
      "hint": "Cần nguồn đáng tin cậy.",
      "explain": "Số liệu chính thức từ cơ quan thống kê."
    }
  ]
};
