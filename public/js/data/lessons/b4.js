// Bài b4 — nội dung biên soạn theo SGK Toán 7 Tập hai (Kết nối tri thức với cuộc sống)
export default {
  "id": "b4",
  "goals": [
    "Nhớ thứ tự thực hiện các phép tính",
    "Biết quy tắc chuyển vế và áp dụng tìm số chưa biết"
  ],
  "steps": [
    {
      "type": "story",
      "emoji": "🍈",
      "title": "Quả bưởi nặng bao nhiêu?",
      "html": "<p>Trên cân đĩa đang thăng bằng, một bên có quả bưởi và quả cân $5{,}1$ kg, bên kia là quả cân $7$ kg. Gọi $x$ là cân nặng quả bưởi: $\\;5{,}1+x=7$.</p>\n   <p>Làm sao tìm $x$ nhanh? Ta dùng <b>quy tắc chuyển vế</b>!</p>"
    },
    {
      "type": "concept",
      "title": "Thứ tự thực hiện các phép tính",
      "html": "<p>Thứ tự như với số tự nhiên, vẫn đúng với số hữu tỉ:</p>\n   <ul><li>Chỉ có cộng, trừ (hoặc chỉ có nhân, chia): làm <b>từ trái sang phải</b>.</li>\n   <li>Không có dấu ngoặc: <b>luỹ thừa → nhân, chia → cộng, trừ</b>.</li>\n   <li>Có dấu ngoặc: trong ngoặc trước, thứ tự ngoặc <b>( ) → [ ] → { }</b>.</li></ul>\n   <div class=\"example\">$10+36:2-3=10+18-3=25$</div>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tính $2+3\\cdot4^2-5$.",
        "answer": "45",
        "hint": "Luỹ thừa trước, rồi nhân, rồi cộng trừ.",
        "explain": "$4^2=16$; $3\\cdot16=48$; $2+48-5=45$."
      }
    },
    {
      "type": "concept",
      "title": "Quy tắc dấu ngoặc",
      "html": "<ul><li>Bỏ ngoặc có dấu “+” đứng trước: giữ nguyên dấu các số hạng trong ngoặc.</li>\n   <li>Bỏ ngoặc có dấu “−” đứng trước: <b>đổi dấu</b> tất cả các số hạng trong ngoặc.</li></ul>\n   <div class=\"example\">$5-(3-8)=5-3+8=10$</div>"
    },
    {
      "type": "concept",
      "title": "Đẳng thức và quy tắc chuyển vế",
      "html": "<p>Trong đẳng thức $5{,}1+x=7$: vế trái là $5{,}1+x$, vế phải là $7$.</p>\n   <p>Tính chất: nếu $a=b$ thì $a+c=b+c$ và $b=a$.</p>\n   <div class=\"formula\"><b>Quy tắc chuyển vế:</b> khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải <b>đổi dấu</b> số hạng đó.</div>\n   <div class=\"example\">$5{,}1+x=7\\ \\Rightarrow\\ x=7-5{,}1=1{,}9$ (kg). Quả bưởi nặng $1{,}9$ kg.</div>"
    },
    {
      "type": "widget",
      "widget": "balance",
      "title": "Cân thăng bằng",
      "html": "<p>Bấm “Chuyển vế” để xem số hạng sang vế bên kia đổi dấu thế nào. Bấm “Đề khác” để thử các phương trình khác.</p>"
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tìm $x$, biết $x+7{,}25=15{,}75$.",
        "answer": "8.5",
        "hint": "Chuyển $7{,}25$ sang vế phải và đổi dấu.",
        "explain": "$x=15{,}75-7{,}25=8{,}5$."
      }
    },
    {
      "type": "check",
      "q": {
        "type": "input",
        "q": "Tìm $x$, biết $x-\\dfrac{3}{4}=\\dfrac{1}{2}$ (nhập dạng a/b).",
        "answer": "5/4",
        "hint": "Chuyển $-\\frac{3}{4}$ thành $+\\frac{3}{4}$.",
        "explain": "$x=\\dfrac{1}{2}+\\dfrac{3}{4}=\\dfrac{5}{4}$.",
        "reduced": true
      }
    },
    {
      "type": "summary",
      "title": "Ghi nhớ",
      "items": [
        "Thứ tự: ngoặc → luỹ thừa → nhân, chia → cộng, trừ (cùng cấp: trái sang phải).",
        "Bỏ ngoặc có dấu “−” đằng trước thì đổi dấu các số hạng trong ngoặc.",
        "Chuyển vế: đổi dấu số hạng. $x+a=b\\Rightarrow x=b-a$."
      ]
    }
  ],
  "questions": [
    {
      "type": "input",
      "q": "Tính $12+18:3-2\\cdot4$.",
      "answer": "10",
      "hint": "Nhân chia trước.",
      "explain": "$12+6-8=10$."
    },
    {
      "type": "input",
      "q": "Tính $(-2)^3+5\\cdot2$.",
      "answer": "2",
      "hint": "Luỹ thừa, rồi nhân, rồi cộng.",
      "explain": "$-8+10=2$."
    },
    {
      "type": "input",
      "q": "Tìm $x$, biết $x+7{,}25=15{,}75$.",
      "answer": "8.5",
      "hint": "$x=15{,}75-7{,}25$.",
      "explain": "$x=8{,}5$."
    },
    {
      "type": "input",
      "q": "Tìm $x$, biết $x-\\dfrac{2}{3}=\\dfrac{1}{6}$ (nhập dạng a/b).",
      "answer": "5/6",
      "hint": "Chuyển vế đổi dấu.",
      "explain": "$x=\\dfrac{1}{6}+\\dfrac{2}{3}=\\dfrac{1}{6}+\\dfrac{4}{6}=\\dfrac{5}{6}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Tìm $x$, biết $\\dfrac{1}{2}-x=\\dfrac{1}{3}$ (nhập dạng a/b).",
      "answer": "1/6",
      "hint": "$x=\\frac{1}{2}-\\frac{1}{3}$.",
      "explain": "$x=\\dfrac{3}{6}-\\dfrac{2}{6}=\\dfrac{1}{6}$.",
      "reduced": true
    },
    {
      "type": "input",
      "q": "Mỗi cái bánh chưng nặng $0{,}8$ kg gồm $0{,}5$ kg gạo, $0{,}125$ kg đậu xanh, $0{,}04$ kg lá dong, còn lại là thịt. Khối lượng thịt là bao nhiêu kg?",
      "answer": "0.135",
      "hint": "$0{,}8-(0{,}5+0{,}125+0{,}04)$.",
      "explain": "$0{,}8-0{,}665=0{,}135$ (kg)."
    },
    {
      "type": "mcq",
      "q": "Từ $x-5=3$, chuyển vế đúng là:",
      "options": [
        "$x=3-5$",
        "$x=3+5$",
        "$x=-3+5$",
        "$x=5-3$"
      ],
      "answer": 1,
      "hint": "Số $-5$ sang vế phải đổi thành $+5$.",
      "explain": "$x=3+5=8$."
    },
    {
      "type": "input",
      "q": "Tính $\\dfrac{3}{4}+\\dfrac{1}{2}:\\left(-\\dfrac{1}{4}\\right)$ (nhập dạng a/b).",
      "answer": "-5/4",
      "hint": "Chia trước, cộng sau.",
      "explain": "$\\dfrac{1}{2}:\\left(-\\dfrac{1}{4}\\right)=-2$; $\\dfrac{3}{4}-2=-\\dfrac{5}{4}$.",
      "reduced": true
    }
  ]
};
