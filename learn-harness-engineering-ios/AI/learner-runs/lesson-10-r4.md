# Report học bài 10 — r4

- Người học: iOS developer senior, lần đầu học khóa.
- Bài đã học: `http://127.0.0.1:8765/lessons/10-xcuitest.html?revision=shell-fix` (đọc trang render trong Safari, không đọc HTML/repo gốc/ghi chú tác giả).
- Session: `CODEX_THREAD_ID=01a23210-7fe8-72b1-8f4e-f7fa85092ce4`.
- Repo checkout: `/Users/giauhuynh/HarnessLab-ios/lesson-10-r4.KiWvzV/notes-lab`, detached `lesson-10-starter`, HEAD `075c8ff`.
- Codex CLI: 0 lượt (bài 10 không yêu cầu gọi Codex CLI; giới hạn tối đa 3, không phát sinh).

## Các bước đã làm và bằng chứng

1. **Clone và checkout starter**

   Lệnh: `git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab && cd notes-lab && git switch --detach lesson-10-starter`

   Output: `Cloning into 'notes-lab'...`; `HEAD is now at 075c8ff Ổn định SwiftPM preflight cho starter bài 10`.

2. **Chạy package test theo bài render hiện tại**

   Lệnh: `CLANG_MODULE_CACHE_PATH="$PWD/.build/clang-cache" swift test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"`

   Output thực tế: XCTest compatibility báo `Executed 0 tests`; ngay sau đó Swift Testing báo `Test blankQueryHasNoResults() passed`, `Test searchReturnsMatchingPassageAndSource() passed` và `Test run with 2 tests in 0 suites passed`. Kết luận: 2 Swift Testing test pass; không diễn giải dòng XCTest 0 test thành package không có test.

3. **Thêm target UI test từ tag được bài chỉ định và tạo project**

   Lệnh: `git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests && xcodegen generate`

   Output XcodeGen: `Created project at .../notes-lab/NotesLab.xcodeproj`.

4. **Chạy cùng UI test trước khi sửa**

   Lệnh: `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -parallel-testing-enabled NO -derivedDataPath .build-ios -resultBundlePath open-source-red.xcresult test`

   Output: test đã import fixture, tìm `simctl`, chạm `open-source-simulator:0`, rồi fail tại `XCTAssertTrue` trong `NotesLabUITests/OpenSourceTests.swift:19`, chờ `note-detail-simulator`. Kết thúc `** TEST FAILED **`, exit code 65. Result bundle: `open-source-red.xcresult`. Như bài dự kiến, lỗi xảy ra ở assertion màn hình đích sau thao tác, không phải lỗi build/Simulator.

5. **Sửa đúng đích điều hướng rồi chạy lại**

   Thay đổi duy nhất trong `NotesLab/NotesLabApp.swift`: `NavigationLink("Mở nguồn") { detail(notes.first(where: { $0.id != note.id }) ?? note) }` thành `NavigationLink("Mở nguồn") { detail(note) }`. Chạy `xcodegen generate`, output `Created project at .../NotesLab.xcodeproj`.

   Lệnh test xanh: cùng lệnh bước 4, đổi bundle thành `-resultBundlePath open-source-green.xcresult`.

   Output: `testSearchOpensMatchingNote` passed; `Executed 1 test, with 0 failures`; `** TEST SUCCEEDED **`. Result bundle: `open-source-green.xcresult`.

6. **Đối chiếu checkpoint**

   Lệnh: `git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests`

   Output rỗng (`không có diff`), đúng checkpoint mong đợi.

7. **Đọc gợi ý/lời giải bằng Safari như người học**

   Đã cuộn đến phần bài tập mở rộng và mở disclosure bằng bàn phím Safari (Tab, Return). Gợi ý hiển thị: “Nhập query không nằm trong fixture.” Lời giải hiển thị: “Kiểm không có nút Mở nguồn sau khi nhập chuỗi không khớp.” Không mở tag solution để xem lời giải; chỉ mở disclosure trên trang đã render.

## Lỗ hổng / mức độ

- **Chặn: không ghi nhận.** Clone, package test, Simulator UI test đỏ/xanh và checkpoint đều chạy được.
- **Gây hiểu nhầm: nhẹ.** Package output có XCTest compatibility `Executed 0 tests`; nếu chỉ đọc dòng đó dễ kết luận nhầm không có test. Trang đã render nhắc rõ xem phần Swift Testing sau đó; tại đây có 2 test pass.
- **Gây hiểu nhầm: nhẹ.** Safari ban đầu hiển thị nội dung revision cũ, trong đó package command ngắn hơn. Sau khi tải lại đúng URL `revision=shell-fix`, bài đã chỉ định biến môi trường/cache và cờ `--disable-sandbox`; mình đã chạy lại đúng lệnh mới nhất, kết quả vẫn 2 test pass.
- **Gây hiểu nhầm: nhẹ.** Xcode hiển thị SDK iOS Simulator 26.2 trong build output trong khi destination dùng runtime 26.4; trang revision hiện tại đã giải thích rõ đây là SDK/runtime khác nhau.
- **Nhỏ: UI Xcode không đọc được report bằng Computer Use.** Đã gọi mở `open-source-red.xcresult` trong Xcode nhưng accessibility tree không đưa ra nội dung report; trang revision hiện tại cho phép dùng output `xcodebuild` làm bằng chứng nếu thiếu quyền truy cập cửa sổ Xcode. Vì vậy đối chiếu dựa trên output test và đường dẫn result bundle, không dựa vào giao diện report của Xcode.

## Trạng thái

Bài hoàn tất: regression được tái hiện đỏ rồi xanh bằng cùng test, package tests giữ xanh, diff checkpoint rỗng. Report được ghi tại `AI/learner-runs/lesson-10-r4.md` trong thư mục đích người dùng chỉ định.
