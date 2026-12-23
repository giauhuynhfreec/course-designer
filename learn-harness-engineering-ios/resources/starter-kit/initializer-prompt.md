# Prompt để cấu hình Starter Kit cho repo iOS

```text
Cấu hình iOS Starter Kit trong checkout Git hiện tại cho một feature nhỏ. Đọc AGENTS.md, harness/config.sh, harness/handoff.md và hướng dẫn build/test có sẵn trong repo. Xác nhận branch, commit và phạm vi đang được giao.

Tìm project/workspace, shared scheme, test target, lệnh chuẩn bị chuẩn và phiên bản Xcode từ repo hoặc CI. Mỗi lựa chọn kèm bằng chứng file hoặc output đã kiểm. Điền harness/config.sh bằng giá trị thật, dùng simulator UUID do phiên chạy truyền qua SIM_UDID. Giữ thay đổi trong phần harness và các dòng AGENTS.md đã thống nhất. Dùng quy trình kiểm hiện tại của dự án nếu dự án có sẵn.

Chạy bash harness/audit.sh rồi bash harness/init.sh. Khi Xcode và Simulator đã sẵn sàng và bạn được giao chạy test, dùng bash harness/verify.sh với test ID phù hợp. Ghi trạng thái, lệnh, exit code, artifact và bước tiếp theo vào harness/handoff.md. Nếu thiếu điều kiện, ghi BLOCKED cụ thể. Mọi trạng thái passing cần evidence đúng feature và checkout đã kiểm.
```
