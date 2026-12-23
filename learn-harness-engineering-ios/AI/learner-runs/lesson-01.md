# Lesson 01 — Model mạnh vẫn có thể thất bại

## Kết quả

Thực hành được phần harness và xác minh **4 test pass**. Thí nghiệm đối chứng chưa hoàn chỉnh: Codex ở baseline bị sandbox chặn trước khi đọc prompt; repo starter cũng không có test target nên lệnh kiểm tra baseline trả `no tests found`. Không thể kết luận định lượng hai lượt Codex khác nhau ra sao.

- `CODEX_THREAD_ID` của phiên: `01a231fb-8efe-7e40-a279-7cdfb5dcf799`.
- Codex CLI lượt harness: `01a231fe-4e64-7083-b4df-9f889416bf1d` (model `gpt-6-luna`). Hai lần gọi CLI trước đó thoát khi khởi tạo app-server và không in session ID.
- Repo tạo dưới thư mục hiện tại `/Users/giauhuynh/HarnessLab-ios/lesson-01/`: `lesson-01-baseline` tại commit `8721a07` (`lesson-01-starter`) và `lesson-01-harness` tại commit `e2f5c96` (`lesson-01-solution`).

## Các bước và output thực tế

1. Mở `http://127.0.0.1:8765/lessons/01-doi-chung.html` trong Safari, cuộn xuống cuối bài, mở **Gợi ý** và **Lời giải**. Nội dung hiện ra: “Kiểm chữ hoa trong title.” và “Thêm test tìm VERIFICATION trên ghi chú Verification rồi ghi kết quả. Từ này chỉ có trong title của fixture.”
2. Chạy đúng lệnh clone và checkout hiển thị trong bài:

   ```sh
   git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-baseline
   git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-harness
   cd lesson-01-baseline
   git switch --detach lesson-01-starter
   ```

   Output xác nhận clone xong; checkout: `HEAD is now at 8721a07 Tạo Notes Lab với yêu cầu tìm kiếm tối giản`.

3. Với clone harness, dùng đúng các bước bài chỉ định để lấy artifact thực hành từ tag solution, không đọc tag/repo riêng khác:

   ```sh
   cd ../lesson-01-harness
   git switch --detach lesson-01-solution
   ./init.sh
   ```

   Checkout: `HEAD is now at e2f5c96 Thêm harness tối thiểu cho thí nghiệm bài 01`. `init.sh` tạo `NotesLab.xcodeproj`, sau đó SwiftPM báo `sandbox-exec: sandbox_apply: Operation not permitted`.

4. Gọi Codex ở baseline bằng nguyên lệnh bài:

   ```sh
   codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Trả lại test đã chạy và kết quả."
   ```

   Output kết thúc với `Error: failed to initialize in-process app-server client: Operation not permitted (os error 1)`. Không có thay đổi trong baseline.

5. Chạy lệnh so sánh của bài ở hai clone:

   ```sh
   git status --short
   swift test --package-path NotesCore
   ```

   `git status --short` không in dòng nào trên hai clone trước lượt sửa. `swift test` ở cả hai clone đều dừng trước khi chạy test với `sandbox_apply: Operation not permitted`.

   Thử baseline lại bằng cache/scratch trong `/private/tmp`:

   ```sh
   CLANG_MODULE_CACHE_PATH=/private/tmp/harnesslab-swift-cache swift test --package-path NotesCore --disable-sandbox --cache-path /private/tmp/harnesslab-swift-cache --scratch-path /private/tmp/harnesslab-swift-build
   ```

   Build thành công nhưng output thực tế là `error: no tests found; create a target in the 'Tests' directory`. `rg --files NotesCore` chỉ liệt kê `Package.swift` và `Sources/NotesCore/Note.swift` — starter không có Tests.

6. Gọi Codex harness bằng nguyên lệnh bài (lượt thứ ba và cuối theo giới hạn):

   ```sh
   codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Trả lại test đã chạy và kết quả."
   ```

   Lượt này chạy sau khi được cấp quyền ngoài sandbox do Codex CLI cũng bị sandbox chặn. Agent đọc `task-prompt.md`, `AGENTS.md`, `claude-progress.md`, `feature_list.json`, source và test của clone harness; chạy baseline trước, thêm test trước implementation, quan sát test mới fail (`Expectation failed: (result.count → 0) == 1`), rồi sửa và chạy lại. Một lần compile test trung gian báo `generic parameter 'ElementOfResult' could not be inferred`; thêm annotation `[SearchMatch]` thì build tiếp tục.

   Swift cache mặc định vẫn bị chặn, nên agent chạy:

   ```sh
   CLANG_MODULE_CACHE_PATH=/private/tmp/harnesslab-swift-cache swift test --package-path NotesCore --disable-sandbox --cache-path /private/tmp/harnesslab-swift-cache --scratch-path /private/tmp/harnesslab-swift-build
   ```

   Output cuối: `Build complete! (1.15s)`; `Test titleMatchReturnsOpenableNoteWhenContentDoesNotMatch passed`; `Test contentMatchesAreNotDuplicatedByTitleMatch passed`; hai test cũ cũng pass; `Test run with 4 tests in 0 suites passed`. `git diff --check` không báo lỗi.

## Thay đổi ở clone harness

- `NotesCore/Sources/NotesCore/Note.swift`: khi không có đoạn body khớp, trả kết quả theo title kèm `noteID`; khi body có kết quả thì giữ các passage đó, không thêm match title trùng.
- `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: thêm test title không phân biệt hoa thường và test không trùng kết quả.
- `claude-progress.md`: ghi baseline, test đỏ và lệnh verify đã chạy.
- `feature_list.json`: chuyển `search-title` sang `passing`.

## Lỗ hổng bài học

- **Mức chặn:** baseline Codex không chạy được trong sandbox, còn `swift test` của starter không có test target. Vì vậy chỉ có kết quả Codex harness; bài chưa cho phép so sánh công bằng hai lượt cùng yêu cầu.
- **Gây hiểu nhầm:** bài yêu cầu `swift test --package-path NotesCore` và ghi trạng thái `passing`, nhưng môi trường này chặn sandbox/cache mặc định. Lệnh thành công cần `--disable-sandbox` và các đường dẫn cache/scratch thay thế; `feature_list.json` vẫn ghi lệnh gốc. Cần phân biệt pass với lệnh đã thực sự chạy khỏi lệnh chuẩn khai báo.
- **Nhỏ:** phần chuẩn bị nêu XcodeGen 2.49.0 nhưng không có bước xác nhận phiên bản. Xcode Welcome hiển thị 26.3 và Simulator hiển thị iPhone 17 Pro Max / iOS 26.4; không mở project trong Xcode vì bài không yêu cầu thao tác đó.

Trạng thái: report đã ghi; clone baseline giữ nguyên, clone harness có thay đổi feature và evidence như trên. Không commit.

## Ghi chú đánh giá của tác giả

- Phiên agent harness nạp `~/.codex/AGENTS.md` và global Superpowers skills. Cả hai lượt dùng cùng cấu hình global của máy, dù lượt baseline bị chặn trước khi agent xử lý prompt. Kết quả của một người học có cấu hình khác có thể khác.
- Prompt cũ diễn đạt mâu thuẫn về tag solution. Người học thực tế đã checkout đúng tag ở bước thí nghiệm. Prompt mới cho phép đúng các tag và thao tác chỉ định trong bài.
- Lỗi chạy SwiftPM lồng sandbox của phiên kiểm là yếu tố môi trường. Tác giả đang chạy lại `codex exec --sandbox workspace-write` ngoài sandbox người học để kiểm lệnh công bố.

- Đã tái hiện từ shell tác giả bên ngoài sandbox người học. Lệnh Codex khởi tạo được, còn SwiftPM chạy bên trong Codex workspace-write trả sandbox-exec: sandbox_apply: Operation not permitted. Log /tmp/notes-lab-01-author-baseline.log.
- Đã cập nhật bài và tag lesson-01-solution sang 383c94c. init.sh dùng cache trong workspace và tắt lớp sandbox lồng của SwiftPM trên package Lab. Đã chạy preflight trên tag mới, 2 test pass. Cần Học thử lại cả hai lượt với cùng điều kiện.
