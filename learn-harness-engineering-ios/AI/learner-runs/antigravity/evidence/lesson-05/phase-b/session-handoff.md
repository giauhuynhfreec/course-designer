# Bàn giao phiên (Session Handoff)

## Trạng thái hoàn thành của lượt hiện tại
- `task-prompt.md` mô tả công việc của lượt hiện tại (chỉ thêm một test title-only ở `NotesCore` để xác nhận thiếu hành vi, chưa sửa UI hay implementation) và **lượt này đã xong khi có test đỏ** tại `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`.
- Checkpoint Git và diff hiện tại: commit `6906271` (`lesson-05-starter`) cộng diff test chưa commit ở `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` (`titleOnlyMatchKeepsSourceID()`). Code sản phẩm không thay đổi (`git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests` = `0`).
- Evidence hiện tại (`swift test --package-path NotesCore > title-only.log 2>&1`, exit code `1`, trên `6906271` + diff test chưa commit): 2 test cũ pass (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`), 1 failure thực tế từ `title-only.log`:
  `✘ Test titleOnlyMatchKeepsSourceID() recorded an issue at NotesSearchTests.swift:19:5: Expectation failed: (result.map(\.noteID) → []) == ["simulator"]`
  `✘ Test run with 3 tests in 0 suites failed after 0.003 seconds with 1 issue.`
- Baseline 2 test xanh thuộc trạng thái trước khi thêm test (`./init.sh`, exit code `0` trên `6906271` sạch). UI (`NotesLabUITests`) và Simulator build (`./verify.sh`) chưa kiểm trong lượt này.
- Bước triển khai dưới đây là **đề xuất cho phiên kế khi được giao**, chưa thuộc quyền sửa của lượt đang chạy. Lượt hiện tại bàn giao bước này cho phiên sau.

## Thứ tự clock-in cho phiên kế (khi được giao task triển khai)
1. Đọc `claude-progress.md`, `DECISIONS.md`, `task-prompt.md` và đối chiếu `git rev-parse --short HEAD` (`6906271`) cùng `git status --short` (xác nhận có diff test chưa commit tại `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, code sản phẩm sạch).
2. Chạy `swift test --package-path NotesCore` để xác nhận lại baseline đang mở có đúng 2 test xanh và 1 test đỏ `titleOnlyMatchKeepsSourceID()` như record trong `title-only.log`.
3. Mở `NotesCore/Sources/NotesCore/Note.swift` để triển khai hỗ trợ tìm kiếm title-only trong `NotesSearch.matches(_:in:)`.

## Phạm vi được sửa và điểm dừng cho phiên kế
- **Phạm vi được sửa**: chỉ sửa logic trong `NotesCore/Sources/NotesCore/Note.swift`. Giữ nguyên test `titleOnlyMatchKeepsSourceID()` ở `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, giữ nguyên hợp đồng `noteID` (xem `DECISIONS.md`), và không sửa source UI (`NotesLab/NotesLabApp.swift`), `project.yml`, hay `NotesLabUITests`.
- **Điểm dừng**: sau khi chạy lại package test (`./init.sh` và `swift test --package-path NotesCore`) để kiểm kết quả xanh cho cả 3 test và ghi evidence vào `claude-progress.md`, dừng lại và bàn giao phần UI / Simulator build chưa kiểm (`./verify.sh` và `NotesLabUITests`) cho phiên sau.
