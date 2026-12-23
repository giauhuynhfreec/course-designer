# Tiến độ Notes Lab

- **Checkpoint đã kiểm**: commit `6906271` (`6906271272e25b25406bd0a023b7ac0655a3903f`, tag `lesson-05-starter`), working tree sạch (`git status --short` trống, không có diff ngoài `.gitignore`).
- **Lệnh verify đã chạy**: `./init.sh` (chạy `xcodegen generate` và `CLANG_MODULE_CACHE_PATH="$PWD/.build/clang-cache" swift test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"`), exit code `0`.
- **Kết quả và phạm vi đã xác nhận**:
  - Lớp kiểm: package `NotesCore` (Swift Testing), chạy 2 test trong 0 suites, cả 2 pass (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`). (Phần XCTest in `Executed 0 tests` vì suite dùng Swift Testing.)
  - Hành vi đã xác nhận: tìm khớp trong body (`markdown`) giữ đúng `noteID` và query trắng trả về rỗng.
  - Chưa kiểm trong phiên này: `NotesLab` Simulator build (`./verify.sh`) và UI/XCUITest (`NotesLabUITests/OpenSourceTests.swift`). Trạng thái `"passing"` trong `feature_list.json` thuộc checkpoint XCUITest trước đó, không dùng làm evidence cho lượt này.
- **Việc còn dở**: Ca search khớp `title` nhưng `markdown` không chứa query (title-only) chưa có test trong `NotesCore`.
- **Bước tiếp theo**:
  - File cần mở: `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`.
  - Việc cần làm: thêm đúng 1 test `titleOnlyMatchKeepsSourceID()` với note có `title` khớp query, `markdown` không chứa query, và assertion `#expect(result.map(\.noteID) == ["simulator"])`.
  - Phạm vi được sửa: chỉ sửa `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`; không sửa `NotesCore/Sources/NotesCore/Note.swift`, `NotesLab/NotesLabApp.swift`, `project.yml`, hay `NotesLabUITests`.
  - Điểm dừng: chạy `swift test --package-path NotesCore` để xác nhận test mới fail đúng assertion `noteID` (2 test cũ vẫn pass), ghi evidence và dừng trước khi sửa implementation.
