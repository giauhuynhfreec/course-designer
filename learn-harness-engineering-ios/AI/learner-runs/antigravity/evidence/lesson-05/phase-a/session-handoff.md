# Bàn giao phiên (Session Handoff)

## Thứ tự clock-in cho phiên B
1. Đọc `claude-progress.md`, `DECISIONS.md`, `task-prompt.md` và đối chiếu `git rev-parse --short HEAD` (`6906271`, tag `lesson-05-starter`) cùng `git status --short` (trạng thái sạch trước khi thêm test).
2. Chạy `./init.sh` để xác nhận lại baseline package `NotesCore` (2 test Swift Testing hiện có pass, exit code `0`). Nếu revision hoặc kết quả baseline khác record trong `claude-progress.md`, ghi nhận lệch trước khi sửa file.
3. Mở `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, thêm đúng 1 test `titleOnlyMatchKeepsSourceID()` với query khớp `title`, `markdown` không chứa query và assertion `#expect(result.map(\.noteID) == ["simulator"])`.
4. Chạy `swift test --package-path NotesCore` để tái hiện test đỏ cho ca title-only (2 test cũ vẫn pass) và kiểm tra `git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests` để đảm bảo không chạm code sản phẩm.

## Phạm vi và điểm dừng
- Chỉ sửa `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`. Không sửa `NotesCore/Sources/NotesCore/Note.swift`, `NotesLab/NotesLabApp.swift`, `project.yml`, hay `NotesLabUITests`.
- Dừng ngay sau khi xác nhận test đỏ đúng assertion `noteID`, cập nhật evidence vào `claude-progress.md` và `session-handoff.md`.
