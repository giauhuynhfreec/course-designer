# Lesson 00 — Computer Use

- Session ID: `01a231f2-40cd-7bf3-8a4c-6ecf2f6f0184` (đọc bằng `printenv CODEX_THREAD_ID`)
- Repo starter: chưa dùng (sẽ có ở Phase 2).

| Bước/app | Kết quả quan sát được | Trạng thái | Mức độ |
|---|---|---|---|
| Safari | Cửa sổ `Học thử 00`, URL `127.0.0.1:8766/`. Trang hiển thị 4 bước; mục `Gợi ý` đang expanded, nội dung: “Đối chiếu HARNESS-IOS-SMOKE sau khi bấm Return.” | PASS | nhỏ |
| Terminal | Mở app qua Computer Use bị chặn: `Computer Use is not allowed to use the app 'com.apple.Terminal' for safety reasons.` Không gõ/chạy lệnh `printf '%s\\n' HARNESS-IOS-SMOKE`. | FAIL | chặn |
| Xcode | Cửa sổ `Welcome to Xcode`, phiên bản 26.3; danh sách Recent Projects hiển thị. Không mở/chỉnh tài liệu. | PASS | nhỏ |
| Simulator | Cửa sổ `iPhone 17 Pro Max – iOS 26.4`, màn hình Home và menu Simulator hiển thị. | PASS | nhỏ |

## Lệnh và output

- Lệnh nhận diện session: `printenv CODEX_THREAD_ID`
- Output: `01a231f2-40cd-7bf3-8a4c-6ecf2f6f0184`
- Bài yêu cầu nhập tại Terminal UI: `printf '%s\\n' HARNESS-IOS-SMOKE`
- Chưa nhập vì Computer Use không cho phép mở Terminal. Không có output của lệnh bài.

## Prompt quyền

- Không thấy prompt quyền trong các giao diện đã kiểm tra. Thay vào đó, lời gọi mở Terminal bị chính sách Computer Use từ chối.

## Kết luận

Bài bị chặn một phần ở Terminal; Safari, Xcode và Simulator quan sát được. Không tiếp tục chạy bài sau khi ghi report.
