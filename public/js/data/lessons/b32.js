// Bài b32 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b32",
  "goals": [
    "Phân biệt đường vuông góc và đường xiên",
    "Biết đường vuông góc là đường ngắn nhất",
    "Hiểu khoảng cách từ một điểm đến một đường thẳng"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🏊",
      "title": "Bơi sang bờ bên kia nhanh nhất",
      "html": "<p>Nam xuất phát từ điểm $O$ trong bể bơi, có ba đường bơi $OA, OB, OC$, trong đó $OA$ vuông góc với bờ. Nếu bơi cùng tốc độ, đường nào đưa Nam sang bờ nhanh nhất?</p>"
    },
    {
      "type": "concept",
      "title": "Đường vuông góc và đường xiên",
      "html": "<p>Từ điểm $A$ không nằm trên đường thẳng $d$, kẻ $AH\\perp d$ tại $H$ và lấy điểm $M$ bất kì trên $d$ ($M\\ne H$):</p>\n   <ul><li>$AH$ là <b>đường vuông góc</b> kẻ từ $A$ đến $d$ ($H$ là chân đường vuông góc).</li>\n   <li>$AM$ là một <b>đường xiên</b> kẻ từ $A$ đến $d$.</li></ul>"
    },
    {
      "type": "widget",
      "widget": "perpendicular",
      "title": "Kéo điểm M",
      "html": "<p>Kéo điểm $M$ dọc theo đường thẳng $d$. Quan sát: $AM$ luôn <b>dài hơn</b> $AH$.</p>"
    },
    {
      "type": "concept",
      "title": "Đường vuông góc là đường ngắn nhất",
      "html": "<div class=\"formula\">Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó thì <b>đường vuông góc là đường ngắn nhất</b>.</div>\n   <p><i>Vì sao?</i> Tam giác $AHM$ vuông tại $H$ nên $AM$ (cạnh huyền) là cạnh lớn nhất, suy ra $AM>AH$.</p>\n   <p>Độ dài $AH$ gọi là <b>khoảng cách từ điểm $A$ đến đường thẳng $d$</b>. Nếu $A$ nằm trên $d$ thì khoảng cách bằng $0$. Chiều cao của tam giác chính là khoảng cách từ đỉnh đến đường thẳng chứa cạnh đối diện.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "mcq",
        "q": "Bạn Nam muốn bơi sang bờ bên kia nhanh nhất (bơi cùng tốc độ). Nên chọn đường bơi nào?",
        "options": [
          "Đường vuông góc với bờ",
          "Đường xiên về bên trái",
          "Đường xiên về bên phải",
          "Đường nào cũng như nhau"
        ],
        "answer": 0,
        "hint": "Đường nào ngắn nhất?",
        "explain": "Đường vuông góc là đường ngắn nhất nên bơi hết nhanh nhất."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Hình vuông $ABCD$ có cạnh $2$ cm, $M$ là điểm trên cạnh $BC$. Độ dài $AM$ nhỏ nhất bằng bao nhiêu cm? (khi $M$ thay đổi)",
        "answer": "2",
        "hint": "$AB\\perp BC$, nên đường vuông góc từ $A$ đến $BC$ là $AB$.",
        "explain": "Đường vuông góc $AB=2$ cm là đường ngắn nhất nên $AM\\ge 2$ cm."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Đường vuông góc là đường ngắn nhất trong các đoạn nối một điểm với một đường thẳng.",
        "Độ dài đường vuông góc là khoảng cách từ điểm đến đường thẳng.",
        "Điểm nằm trên đường thẳng thì khoảng cách bằng $0$."
      ]
    }
  ],
  "questions": [
    {
      "type": "mcq",
      "q": "Khoảng cách từ điểm $A$ đến đường thẳng $d$ là:",
      "options": [
        "Độ dài đoạn vuông góc kẻ từ $A$ đến $d$",
        "Độ dài một đường xiên bất kì",
        "Độ dài đường xiên dài nhất",
        "Luôn bằng $1$ cm"
      ],
      "answer": 0,
      "hint": "Đó là đường ngắn nhất.",
      "explain": "Khoảng cách là độ dài $AH$ với $AH\\perp d$."
    },
    {
      "type": "mcq",
      "q": "Điểm $A$ cách đường thẳng $d$ là $3$ cm, $M$ là điểm bất kì trên $d$. Điều nào có thể xảy ra?",
      "options": [
        "$AM=2$ cm",
        "$AM=3{,}5$ cm",
        "$AM=2{,}9$ cm",
        "$AM=1$ cm"
      ],
      "answer": 1,
      "hint": "$AM\\ge$ khoảng cách $=3$ cm.",
      "explain": "$AM$ không thể nhỏ hơn $3$ cm."
    },
    {
      "type": "mcq",
      "q": "Cho hình vuông $ABCD$. Đỉnh nào cách đều hai điểm $A$ và $C$?",
      "options": [
        "Chỉ $B$",
        "Chỉ $D$",
        "$B$ và $D$",
        "Không có đỉnh nào"
      ],
      "answer": 2,
      "hint": "$BA=BC$ và $DA=DC$.",
      "explain": "Các cạnh hình vuông bằng nhau nên $BA=BC$, $DA=DC$."
    },
    {
      "type": "mcq",
      "q": "Tam giác $ABC$ cân tại $A$, $M$ thuộc $BC$. $AM$ ngắn nhất khi $M$ ở vị trí nào?",
      "options": [
        "$M$ trùng $B$",
        "$M$ trùng $C$",
        "Mọi vị trí như nhau",
        "$M$ là chân đường vuông góc từ $A$ đến $BC$ (trung điểm $BC$)"
      ],
      "answer": 3,
      "hint": "Đường vuông góc là ngắn nhất.",
      "explain": "$AM\\perp BC$ thì $AM$ ngắn nhất; do tam giác cân nên đó chính là trung điểm của $BC$."
    },
    {
      "type": "mcq",
      "q": "Nếu điểm $A$ nằm trên đường thẳng $d$ thì khoảng cách từ $A$ đến $d$ bằng:",
      "options": [
        "$0$",
        "$1$",
        "Độ dài $d$",
        "Không xác định"
      ],
      "answer": 0,
      "hint": "Không cần di chuyển.",
      "explain": "Điểm nằm trên đường thẳng thì khoảng cách bằng $0$."
    },
    {
      "type": "mcq",
      "q": "Chiều cao của tam giác ứng với một cạnh là:",
      "options": [
        "Độ dài cạnh bên",
        "Khoảng cách từ đỉnh đối diện đến đường thẳng chứa cạnh đó",
        "Độ dài đường trung tuyến",
        "Nửa cạnh đáy"
      ],
      "answer": 1,
      "hint": "Đó là đoạn vuông góc.",
      "explain": "Đường cao là đoạn vuông góc kẻ từ đỉnh đến đường thẳng chứa cạnh đối diện."
    }
  ]
};
