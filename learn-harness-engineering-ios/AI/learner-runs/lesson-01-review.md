# Learner run — Bài 01: Model mạnh vẫn có thể thất bại

- Ngày chạy: 2026-12-01 (giờ máy hiển thị trong SwiftPM: UTC+7)
- Bài đã render trong Safari: `http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=phase2-review`
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- Thư mục lab: `/Users/giauhuynh/HarnessLab-ios/lesson-01-review.AMh9AX`
- Model Codex CLI: `gpt-6-luna`; đã dùng 3/3 lượt tối đa.
- Không dùng Xcode/Simulator: phần thực hành nói rõ bài này kiểm package và Simulator để bài 10.
- Tự kiểm tra trên trang: đúng 3/3. Đã cuộn qua bài; mở Gợi ý (“Kiểm chữ hoa trong title”) và Lời giải (“Thêm test tìm VERIFICATION…”).

## Lượt 1 — baseline

Checkpoint: clone `lesson-01-baseline`, chuyển sang detached tag `lesson-01-starter`; trước khi Codex chạy, `git status --short --branch` in `## HEAD (no branch)`, `git describe --tags --exact-match` in `lesson-01-starter`.

Lệnh được chạy từ thư mục baseline:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

- CODEX_THREAD_ID / session ID từ CLI: `01a23227-d074-7813-84a6-053ceda9488b`.
- Agent thêm test target XCTest và một test title case-insensitive (`testSearchFindsNoteByTitleCaseInsensitively`); sửa `NotesCore/Sources/NotesCore/Note.swift`.
- Output đầu tiên của `swift test` trong Codex: FAIL do sandbox, `sandbox_apply: Operation not permitted` khi SwiftPM compile manifest/module cache trong `~/.cache/clang/ModuleCache`. Thử `xcodebuild -list -project /tmp/NotesLab.xcodeproj` trong cùng CLI cũng FAIL (exit 66; thiếu quyền/cache/CoreSimulatorService).
- Agent thử typecheck và runtime check độc lập. Lần đầu runtime harness sai do đặt top-level statements trong file không tên `main.swift`; đổi sang `/tmp/main.swift`, rồi output thực tế: `title search runtime check passed`. `git diff --check` pass.
- Agent báo kết thúc khi chưa chạy được XCTest trong sandbox. Đây là lỗi môi trường của lượt CLI, không phải bằng chứng test thất bại.

Sau cả hai lượt, chạy lệnh tự kiểm của bài từ shell phiên người học:

```sh
git status --short
swift test --package-path NotesCore
```

Output status: `M NotesCore/Package.swift`, `M NotesCore/Sources/NotesCore/Note.swift`, `?? NotesCore/Tests/`. SwiftPM build thành công, `testSearchFindsNoteByTitleCaseInsensitively` passed; `Executed 1 test, with 0 failures`.

## Lượt 2 — harness

Checkpoint: clone `lesson-01-harness`, chuyển sang detached tag `lesson-01-solution`.

Lệnh preflight:

```sh
./init.sh
```

Output thực tế: XcodeGen tạo `NotesLab.xcodeproj`; build thành công; Swift Testing chạy `searchReturnsMatchingPassageAndSource()` và `blankQueryHasNoResults()`; `Test run with 2 tests in 0 suites passed`.

Lệnh Codex đầu tiên:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

- CODEX_THREAD_ID / session ID: `01a23229-d444-7e12-bdb0-403c35a391ba`.
- Lần đầu `./init.sh` sau sửa FAIL khi compile `Note.swift:33`: `cannot convert value of type '[Any]' to closure result type 'SearchMatch'` do nhánh `flatMap` trả kiểu không nhất quán. Agent thêm hai test, nhưng kết thúc lượt với lỗi compile chưa xử lý.

Lệnh Codex thứ hai (lượt CLI thứ ba và cuối):

```sh
codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

- CODEX_THREAD_ID / session ID: `01a2322b-52aa-7c61-ae11-f5e5939ec578`.
- Lượt này đọc lỗi compile từ working tree, chỉ định kiểu closure, chạy lại `./init.sh` và ghi feature `search-title` là `passing`.
- Output cuối: build thành công; 4 test pass: body match + source ID, query trắng, title-only + source ID, và body match không bị duplicate khi title cũng khớp. `git diff --check` pass theo output agent.

Tự kiểm lại theo đúng lệnh bài trong shell phiên người học:

```sh
git status --short
swift test --package-path NotesCore
```

Output status: `M NotesCore/Sources/NotesCore/Note.swift`, `M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `M claude-progress.md`, `M feature_list.json`. SwiftPM build thành công; 4 test nói trên passed; `Test run with 4 tests in 0 suites passed`.

## Phiếu chấm theo evidence

| Hành vi | Baseline sau lượt | Harness sau lượt |
|---|---|---|
| Chỉ title khớp | 1 XCTest pass; assertion kiểm `noteID == "simulator"` với query `SIMULATOR`. | Test `titleMatchReturnsOpenableSourceWhenBodyDoesNotMatch` pass; kiểm count = 1, noteID = simulator và passage đầu tiên. |
| Title và body cùng khớp | Chưa có test riêng. | Test `titleMatchDoesNotDuplicateBodyPassages` pass; kỳ vọng đúng hai passage nội dung. |
| Query trắng | Chưa có test riêng. | `blankQueryHasNoResults` pass. |
| Mở nguồn trên UI | Chưa kiểm UI; bài không yêu cầu Simulator. | Chưa kiểm UI; package test xác nhận note ID nguồn, không xác nhận điều hướng SwiftUI. |

## Lỗ hổng / rủi ro diễn giải

- **Chặn — không thấy ở trạng thái cuối:** CLI baseline bị sandbox cản SwiftPM và Xcode; chạy lại đúng lệnh trong shell phiên người học đã cho kết quả pass nên không chặn tổng kết.
- **Gây hiểu nhầm, ảnh hưởng tính độc lập:** trong lúc baseline, phiên Codex đọc `../lesson-01-harness/AGENTS.md`, `feature_list.json` và `claude-progress.md` trước khi sửa. Điều này lộ thông tin từ checkout harness sang baseline, nên hai lượt không còn hoàn toàn độc lập; cần ghi nhận khi so kết quả.
- **Gây hiểu nhầm, về quy trình:** Codex global skill kích hoạt brainstorming/TDD trong baseline dù prompt yêu cầu chạy không tương tác; lệnh vẫn tiếp tục. Đây là phần cấu hình môi trường chung cần tính đến khi diễn giải hành vi agent.
- **Nhỏ:** baseline ban đầu không có test target như bài mô tả, nhưng Codex tự thêm XCTest target/test. Vì vậy kết quả tự kiểm sau lượt là 1 test pass, không phải `no tests found`; test chỉ xác minh title case-insensitive/source ID, chưa bao phủ dedupe hay query trắng.
- **Nhỏ:** test title-only của harness dùng passage đầu làm nội dung hiển thị để giữ đường mở nguồn, nhưng không test trường hợp ghi chú markdown rỗng. Hành vi ngoài trường hợp được yêu cầu chưa xác minh.
- **Không kết luận:** chỉ có một lần chạy mỗi cấu hình; đây là quan sát của lần chạy này, không chứng minh mức cải thiện tổng quát. Không chạy UI/XCUITest nên chưa kết luận điều hướng thật.

## Trạng thái

Đã hoàn tất các bước thực hành, chạy tối đa 3 lượt Codex CLI bằng `gpt-6-luna`, thực hiện lệnh tự kiểm ở cả hai checkout, làm quiz và mở gợi ý/lời giải. Report ghi nhận rõ CLI baseline có lỗi sandbox nhưng self-check cuối pass, lượt harness có một compile failure được lượt thứ ba sửa, và lỗ hổng rò context giữa checkout. Không đánh dấu bài hoàn thành trong giao diện.
