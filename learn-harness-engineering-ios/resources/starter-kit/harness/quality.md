# Checklist kiểm và bàn giao

- [ ] Phạm vi: đối chiếu tracked diff và file untracked với danh sách đường dẫn đã thống nhất. Kiểm cả phía cũ và phía mới của file rename.
- [ ] Static: chạy lint hoặc kiểm cấu hình theo lệnh chuẩn của repo nếu thay đổi chạm lớp đó.
- [ ] Build/test: chạy test module bị sửa và build target tiêu thụ nếu thay đổi hợp đồng của module.
- [ ] Runtime: với thay đổi hành vi UI, chạy XCUITest hoặc kịch bản runtime đã giao trên destination xác định và đọc kết quả của đúng ca.
- [ ] Evidence: ghi check nào đạt, thất bại hoặc chưa chạy. Người nhận có thể mở artifact của đúng run và truy ra test, commit và môi trường.
- [ ] Handoff: cập nhật feature list và viết lệnh tiếp theo đủ rõ để một checkout mới bắt đầu.
