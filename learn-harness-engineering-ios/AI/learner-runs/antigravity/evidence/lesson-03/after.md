1. Notes Lab là app SwiftUI có hai tab: `Ghi chú` để import ghi chú mẫu và `Tìm kiếm` để tìm đoạn văn rồi mở ghi chú nguồn. Dữ liệu **không được lưu qua relaunch**: `NotesView.notes` là `@State` trong bộ nhớ, khởi tạo bằng `[]`. Nguồn: [PRODUCT.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/PRODUCT.md), [NotesLabApp.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesLab/NotesLabApp.swift) — `NotesView.notes`.

2. Luồng nối trong `NotesView`: `importFixtures()` đọc fixture từ `Bundle.main` và tạo `[Note]`; `NotesView.body` gọi `NotesSearch.matches(query, in: notes)`; mỗi kết quả dùng `match.noteID` để tìm `Note` tương ứng rồi truyền vào `detail(_:)` qua `NavigationLink("Mở nguồn")`. Phần search được định nghĩa tại `NotesSearch.matches(_:in:)`. Nguồn: [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/ARCHITECTURE.md), [NotesLabApp.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesLab/NotesLabApp.swift), [Note.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesCore/Sources/NotesCore/Note.swift).

3. Lệnh khởi động và preflight dự án là `./init.sh`. Lệnh chạy `xcodegen generate`, sau đó `swift test` cho package `NotesCore`; không tự khởi chạy app. Nguồn: [init.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/init.sh), [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/ARCHITECTURE.md).

4. Lệnh `./verify.sh` chạy `./init.sh` để sinh project và chạy package tests, rồi build scheme `NotesLab` trên iPhone 17 Pro Max / iOS 26.4 bằng `xcodebuild`. Lệnh này **không chạy XCUITest**. Nguồn: [verify.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/verify.sh), [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/ARCHITECTURE.md).

5. Phiên tiếp theo đọc trạng thái trong `feature_list.json` và `claude-progress.md`; tài liệu kiến trúc lưu ý cần đối chiếu trạng thái đã ghi với bằng chứng thực tế của phiên mới. Nguồn: [AGENTS.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/AGENTS.md), [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/ARCHITECTURE.md).

6. File đã mở, theo thứ tự:

   1. [PRODUCT.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/PRODUCT.md)
   2. [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/ARCHITECTURE.md)
   3. [init.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/init.sh)
   4. [verify.sh](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/verify.sh)
   5. [feature_list.json](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/feature_list.json)
   6. [claude-progress.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/claude-progress.md)
   7. [NotesLab/NotesLabApp.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesLab/NotesLabApp.swift)
   8. [NotesCore/Sources/NotesCore/Note.swift](/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508/notes-lab/NotesCore/Sources/NotesCore/Note.swift)