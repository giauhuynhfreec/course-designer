# Notes Lab

Logic tìm kiếm nằm trong `NotesCore`. Điều hướng kết quả nằm trong `NotesLab`.

## Bản đồ tài liệu và trạng thái
- Hành vi sản phẩm và kỳ vọng relaunch: xem [PRODUCT.md](PRODUCT.md) (khi sửa import, tìm kiếm hoặc persistence, đối chiếu mục relaunch tại đây).
- Luồng code (`importFixtures()`, fixture bundle, `NotesSearch.matches`, `match.noteID`), phạm vi lệnh khởi tạo và verify: xem [ARCHITECTURE.md](ARCHITECTURE.md).
- Trạng thái và tiến độ làm việc cho phiên tiếp theo: đọc [feature_list.json](feature_list.json) và [claude-progress.md](claude-progress.md) (luôn đối chiếu evidence thực tế của phiên hiện tại với trạng thái ghi trong file).

## Khởi tạo và xác minh
- Khởi động dự án & preflight package: chạy `./init.sh` (chạy `xcodegen generate` từ [project.yml](project.yml) và `swift test` cho `NotesCore`).
- Bộ kiểm chuẩn của lab: chạy `./verify.sh` (chạy `./init.sh` và `xcodebuild build` cho scheme `NotesLab` trên `iPhone 17 Pro Max / iOS 26.4`; không bao gồm XCUITest).
- Xác minh điều hướng UI: dùng XCUITest (`NotesLabUITests/OpenSourceTests.swift`) trên `iPhone 17 Pro Max / iOS 26.4` với toolchain trong [README.md](README.md). Ghi exit code, bước lỗi và evidence đỏ/xanh trước khi chuyển feature sang `passing`.
