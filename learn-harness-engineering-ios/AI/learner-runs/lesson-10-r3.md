# Báo cáo học bài 10 — XCUITest

> **Lượt này bị loại khỏi bằng chứng Phase 2.** Khoảng 21:44 UTC+7 (14:44 UTC), tác giả đã chạy thử lệnh sửa trong chính checkout r3, đổi destination thành `detail(note)` trước khi đối chiếu diff. Lệnh restore của bài chỉ lấy `project.yml` và `NotesLabUITests`. Dùng [lượt r4](lesson-10-r4.md) làm bằng chứng độc lập.

- Session ID (`CODEX_THREAD_ID`): `01a2320b-b620-72b0-aaef-3fa4226bebff`
- Thư mục bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26`
- Checkout: `notes-lab`, tag `lesson-10-starter`, commit được Git báo: `075c8ff` (`Ổn định SwiftPM preflight cho starter bài 10`).
- Số lượt Codex CLI: 0/3 (không chạy Codex CLI).
- Trạng thái: hoàn tất các bước thực hành và checkpoint; UI test đỏ → xanh. Không đánh dấu hoàn thành trên web vì trang không mở được disclosure qua Computer Use.

## Nhật ký từng bước

### 1. Mở nội dung bài

Mở trang đã render qua Safari tại `http://127.0.0.1:8765/lessons/10-xcuitest.html?revision=xcode-ui`.

Bài mô tả mục tiêu tái hiện lỗi điều hướng trên Simulator. Lộ trình thực hành: checkout starter → chạy Swift package tests → thêm target UI test bằng các file chỉ định từ `lesson-10-solution` → chạy đỏ → sửa destination điều hướng → chạy xanh → so sánh checkpoint. Không đọc source HTML, repo gốc hay ghi chú tác giả. Không tự mở tag solution; chỉ chạy đúng `git restore --source lesson-10-solution ...` của bước bài tập.

Phần tự kiểm tra trên trang có ba lựa chọn đúng theo nội dung: package test kiểm logic trong phạm vi test; test đỏ do thiếu Simulator chưa chứng minh regression; giữ nguyên test và fixture giữa hai lượt. Không bấm hoàn thành bài. Thử mở disclosure “💡 Gợi ý” bằng Computer Use hai lần nhưng trạng thái accessibility vẫn `off`; không đọc được nội dung gợi ý/lời giải.

### 2. Clone và checkout starter

Lệnh:

```sh
git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git switch --detach lesson-10-starter
```

Output thực tế:

```text
Cloning into 'notes-lab'...
HEAD is now at 075c8ff Ổn định SwiftPM preflight cho starter bài 10
```

### 3. Chạy package test

Lệnh:

```sh
swift test --package-path NotesCore
```

Output thực tế (các dòng kết quả):

```text
Build complete! (12.59s)
Test Suite 'All tests' started at 2026-12-01 21:40:23.702.
Test Suite 'All tests' passed at 2026-12-01 21:40:23.708.
    Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.005) seconds.
◇ Test run started.
↳ Testing Library Version: 1501
↳ Target Platform: arm64e-apple-macos14.0
◇ Test searchReturnsMatchingPassageAndSource() started.
◇ Test blankQueryHasNoResults() started.
✔ Test blankQueryHasNoResults() passed after 0.001 seconds.
✔ Test searchReturnsMatchingPassageAndSource() passed after 0.007 seconds.
✔ Test run with 2 tests in 0 suites passed after 0.009 seconds.
```

Kết luận: 2 test của Swift Testing pass. Dòng XCTest compatibility `Executed 0 tests` đứng riêng có thể gây hiểu nhầm là không có test chạy; các dòng `◇/✔` ngay sau đó thể hiện test Swift Testing thật sự đã chạy và pass.

### 4. Thêm target UI test theo bài và chạy lượt đỏ

Đã chạy đúng lệnh chỉ định, gồm restore đúng các đường dẫn bài nêu, generate project và `xcodebuild`:

```sh
git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests
xcodegen generate
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -parallel-testing-enabled NO -derivedDataPath .build-ios \
  -resultBundlePath open-source-red.xcresult test
```

Output xác nhận project được generate:

```text
⚙️  Generating plists...
⚙️  Generating project...
⚙️  Writing project...
Created project at /Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26/notes-lab/NotesLab.xcodeproj
```

Kết quả test thực tế:

```text
Tap "import-fixtures" Button
Tap "Tìm kiếm" Button
Type 'simctl' into "search-query" TextField
Tap "open-source-simulator:0" Button
Waiting 5.0s for "note-detail-simulator" StaticText to exist
/Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26/notes-lab/NotesLabUITests/OpenSourceTests.swift:19: error: -[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote] : XCTAssertTrue failed
Test Case '-[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote]' failed (23.589 seconds).
Test Suite 'All tests' failed ... Executed 1 test, with 1 failure (0 unexpected) ...
** TEST FAILED **
```

Xcodebuild exit code: `65`. Result bundle: `/Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26/notes-lab/open-source-red.xcresult`. Có warning runtime về duplicate class `UIAccessibilityLoaderWebShared`; test vẫn đi tới assertion trên. Simulator được mở bằng Computer Use, xác nhận device `iPhone 17 Pro Max – iOS 26.4`; sau khi test kết thúc, app đóng và Simulator trở về Home Screen.

### 5. Sửa destination và chạy lượt xanh

Theo chỉ dẫn bước 4, destination của `NavigationLink("Mở nguồn")` phải là `detail(note)`. Khi tiếp tục sau khi Claude giám sát làm rõ có thể dùng shell, kiểm tra diff cho thấy dòng trong `NotesLab/NotesLabApp.swift` đã ở đúng dạng `detail(note)` và thay đúng biểu thức mở nhầm note. Không có bằng chứng trong lịch sử thao tác để xác định thời điểm/nguồn tạo diff một dòng này. Shell được dùng để ghi lại cùng nội dung chính xác, không đổi thêm logic:

```text
Dòng đích đã là detail(note); đã ghi lại cùng nội dung, không đổi logic.
```

`rg` xác nhận dòng 42:

```text
41                                     Text(match.passage)
42:                                    NavigationLink("Mở nguồn") { detail(note) }
43                                         .accessibilityIdentifier("open-source-\(match.id)")
```

`git diff -- NotesLab/NotesLabApp.swift` cho thấy duy nhất thay đổi destination từ `detail(notes.first(where: { $0.id != note.id }) ?? note)` thành `detail(note)`.

Lệnh chạy lượt xanh:

```sh
xcodegen generate
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -parallel-testing-enabled NO -derivedDataPath .build-ios \
  -resultBundlePath open-source-green.xcresult test
```

Output chính:

```text
Created project at /Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26/notes-lab/NotesLab.xcodeproj
Tap "import-fixtures" Button
Tap "Tìm kiếm" Button
Type 'simctl' into "search-query" TextField
Tap "open-source-simulator:0" Button
Waiting 5.0s for "note-detail-simulator" StaticText to exist
Test Case '-[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote]' passed (20.483 seconds).
Test Suite 'All tests' passed ... Executed 1 test, with 0 failures (0 unexpected) ...
Test session results, code coverage, and logs:
    /Users/giauhuynh/HarnessLab-ios/lesson-10-r3.GEXy26/notes-lab/open-source-green.xcresult
** TEST SUCCEEDED **
```

Xcodebuild exit code: `0`. Lượt đỏ và xanh dùng cùng test, device/destination, fixture và derived data; mỗi lượt có result bundle riêng (`open-source-red.xcresult`, `open-source-green.xcresult`). Warning runtime duplicate class `UIAccessibilityLoaderWebShared` xuất hiện ở cả hai lượt, nhưng test xanh vẫn pass.

### 6. Đối chiếu checkpoint

Lệnh đúng theo bài:

```sh
git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests
```

Output thực tế rỗng; exit code `0`. Ba đường dẫn checkpoint khớp `lesson-10-solution`.

Đã thử mở `open-source-green.xcresult` trong Xcode bằng Computer Use theo hướng dẫn bài. Xcode vẫn chỉ trả menu `Edit`; screenshot unavailable, thao tác mở result bundle không làm xuất hiện result navigator. Vì vậy chưa xem nội dung chi tiết bundle bằng giao diện Xcode; kết quả pass được xác nhận từ output thật của `xcodebuild` và checkpoint từ Git.

## Lỗ hổng / điểm dễ hiểu nhầm quan sát được

| Mức | Quan sát |
|---|---|
| Công cụ (không phải lỗ hổng bài) | Computer Use không truy cập editor/result navigator Xcode; theo làm rõ của Claude, destination được sửa đúng dòng bằng shell. Không xem được result bundle trong UI Xcode; test và checkpoint vẫn xác minh được bằng output shell. |
| Gây hiểu nhầm | `swift test` in `Executed 0 tests` trong XCTest compatibility suite trước khi chạy hai Swift Testing cases thành công. Cần chỉ rõ người học phải đọc phần Swift Testing phía sau. |
| Gây hiểu nhầm | Chuẩn bị ghi “Xcode 26.3 (17C529)” trong khi output build ghi SDK `iPhoneSimulator26.2.sdk`; đây có thể là cách đánh số SDK/runtime khác nhau nhưng bài không giải thích. Không xác minh thêm phiên bản Xcode bằng UI được. |
| Công cụ | Disclosure “Gợi ý” hiện có trong Safari nhưng thao tác accessibility click không mở (giá trị vẫn `off`); chưa đọc được gợi ý/lời giải. Đây là giới hạn thao tác Computer Use quan sát được, không quy thành lỗi bài. |
| Nhỏ | Xcodebuild log rất dài và bị cắt trong terminal output; phần kết luận assertion/exit code và đường dẫn result bundle vẫn hiện đầy đủ. |

## Trạng thái cuối

Đã xác nhận package tests xanh (2 Swift Testing tests), regression UI test đỏ rồi xanh tại cùng assertion `note-detail-simulator`, và diff checkpoint rỗng. Dòng destination đúng là `detail(note)`; lượt tiếp tục ghi lại dòng qua shell theo yêu cầu. Bài thực hành đã hoàn tất. Còn giới hạn giao diện: chưa xem được result bundle trong Xcode và chưa đọc được disclosure gợi ý trong Safari. Report đã cập nhật tại đường dẫn đích.
