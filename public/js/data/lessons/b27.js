// Bài b27 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b27",
  "goals": [
    "Nhân đơn thức với đa thức",
    "Nhân đa thức với đa thức",
    "Vận dụng giải thích “bí mật đoán tuổi”"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🎂",
      "title": "Bí mật đoán tuổi",
      "html": "<p>Bạn hãy làm theo: lấy <b>tuổi</b> cộng $1$ rồi bình phương; lấy tuổi trừ $1$ rồi bình phương; lấy kết quả thứ nhất trừ kết quả thứ hai và nói con số cuối. Mình sẽ đoán được tuổi bạn!</p>\n   <p>Học xong bài này bạn sẽ khám phá cách làm.</p>"
    },
    {
      "type": "concept",
      "title": "Nhân đơn thức với đa thức",
      "html": "<div class=\"formula\">Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích: $A(B+C)=AB+AC$.</div>\n   <div class=\"example\">$2x(x^2-3x+1)=2x\\cdot x^2+2x\\cdot(-3x)+2x\\cdot1=2x^3-6x^2+2x$</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Khai triển $3x(x-2)$. Hệ số của $x$ trong kết quả là bao nhiêu?",
        "answer": "-6",
        "hint": "$3x\\cdot x=3x^2$ và $3x\\cdot(-2)=?$",
        "explain": "$3x(x-2)=3x^2-6x$."
      }
    },
    {
      "type": "concept",
      "title": "Nhân đa thức với đa thức",
      "html": "<div class=\"formula\">Muốn nhân một đa thức với một đa thức, ta nhân <b>mỗi hạng tử</b> của đa thức này với <b>từng hạng tử</b> của đa thức kia rồi cộng các tích với nhau.</div>\n   <div class=\"example\">$(x+3)(2x^2-3x-5)=2x^3-3x^2-5x+6x^2-9x-15=2x^3+3x^2-14x-15$</div>\n   <p>Phép nhân đa thức có tính chất giao hoán, kết hợp và phân phối đối với phép cộng.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Khai triển $(x+2)(x+3)$. Hệ số của $x$ là bao nhiêu?",
        "answer": "5",
        "hint": "$x\\cdot3+2\\cdot x$.",
        "explain": "$(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6$."
      }
    },
    {
      "type": "concept",
      "title": "Giải mã “đoán tuổi”",
      "html": "<p>Gọi $x$ là tuổi. Kết quả thứ nhất: $(x+1)^2=x^2+2x+1$. Kết quả thứ hai: $(x-1)^2=x^2-2x+1$.</p>\n   <div class=\"example\">Hiệu: $(x^2+2x+1)-(x^2-2x+1)=\\mathbf{4x}$. Vậy chỉ cần <b>chia con số cuối cho 4</b> là ra tuổi!</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Bạn nói con số cuối cùng là $60$. Tuổi của bạn là bao nhiêu?",
        "answer": "15",
        "hint": "Kết quả cuối là $4x$.",
        "explain": "$4x=60$ nên $x=15$."
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "$A(B+C)=AB+AC$.",
        "Nhân đa thức: nhân từng hạng tử với từng hạng tử rồi cộng, thu gọn.",
        "Kết quả nhân hai đa thức vẫn là đa thức."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Khai triển $(x+1)(x+4)$. Hệ số của $x$ là bao nhiêu?",
      "answer": "5",
      "hint": "$x\\cdot4+1\\cdot x$.",
      "explain": "$x^2+5x+4$."
    },
    {
      "type": "input",
      "q": "Khai triển $(x-2)(x+2)$. Hệ số tự do là bao nhiêu?",
      "answer": "-4",
      "hint": "$(-2)\\cdot2$.",
      "explain": "$(x-2)(x+2)=x^2-4$."
    },
    {
      "type": "input",
      "q": "Khai triển $2x(x^2-x+3)$. Hệ số của $x^2$ là bao nhiêu?",
      "answer": "-2",
      "hint": "$2x\\cdot(-x)$.",
      "explain": "$2x^3-2x^2+6x$."
    },
    {
      "type": "input",
      "q": "Tính $(x+1)(x^2-x+1)$ rồi tìm giá trị tại $x=2$.",
      "answer": "9",
      "hint": "Khai triển ra $x^3+1$.",
      "explain": "$(x+1)(x^2-x+1)=x^3+1$; tại $x=2$: $8+1=9$."
    },
    {
      "type": "mcq",
      "q": "Kết quả của $(x-3)(x+3)$ là:",
      "options": [
        "$x^2+9$",
        "$x^2-6x+9$",
        "$x^2-9$",
        "$x^2-6$"
      ],
      "answer": 2,
      "hint": "Hai hạng tử chứa $x$ triệt tiêu nhau.",
      "explain": "$x^2+3x-3x-9=x^2-9$."
    },
    {
      "type": "input",
      "q": "Khai triển $(2x-1)(x+3)$. Hệ số của $x$ là bao nhiêu?",
      "answer": "5",
      "hint": "$2x\\cdot3+(-1)\\cdot x$.",
      "explain": "$2x^2+6x-x-3=2x^2+5x-3$."
    },
    {
      "type": "input",
      "q": "Tìm bậc của tích $(x^2+1)(x^3-x)$.",
      "answer": "5",
      "hint": "Bậc của tích bằng tổng các bậc.",
      "explain": "Hạng tử cao nhất $x^2\\cdot x^3=x^5$."
    },
    {
      "type": "input",
      "q": "Hình chữ nhật có chiều dài $x+4$, chiều rộng $x+1$. Tính diện tích khi $x=2$.",
      "answer": "18",
      "hint": "$S=(x+4)(x+1)=x^2+5x+4$.",
      "explain": "$S=4+10+4=18$ (hoặc $6\\cdot3=18$)."
    }
  ]
};
