// Bài b17 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b17",
  "goals": [
    "Biết các cách thu thập dữ liệu",
    "Phân loại dữ liệu định tính và định lượng",
    "Đánh giá tính hợp lí và tính đại diện của dữ liệu"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "📺",
      "title": "Đài truyền hình muốn biết khán giả thích gì",
      "html": "<p>Một đài truyền hình muốn biết chương trình nào được khán giả yêu thích để sắp xếp lịch phát sóng. Họ phải <b>thu thập</b> ý kiến, rồi <b>phân loại</b> và <b>xử lí</b> thông tin. Đó chính là công việc của Thống kê!</p>"
    },
    {
      "type": "concept",
      "title": "Thu thập dữ liệu",
      "html": "<p>Dữ liệu có thể thu thập bằng nhiều cách:</p>\n   <ul><li><b>Quan sát, đo đạc</b> (đo chiều cao, đếm số xe qua cổng trường);</li><li><b>Phỏng vấn, lập phiếu hỏi</b> (hỏi bạn thích môn thể thao nào);</li>\n   <li><b>Tìm trong sách báo, mạng Internet</b> (số liệu của Cục Thống kê).</li></ul>\n   <p>Cần thu thập một cách <b>khách quan, trung thực</b> thì dữ liệu mới có giá trị.</p>"
    },
    {
      "type": "concept",
      "title": "Phân loại dữ liệu",
      "html": "<div class=\"formula\"><b>Dữ liệu định lượng:</b> là các <b>số</b> (số liệu), ví dụ chiều cao, cân nặng, điểm số, số giờ xem tivi.<br><b>Dữ liệu định tính:</b> <b>không phải là số</b>, ví dụ màu yêu thích, tên môn học, ý kiến “đồng ý / không đồng ý”.</div>\n   <p>⚠️ Lưu ý: có những dãy <b>trông như số</b> nhưng chỉ là tên gọi (số điện thoại, số hiệu tuyến xe buýt 03, 08, 20…) thì vẫn là dữ liệu <b>định tính</b>, vì tính toán với chúng không có ý nghĩa.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Dữ liệu “thời gian xem tivi mỗi ngày của học sinh (giờ)” thuộc loại:",
        "options": [
          "Định lượng",
          "Định tính",
          "Không phải dữ liệu",
          "Vừa định tính vừa định lượng"
        ],
        "answer": 0,
        "hint": "Đó là số đo.",
        "explain": "Là số (giờ), nên là dữ liệu định lượng."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Dữ liệu “chương trình truyền hình yêu thích” thuộc loại:",
        "options": [
          "Định lượng",
          "Là số liệu thống kê",
          "Không có loại nào",
          "Định tính"
        ],
        "answer": 3,
        "hint": "Không phải là số.",
        "explain": "Tên các chương trình không là số nên là định tính."
      }
    },
    {
      "type": "concept",
      "title": "Tính hợp lí và tính đại diện của dữ liệu",
      "html": "<ul><li><b>Tính hợp lí</b>: dữ liệu phải đúng với thực tế, ví dụ chiều cao học sinh lớp 7 không thể là $15$ m; điểm tối đa là $10$ không thể có điểm $11$.</li>\n   <li><b>Tính đại diện</b>: để biết ý kiến học sinh cả trường mà chỉ hỏi những bạn trong đội bóng đá thì dữ liệu <b>không đại diện</b>. Cần chọn đối tượng điều tra <b>ngẫu nhiên, đủ lớn</b> và <b>không thiên lệch</b>.</li></ul>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Để biết môn học yêu thích của học sinh cả trường, cách chọn mẫu nào đại diện nhất?",
        "options": [
          "Chọn ngẫu nhiên học sinh ở nhiều khối lớp khác nhau",
          "Chỉ hỏi học sinh trong câu lạc bộ toán",
          "Chỉ hỏi bạn thân của mình",
          "Chỉ hỏi học sinh lớp 7A"
        ],
        "answer": 0,
        "hint": "Mẫu phải không thiên lệch.",
        "explain": "Chọn ngẫu nhiên ở nhiều khối lớp để mẫu đại diện cho cả trường."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Thu thập: quan sát/đo, phỏng vấn/phiếu hỏi, sách báo/Internet.",
        "Định lượng: là số; định tính: không là số.",
        "Dãy số chỉ tên gọi (số điện thoại, số tuyến xe) là định tính.",
        "Dữ liệu tốt phải hợp lí và đại diện."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Dữ liệu “chiều cao của học sinh (cm)” là:",
      "options": [
        "Dữ liệu định tính",
        "Dữ liệu định lượng",
        "Không phải dữ liệu",
        "Dữ liệu tên gọi"
      ],
      "answer": 1,
      "hint": "Là số đo.",
      "explain": "Chiều cao là số."
    },
    {
      "type": "mcq",
      "q": "Dữ liệu “màu sắc yêu thích” là:",
      "options": [
        "Dữ liệu định lượng",
        "Dãy số liệu",
        "Dữ liệu định tính",
        "Không xác định"
      ],
      "answer": 2,
      "hint": "Không phải là số.",
      "explain": "Màu sắc không là số."
    },
    {
      "type": "mcq",
      "q": "Dữ liệu “số hiệu các tuyến xe buýt: 03, 08, 20” là dữ liệu:",
      "options": [
        "Định lượng",
        "Vừa định tính vừa định lượng",
        "Không phải dữ liệu",
        "Định tính"
      ],
      "answer": 3,
      "hint": "Cộng trừ các số hiệu này có ý nghĩa không?",
      "explain": "Số hiệu chỉ là tên gọi nên là dữ liệu định tính."
    },
    {
      "type": "mcq",
      "q": "Dữ liệu “điểm kiểm tra môn Toán của lớp” là:",
      "options": [
        "Dữ liệu định lượng",
        "Dữ liệu định tính",
        "Tên gọi",
        "Không phải dữ liệu"
      ],
      "answer": 0,
      "hint": "Điểm là số.",
      "explain": "Là số."
    },
    {
      "type": "mcq",
      "q": "Dữ liệu nào sau đây KHÔNG hợp lí?",
      "options": [
        "Điểm kiểm tra là $8{,}5$",
        "Chiều cao của một học sinh lớp 7 là $15$ m",
        "Số học sinh của lớp là $42$",
        "Cân nặng một học sinh là $45$ kg"
      ],
      "answer": 1,
      "hint": "Nghĩ về thực tế.",
      "explain": "Học sinh lớp 7 không cao $15$ m."
    },
    {
      "type": "mcq",
      "q": "Muốn biết ý kiến của cả khối 7 về một hoạt động ngoại khoá, cách làm tốt là:",
      "options": [
        "Chỉ hỏi bạn ngồi cạnh",
        "Chỉ hỏi lớp trưởng",
        "Chọn ngẫu nhiên các bạn ở nhiều lớp",
        "Chỉ hỏi bạn chơi thể thao"
      ],
      "answer": 2,
      "hint": "Mẫu phải đại diện.",
      "explain": "Chọn ngẫu nhiên ở nhiều lớp."
    },
    {
      "type": "mcq",
      "q": "Cách thu thập dữ liệu “số xe máy đi qua cổng trường trong 10 phút” là:",
      "options": [
        "Tìm trên sách báo",
        "Phỏng vấn",
        "Không thu thập được",
        "Quan sát, đếm trực tiếp"
      ],
      "answer": 3,
      "hint": "Ta đứng ở cổng trường và đếm.",
      "explain": "Quan sát (đếm trực tiếp)."
    },
    {
      "type": "mcq",
      "q": "Mức độ hài lòng: “Rất hài lòng, Hài lòng, Không hài lòng” là dữ liệu:",
      "options": [
        "Định tính",
        "Định lượng",
        "Là số",
        "Không xác định"
      ],
      "answer": 0,
      "hint": "Các lựa chọn là chữ, không là số.",
      "explain": "Là dữ liệu định tính."
    }
  ]
};
