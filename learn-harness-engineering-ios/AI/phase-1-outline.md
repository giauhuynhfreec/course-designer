# Harness Engineering cho iOS Developer

Phase 1 · 01/12/2026 · Đề cương đã duyệt

Sau 14 bài, người học có thể bàn giao một feature iOS qua hai phiên Codex độc lập, chứng minh một regression bằng XCUITest đỏ rồi xanh, và chạy một vòng tự động có evaluator, giới hạn số lượt và kết quả dừng rõ ràng. Đây là khoá kết hợp khái niệm và thực hành công cụ. Dự kiến 30 phút/bài, bài Simulator và capstone 45–60 phút. Cuối khoá có một bài tổng kết với 8–12 câu hỏi và cặp tag để ôn lại.

🍳 Ví dụ đời thường: Bếp bàn giao ca qua phiếu món, công thức, dụng cụ và bước nếm trước khi giao. Phiếu món tương ứng với feature list, công thức với instructions, dụng cụ với tools, bước nếm với verification. Harness là hệ thống hướng dẫn, công cụ, môi trường, trạng thái và phản hồi giúp coding agent làm việc qua nhiều phiên với kết quả kiểm tra được.

## App và repo

Đề xuất repo private `giauhuynhfreec/harness-engineering-ios-lab`. App **Notes Lab** có danh sách ghi chú Markdown, import file fixture, xem chi tiết, tìm kiếm offline và mở nguồn từ kết quả tìm kiếm. Một lỗi được gieo ở ghi chú dài làm bộ chia đoạn bỏ mất phần cuối, nên tìm kiếm trả thiếu kết quả. Một bài khác gieo lỗi wiring UI khiến nút mở nguồn điều hướng sai dù test package xanh.

- `NotesCore/` là local Swift Package cho parsing, chunking, tìm kiếm, metadata và quy tắc lưu dữ liệu. Chạy nhanh bằng `swift test` với Swift Testing. App SwiftUI tích hợp package qua `project.yml` của XcodeGen. Dùng XCTest cho XCUITest và `xcodebuild test` cho scheme Simulator.
- Dùng fixture cố định, thư mục dữ liệu riêng cho test, không cần mạng, tài khoản app, ký app hay thiết bị thật. Dùng SwiftLint cho lint và chạy riêng các kiểm tra ranh giới kiến trúc có chủ đích. Dùng `xcrun simctl` cho boot, launch và artifact Simulator. Mọi lệnh và output trong bài có bằng chứng chạy thật hoặc nhãn [Cần xác minh].
- Toolchain đã build và chạy XCUITest: **Xcode 26.3 (17C529), XcodeGen 2.49.0, iPhone 17 Pro Max / iOS 26.4, deployment target iOS 18.0**. Chọn thiết bị đã hoạt động qua Computer Use ở bài 00 và đã xác nhận XCUITest trên đúng runtime. Swift 6.2.4, SwiftLint 0.62.2 và Codex CLI 0.165.0.
- Mỗi cặp `lesson-NN-starter` / `lesson-NN-solution` là hai checkpoint của cùng app. Người học clone riêng theo bài và bắt đầu bằng starter. Có thể đóng gói một starter từ giải pháp gần nhất rồi tháo đúng artifact cần học. Fixture lỗi cố ý nằm ở starter của bài liên quan, với đường tái hiện và evidence riêng.
- Hai cách tổ chức bài đã cân nhắc là gộp các lecture theo sáu project hoặc giữ một bài cho mỗi lecture. Chọn một bài mỗi lecture để dễ dò nguồn, theo dõi từng cặp tag và chạy Học thử độc lập. Sáu project gốc được ký hiệu P01–P06 (Project 01–06).

## Đề cương

Lxx là Lecture xx của khoá gốc. Với mỗi hàng, cột tag ghi đủ hai checkpoint. Mỗi bài có ít nhất ba hình, bảng từ điển nhanh, quiz tự chấm, ôn lại, ba ý cần nhớ, gợi ý và lời giải mở được. Dùng layout, CSS, JS và cách trình bày analogy/define/callout của khoá Electron.

| Bài và nguồn | Project | Hình chính | Starter và kết quả thực hành | Tag |
|---|---|---|---|---|
| 01. Model mạnh vẫn có thể thất bại · [L01](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-01-why-capable-agents-still-fail/) | P01 | Hai lần chạy cùng code | Chỉ có task mơ hồ, thiếu test và tiêu chí. So sánh baseline với instructions, feature list và verify cùng fixture. | `lesson-01-starter` / `lesson-01-solution` |
| 02. Năm subsystem của harness · [L02](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-02-what-a-harness-actually-is/) | P01 | Vòng feedback năm subsystem | Lệnh kiểm thiếu đích Simulator và kết quả khó đọc. Lập bản đồ subsystem và ghép lệnh kiểm khả dụng. | `lesson-02-starter` / `lesson-02-solution` |
| 03. Repo là nguồn thông tin chính · [L03](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-03-why-the-repository-must-become-the-system-of-record/) | P02 | Từ câu hỏi tới file nguồn | Thiếu PRODUCT và ARCHITECTURE. Viết bản đồ để phiên mới tự tìm nơi sửa import hoặc persistence. | `lesson-03-starter` / `lesson-03-solution` |
| 04. Instructions theo lớp · [L04](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-04-why-one-giant-instruction-file-fails/) | P02 | Router tới tài liệu theo chủ đề | AGENTS.md dồn hướng dẫn chung, build và UI. Tách router và docs, kiểm Codex nạp đúng tầng. Đối chiếu CLAUDE.md và Stop hook với mẫu Electron 11. | `lesson-04-starter` / `lesson-04-solution` |
| 05. Nối trạng thái qua hai phiên · [L05](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-05-why-long-running-tasks-lose-continuity/) | P03 | Checkpoint và handoff | Có việc đang dở nhưng thiếu progress và handoff. Phiên B dùng commit, verification và bước tiếp theo từ repo. | `lesson-05-starter` / `lesson-05-solution` |
| 06. Khởi động phiên bằng preflight · [L06](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-06-why-initialization-needs-its-own-phase/) | P03 | Kiểm môi trường và nhánh blocked | Thiếu init.sh. Tạo preflight báo rõ lỗi toolchain hoặc baseline rồi dừng trước khi sửa feature. | `lesson-06-starter` / `lesson-06-solution` |
| 07. Giữ phạm vi một feature · [L07](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-07-why-agents-overreach-and-under-finish/) | P03 | Chọn, verify, cập nhật một feature | Ba việc mở đồng thời, thiếu giới hạn phạm vi. Chọn đúng một feature, giữ bằng chứng diff ngoài phạm vi rỗng. | `lesson-07-starter` / `lesson-07-solution` |
| 08. Feature list là dữ liệu điều khiển · [L08](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-08-why-feature-lists-are-harness-primitives/) | P03 | Sơ đồ bốn trạng thái | Mục tìm kiếm thiếu verification. Chuẩn hoá theo template, gắn tiêu chí và evidence trước passing. | `lesson-08-starter` / `lesson-08-solution` |
| 09. Chặn tuyên bố hoàn thành sớm · [L09](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-09-why-agents-declare-victory-too-early/) | P05 | Ba lớp kiểm hoàn thành | Package xanh nhưng acceptance criteria chưa đủ. Dùng evaluator rubric và Definition of Done từ test đến hành vi. | `lesson-09-starter` / `lesson-09-solution` |
| 10. Kiểm đường đi thật bằng XCUITest · [L10](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-10-why-end-to-end-testing-changes-results/) | P05 | Từ fixture tới điều hướng trên Simulator | Thiếu XCUITest, nút mở nguồn điều hướng sai. Tạo test đỏ, sửa wiring, ghi test xanh và xcresult. | `lesson-10-starter` / `lesson-10-solution` |
| 11. Quan sát lỗi runtime bằng bằng chứng · [L11](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-11-why-observability-belongs-inside-the-harness/) | P04 | Log từ import tới tìm kiếm | Ghi chú dài mất đoạn cuối, thiếu log và ranh giới module. Thêm Logger theo mốc, xác nhận bằng fixture, rồi dùng test và architecture check. | `lesson-11-starter` / `lesson-11-solution` |
| 12. Bàn giao sạch và capstone · [L12](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-12-why-every-session-must-leave-a-clean-state/) | P06 | Exit checklist và lần khởi động kế | App đủ tính năng nhưng harness bị rút gọn. Ghép handoff, clean-state checklist, quality document, lint và verify. Tái dùng cách chọn artifact từ mẫu Electron 12. | `lesson-12-starter` / `lesson-12-solution` |
| 13. Loop có evaluator và điểm dừng · [L13](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-13-loop-engineering/) | P07 docs | Vòng làm, đo, quyết định | Bước lặp thủ công thiếu budget và stop condition. Chạy tối đa ba lượt với evaluator tất định trên fixture cục bộ. | `lesson-13-starter` / `lesson-13-solution` |
| 14. Graph có nhánh blocked · [L14](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-14-graph-engineering/) | P08 docs | Node, edge và state lưu được | Script tuyến tính chưa xử lý fail/blocked. Ghép preflight → implement → verify, rồi route accept/retry/blocked có giới hạn. | `lesson-14-starter` / `lesson-14-solution` |
| Tổng kết | P06 và L01–L14 | Dò triệu chứng tới artifact | Giải một tình huống bàn giao và làm quiz trộn. Dùng lại app của bài capstone. | `lesson-15-starter` / `lesson-15-solution` |

## Lộ trình

`01–04 Hướng dẫn và repo → 05–08 Khôi phục trạng thái và scope → 09–12 Verification và bàn giao → 13–14 Loop và graph → Tổng kết`

Trang khoá học dùng SVG inline. Luồng chính trái sang phải, điều kiện hình thoi, nhánh blocked rẽ góc vuông và workflow dài xếp chữ U. Giữ biến màu `--accent`, `--ok`, `--bad`, `--muted`.

Favicon đề xuất **slider** (mặc định), **checkmark trong khung test** hoặc **terminal prompt**. Có thể tự upload bằng cách gửi đường dẫn file.

## Khác biệt trong nguồn

- Repo gốc có ít nhất năm schema feature list khác nhau. Khoá dùng `feature_list.json` trong thư mục template, với `user_visible_behavior`, `verification` và trạng thái `not_started`, `in_progress`, `blocked`, `passing`.
- `tools/audit-harness.sh` kiểm `PROGRESS.md` và `behavior/state`. Template dùng `claude-progress.md` và `user_visible_behavior/status`. Bài 12 minh hoạ vì sao kết quả audit phụ thuộc hợp đồng của script. Script verify của lab theo template đã chọn.
- L02 mô tả Instructions, Tools, Environment, State, Feedback. README/harness-creator liệt kê Instructions, State, Verification, Scope, Session Lifecycle. Bài 02 dùng cách phân loại của L02 để chẩn đoán. Bài 12 dùng bộ còn lại để rà các artifact khi bàn giao.
- README ghi 8 project. Snapshot gốc có 6 thư mục project có starter/solution. Docs có thêm hướng dẫn Project 07 và 08, dùng cho hai bài cuối.

## Mốc tiếp theo sau duyệt

Phase 2 dùng bài 01 và bài 10 làm hai bài mẫu. Bài 01 kiểm thí nghiệm có đối chứng. Bài 10 kiểm phần tốn công nhất là đường đi từ XcodeGen đến XCUITest trên Simulator. Chạy Học thử từng bài trước mốc duyệt Phase 2.

## Học thử bài 00

Lần 1, Safari, Xcode và Simulator PASS. Computer Use từ chối truy cập Terminal vì lý do an toàn. Phiên cũng nhận `operation not permitted` khi ghi report bên ngoài thư mục bài tập. Các kết quả lần 1 có trong [ghi chú tác giả](learner-runs/lesson-00-author-notes.md).

Đã nhận chỉ đạo Claude giám sát và chạy lại bằng một phiên tương tác mới. CLI từ chối `--add-dir` với cấu hình quyền mặc định. Khi mở với `--sandbox workspace-write --add-dir /Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs`, người học tự ghi được [report bài 00](learner-runs/lesson-00.md). Phiên lần 2 xác nhận Safari, Xcode và Simulator PASS, Terminal vẫn bị Computer Use chặn. Đã đóng phiên trước khi đọc report.

Người dùng đã chọn shell tool của chính phiên Codex người học để chạy lệnh trong bài và xem output trong cửa sổ Terminal chạy phiên. Safari, Xcode và Simulator tiếp tục dùng Computer Use. Đã cập nhật prompt người học theo lựa chọn này. Người dùng đã duyệt đề cương và cho phép bắt đầu Phase 2.
