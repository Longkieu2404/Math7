// Bài b19 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b19",
  "goals": [
    "Đọc và mô tả dữ liệu từ biểu đồ đoạn thẳng",
    "Nhận xét sự thay đổi của đại lượng theo thời gian",
    "Biết các bước vẽ biểu đồ đoạn thẳng"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "👥",
      "title": "Dân số Việt Nam thay đổi thế nào?",
      "html": "<p>Dân số nước ta từ năm 1979 đến 2019 tăng từ $54{,}7$ lên $96{,}2$ triệu người. Có cách nào nhìn <b>xu hướng tăng</b> đó một cách trực quan? Dùng <b>biểu đồ đoạn thẳng</b>!</p>"
    },
    {
      "type": "concept",
      "title": "Biểu đồ đoạn thẳng",
      "html": "<div class=\"formula\">Biểu đồ đoạn thẳng biểu diễn <b>sự thay đổi của một đại lượng theo thời gian</b>.</div>\n   <ul><li><b>Trục ngang</b>: các mốc thời gian (năm, tháng, ngày…).</li><li><b>Trục đứng</b>: giá trị của đại lượng (có đơn vị).</li>\n   <li><b>Điểm</b>: giá trị tại mỗi mốc. <b>Đoạn thẳng</b> nối hai điểm liên tiếp.</li></ul>\n   <p>Đoạn thẳng <b>đi lên</b> = đại lượng tăng; <b>đi xuống</b> = giảm; <b>dốc nhiều</b> = thay đổi nhanh; <b>nằm ngang</b> = không đổi.</p>"
    },
    {
      "type": "widget",
      "widget": "chart",
      "title": "Dân số Việt Nam 1979–2019",
      "html": "<p>Chạm hoặc kéo trên biểu đồ để đọc số liệu từng năm. Bấm nút để tô màu khoảng thời gian dân số tăng nhiều nhất.</p>",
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
        "type": "input",
        "q": "Từ biểu đồ, dân số Việt Nam năm 2019 là bao nhiêu triệu người?",
        "answer": "96.2",
        "hint": "Đọc điểm cuối cùng.",
        "explain": "Năm 2019: $96{,}2$ triệu người."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Từ năm 2009 đến 2019, dân số tăng thêm bao nhiêu triệu người?",
        "answer": "9.4",
        "hint": "Lấy số dân 2019 trừ 2009.",
        "explain": "$96{,}2-86{,}8=9{,}4$ (triệu người)."
      }
    },
    {
      "type": "concept",
      "title": "Các bước vẽ biểu đồ đoạn thẳng",
      "html": "<ol><li>Vẽ <b>hai trục</b> vuông góc: trục ngang là thời gian, trục đứng là giá trị; chia đơn vị đều nhau, ghi đơn vị.</li>\n   <li>Xác định <b>các điểm</b> ứng với từng cặp (thời gian, giá trị).</li>\n   <li><b>Nối</b> các điểm liên tiếp bằng đoạn thẳng.</li><li>Ghi <b>tiêu đề</b> và <b>nguồn số liệu</b> cho biểu đồ.</li></ol>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Đoạn thẳng nối hai điểm đi lên dốc nhiều có ý nghĩa gì?",
        "options": [
          "Đại lượng giảm",
          "Đại lượng không đổi",
          "Đại lượng tăng chậm",
          "Đại lượng tăng nhanh"
        ],
        "answer": 3,
        "hint": "Dốc càng đứng thì thay đổi càng nhanh.",
        "explain": "Dốc lên nhiều: tăng nhanh."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Biểu đồ đoạn thẳng biểu diễn sự thay đổi theo thời gian.",
        "Lên = tăng, xuống = giảm, ngang = không đổi, dốc nhiều = đổi nhanh.",
        "Vẽ: hai trục → các điểm → nối → tiêu đề, nguồn."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Dân số Việt Nam năm 1979 là bao nhiêu triệu người (theo biểu đồ)?",
      "answer": "54.7",
      "hint": "Điểm đầu tiên.",
      "explain": "$54{,}7$ triệu người."
    },
    {
      "type": "input",
      "q": "Dân số Việt Nam năm 1999 là bao nhiêu triệu người?",
      "answer": "76.3",
      "hint": "Điểm ở giữa.",
      "explain": "$76{,}3$ triệu người."
    },
    {
      "type": "input",
      "q": "Từ 1979 đến 2019, dân số tăng thêm bao nhiêu triệu người?",
      "answer": "41.5",
      "hint": "$96{,}2-54{,}7$.",
      "explain": "$96{,}2-54{,}7=41{,}5$ (triệu người)."
    },
    {
      "type": "input",
      "q": "Dân số tăng bao nhiêu triệu người từ 1999 đến 2009?",
      "answer": "10.5",
      "hint": "$86{,}8-76{,}3$.",
      "explain": "$86{,}8-76{,}3=10{,}5$ (triệu người)."
    },
    {
      "type": "mcq",
      "q": "Từ 1979 đến 2019, xu thế dân số Việt Nam là:",
      "options": [
        "Tăng",
        "Giảm",
        "Không đổi",
        "Lúc tăng, lúc giảm"
      ],
      "answer": 0,
      "hint": "Các điểm đi lên.",
      "explain": "Dân số tăng theo thời gian."
    },
    {
      "type": "mcq",
      "q": "Chiều cao cây đậu (cm) qua $5$ ngày: $3;\\ 5;\\ 8;\\ 12;\\ 13$. Cây cao nhanh nhất giữa hai ngày nào?",
      "options": [
        "Ngày thứ 1 và ngày thứ 2",
        "Ngày thứ 3 và ngày thứ 4",
        "Ngày thứ 2 và ngày thứ 3",
        "Ngày thứ 4 và ngày thứ 5"
      ],
      "answer": 1,
      "hint": "Tìm hiệu lớn nhất giữa hai ngày liên tiếp.",
      "explain": "Mức tăng lần lượt $2;3;4;1$ nên lớn nhất giữa ngày $3$ và ngày $4$."
    },
    {
      "type": "input",
      "q": "Với chiều cao cây đậu $3;\\ 5;\\ 8;\\ 12;\\ 13$ (cm), cây cao thêm bao nhiêu cm từ ngày thứ nhất đến ngày thứ năm?",
      "answer": "10",
      "hint": "$13-3$.",
      "explain": "$13-3=10$ (cm)."
    },
    {
      "type": "mcq",
      "q": "Biểu đồ đoạn thẳng thích hợp để:",
      "options": [
        "So sánh tỉ lệ các phần trong một tổng",
        "Đo độ dài đoạn thẳng",
        "Biểu diễn sự thay đổi của đại lượng theo thời gian",
        "Tính chu vi hình tròn"
      ],
      "answer": 2,
      "hint": "Trục ngang là thời gian.",
      "explain": "Dùng để biểu diễn xu hướng theo thời gian."
    }
  ]
};
