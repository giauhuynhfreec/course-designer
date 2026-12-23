# Report học bài 10 — Kiểm đường đi thật bằng XCUITest

- Học viên: iOS developer senior, lần đầu học khóa.
- Bài: `http://127.0.0.1:8765/lessons/10-xcuitest.html`, đọc qua nội dung đã render trong Safari.
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- Checkout: `lesson-10-starter`, commit `075c8ffcfa3a726a0084a946af0932a2a7f89ede`, tại `/Users/giauhuynh/HarnessLab-ios/lesson-10-r2.YAHIw5/notes-lab`.
- `CODEX_THREAD_ID`: `01a23207-6226-75d2-858b-f313db5ec3b3`.
- Codex CLI turns used: 0 (giới hạn bài là 3).

## Tiến trình và output

1. Computer Use mở tab Safari lần đầu trả `native pipe closed before response`. Kiểm tra trạng thái tiếp theo cho thấy Safari đang chạy; lấy AX tree của Safari và chuyển qua tab bài 10 thành công. URL hiển thị là `127.0.0.1:8765/lessons/10-xcuitest.html`. Đây là lỗi Computer Use thoáng qua, không còn chặn Safari.
2. Thư mục ban đầu không phải Git checkout. `git status --short --branch` trả `fatal: not a git repository (or any of the parent directories): .git`. Clone theo bước bài vào thư mục con:
   - Lệnh: `git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab`
   - Output: `Cloning into 'notes-lab'...` (lệnh hoàn tất, không in lỗi).
3. Checkout đúng tag theo bài:
   - Lệnh: `git switch --detach lesson-10-starter && git status --short --branch`
   - Output:
     ```
     HEAD is now at 075c8ff Ổn định SwiftPM preflight cho starter bài 10
     ## HEAD (no branch)
     ```
4. Package test theo bài:
   - Lệnh: `swift test --package-path NotesCore`
   - Exit code: `1`.
   - Output thực tế (các đối số compiler/path dài đã rút gọn bằng `...`):
     ```
     warning: /Users/giauhuynh/Library/org.swift.swiftpm/configuration is not accessible or not writable, disabling user-level cache features.
     warning: /Users/giauhuynh/Library/org.swift.swiftpm/security is not accessible or not writable, disabling user-level cache features.
     warning: /Users/giauhuynh/Library/Caches/org.swift.swiftpm is not accessible or not writable, disabling user-level cache features.
     error: 'notescore': Invalid manifest (compiled with: ["/Applications/Xcode.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/bin/swiftc", ... "NotesCore/Package.swift", ...])
     sandbox-exec: sandbox_apply: Operation not permitted
     error: 'notescore': Invalid manifest (compiled with: ["/Applications/Xcode.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/bin/swiftc", ... "NotesCore/Package.swift", ...])
     sandbox-exec: sandbox_apply: Operation not permitted
     ```
   - Không có test nào thực thi; chưa xác nhận được kết quả mong đợi “hai Swift Testing test pass”.
5. Thêm UI test và project config bằng đúng checkpoint của bài:
   - Lệnh: `git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests && xcodegen generate`
   - Output:
     ```
     ⚙️  Generating plists...
     ⚙️  Generating project...
     ⚙️  Writing project...
     Created project at /Users/giauhuynh/HarnessLab-ios/lesson-10-r2.YAHIw5/notes-lab/NotesLab.xcodeproj
     ```
6. XCUITest đỏ theo lệnh bài:
   - Lệnh: `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -parallel-testing-enabled NO -derivedDataPath .build-ios -resultBundlePath open-source-red.xcresult test`
   - Exit code: `74`. Output có `CoreSimulatorService connection became invalid`, `Simulator services will no longer be available`, và cuối cùng:
     ```
     Resolve Package Graph
     Package: unknown
     xcodebuild: error: Could not resolve package dependencies:
       <unknown>:0: error: cannot open file '/Users/giauhuynh/Library/Caches/org.swift.swiftpm/manifests/ManifestLoading/notescore.dia' for diagnostics emission (Operation not permitted)
     ```
   - Lệnh chưa chạy tới UI test/assertion; không tạo bằng chứng test đỏ cho bug điều hướng.
7. Xcode mở được `/Users/giauhuynh/HarnessLab-ios/lesson-10-r2.YAHIw5/notes-lab/NotesLab.xcodeproj`, hiển thị Xcode 26.3 và trong danh sách run destinations có `iPhone 17 Pro Max 26.4`. Không xác nhận được lần chạy test qua giao diện.
8. Sửa route được bài nêu trong `NotesLab/NotesLabApp.swift`: `NavigationLink("Mở nguồn") { detail(note) }` (trước đó route mở note khác nếu tìm được). Chạy lại `xcodegen generate` thành công. Sau đó chạy lệnh xanh:
   - Lệnh: `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -parallel-testing-enabled NO -derivedDataPath .build-ios -resultBundlePath open-source-green.xcresult test`
   - Exit code: `74`, cùng lỗi không đọc được `notescore.dia` (`Operation not permitted`) và `CoreSimulatorService` mất kết nối. UI test chưa chạy, vì vậy chưa có bằng chứng test xanh.
9. Đối chiếu cuối:
   - Lệnh: `git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests`
   - Output: rỗng, khớp kết quả mong đợi của bài.
   - `git status --short`:
     ```
      M NotesLab/NotesLabApp.swift
     A  NotesLabUITests/OpenSourceTests.swift
     M  project.yml
     ```

## Lỗ hổng / độ tin cậy

- **Chặn bởi môi trường shell:** SwiftPM cache trong `~/Library/Caches/org.swift.swiftpm` không truy cập được; khi `xcodebuild` cần Simulator, `CoreSimulatorService` cũng báo mất kết nối. Hai lệnh UI test kết thúc trước khi chạy test. Đây không phải bằng chứng assertion đỏ hoặc xanh.
- **Chặn tiêu chí học:** chưa chứng minh được cùng XCUITest đỏ trước sửa và xanh sau sửa. Chỉ xác nhận diff khớp tag solution.
- **Computer Use:** `native pipe closed` ban đầu tự hết khi thử Safari lại; không ghi nhận là blocker cuối.
- **Gợi ý/lời giải:** đã cuộn tới cuối bài và thử mở disclosure qua AX/click trong Safari, nhưng trạng thái giao diện không đổi; nội dung gợi ý/lời giải chưa được mở/đọc.
- **Có thể gây hiểu nhầm:** dòng `Invalid manifest` của SwiftPM trông như lỗi manifest, nhưng output kèm `sandbox_apply: Operation not permitted` và `cannot open ... notescore.dia`; nguyên nhân quan sát được là quyền sandbox/cache của shell, không phải lỗi test đã được xác nhận.

## Trạng thái

Report hoàn tất; các bước thao tác đã chạy được và lỗi môi trường được ghi riêng. Phần XCUITest đỏ/xanh vẫn chưa được kiểm chứng. Bước tiếp theo để hoàn tất bài là chạy lại trong môi trường có quyền truy cập SwiftPM cache và CoreSimulatorService, rồi kiểm result bundle cho assertion `note-detail-simulator`.
