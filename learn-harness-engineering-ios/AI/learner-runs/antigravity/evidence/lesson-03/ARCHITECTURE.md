# ARCHITECTURE.md

## Luồng và symbol
Luồng `import -> search -> mở nguồn` nối qua hai tầng `NotesLab` (UI) và `NotesCore` (domain/search):
- **Fixture bundle**: `NotesLab/Fixtures/simulator.txt` và `NotesLab/Fixtures/testing.txt` được đóng gói vào `Bundle.main` qua `project.yml` (`sources: [NotesLab]`).
- **Import (`importFixtures()`)**: `NotesLab/NotesLabApp.swift` (`NotesView.importFixtures()`) đọc `Bundle.main.url(forResource: id, withExtension: "txt")` cho `["simulator", "testing"]`, tách theo `"\n\n"` để tạo `[Note]` và gán vào `@State private var notes: [Note] = []`.
- **Search (`NotesSearch.matches`)**: `NotesLab/NotesLabApp.swift` (`NotesView.body`, tab `"Tìm kiếm"`) gọi `NotesSearch.matches(query, in: notes)` định nghĩa trong `NotesCore/Sources/NotesCore/Note.swift` (`NotesSearch.matches(_:in:)`, trả về `[SearchMatch]` với `noteID`, `paragraph`, `passage`).
- **Mở nguồn (`match.noteID`)**: Trong `NotesLab/NotesLabApp.swift`, mỗi `match` tìm lại ghi chú nguồn bằng `notes.first(where: { $0.id == match.noteID })` rồi mở `detail(note)` qua `NavigationLink("Mở nguồn")` (`detail(_:)`).

## Khởi tạo và verify
Tham chiếu môi trường trong [README.md](README.md) (Xcode 26.3, XcodeGen 2.49.0, iPhone 17 Pro Max / iOS 26.4, deployment target iOS 18.0):
- **Khởi động dự án (`./init.sh`)**: Chạy `xcodegen generate` (từ `project.yml` sinh `NotesLab.xcodeproj`) và chạy `swift test --package-path NotesCore --disable-sandbox` (2 Swift Testing test trong `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: `searchReturnsMatchingPassageAndSource`, `blankQueryHasNoResults`). Không tự khởi chạy app.
- **Verify (`./verify.sh`)**:
  1. Gọi `./init.sh` (sinh Xcode project và chạy Swift Testing của package `NotesCore`).
  2. Chạy `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -destination-timeout 10 -derivedDataPath .build-ios build` (build app cho Simulator).
  3. **Phạm vi**: `./verify.sh` chỉ kiểm package test + Simulator build, **không** chạy XCUITest (`NotesLabUITests/OpenSourceTests.swift`, `OpenSourceTests.testSearchOpensMatchingNote`).

## State và evidence
- Trạng thái feature hiện tại lưu ở [feature_list.json](feature_list.json) (`open-source`, trạng thái `passing`) và nhật ký tiến độ ở [claude-progress.md](claude-progress.md).
- Phân biệt bằng chứng theo revision/lệnh đã chạy: trạng thái `passing` của `open-source` trong `feature_list.json` và ghi chú XCUITest trong `claude-progress.md` là evidence từ checkpoint trước; cần ghi rõ lệnh nào thực sự vừa chạy trong phiên hiện tại.
