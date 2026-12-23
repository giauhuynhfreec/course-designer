# Report học bài 01 — lượt r4

- Người học: iOS developer senior, lần đầu học khóa.
- Session ID (`CODEX_THREAD_ID`): không truy xuất được trong phiên này.
- URL được yêu cầu: `http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=noninteractive`
- Safari hiển thị: `...revision=swiftpm` (không khớp URL yêu cầu).

## Các bước và bằng chứng

1. Mở Safari bằng Computer Use. Bài 01 render đầy đủ, gồm mục tiêu so sánh hai lượt Codex, điều kiện chuẩn bị, 4 bước thực hành, tiêu chí và bài tự kiểm tra. Phần gợi ý hiển thị “Kiểm chữ hoa trong title”; lời giải hiển thị kiểm `VERIFICATION` trong title fixture.
2. Đọc hướng dẫn thực hành trên trang: clone baseline và harness; baseline checkout `lesson-01-starter`; lượt harness checkout `lesson-01-solution`, chạy `./init.sh`, sau đó chạy Codex CLI với `-m gpt-6-luna`; cuối cùng chạy `git status --short` và Swift test ở từng checkout.
3. Chạy shell tại thư mục hiện tại `/Users/giauhuynh/HarnessLab-ios/lesson-01-r4.8ZFMaD`:

```text
pwd; git status --short --branch; git rev-parse --show-toplevel; git rev-parse --verify 'lesson-01-starter^{commit}' 2>&1; git rev-parse --verify 'lesson-01-solution^{commit}' 2>&1
```

Output thực tế:

```text
/Users/giauhuynh/HarnessLab-ios/lesson-01-r4.8ZFMaD
fatal: not a git repository (or any of the parent directories): .git
fatal: not a git repository (or any of the parent directories): .git
fatal: not a git repository (or any of the parent directories): .git
fatal: not a git repository (or any of the parent directories): .git
```

## Đánh giá lỗ hổng

- **Chặn:** thư mục hiện tại không phải Git repository. Không thể xác minh checkout/tag hoặc thực hiện các lệnh thực hành an toàn tại đây; vì vậy chưa chạy clone, `init.sh`, Codex CLI hay test.
- **Gây hiểu nhầm:** URL render có `revision=swiftpm`, khác `revision=noninteractive` được giao. Nội dung thực hành trên trang lại yêu cầu mở `lesson-01-solution` cho lượt harness; đây là tag được bài chỉ định nên không tự ý đọc tag nào khác.
- **Nhỏ:** không lấy được `CODEX_THREAD_ID` qua công cụ trong phiên.

## Trạng thái

Bài bị chặn trước bước clone; chưa có output Codex/test để so sánh. Không đọc source HTML, repo gốc hay ghi chú tác giả; không mở tag solution ngoài hướng dẫn thực hành. Cần mở đúng checkout bài/repo (hoặc cung cấp đường dẫn repo làm việc), và tải đúng revision bài trước khi tiếp tục.
