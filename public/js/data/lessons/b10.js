// Bài b10 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b10",
  "goals": [
    "Biết tiên đề Euclid về đường thẳng song song",
    "Biết tính chất của hai đường thẳng song song",
    "Tính góc khi biết hai đường thẳng song song"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "📏",
      "title": "Qua một điểm vẽ được mấy đường song song?",
      "html": "<p>Cho đường thẳng $a$ và điểm $M$ ngoài $a$. Ta đã biết vẽ đường thẳng qua $M$ song song với $a$. Vậy có thể vẽ được <b>bao nhiêu</b> đường như thế?</p>"
    },
    {
      "type": "concept",
      "title": "Tiên đề Euclid",
      "html": "<div class=\"formula\"><b>Tiên đề Euclid:</b> Qua một điểm nằm ngoài một đường thẳng, chỉ có <b>một</b> đường thẳng song song với đường thẳng đó.</div>\n   <p>Hệ quả: nếu một đường thẳng cắt một trong hai đường thẳng song song thì nó cũng cắt đường thẳng còn lại.</p>\n   <p><i>Euclid là nhà toán học Hy Lạp cổ đại (thế kỉ III trước Công nguyên); hầu hết hình học ở THCS đều có trong bộ sách “Cơ bản” của ông.</i></p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Qua điểm $M$ nằm ngoài đường thẳng $a$, vẽ được bao nhiêu đường thẳng song song với $a$?",
        "options": [
          "Chỉ một",
          "Không có đường nào",
          "Hai đường",
          "Vô số đường"
        ],
        "answer": 0,
        "hint": "Nhớ nội dung tiên đề Euclid.",
        "explain": "Theo tiên đề Euclid, có duy nhất một đường."
      }
    },
    {
      "type": "concept",
      "title": "Tính chất của hai đường thẳng song song",
      "html": "<div class=\"formula\">Nếu một đường thẳng cắt hai đường thẳng song song thì:<br>• hai góc <b>so le trong bằng nhau</b>;<br>• hai góc <b>đồng vị bằng nhau</b>;<br>• hai góc <b>trong cùng phía bù nhau</b> (tổng $180^\\circ$).</div>"
    },
    {
      "type": "widget",
      "widget": "parallel",
      "title": "Kiểm nghiệm tính chất",
      "html": "<p>Chọn từng loại cặp góc, kéo $\\alpha$: quan hệ luôn đúng khi $a\\parallel b$.</p>",
      "props": {
        "mode": "corr"
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Biết $a\\parallel b$. Hai góc trong cùng phía, một góc bằng $70^\\circ$. Góc còn lại bằng bao nhiêu độ?",
        "answer": "110",
        "hint": "Tổng hai góc trong cùng phía bằng $180^\\circ$.",
        "explain": "$180^\\circ-70^\\circ=110^\\circ$."
      }
    },
    {
      "type": "concept",
      "title": "Quan hệ vuông góc và song song",
      "html": "<ul><li>Một đường thẳng vuông góc với một trong hai đường thẳng song song thì cũng <b>vuông góc</b> với đường thẳng kia.</li>\n   <li>Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng <b>song song</b> với nhau.</li></ul>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Cho $xx'\\parallel yy'$ và $zz'\\perp xx'$ tại $A$; $zz'$ cắt $yy'$ tại $B$. Góc $zBy$ bằng bao nhiêu độ?",
        "answer": "90",
        "hint": "$zz'$ vuông góc với một trong hai đường song song.",
        "explain": "Nên $zz'\\perp yy'$ và góc $zBy=90^\\circ$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Qua điểm ngoài đường thẳng chỉ có một đường thẳng song song với nó (tiên đề Euclid).",
        "$a\\parallel b$: so le trong bằng nhau, đồng vị bằng nhau, trong cùng phía bù nhau.",
        "Vuông góc với một trong hai đường song song ⇒ vuông góc với đường kia.",
        "Cùng song song với đường thứ ba ⇒ song song với nhau."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Biết $a\\parallel b$ và hai góc so le trong, một góc bằng $120^\\circ$. Góc còn lại bằng bao nhiêu độ?",
      "answer": "120",
      "hint": "So le trong bằng nhau.",
      "explain": "$120^\\circ$."
    },
    {
      "type": "input",
      "q": "Cho $MN\\parallel BC$ và góc $ABC=60^\\circ$. Góc $BMN$ (đồng vị với $ABC$) bằng bao nhiêu độ?",
      "answer": "60",
      "hint": "Đồng vị bằng nhau.",
      "explain": "$60^\\circ$."
    },
    {
      "type": "input",
      "q": "Biết $a\\parallel b$, hai góc trong cùng phía, một góc bằng $70^\\circ$. Góc còn lại bằng bao nhiêu độ?",
      "answer": "110",
      "hint": "Tổng bằng $180^\\circ$.",
      "explain": "$110^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Phát biểu nào đúng nội dung tiên đề Euclid?",
      "options": [
        "Có nhiều đường song song với $a$ đi qua $M$",
        "Qua $M$ không có đường nào song song với $a$",
        "Hai đường thẳng luôn cắt nhau",
        "Qua điểm ngoài đường thẳng $a$ có duy nhất một đường thẳng song song với $a$"
      ],
      "answer": 3,
      "hint": "Chỉ một!",
      "explain": "Đó là tiên đề Euclid."
    },
    {
      "type": "input",
      "q": "Cho $a\\parallel b$, $c\\perp a$. Góc giữa $c$ và $b$ bằng bao nhiêu độ?",
      "answer": "90",
      "hint": "Vuông góc với một trong hai đường song song.",
      "explain": "$c\\perp b$ nên góc bằng $90^\\circ$."
    },
    {
      "type": "mcq",
      "q": "Cho $a\\parallel c$ và $b\\parallel c$ ($a,b$ phân biệt). Kết luận:",
      "options": [
        "$a\\parallel b$",
        "$a\\perp b$",
        "$a$ cắt $b$",
        "$a$ trùng $b$"
      ],
      "answer": 0,
      "hint": "Cùng song song với đường thứ ba.",
      "explain": "$a\\parallel b$."
    },
    {
      "type": "input",
      "q": "Đường thẳng $c$ cắt hai đường song song $a,b$. Hai góc đồng vị có số đo $3x+10^\\circ$ và $100^\\circ$. Tìm $x$ (độ).",
      "answer": "30",
      "hint": "Hai góc đồng vị bằng nhau: $3x+10=100$.",
      "explain": "$3x=90\\Rightarrow x=30$."
    },
    {
      "type": "mcq",
      "q": "Nếu một đường thẳng cắt một trong hai đường thẳng song song thì nó:",
      "options": [
        "Song song với đường kia",
        "Cũng cắt đường thẳng còn lại",
        "Trùng với đường kia",
        "Không cắt đường kia"
      ],
      "answer": 1,
      "hint": "Hệ quả của tiên đề Euclid.",
      "explain": "Nó cũng cắt đường thẳng còn lại."
    }
  ]
};
