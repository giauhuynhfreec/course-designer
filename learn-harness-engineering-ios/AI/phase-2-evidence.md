# Bằng chứng Phase 2 · 01/12/2026

- Repo `giauhuynhfreec/harness-engineering-ios-lab` trả `private: true`. Bốn tag mẫu đã push lên origin.
- XcodeGen 2.49.0, Xcode 26.3 (17C529), Simulator iPhone 17 Pro Max / iOS 26.4, deployment target 18.0. Chọn simulator đã quan sát được ở Học thử 00 và đã chạy XCUITest.
- Swift Testing: 2 test pass. SwiftLint strict trên bốn thư mục source/test: 0 violations. XcodeGen và Simulator build thành công.
- Bài 10 đỏ tại `OpenSourceTests.swift:19` sau khi đã tap nút mở nguồn. Xanh với cùng test sau khi sửa đích điều hướng, 1 test / 0 failure. Log tác giả: `/tmp/notes-lab-10-red.log`, `/tmp/notes-lab-10-green.log`. Result bundle: `/tmp/notes-lab-10-red.xcresult`, `/tmp/notes-lab-10-green.xcresult`.
- Review độc lập phát hiện hướng dẫn bài 10 còn trỏ vào feature bài 01. Đã chuyển artifacts của cả hai tag bài 10 sang `open-source`. Kiểm lại đã hết blocking. Đã sửa lệnh lấy test để đưa file mới vào index trước khi so với checkpoint.
- Bài 01: tái hiện lỗi sandbox SwiftPM trong Codex workspace-write chạy từ shell tác giả. Đã cập nhật tag lesson-01-solution thành 383c94c và giữ sandbox Codex. Phiên tác giả chạy lệnh sửa, 4 test pass. Log /tmp/notes-lab-01-author-fixed.log.
- Bài 10: starter 075c8ff và solution c54fb63 đã đổi init.sh sang SwiftPM với --disable-sandbox và cache trong workspace. Cả hai init.sh pass. Lượt Học thử đầu bị kẹt ở prompt quyền, đã đóng. Từ lượt tiếp theo, CLI người học dùng -a never cùng workspace-write và --add-dir.
- Tác giả chạy cùng lệnh Codex đã sửa trên baseline: build được, báo no tests found vì không có test target. Lượt harness cùng cấu hình pass 4 test. Log baseline /tmp/notes-lab-01-author-baseline-fixed.log.
- Tái hiện giới hạn sandbox cho xcodebuild trên Simulator: CoreSimulatorService connection became invalid và SwiftPM cache ngoài repo bị chặn. Log /tmp/notes-lab-sandbox10.log. Đã thêm đường chạy cùng XCUITest qua Xcode UI và sẽ Học thử lại.
- Theo duyệt của người dùng, chỉ phiên người học ngoài cùng chạy với --sandbox danger-full-access -a never. Các bài gọi codex exec vẫn dùng workspace-write. Học thử bài 10 lần 3 bị loại. Tác giả đã sửa destination trong checkout r3 khi thử lệnh đối chiếu, làm nhiễu kết quả. Lệnh restore chỉ lấy project.yml và NotesLabUITests. Bản bài hiện hành có lệnh sửa bằng shell và dùng r4 làm bằng chứng độc lập.
- Học thử bài 10 lần 4 dùng đúng bản HTML mới, hoàn tất red → green, diff rỗng, không lỗi chặn. [Report](learner-runs/lesson-10-r4.md). Đã đọc độc lập hai result bundle của phiên bằng xcresulttool, red 1 failure và green 1 pass.
