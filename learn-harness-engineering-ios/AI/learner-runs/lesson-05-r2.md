# Lesson 05 — learner run r2

- Phiên/session ID: chưa có; dừng trước khi chạy Codex CLI.
- Trang: đã mở tab Safari mới tại `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`; tiêu đề tab “05 · Nối trạng thái qua hai phiên”, heading “Nối trạng thái qua hai phiên”. Nội dung render nói bài 40 phút, thực hành handoff qua hai phiên và đúng một test đỏ.
- Repo yêu cầu: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`, branch/tag `lesson-05-starter`.

## Lệnh và output thật

Lệnh clone đã thử tại thư mục hiện tại:

```sh
pwd; git clone --branch lesson-05-starter --single-branch https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git .
```

Output:

```text
/Users/giauhuynh/HarnessLab-ios/lesson-05-isolated.eG5jJB
fatal: destination path '.' already exists and is not an empty directory.
```

Trang đã render chỉ định lệnh đúng là:

```sh
git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

Thư mục hiện tại không được sửa/xoá nội dung để ép clone. Do clone không thành công, không có starter checkout, chưa chạy `../audit-before.md`, chưa chạy Codex CLI, chưa sửa handoff và chưa chạy test đỏ. Không mở “Lời giải mẫu”.

## Mức độ blocker

**Chặn hoàn toàn (blocker):** đích `.` không rỗng theo Git, trái với tiền đề thư mục trống. Không thể tiếp tục các bước repo, audit và test khi chưa có checkout đúng. Không có session ID để báo vì chưa khởi chạy Codex CLI. Không xác định được nguyên nhân thư mục không rỗng mà không kiểm tra nội dung ngoài phạm vi được phép.

## Trạng thái

Report đã được ghi. Bước tiếp theo cần tạo/xác nhận một thư mục lab rỗng được phép dùng, rồi chạy đúng lệnh clone trong bài; tiếp tục audit trước, thực hành, test đỏ, audit sau và cập nhật report. Chưa có bằng chứng test hoặc audit nào.
