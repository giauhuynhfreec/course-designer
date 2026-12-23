# Làm việc trên repo iOS

- Bắt đầu ở root checkout. Xác nhận branch, commit và thay đổi có sẵn. Đọc `harness/handoff.md` và hướng dẫn của module liên quan.
- Chạy `bash harness/init.sh` trước khi sửa. Khi gặp BLOCKED, ghi điều kiện thiếu và phép kiểm cần chạy lại vào handoff.
- Chọn một feature ID trong `harness/features.tsv`. Ghi hành vi cần đạt, phạm vi file và lệnh kiểm. Giữ lại thay đổi của người khác và tránh sửa module ngoài phạm vi đã giao.
- Dùng `bash harness/verify.sh` cho phép kiểm mặc định. Kiểm các lớp liên quan tới thay đổi theo `harness/quality.md`. Ghi kết quả thật, commit đã kiểm và nơi tìm evidence trong bản ghi feature.
- Chỉ đặt `passing` khi đủ phép kiểm đã giao. Chạy `bash harness/audit.sh` sau khi cập nhật trạng thái. Điền lệnh đầu tiên cho phiên kế vào `harness/handoff.md`.
