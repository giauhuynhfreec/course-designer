# PRODUCT.md

## Hành vi hiện tại
Notes Lab là app SwiftUI gồm hai tab (`Ghi chú` và `Tìm kiếm`) trong `NotesLab/NotesLabApp.swift` (`NotesView`):
- **Import fixture**: Nhấn nút `"Import ghi chú mẫu"` (`accessibilityIdentifier("import-fixtures")`) để nạp 2 ghi chú từ bundle (`simulator` và `testing`).
- **Tìm kiếm (`simctl`)**: Nhập từ khóa (ví dụ `simctl`) vào ô `"Tìm trong ghi chú"` (`search-query`) để lọc các đoạn khớp trong danh sách ghi chú đã import; kết quả hiển thị đoạn khớp (`match.passage`).
- **Mở đúng nguồn**: Nhấn `NavigationLink("Mở nguồn")` (`open-source-<noteID>:<paragraph>`, ví dụ `open-source-simulator:0`) để điều hướng tới màn hình chi tiết hiển thị `note.markdown` (`note-detail-simulator`) và tiêu đề `note.title` (`Simulator`) khớp với `match.noteID`.

## Qua relaunch
- **Không lưu dữ liệu qua relaunch.**
- Danh sách ghi chú chỉ sống trong bộ nhớ của phiên chạy hiện tại qua `@State private var notes: [Note] = []` trong `NotesLab/NotesLabApp.swift` (`NotesView.notes`); không có datastore hay ghi xuống đĩa.
- Khi tắt và mở lại app, `notes` quay về rỗng (`[]`) và người dùng phải nhấn `"Import ghi chú mẫu"` (`importFixtures()`) lại để có dữ liệu.
