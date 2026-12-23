# Learner run — Bài 10 (r5-retry)

- **Ngày chạy:** 2026-12-01 (Asia/Ho_Chi_Minh)
- **CODEX_THREAD_ID:** `01a23239-469a-70d0-84b2-bd062844140e`
- **Bài:** http://127.0.0.1:8765/lessons/10-xcuitest.html?revision=r5-retry
- **Repo/tag:** `harness-engineering-ios-lab`, `lesson-10-starter` (`075c8ff`)
- **Checkout:** `/Users/giauhuynh/HarnessLab-ios/lesson-10-final.DGTMfK/notes-lab`
- **Kết quả:** Hoàn tất luồng đỏ → sửa → xanh. Ba câu tự kiểm tra đúng 3/3.

## Các bước và bằng chứng

### 1. Mở bài trên Safari

Điều hướng đến URL yêu cầu; sau khi tải, title hiển thị **“Bài 10 · Kiểm đường đi thật bằng XCUITest”** và URL có `revision=r5-retry`. Đọc nội dung đã render, cuộn xuống phần thực hành, mở **Gợi ý** và **Lời giải**, rồi trả lời ba câu tự kiểm tra.

Gợi ý bài tập: “Nhập query không nằm trong fixture.” Lời giải: “Kiểm không có nút Mở nguồn sau khi nhập chuỗi không khớp.” Không mở trang/tag solution để đọc mã nguồn; chỉ dùng tag trong lệnh restore được chỉ định ở bước 3.

### 2. Checkout starter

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

### 3. Chạy Swift package tests

Lệnh `swift test --package-path NotesCore` trả exit code 0. Các dòng kết quả:

```text
Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.002) seconds.
◇ Test searchReturnsMatchingPassageAndSource() started.
◇ Test blankQueryHasNoResults() started.
✔ Test blankQueryHasNoResults() passed after 0.001 seconds.
✔ Test searchReturnsMatchingPassageAndSource() passed after 0.002 seconds.
✔ Test run with 2 tests in 0 suites passed after 0.003 seconds.
```

Dòng `Executed 0 tests` là XCTest compatibility summary; hai ca Swift Testing thực sự chạy và pass.

### 4. Thêm UI test target được bài chỉ định

Lệnh:

```sh
git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests
xcodegen generate
```

Output thực tế:

```text
⚙️  Generating plists...
⚙️  Generating project...
⚙️  Writing project...
Created project at /Users/giauhuynh/HarnessLab-ios/lesson-10-final.DGTMfK/notes-lab/NotesLab.xcodeproj
```

Chỉ restore hai đường dẫn trên. `NotesLab/NotesLabApp.swift` vẫn giữ lỗi của starter trước lượt đỏ.

### 5. XCUITest lượt đỏ

Lệnh:

```sh
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -parallel-testing-enabled NO -derivedDataPath .build-ios \
  -resultBundlePath open-source-red.xcresult test
```

Exit code **65**; result bundle: `open-source-red.xcresult`. Log xác nhận test đã tới đúng regression:

```text
Tap "import-fixtures" Button
Tap "Tìm kiếm" Button
Type 'simctl' into "search-query" TextField
Tap "open-source-simulator:0" Button
Waiting 5.0s for "note-detail-simulator" StaticText to exist
.../NotesLabUITests/OpenSourceTests.swift:19: error: ... XCTAssertTrue failed
Test Case '-[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote]' failed
** TEST FAILED **
```

Vì test đã import, nhập query, tìm và chạm nút trước khi fail tại assertion nội dung đích, lượt đỏ là bằng chứng lỗi điều hướng, không phải lỗi môi trường.

### 6. Sửa đúng destination trong Xcode

Mở `NotesLab.xcodeproj` của checkout hiện tại bằng Xcode. Xcode ban đầu đang mở project ở một checkout khác; chọn lại project theo đường dẫn ở trên trước khi sửa.

Trong `NotesLab/NotesLabApp.swift`, thay đúng destination của `NavigationLink("Mở nguồn")`:

```swift
// Trước
detail(notes.first(where: { $0.id != note.id }) ?? note)

// Sau
detail(note)
```

Lưu file bằng Xcode. Giữ nguyên query, fixture, accessibility identifiers và UI test.

### 7. XCUITest lượt xanh

Chạy lại cùng lệnh và cấu hình, đổi result bundle thành `open-source-green.xcresult`. Exit code **0**. Output thực tế:

```text
Tap "import-fixtures" Button
Tap "Tìm kiếm" Button
Type 'simctl' into "search-query" TextField
Tap "open-source-simulator:0" Button
Waiting 5.0s for "note-detail-simulator" StaticText to exist
Test Case '-[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote]' passed (12.649 seconds).
Executed 1 test, with 0 failures (0 unexpected)
** TEST SUCCEEDED **
```

Simulator là **iPhone 17 Pro Max / iOS 26.4**. Build dùng `iPhoneSimulator26.2.sdk`; đây là SDK build, không phải runtime đích. Simulator cũng được mở bằng Computer Use và app NotesLab xuất hiện.

### 8. Đối chiếu và chạy package lần cuối

`git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests` không in diff (rỗng).

Chạy lại `swift test --package-path NotesCore`, exit code 0:

```text
Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.001) seconds
◇ Test blankQueryHasNoResults() started.
◇ Test searchReturnsMatchingPassageAndSource() started.
✔ Test blankQueryHasNoResults() passed after 0.001 seconds.
✔ Test searchReturnsMatchingPassageAndSource() passed after 0.003 seconds.
✔ Test run with 2 tests in 0 suites passed after 0.003 seconds.
```

## Đánh giá lỗ hổng bài học

- **Mức chặn:** Không gặp. Checkout, XcodeGen, runtime Simulator và cả hai lượt UI test đều chạy được.
- **Mức gây hiểu nhầm:** Không ghi nhận lỗ hổng trong hướng dẫn. Bài nói trước về dòng `Executed 0 tests`, và phân biệt rõ SDK 26.2 với Simulator runtime 26.4.
- **Mức nhỏ:** Xcode có in cảnh báo runtime `UIAccessibilityLoaderWebShared` được định nghĩa ở hai framework. Cảnh báo không chặn test; lượt đỏ vẫn fail đúng assertion và lượt xanh pass.
- **Giới hạn kiểm chứng:** UI test chỉ bao phủ một query/fixture và một đường mở nguồn trên một runtime. Không kiểm các case lỗi import, relaunch, hay runtime/device khác.

## Artifact

- `open-source-red.xcresult` — lượt đỏ ở assertion màn hình đích.
- `open-source-green.xcresult` — cùng test pass sau khi sửa destination.
- Report này được lưu tại `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/lesson-10-r5.md`.
