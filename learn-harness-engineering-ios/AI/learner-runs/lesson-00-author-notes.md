# Học thử bài 00 · Computer Use

Phiên người học `01a231ee-cc0c-7240-8409-037ea7821cec`, chạy tương tác trong Terminal với `gpt-6-luna`. Người học kết thúc lượt lúc 21:09:28 ngày 01/12/2026 (UTC+7). Tác giả đã đóng tiến trình CLI riêng của phiên. Nhật ký gốc dùng UTC.

| Bước | Kết quả | Bằng chứng |
|---|---|---|
| Safari | PASS | Mở trang localhost, cuộn và mở Gợi ý. Accessibility tree ghi nhận phần Gợi ý đã mở. |
| Terminal | FAIL · chặn | Computer Use trả `Computer Use is not allowed to use the app 'com.apple.Terminal' for safety reasons.` ngay khi mở app. Lệnh `printf '%s\n' HARNESS-IOS-SMOKE` chưa chạy. |
| Xcode | PASS | Người học quan sát được giao diện Xcode 26.3. |
| Simulator | PASS | Người học quan sát được giao diện Simulator, iPhone 17 Pro Max / iOS 26.4. Kết quả này kiểm khả năng thao tác UI. Simulator dự kiến của bài build/test là iPhone 16e / iOS 26.2. |
| Ghi report | FAIL · chặn | Sandbox trả `operation not permitted` khi ghi vào thư mục khoá học trên Desktop. Tác giả ghi lại kết quả vào file này sau khi đóng phiên. |

Phiên không quan sát thấy prompt cấp quyền hệ điều hành. Báo cáo được dựng từ kết quả cuối của người học và log tool của đúng phiên. Lần chạy tiếp theo cần thử cấp phạm vi ghi đúng thư mục report bằng `--add-dir`. Kết quả đó chưa được kiểm. Cần người dùng duyệt quy trình riêng cho bước Terminal.
