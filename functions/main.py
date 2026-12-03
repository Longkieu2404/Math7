"""
Cloud Function (Python) tạo bài tập Toán 7 bằng AI.

- Khoá API được giữ trong Secret Manager của Firebase, KHÔNG nằm trong code web.
- Chỉ người đã đăng nhập mới gọi được (Callable Function tự xác thực ID token).
- Giới hạn số lượt gọi mỗi ngày cho từng tài khoản để kiểm soát chi phí.

Triển khai:
    firebase functions:secrets:set ANTHROPIC_API_KEY
    firebase deploy --only functions
"""
import os
from datetime import datetime, timedelta, timezone

import anthropic
from firebase_admin import firestore, initialize_app
from firebase_functions import https_fn, options, params

initialize_app()

ANTHROPIC_API_KEY = params.SecretParam("ANTHROPIC_API_KEY")
MODEL = os.environ.get("ANTHROPIC_MODEL", "claude-sonnet-5-5")
DAILY_LIMIT = int(os.environ.get("AI_DAILY_LIMIT", "20"))   # số lần tạo bài / ngày / học sinh
MAX_QUESTIONS = 12

LEVELS = {
    "foundation": "CỦNG CỐ NỀN TẢNG: số nhỏ, tính toán đơn giản, mỗi câu chỉ kiểm tra 1 ý, "
                  "đi từ dễ đến khá dễ. Dành cho học sinh đang hổng kiến thức.",
    "standard": "CƠ BẢN: bám sát bài tập trong sách giáo khoa, từ dễ đến trung bình.",
    "challenge": "THỬ THÁCH: có 1-2 câu vận dụng thực tế hoặc nhiều bước, nhưng vẫn vừa sức học sinh lớp 7.",
}

SYSTEM_PROMPT = """Bạn là giáo viên Toán lớp 7 giàu kinh nghiệm, dạy theo chương trình \
sách giáo khoa "Toán 7 – Kết nối tri thức với cuộc sống" (Việt Nam).
Học sinh của bạn là những em bị HỔNG KIẾN THỨC nên cần câu hỏi rõ ràng, thân thiện, tăng độ khó từ từ.

QUY TẮC:
1. Chỉ dùng kiến thức thuộc bài được yêu cầu (và kiến thức lớp dưới cần thiết). Không dùng kiến thức lớp 8 trở lên.
2. Viết bằng tiếng Việt. Công thức toán viết bằng LaTeX đặt trong dấu $...$ (ví dụ $\\frac{3}{4}$, $\\widehat{A}=50^\\circ$).
3. Hai dạng câu hỏi:
   - "mcq": trắc nghiệm đúng 4 phương án, MỘT đáp án đúng, các phương án sai phải là lỗi học sinh hay mắc. Điền answer_index (0-3).
   - "input": học sinh tự nhập đáp án. "answer" PHẢI là một số nguyên, số thập phân hoặc phân số dạng a/b tối giản
     (ví dụ "-3/4", "12", "0.5"), KHÔNG kèm đơn vị hay chữ. Nếu cần đơn vị, ghi trong câu hỏi (ví dụ "đơn vị: độ").
4. Mỗi câu có "hint" (gợi ý 1 câu, không lộ đáp án) và "explain" (lời giải từng bước, ngắn gọn, 2-4 câu).
5. Trộn cả hai dạng câu hỏi, không lặp lại ý, có thể dùng bối cảnh đời sống Việt Nam (chợ, trường học, bóng đá...).
6. TỰ KIỂM TRA lại phép tính của mọi đáp án trước khi nộp. Đáp án sai là lỗi nghiêm trọng.
Luôn trả kết quả bằng cách gọi công cụ submit_exercises."""

TOOL = {
    "name": "submit_exercises",
    "description": "Nộp danh sách bài tập đã tạo.",
    "input_schema": {
        "type": "object",
        "properties": {
            "questions": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "type": {"type": "string", "enum": ["mcq", "input"]},
                        "q": {"type": "string", "description": "Đề bài"},
                        "options": {"type": "array", "items": {"type": "string"},
                                    "description": "4 phương án (chỉ cho mcq)"},
                        "answer_index": {"type": "integer", "description": "Vị trí đáp án đúng 0-3 (chỉ cho mcq)"},
                        "answer": {"type": "string", "description": "Đáp án (chỉ cho input)"},
                        "hint": {"type": "string"},
                        "explain": {"type": "string"},
                    },
                    "required": ["type", "q", "hint", "explain"],
                },
            }
        },
        "required": ["questions"],
    },
}


def _clip(value, n):
    return str(value or "").strip()[:n]


def _normalize(raw: dict):
    """Kiểm tra & chuẩn hoá một câu hỏi do AI trả về. Trả None nếu không hợp lệ."""
    try:
        qtype = raw.get("type")
        q = _clip(raw.get("q"), 600)
        if not q:
            return None
        out = {
            "type": qtype,
            "q": q,
            "hint": _clip(raw.get("hint"), 300),
            "explain": _clip(raw.get("explain"), 800),
        }
        if qtype == "mcq":
            options = [_clip(o, 200) for o in (raw.get("options") or [])]
            idx = raw.get("answer_index")
            if len(options) != 4 or len(set(options)) != 4 or not isinstance(idx, int) or not 0 <= idx <= 3:
                return None
            out["options"] = options
            out["answer"] = idx
        elif qtype == "input":
            ans = _clip(raw.get("answer"), 40)
            if not ans:
                return None
            out["answer"] = ans
            out["reduced"] = "/" in ans
        else:
            return None
        return out
    except Exception:
        return None


def _consume_quota(uid: str) -> bool:
    """Trừ 1 lượt trong ngày (giờ Việt Nam). Trả False nếu đã hết lượt."""
    db = firestore.client()
    vn_today = (datetime.now(timezone.utc) + timedelta(hours=7)).strftime("%Y%m%d")
    ref = db.collection("aiUsage").document(f"{uid}_{vn_today}")

    @firestore.transactional
    def txn(tx):
        snap = ref.get(transaction=tx)
        used = (snap.to_dict() or {}).get("count", 0)
        if used >= DAILY_LIMIT:
            return False
        tx.set(ref, {"uid": uid, "count": used + 1, "updatedAt": firestore.SERVER_TIMESTAMP})
        return True

    return txn(db.transaction())


@https_fn.on_call(
    region="asia-southeast1",
    secrets=[ANTHROPIC_API_KEY],
    timeout_sec=60,
    memory=options.MemoryOption.MB_512,
    # Khi đã có tên miền chính thức, thay "*" bằng danh sách tên miền của bạn.
    cors=options.CorsOptions(cors_origins="*", cors_methods=["POST"]),
)
def generate_exercises(req: https_fn.CallableRequest):
    if req.auth is None:
        raise https_fn.HttpsError(https_fn.FunctionsErrorCode.UNAUTHENTICATED,
                                  "Bạn cần đăng nhập để dùng bài tập AI.")

    data = req.data or {}
    title = _clip(data.get("lessonTitle"), 200)
    topic = _clip(data.get("topic"), 600)
    chapter = _clip(data.get("chapter"), 200)
    level = data.get("level") if data.get("level") in LEVELS else "foundation"
    try:
        count = max(3, min(MAX_QUESTIONS, int(data.get("count", 6))))
    except (TypeError, ValueError):
        count = 6
    if not title:
        raise https_fn.HttpsError(https_fn.FunctionsErrorCode.INVALID_ARGUMENT, "Thiếu tên bài học.")

    if not _consume_quota(req.auth.uid):
        raise https_fn.HttpsError(
            https_fn.FunctionsErrorCode.RESOURCE_EXHAUSTED,
            f"Hôm nay bạn đã dùng hết {DAILY_LIMIT} lượt tạo bài tập AI. Ngày mai quay lại nhé!")

    user_msg = (
        f"Chương: {chapter}\nBài: {title}\nNội dung trọng tâm: {topic}\n"
        f"Mức độ: {LEVELS[level]}\nSố câu: {count}\n"
        f"Hãy tạo đúng {count} câu hỏi (khoảng một nửa trắc nghiệm, một nửa tự nhập)."
    )

    try:
        client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY.value)
        resp = client.messages.create(
            model=MODEL,
            max_tokens=4000,
            system=SYSTEM_PROMPT,
            tools=[TOOL],
            tool_choice={"type": "tool", "name": "submit_exercises"},
            messages=[{"role": "user", "content": user_msg}],
        )
    except anthropic.APIError as e:
        print("Anthropic API error:", repr(e))
        raise https_fn.HttpsError(https_fn.FunctionsErrorCode.UNAVAILABLE,
                                  "AI đang bận, bạn thử lại sau ít phút nhé.")

    raw_questions = []
    for block in resp.content:
        if block.type == "tool_use" and block.name == "submit_exercises":
            raw_questions = (block.input or {}).get("questions", [])
            break

    questions = [n for n in (_normalize(q) for q in raw_questions) if n][:count]
    if not questions:
        raise https_fn.HttpsError(https_fn.FunctionsErrorCode.INTERNAL,
                                  "AI chưa tạo được bài hợp lệ, hãy thử lại.")
    return {"questions": questions}
