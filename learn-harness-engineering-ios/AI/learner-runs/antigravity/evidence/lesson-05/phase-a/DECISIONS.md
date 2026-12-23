# Quyết định thiết kế (DECISIONS)

- **Hợp đồng `noteID`**: `NotesSearch.matches(_:in:)` phải giữ đúng `SearchMatch.noteID == note.id` cho mọi kết quả tìm kiếm trả về.
- **Lý do**: Kiểm tra `NotesLab/NotesLabApp.swift:39-42` cho thấy giao diện SwiftUI tra cứu ghi chú nguồn qua `notes.first(where: { $0.id == match.noteID })` và dùng `NavigationLink("Mở nguồn") { detail(note) }` (dòng 42) để điều hướng tới chi tiết ghi chú; dòng 24 dùng `detail(note)` trực tiếp từ danh sách `notes`. Nếu bỏ hoặc làm sai `noteID`, nút "Mở nguồn" sẽ không tìm thấy ghi chú nguồn hoặc mở sai ghi chú.
- **Giới hạn và phạm vi hiện tại**: Theo `task-prompt.md`, ở bước kế tiếp chỉ được thêm test title-only trong `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` để xác nhận hành vi còn thiếu; chưa sửa implementation tìm kiếm (`NotesCore/Sources/NotesCore/Note.swift`) hay UI (`NotesLab/NotesLabApp.swift`).
- **Nơi xác minh**: `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` (assertion `result.map(\.noteID)`) và `NotesLab/NotesLabApp.swift:39-42` (`match.noteID` -> `detail(note)`).
