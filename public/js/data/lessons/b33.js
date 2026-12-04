// Bài b33 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b33",
  "goals": [
    "Biết bất đẳng thức tam giác",
    "Kiểm tra ba độ dài có là ba cạnh của một tam giác",
    "Tìm độ dài cạnh thứ ba"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "⚡",
      "title": "Đặt cột điện sao cho dây ngắn nhất",
      "html": "<p>Trạm biến áp $A$ và khu dân cư $B$ ở hai bên bờ sông. Cần dựng một cột điện $C$ trên bờ. Dây $AC+CB$ ngắn nhất khi $C$ ở đâu? Ta sẽ trả lời nhờ <b>bất đẳng thức tam giác</b>.</p>"
    },
    {
      "type": "widget",
      "widget": "triineq",
      "title": "Ghép tam giác từ ba thanh",
      "html": "<p>Kéo thanh trượt để thay đổi độ dài ba cạnh. Khi nào ghép được tam giác? Khi nào không?</p>"
    },
    {
      "type": "concept",
      "title": "Bất đẳng thức tam giác",
      "html": "<div class=\"formula\">Trong một tam giác, tổng độ dài hai cạnh bất kì <b>lớn hơn</b> độ dài cạnh còn lại:<br>$AB<AC+BC,\\quad AC<AB+BC,\\quad BC<AB+AC$.</div>\n   <p>Suy ra: độ dài một cạnh <b>lớn hơn hiệu</b> hai cạnh còn lại. Với ba cạnh $a, b, c$: $\\;|a-b|<c<a+b$.</p>\n   <div class=\"example\"><b>Kiểm tra nhanh:</b> chỉ cần so sánh <b>cạnh lớn nhất</b> với <b>tổng hai cạnh còn lại</b>. Ba độ dài $2, 4, 7$: $2+4=6<7$ nên không là ba cạnh của tam giác. Ba độ dài $2, 3, 4$: $4<2+3$ nên vẽ được tam giác.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Bộ ba thanh nào ghép được thành một tam giác?",
        "options": [
          "$10$ cm, $20$ cm, $25$ cm",
          "$5$ cm, $15$ cm, $25$ cm",
          "$1$ cm, $2$ cm, $4$ cm",
          "$3$ cm, $4$ cm, $8$ cm"
        ],
        "answer": 0,
        "hint": "So sánh cạnh dài nhất với tổng hai cạnh còn lại.",
        "explain": "$10+20=30>25$ nên ghép được. Các bộ khác: $5+15=20<25$; $1+2=3<4$; $3+4=7<8$."
      }
    },
    {
      "type": "concept",
      "title": "Tìm độ dài cạnh thứ ba",
      "html": "<p>Biết hai cạnh dài $a$ và $b$ thì cạnh thứ ba $c$ thoả $|a-b|<c<a+b$.</p>\n   <div class=\"example\">Hai cạnh $7$ cm và $2$ cm, cạnh thứ ba là số tự nhiên lẻ. Ta có $5<c<9$, các số lẻ: $7$. Vậy $c=7$ cm.</div>\n   <div class=\"example\">Tam giác cân có hai cạnh $2$ cm và $5$ cm. Nếu cạnh bên $=2$: $2+2<5$ (loại). Vậy cạnh bên $=5$, chu vi $=5+5+2=12$ cm.</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tam giác cân có hai cạnh dài $2$ cm và $5$ cm. Chu vi của tam giác là bao nhiêu cm?",
        "answer": "12",
        "hint": "Cạnh bên phải là $5$ cm (vì $2+2<5$).",
        "explain": "Ba cạnh $5,5,2$ nên chu vi $=12$ cm."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hai cạnh của một tam giác dài $7$ cm và $2$ cm; cạnh thứ ba có độ dài là số tự nhiên lẻ. Tìm độ dài cạnh thứ ba (cm).",
        "answer": "7",
        "hint": "$5<c<9$.",
        "explain": "Các số tự nhiên lẻ trong khoảng $(5;9)$: chỉ có $7$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Tổng hai cạnh bất kì lớn hơn cạnh còn lại.",
        "Hiệu hai cạnh nhỏ hơn cạnh thứ ba: $|a-b|<c<a+b$.",
        "Kiểm tra: cạnh dài nhất nhỏ hơn tổng hai cạnh kia thì ghép được tam giác."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Bộ ba độ dài nào là ba cạnh của một tam giác?",
      "options": [
        "$2$ cm, $3$ cm, $6$ cm",
        "$1$ cm, $1$ cm, $3$ cm",
        "$3$ cm, $4$ cm, $5$ cm",
        "$4$ cm, $4$ cm, $9$ cm"
      ],
      "answer": 2,
      "hint": "So sánh cạnh dài nhất với tổng hai cạnh còn lại.",
      "explain": "$3+4=7>5$ nên ghép được; các bộ khác vi phạm bất đẳng thức."
    },
    {
      "type": "mcq",
      "q": "Bộ ba nào KHÔNG thể là ba cạnh của tam giác?",
      "options": [
        "$2$ cm, $3$ cm, $4$ cm",
        "$5$ cm, $5$ cm, $5$ cm",
        "$3$ cm, $4$ cm, $6$ cm",
        "$2$ cm, $4$ cm, $7$ cm"
      ],
      "answer": 3,
      "hint": "Tìm bộ có $a+b\\le c$.",
      "explain": "$2+4=6<7$."
    },
    {
      "type": "input",
      "q": "Tam giác $ABC$ có $AB=1$ cm, $BC=7$ cm và $CA$ là số nguyên (cm). Tìm $CA$.",
      "answer": "7",
      "hint": "$6<CA<8$.",
      "explain": "Chỉ có số nguyên $7$ nằm giữa $6$ và $8$."
    },
    {
      "type": "input",
      "q": "Tam giác có hai cạnh $2$ cm và $6$ cm, $BC=6$ là cạnh lớn nhất, cạnh thứ ba $CA$ là số nguyên. Có bao nhiêu giá trị của $CA$?",
      "answer": "2",
      "hint": "$4<CA<8$ và $CA\\le 6$.",
      "explain": "$CA\\in\\{5;6\\}$ nên có $2$ giá trị."
    },
    {
      "type": "input",
      "q": "Hai cạnh của tam giác dài $3$ cm và $8$ cm. Cạnh thứ ba là số nguyên lớn nhất có thể bằng bao nhiêu cm?",
      "answer": "10",
      "hint": "$5<c<11$.",
      "explain": "Số nguyên lớn nhất nhỏ hơn $11$ là $10$."
    },
    {
      "type": "input",
      "q": "Hai cạnh của tam giác dài $3$ cm và $8$ cm. Cạnh thứ ba là số nguyên nhỏ nhất có thể bằng bao nhiêu cm?",
      "answer": "6",
      "hint": "$5<c<11$.",
      "explain": "Số nguyên nhỏ nhất lớn hơn $5$ là $6$."
    },
    {
      "type": "mcq",
      "q": "Hai cạnh của tam giác dài $4$ cm và $9$ cm. Cạnh thứ ba $x$ thoả mãn:",
      "options": [
        "$5<x<13$",
        "$4<x<9$",
        "$x<13$ thôi",
        "$x>9$"
      ],
      "answer": 0,
      "hint": "$|9-4|<x<9+4$.",
      "explain": "$9-4=5$ và $9+4=13$."
    },
    {
      "type": "input",
      "q": "Tam giác cân có hai cạnh dài $3$ cm và $7$ cm. Chu vi là bao nhiêu cm?",
      "answer": "17",
      "hint": "Cạnh bên phải là $7$ cm vì $3+3<7$.",
      "explain": "Ba cạnh $7,7,3$ nên chu vi $=17$ cm."
    }
  ]
};
