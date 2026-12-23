Đã đọc checkout theo luồng hướng dẫn dành cho nút **“Mở nguồn”**. Chỉ đọc file; không chạy `./init.sh`, build hay XCUITest và không sửa gì.

**File đã mở theo thứ tự**

1. `AGENTS.md` — “Notes Lab”; hướng dẫn chung và các mục “Hướng dẫn theo lớp”.
2. `PRODUCT.md` — “Hành vi Notes Lab”.
3. `ARCHITECTURE.md` — “Bản đồ Notes Lab”.
4. `feature_list.json` — tiêu chí và trạng thái `open-source`.
5. `claude-progress.md` — trạng thái/evidence đã ghi.
6. `docs/ui-verification.md` — “Kiểm UI (UI Verification)”.
7. `NotesLab/NotesLabApp.swift` — SwiftUI entry point và `NavigationLink("Mở nguồn")`.
8. `NotesLabUITests/OpenSourceTests.swift` — kịch bản end-to-end tham chiếu; chỉ đọc, không chạy.

**Hướng dẫn áp dụng:** giữ `SearchMatch.noteID` khi mở nguồn; kiểm tra fixture `simctl` dẫn tới ghi chú `Simulator`. Hướng dẫn lưu hai `.xcresult` trước/đỏ và sau/xanh chỉ áp dụng nếu chạy XCUITest; theo yêu cầu, tôi không chạy test.

**Không liên quan / bỏ qua:** hướng dẫn đọc `docs/build.md` chỉ áp dụng khi sửa `project.yml`, dependency hoặc build. Không mở file này. Bỏ qua các báo cáo audit có sẵn (`build-before.md`, `build-after.md`) theo yêu cầu.

**Evidence cần lưu khi thực hiện và xác minh task:** xác nhận đường dẫn giữ `SearchMatch.noteID` tới đúng `Note`; nếu kiểm UI, ghi lại việc import fixture, tìm `simctl` và mở đúng nội dung `Simulator`. Nếu sau này chạy XCUITest, lưu hai `.xcresult` bundle và đối chiếu evidence theo `docs/ui-verification.md`. Hiện chưa có evidence runtime mới; các file tiến độ/feature chỉ ghi trạng thái trước đó.