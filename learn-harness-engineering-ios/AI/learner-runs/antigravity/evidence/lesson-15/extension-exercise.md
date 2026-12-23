# Bài tập mở rộng · Mẫu bàn giao feature iOS

Giả sử đang bàn giao feature `offline-note-sync` trong một app ghi chú iOS:

- **Lệnh startup, lệnh verify và cách chọn simulator:** Chạy `./init.sh` để tạo project; chọn simulator bằng `xcrun simctl list devices available` (dùng iPhone 16 Pro / iOS 18.x); chạy `./verify.sh <Simulator UUID>` và kiểm tra log đồng bộ tại thư mục artifact ngoài repo.
- **Kết quả đã ghi, file nguồn và phạm vi đã kiểm:** `feature_list.json` và `claude-progress.md` ghi nhận ở commit `a1b2c3d` đã pass 8 unit test (`SyncQueueTests`) và 0 lỗi SwiftLint; phạm vi đã kiểm mới chỉ là mock network queue trên Simulator, chưa kiểm chuyển đổi mạng thật (offline → Wi-Fi) và chưa chạy UI test end-to-end.
- **Verdict về đề nghị đổi trạng thái, evidence còn thiếu:** Chưa đổi `offline-note-sync` sang `passing`, giữ `in_progress` vì thiếu XCUITest xác minh banner trạng thái đồng bộ khi mất/có mạng và chưa có result bundle cho luồng UI.
- **Việc kế, tiêu chí kiểm và hành vi phải giữ:** Tiếp tục giữ `offline-note-sync` làm feature đang mở duy nhất; tiêu chí đạt là UI test luồng tạo ghi chú offline rồi khôi phục mạng hiển thị đồng bộ thành công không trùng bản ghi; giữ nguyên hành vi lưu local draft và tìm kiếm hiện có.
- **Phép kiểm phiên sau bắt buộc phải chạy lại:** Phải chạy lại `./init.sh` và `./verify.sh <Simulator UUID>` trên checkout sạch của phiên mới (bao gồm XCUITest luồng offline-sync trên Simulator đích) trước khi chốt trạng thái `passing`.
