# Lesson 01 — lượt học isolated

- Trạng thái: **Bị huỷ: server tắt + clone theo quy trình cũ.** Lượt này bị loại khỏi bằng chứng đối chứng.
- CODEX_THREAD_ID: `01a2322f-76f8-7ed3-b634-873112b49579`
- Thư mục bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-01-isolated.Qg5Zt5`
- URL yêu cầu: `http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=isolated`

## Các bước và bằng chứng

1. Safari ban đầu đang hiển thị cùng bài nhưng `revision=phase2-review`. Điều hướng URL được yêu cầu trả về “Safari Can’t Connect to the Server” cho `127.0.0.1`; không có nội dung isolated để tiếp tục cuộn/đọc hoặc thao tác gợi ý/lời giải.
2. `pwd` xác nhận đúng thư mục bắt đầu; thư mục chưa phải Git repo. Environment có `CODEX_THREAD_ID` như trên.
3. Chạy lệnh clone baseline theo bài:
   ```
   git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-baseline
   ```
   Output: `Cloning into 'lesson-01-baseline'...`
4. Chạy lệnh clone harness theo bài:
   ```
   git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-harness
   ```
   Output: `Cloning into 'lesson-01-harness'...`
5. `git -C lesson-01-baseline status --short --branch` và tương tự harness đều trả `## main...origin/main`. Chạy `git -C lesson-01-baseline switch --detach lesson-01-starter` thành công: `HEAD is now at 8721a07 Tạo Notes Lab với yêu cầu tìm kiếm tối giản`.

## Lỗ hổng quan sát

- **Chặn:** trang isolated không truy cập được, nên không thể tuân thủ quy trình chỉ học từ trang đã render hay biết chính xác các bước/lệnh của revision này.
- **Gây hiểu nhầm:** Safari ban đầu mở revision khác; nếu không đối chiếu query có thể ghi nhầm quan sát phase2-review thành isolated.
- **Nhỏ:** clone mới dừng ở `main`; chỉ baseline đã chuyển đúng tag theo thông tin người dùng. Không chạy thêm bước theo revision không đọc được.

Không chạy Codex CLI, `init.sh`, test hay lệnh Xcode/Simulator. Chưa kiểm tra output thực tế của bài ngoài clone và switch nêu trên. Cần khởi động lại local lesson server rồi mở lại URL isolated để tiếp tục lượt học.
