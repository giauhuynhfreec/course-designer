1. App SwiftUI để import fixture ghi chú, tìm đoạn khớp và mở ghi chú nguồn. **Không có lưu qua relaunch**: danh sách nằm trong `@State private var notes` và chỉ được nạp bởi `importFixtures()`. Nguồn: [NotesLabApp.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesLab/NotesLabApp.swift) — `NotesView.notes`, `importFixtures()`, `detail(_:)`; [Note.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesCore/Sources/NotesCore/Note.swift) — `Note`.

2. Import, search và mở nguồn nối trong `NotesView`: nút “Import ghi chú mẫu” gọi `importFixtures()` để đọc fixture vào `notes`; `NotesSearch.matches(query, in: notes)` tạo kết quả; mỗi kết quả tìm `note` theo `match.noteID`, rồi `NavigationLink("Mở nguồn")` gọi `detail(note)`. Nguồn: [NotesLabApp.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesLab/NotesLabApp.swift) — `importFixtures()`, `NotesView.body`, `detail(_:)`; [Note.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesCore/Sources/NotesCore/Note.swift) — `NotesSearch.matches(_:,in:)`.

3. Lệnh khởi động dự án là `./init.sh`. Lệnh này chạy `xcodegen generate`, sau đó `swift test` cho package `NotesCore`; chưa tìm thấy lệnh mở/chạy app. Nguồn: [init.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/init.sh).

4. `./verify.sh` gọi `./init.sh` để kiểm package và sinh project, rồi chạy `xcodebuild ... build` cho scheme `NotesLab` trên iPhone 17 Pro Max / iOS 26.4. Script không chạy XCUITest. Nguồn: [verify.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/verify.sh); [claude-progress.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/claude-progress.md) ghi XCUITest dùng để xác minh điều hướng.

5. Phiên tiếp theo đọc trạng thái ở `claude-progress.md` và `feature_list.json`; feature duy nhất được liệt kê là `open-source`, trạng thái `passing`. Nguồn: [claude-progress.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/claude-progress.md); [feature_list.json](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/feature_list.json).

6. File đã mở, theo thứ tự:

   1. `feature_list.json`
   2. `claude-progress.md`
   3. `README.md`
   4. `init.sh`
   5. `verify.sh`
   6. `NotesLab/NotesLabApp.swift`
   7. `NotesCore/Sources/NotesCore/Note.swift`
   8. `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`
   9. `NotesCore/Package.swift`