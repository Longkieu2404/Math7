// Bài b8 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b8",
  "goals": [
    "Nhận biết hai góc kề bù, hai góc đối đỉnh và tính chất",
    "Nhận biết tia phân giác của một góc",
    "Tính số đo góc từ các quan hệ đó"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "📐",
      "title": "Các góc quanh ta",
      "html": "<p>Hai thanh gỗ bắt chéo nhau tạo ra bốn góc. Hai cánh cửa mở ra tạo một góc và góc “phần còn lại”. Các cặp góc này có quan hệ đặc biệt với nhau!</p>"
    },
    {
      "type": "concept",
      "title": "Hai góc kề bù",
      "html": "<div class=\"formula\">Hai góc có <b>một cạnh chung</b>, hai cạnh còn lại là <b>hai tia đối nhau</b> gọi là hai góc <b>kề bù</b>.</div>\n   <div class=\"formula\">Hai góc kề bù có tổng số đo bằng $180^\\circ$.</div>\n   <p>Ví dụ: $\\widehat{xOz}$ và $\\widehat{zOy}$ với $Ox, Oy$ là hai tia đối nhau: $\\widehat{xOz}+\\widehat{zOy}=180^\\circ$.</p>"
    },
    {
      "type": "concept",
      "title": "Hai góc đối đỉnh",
      "html": "<div class=\"formula\">Hai góc <b>đối đỉnh</b> là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.</div>\n   <div class=\"formula\">Hai góc đối đỉnh thì <b>bằng nhau</b>.</div>"
    },
    {
      "type": "widget",
      "widget": "angles",
      "title": "Hai đường thẳng cắt nhau",
      "html": "<p>Kéo thanh trượt để đổi góc $\\alpha$. Tìm các cặp góc đối đỉnh (cùng màu) và các cặp góc kề bù (khác màu).</p>",
      "props": {
        "mode": "intersect"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hai góc kề bù, một góc bằng $60^\\circ$. Góc kia bằng bao nhiêu độ?",
        "answer": "120",
        "hint": "Tổng hai góc kề bù là $180^\\circ$.",
        "explain": "$180^\\circ-60^\\circ=120^\\circ$."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Hai góc đối đỉnh thì:",
        "options": [
          "Bằng nhau",
          "Có tổng bằng $180^\\circ$",
          "Phụ nhau",
          "Không có quan hệ gì"
        ],
        "answer": 0,
        "hint": "Nhìn màu của hai góc đối nhau trong hình.",
        "explain": "Hai góc đối đỉnh bằng nhau."
      }
    },
    {
      "type": "concept",
      "title": "Tia phân giác của một góc",
      "html": "<div class=\"formula\">Tia nằm giữa hai cạnh của một góc và tạo với hai cạnh ấy hai góc bằng nhau gọi là <b>tia phân giác</b> của góc đó.</div>\n   <p>Nếu $Ot$ là tia phân giác của $\\widehat{xOy}$ thì $\\widehat{xOt}=\\widehat{tOy}=\\dfrac{1}{2}\\widehat{xOy}$.</p>\n   <p>Hai đường thẳng cắt nhau tạo ra một góc vuông gọi là hai đường thẳng <b>vuông góc</b>, kí hiệu $xx'\\perp yy'$.</p>"
    },
    {
      "type": "widget",
      "widget": "angles",
      "title": "Tia phân giác",
      "html": "<p>Thay đổi góc $xOy$ và xem hai góc nhỏ luôn bằng nhau.</p>",
      "props": {
        "mode": "bisector"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Góc $mOn=70^\\circ$, tia $Ot$ là tia phân giác. Tính số đo góc $mOt$ (độ).",
        "answer": "35",
        "hint": "Chia đôi góc $mOn$.",
        "explain": "$\\widehat{mOt}=\\dfrac{70^\\circ}{2}=35^\\circ$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Hai góc kề bù: tổng bằng $180^\\circ$.",
        "Hai góc đối đỉnh: bằng nhau.",
        "Tia phân giác chia góc thành hai góc bằng nhau, mỗi góc bằng nửa góc ban đầu."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Hai góc kề bù, một góc bằng $65^\\circ$. Tính góc còn lại (độ).",
      "answer": "115",
      "hint": "$180^\\circ-65^\\circ$.",
      "explain": "$115^\\circ$."
    },
    {
      "type": "input",
      "q": "Hai góc đối đỉnh, một góc bằng $48^\\circ$. Góc còn lại bằng bao nhiêu độ?",
      "answer": "48",
      "hint": "Đối đỉnh thì bằng nhau.",
      "explain": "$48^\\circ$."
    },
    {
      "type": "input",
      "q": "Hai đường thẳng cắt nhau tạo một góc $60^\\circ$. Góc kề bù với nó bằng bao nhiêu độ?",
      "answer": "120",
      "hint": "Tổng hai góc kề bù là $180^\\circ$.",
      "explain": "$180^\\circ-60^\\circ=120^\\circ$."
    },
    {
      "type": "input",
      "q": "Góc $xOy=80^\\circ$, $Om$ là tia phân giác. Góc $xOm$ bằng bao nhiêu độ?",
      "answer": "40",
      "hint": "Chia đôi.",
      "explain": "$\\dfrac{80^\\circ}{2}=40^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Hai góc kề bù có tổng số đo bằng:",
      "options": [
        "$90^\\circ$",
        "$180^\\circ$",
        "$360^\\circ$",
        "$100^\\circ$"
      ],
      "answer": 1,
      "hint": "Hai tia đối nhau tạo góc bẹt.",
      "explain": "Tổng là $180^\\circ$."
    },
    {
      "type": "input",
      "q": "Góc $xAm=65^\\circ$ và $Am$ là tia phân giác của góc $xAy$. Tính góc $xAy$ (độ).",
      "answer": "130",
      "hint": "$\\widehat{xAy}=2\\cdot\\widehat{xAm}$.",
      "explain": "$2\\cdot65^\\circ=130^\\circ$."
    },
    {
      "type": "input",
      "q": "Hai góc kề bù, một góc gấp $4$ lần góc kia. Góc nhỏ bằng bao nhiêu độ?",
      "answer": "36",
      "hint": "$x+4x=180^\\circ$.",
      "explain": "$5x=180^\\circ\\Rightarrow x=36^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Chọn khẳng định đúng:",
      "options": [
        "Hai góc bằng nhau thì luôn đối đỉnh",
        "Hai góc đối đỉnh có tổng $180^\\circ$",
        "Hai góc đối đỉnh thì bằng nhau, nhưng hai góc bằng nhau chưa chắc đối đỉnh",
        "Hai góc kề bù luôn bằng nhau"
      ],
      "answer": 2,
      "hint": "Hai góc vuông kề nhau thì bằng nhau nhưng không đối đỉnh.",
      "explain": "Chiều ngược lại không đúng."
    }
  ]
};
