// Bài b11 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b11",
  "goals": [
    "Biết định lí, giả thiết, kết luận",
    "Làm quen với chứng minh một định lí"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🔍",
      "title": "Đo đạc có chắc chắn không?",
      "html": "<p>Ta đo hai góc đồng vị tại một hình cụ thể thấy bằng nhau. Nhưng đo đạc chỉ cho kết quả <b>gần đúng</b> và chỉ trong <b>một</b> trường hợp. Làm sao chắc chắn tính chất đúng với <b>mọi</b> trường hợp? Cần <b>chứng minh</b>!</p>"
    },
    {
      "type": "concept",
      "title": "Định lí, giả thiết, kết luận",
      "html": "<div class=\"formula\"><b>Định lí</b> là một khẳng định được suy ra từ những khẳng định đúng đã biết.</div>\n   <p>Định lí thường phát biểu dạng “<b>Nếu</b> … <b>thì</b> …”. Phần sau “nếu” là <b>giả thiết (GT)</b>, phần sau “thì” là <b>kết luận (KL)</b>.</p>\n   <div class=\"example\"><b>Định lí:</b> “Hai góc đối đỉnh thì bằng nhau.”<br>GT: $\\widehat{O_1}$ và $\\widehat{O_3}$ là hai góc đối đỉnh. &nbsp; KL: $\\widehat{O_1}=\\widehat{O_3}$.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Trong định lí “Nếu hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì chúng song song”, kết luận là:",
        "options": [
          "Hai đường thẳng đó song song",
          "Hai đường thẳng cùng vuông góc với đường thẳng thứ ba",
          "Ba đường thẳng cắt nhau",
          "Hai đường thẳng vuông góc"
        ],
        "answer": 0,
        "hint": "Kết luận là phần sau “thì”.",
        "explain": "KL: hai đường thẳng song song."
      }
    },
    {
      "type": "concept",
      "title": "Chứng minh định lí",
      "html": "<div class=\"formula\">Chứng minh một định lí là dùng <b>lập luận</b> để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận.</div>\n   <div class=\"example\"><b>Chứng minh “hai góc đối đỉnh bằng nhau”:</b><br>$\\widehat{O_1}+\\widehat{O_2}=180^\\circ$ (hai góc kề bù) và $\\widehat{O_2}+\\widehat{O_3}=180^\\circ$ (hai góc kề bù).<br>Suy ra $\\widehat{O_1}+\\widehat{O_2}=\\widehat{O_2}+\\widehat{O_3}$, do đó $\\widehat{O_1}=\\widehat{O_3}$. ∎</div>\n   <p>Để chứng tỏ một phát biểu <b>sai</b>, chỉ cần một <b>phản ví dụ</b>: “hai góc bằng nhau thì đối đỉnh” là sai, vì hai góc vuông kề nhau bằng nhau mà không đối đỉnh.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hai góc $O_1$ và $O_3$ đối đỉnh, $\\widehat{O_1}=50^\\circ$. Góc $O_2$ kề bù với $O_1$ bằng bao nhiêu độ?",
        "answer": "130",
        "hint": "Kề bù: tổng $180^\\circ$.",
        "explain": "$180^\\circ-50^\\circ=130^\\circ$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Định lí: khẳng định suy ra từ những điều đúng đã biết.",
        "Dạng “Nếu … thì …”: GT là phần sau “nếu”, KL là phần sau “thì”.",
        "Chứng minh = lập luận từ GT và các điều đúng đã biết để suy ra KL.",
        "Phản ví dụ chứng tỏ một phát biểu sai."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Trong định lí “Nếu hai đường thẳng cùng vuông góc với đường thứ ba thì chúng song song”, giả thiết là:",
      "options": [
        "Hai đường thẳng song song",
        "Hai đường thẳng cắt nhau",
        "Hai đường thẳng cùng vuông góc với đường thẳng thứ ba",
        "Hai đường thẳng trùng nhau"
      ],
      "answer": 2,
      "hint": "GT là phần sau “nếu”.",
      "explain": "Đó là phần giả thiết."
    },
    {
      "type": "mcq",
      "q": "Phát biểu “Hai góc bằng nhau thì đối đỉnh” là:",
      "options": [
        "Một định lí",
        "Luôn đúng",
        "Chưa thể biết",
        "Không đúng (có phản ví dụ)"
      ],
      "answer": 3,
      "hint": "Hai góc vuông kề nhau.",
      "explain": "Hai góc vuông kề nhau bằng nhau nhưng không đối đỉnh."
    },
    {
      "type": "mcq",
      "q": "Chứng minh một định lí là:",
      "options": [
        "Dùng lập luận suy ra kết luận từ giả thiết và các điều đã biết đúng",
        "Đo đạc nhiều lần trên hình vẽ",
        "Vẽ thật nhiều hình",
        "Thử một vài số cụ thể"
      ],
      "answer": 0,
      "hint": "Đo đạc chỉ gần đúng.",
      "explain": "Phải dùng lập luận logic."
    },
    {
      "type": "input",
      "q": "Hai góc kề bù bằng nhau. Mỗi góc bằng bao nhiêu độ?",
      "answer": "90",
      "hint": "$x+x=180^\\circ$.",
      "explain": "$x=90^\\circ$: mỗi góc là góc vuông."
    },
    {
      "type": "mcq",
      "q": "Đo đạc trên một hình vẽ cụ thể:",
      "options": [
        "Đủ để chứng minh định lí",
        "Chỉ cho kết quả gần đúng trong một trường hợp, chưa đủ để chứng minh định lí",
        "Luôn chính xác tuyệt đối",
        "Chứng minh cho mọi hình"
      ],
      "answer": 1,
      "hint": "Cần chứng minh bằng lập luận.",
      "explain": "Đo đạc không thay thế chứng minh."
    },
    {
      "type": "input",
      "q": "Hai góc đối đỉnh $O_1$ và $O_3$; $\\widehat{O_3}=72^\\circ$. Tính $\\widehat{O_1}$ (độ).",
      "answer": "72",
      "hint": "Đối đỉnh thì bằng nhau.",
      "explain": "$72^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Cách viết nào đúng dạng “Nếu … thì …” của “Hai góc đối đỉnh thì bằng nhau”?",
      "options": [
        "Nếu hai góc bằng nhau thì chúng đối đỉnh",
        "Nếu hai góc kề bù thì chúng bằng nhau",
        "Nếu hai góc đối đỉnh thì chúng bằng nhau",
        "Hai góc bằng nhau nên bù nhau"
      ],
      "answer": 2,
      "hint": "GT: đối đỉnh; KL: bằng nhau.",
      "explain": "Đó là cách viết đúng."
    },
    {
      "type": "mcq",
      "q": "Phép chứng minh hai góc đối đỉnh bằng nhau dùng tính chất của:",
      "options": [
        "Hai góc so le trong",
        "Hai góc phụ nhau",
        "Tia phân giác",
        "Hai góc kề bù"
      ],
      "answer": 3,
      "hint": "$O_1+O_2=180^\\circ$ và $O_2+O_3=180^\\circ$.",
      "explain": "Dùng tính chất hai góc kề bù có tổng $180^\\circ$."
    }
  ]
};
