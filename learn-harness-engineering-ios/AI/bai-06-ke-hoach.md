# Bài 06 · Khởi động phiên bằng preflight

## Phép đo

Giữ cùng app và package. Starter thiếu init.sh. Chạy cửa vào trước khi sửa feature, lưu exit code và lỗi. Sau đó tạo script và docs readiness bằng khung mẫu. Chạy cùng cửa vào trên toolchain thật, rồi kiểm hai nhánh lỗi độc lập. Cả hai phép thử lỗi dùng override trong đúng một lệnh và giữ máy ở cấu hình hiện tại. Kết quả thật trên máy tác giả nằm trong ba log `/tmp/notes-lab-06-*.log`.

| Lượt | Phép kiểm | Evidence cần ghi |
|---|---|---|
| Starter | `./init.sh` | Cửa vào chưa tồn tại, chưa chạy bước generate hoặc test |
| READY | `./init.sh` | XcodeGen hoàn tất, 2 Swift Testing test pass, exit 0 |
| BLOCKED môi trường | `NOTES_LAB_XCODEGEN=notes-lab-missing-generator ./init.sh` | Exit 127, nêu tool thiếu, chưa generate |
| BLOCKED baseline | `NOTES_LAB_SWIFT=false ./init.sh` | Exit 1 sau bước generate, không in READY. Đây là mô phỏng lệnh test trả lỗi, không phải test logic đỏ. |

## Nội dung cần soạn

- Tách initializer (tạo điều kiện để mọi người có thể thực thi) khỏi implementation (thay đổi và kiểm hành vi). Ví dụ iOS về SwiftPM manifest, destination và scheme.
- Giải thích một handoff đúng ở bài 05 vẫn cần preflight ở bài 06. Handoff mang kết quả và phạm vi đã kiểm qua phiên. Preflight đo lại trạng thái của checkout và máy hiện tại.
- Startup readiness checklist của L06 gồm chạy được, kiểm được, thấy state và chọn bước tiếp theo. Phân biệt lệnh có mặt, lệnh chạy được và kết quả thực tế.
- Ba SVG vẽ riêng cho nhánh READY/BLOCKED, lifecycle initializer → implementation, và phạm vi package so với Simulator.
- Cung cấp mẫu init.sh và docs/startup-readiness.md. Cho người học tạo file và thực thi bằng shell tool từ checkout của bài. Dừng trước khi ghi thay đổi vào source app khi thiếu điều kiện.
- Chấm lệnh, lỗi đầu tiên, exit code, phạm vi và diff source. Đo lặp preflight, phân biệt cache nóng/lạnh, ghi kết quả thay vì suy ra phiên luôn nhanh hơn.
- Đủ khoảng 2.500–3.000 từ trước Học thử. Thêm bài vào index, chạy checker, thử các bước trên clone riêng. Brief ngắn như bài 05 r6. Chờ DUYỆT bài 06 trước bài 07.
