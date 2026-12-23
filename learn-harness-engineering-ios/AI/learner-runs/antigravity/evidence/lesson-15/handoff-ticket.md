# Phiếu tiếp nhận bàn giao · Notes Lab (Bài 15)

> Ghi chú phạm vi: Các kết quả kiểm thử dưới đây là **evidence lịch sử từ Bài 12** (checkpoint starter `4925a05`), không phải lượt verify mới ở Bài 15. Checkout hiện tại (`lesson-15-starter`, `219ab74`) chưa chạy lượt verify mới.

- **Lệnh startup, lệnh verify và cách chọn simulator:**
  - Startup: `./init.sh` (theo `AGENTS.md` và `session-handoff.md` mục `Lệnh`).
  - Chọn simulator: chạy `xcrun simctl list devices available` để lấy UUID của iPhone Simulator khả dụng (theo `AGENTS.md` và `session-handoff.md`).
  - Verify: `./verify.sh <Simulator UUID>` (trong `claude-progress.md` ghi nhận lệnh đã chạy ở Bài 12 là `./verify.sh F945DC36-159E-457A-8E93-DC0D4C826563`); đợi lệnh chạy xong hoàn toàn trước khi đọc result bundle tại đường dẫn in ra ở dòng `[verify] Result bundle` (nằm ngoài checkout).

- **Kết quả đã ghi, file nguồn và phạm vi đã kiểm:**
  - Nguồn record: `AGENTS.md`, `session-handoff.md`, `claude-progress.md`, và `feature_list.json`.
  - Kết quả lịch sử từ Bài 12 (`claude-progress.md`, `session-handoff.md`): `./verify.sh` exit 0 trên iPhone 17 Pro Max / iOS 26.4 (Xcode 26.3, XcodeGen 2.49.0, SwiftLint 0.62.2), gồm:
    - **5 package test pass** (`NotesCore`).
    - **0 lỗi lint** (SwiftLint 0 violation / 6 file).
    - **2 XCUITest pass**, 0 fail, `TEST SUCCEEDED`.
  - Phạm vi đã kiểm: Theo `feature_list.json`, 2 XCUITest xanh tương ứng với `open-source` (`OpenSourceTests.testSearchOpensMatchingNote`) và `long-fixture-tail` (`ImportTailTests.testSearchFindsImportedTail`), còn `title-search` đã pass ở package test (`NotesCore`).
  - Phạm vi chưa kiểm: Chưa kiểm trên thiết bị thật; `highlight-matches` (`priority: 3`) và `empty-search-message` (`priority: 4`) đều đang `not_started` với `0` mục evidence.

- **Verdict về đề nghị đổi trạng thái, evidence còn thiếu:**
  - **Verdict: Từ chối** đề nghị đánh dấu `highlight-matches` là `passing`. Giữ nguyên trạng thái `highlight-matches` là `not_started` (theo `feature_list.json`: `passing_requires_evidence: true`).
  - **Lý do & evidence còn thiếu:** Hai XCUITest pass ở Bài 12 chỉ kiểm tra `open-source` và `long-fixture-tail`, không hề kiểm tra việc tô đậm chữ khớp. Hiện chưa có implementation lẫn test/evidence kiểm chứng rằng phần chữ khớp trong đoạn trích được tô đậm trên UI. Cần lượt chạy verify mới có ca kiểm xác minh đúng hành vi highlight và artifact/result bundle tương ứng.

- **Việc kế, tiêu chí kiểm và hành vi phải giữ:**
  - **Việc kế:** Mở duy nhất một việc là `highlight-matches` (`priority: 3`, `not_started` ưu tiên cao nhất theo `session-handoff.md` và `feature_list.json`, tuân thủ `single_active_feature: true`; giữ `empty-search-message` ở `not_started`).
  - **Tiêu chí kiểm:** Nhập query khớp một phần đoạn trích và kiểm chứng chính phần chữ khớp được tô đậm trên UI, ca test tương ứng chạy pass (cùng `./verify.sh <Simulator UUID>` xanh và ghi evidence mới vào `feature_list.json` / `claude-progress.md`).
  - **Hành vi phải giữ:** Giữ nguyên `noteID`, dữ liệu fixture, và hành vi mở nguồn (`open-source` cùng các tính năng đã `passing` như `title-search` và `long-fixture-tail`).
