# Báo cáo tự học Bài 10 · Kiểm đường đi thật bằng XCUITest

- **Lesson URL**: `http://127.0.0.1:8765/lessons/10-xcuitest.html`
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/10-xcuitest.html`
- **Safari-verified Title**: `Bài 10 · Kiểm đường đi thật bằng XCUITest`
- **Practice Repo**: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- **Starter Tag**: `lesson-10-starter` → `075c8ffcfa3a726a0084a946af0932a2a7f89ede` (`075c8ff`)
- **Comparison / Solution Tag**: `lesson-10-solution` → `c54fb6337033ed847d145ba8d7db43eed877cc94` (`c54fb63`)
- **Working HEAD**: `075c8ffcfa3a726a0084a946af0932a2a7f89ede` (`075c8ff`, detached HEAD tại `lesson-10-starter`)
- **Starting Directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-10-20261202-101300`
- **Timestamp**: `2026-12-02 10:13:22 +07` – `2026-12-02 10:20:00 +07`
- Session ID: `d15d32fd-7d71-4c22-99fd-8cfc1a8d5733`

---

## Nhật ký thực thi từng bước

### 1. Kiểm tra thư mục trống & đọc bài học trên Safari
- Kiểm tra `/Users/giauhuynh/HarnessLab-ios/agy-lesson-10-20261202-101300` bằng `ls -la`: chỉ có `.` và `..` (`total 0`, exit code `0`).
- Mở `http://127.0.0.1:8765/lessons/10-xcuitest.html` trong cửa sổ Safari mới bằng AppleScript (`osascript`), xác nhận đúng URL và tiêu đề `Bài 10 · Kiểm đường đi thật bằng XCUITest`, đọc toàn bộ nội dung qua `text of document 1 as string`.
- Mở hai mục thu gọn phục vụ phần lý thuyết và hướng dẫn cho agent (`Mở bảng phân loại output khi review` và `Nếu bạn để agent sửa file`) qua Safari Accessibility + `CGEvent` (`val=1`), **không** mở `💡 Gợi ý` hay `🔑 Lời giải` cho tới khi hoàn thành toàn bộ phần tự làm.

### 2. Clone repo thực hành & checkout `lesson-10-starter`
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-10-20261202-101300
git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git switch --detach lesson-10-starter
```
- Exit code: `0`.
- `git rev-parse HEAD`: `075c8ffcfa3a726a0084a946af0932a2a7f89ede` (`075c8ff`), khớp với mô tả trong bài (`075c8ff`).

### 3. Kiểm tra môi trường & chạy SwiftPM package test (trước khi sửa)
```bash
xcodebuild -version && xcodegen --version && xcrun simctl list devices available
swift test --package-path NotesCore
```
- Môi trường đo được: `Xcode 26.3` (`17C529`), `XcodeGen 2.49.0`, Simulator runtime `iOS 26.4` có `iPhone 17 Pro Max (F945DC36-159E-457A-8E93-DC0D4C826563)`.
- `swift test --package-path NotesCore` (exit code `0`):
  - XCTest summary in `Executed 0 tests, with 0 failures (0 unexpected)` (như bài đã cảnh báo trước).
  - Swift Testing pass **2/2 test**:
    - `searchReturnsMatchingPassageAndSource()`
    - `blankQueryHasNoResults()`

### 4. Đưa target UI test vào checkout nhưng giữ nguyên regression ở app
```bash
git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests
xcodegen generate
git status --short
```
- Exit code: `0`.
- `xcodegen generate` sinh lại `NotesLab.xcodeproj`.
- `git status --short`:
  - `A  NotesLabUITests/OpenSourceTests.swift`
  - `M  project.yml`
  - `NotesLab/NotesLabApp.swift` giữ nguyên dòng lỗi starter (`detail(notes.first(where: { $0.id != note.id }) ?? note)`).

### 5. Chạy lượt đỏ XCUITest & xác nhận assertion cuối đã tới
```bash
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -parallel-testing-enabled NO -derivedDataPath .build-ios \
  -resultBundlePath open-source-red.xcresult test
```
- Exit code: `65` (`** TEST FAILED **`).
- Log đầy đủ: [`open-source-red.log`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/open-source-red.log)
- Tóm tắt xcresult: [`red-summary.json`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/red-summary.json)
- Các mốc quan sát trong log:
  1. `Tap "import-fixtures" Button` (thành công)
  2. `Tap "Tìm kiếm" Button` → `Type 'simctl' into "search-query" TextField` (thành công)
  3. `Waiting 5.0s for "open-source-simulator:0" Button to exist` → `Tap "open-source-simulator:0" Button` (thành công)
  4. `Waiting 5.0s for "note-detail-simulator" StaticText to exist` → thất bại sau 5.0s:
     `NotesLabUITests/OpenSourceTests.swift:19: error: -[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote] : XCTAssertTrue failed`
- Bằng chứng UI hierarchy trích từ `open-source-red.xcresult` ([`8A3B5C82-861D-4751-8C78-85FFADD6C965.txt`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/red-attachments/8A3B5C82-861D-4751-8C78-85FFADD6C965.txt)):
  - `NavigationBar, identifier: 'Verification'`
  - `StaticText, identifier: 'note-detail-testing', label: 'Use Swift Testing to check the package.\n\nUse XCUITest to exercise navigation.\n'`
  - Chứng minh app đã mở nhầm ghi chú `Verification` (`note-detail-testing`) thay vì `Simulator` (`note-detail-simulator`).

### 6. Sửa đúng một destination trong `NotesLab/NotesLabApp.swift`
- Kiểm tra `pwd`: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-10-20261202-101300/notes-lab`.
- Vì trên máy đang có tiến trình Xcode mở sẵn (`pgrep -fl Xcode`), tuân thủ quy tắc cô lập không chạm checkout khác và làm đúng hướng dẫn mục `Nếu bạn để agent sửa file` trong bài, chạy đoạn `python3` trên đúng checkout:
```python
python3 - <<'PYFIX'
from pathlib import Path

app = Path("NotesLab/NotesLabApp.swift")
source = app.read_text()
wrong = "detail(notes.first(where: { $0.id != note.id }) ?? note)"
assert source.count(wrong) == 1, "Hãy kiểm tra checkout starter trước khi sửa"
app.write_text(source.replace(wrong, "detail(note)"))
PYFIX
```
- Exit code: `0`.
- `git diff -- NotesLab/NotesLabApp.swift`:
  - `-                                    NavigationLink("Mở nguồn") { detail(notes.first(where: { $0.id != note.id }) ?? note) }`
  - `+                                    NavigationLink("Mở nguồn") { detail(note) }`

### 7. Chạy lại cùng XCUITest để lấy lượt xanh
```bash
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -parallel-testing-enabled NO -derivedDataPath .build-ios \
  -resultBundlePath open-source-green.xcresult test
```
- Exit code: `0` (`** TEST SUCCEEDED **`).
- Log đầy đủ: [`open-source-green.log`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/open-source-green.log)
- Tóm tắt xcresult: [`green-summary.json`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/green-summary.json)
- Kết quả: `OpenSourceTests/testSearchOpensMatchingNote()` pass (`Executed 1 test, with 0 failures (0 unexpected) in 12.884 (12.885) seconds`), tìm thấy `"note-detail-simulator" StaticText`.

### 8. Đối chiếu diff & chạy lại SwiftPM package test
```bash
git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests
swift test --package-path NotesCore
```
- `git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests`: rỗng hoàn toàn (`0` bytes, [`diff-vs-solution.patch`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/diff-vs-solution.patch)).
- `swift test --package-path NotesCore`: exit code `0`, `Test run with 2 tests in 0 suites passed after 0.003 seconds` ([`swift-test-final.log`](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-10/swift-test-final.log)).

### 9. Quiz & Bài tập mở rộng trên Safari
- Khi mở trang, phần `🧠 Tự kiểm tra` đang lưu sẵn trạng thái `Đúng 3/3` trong trình duyệt. Đã bấm `Làm lại câu này` cho cả 3 câu qua Safari Accessibility và tự chọn lại đáp án:
  1. *Test package xanh chứng minh gì?* → **Kết quả của logic trong phạm vi test** (Đúng)
  2. *Test đỏ do thiếu Simulator có bắt regression không?* → **Chưa, chưa tới assertion hành vi** (Đúng)
  3. *Giữ điều gì giữa hai lượt?* → **Cùng test và cùng fixture** (Đúng)
  - Tổng điểm sau khi tự làm lại: **Đúng 3/3**.
- **Bài tập mở rộng** (*Thử mô tả một kiểm tra khác cho truy vấn không có kết quả*):
  - Tự đề xuất: Sau khi `import-fixtures` và chuyển sang tab `Tìm kiếm`, nhập vào `search-query` một chuỗi không xuất hiện trong các fixture (ví dụ `"nonexistent-token-xyz"`), rồi assert không có nút `open-source-` nào tồn tại (`app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'open-source-'")).count == 0` hoặc `open-source-simulator:0` không tồn tại).
  - Sau khi hoàn tất phần tự làm, mở `💡 Gợi ý` (*"Nhập query không nằm trong fixture."*) và `🔑 Lời giải` (*"Kiểm không có nút Mở nguồn sau khi nhập chuỗi không khớp."*) — khớp hoàn toàn với hướng tiếp cận đã mô tả.

---

## Chỗ phải đoán

1. **Cách mở project & sửa file khi Xcode đang chạy sẵn**: `pgrep -fl Xcode` cho thấy Xcode đang chạy sẵn trên máy. Để không vô tình mở hay đọc nhầm cửa sổ từ một checkout khác ngoài phạm vi bài, tôi kiểm tra `pwd` và dùng đúng phương án trong callout `Nếu bạn để agent sửa file` thay vì thao tác qua UI Xcode.
2. **Trạng thái quiz có sẵn trong Safari**: Trang render hiển thị sẵn `Đúng 3/3` do cache `localStorage` của profile Safari trên `127.0.0.1:8765`; tôi phải chủ động bấm 3 lần `Làm lại câu này` để reset và tự làm lại từ đầu.
3. **Cách đọc chi tiết màn hình sai từ `.xcresult`**: Do không mở Result Navigator trong Xcode UI, tôi dùng `xcrun xcresulttool get test-results summary` và `xcrun xcresulttool export attachments` để xác nhận đích thực tế ở lượt đỏ là `note-detail-testing` (`Verification`).

---

## Phát hiện về nội dung bài

- Không phát hiện lỗi `chặn` hay `gây hiểu nhầm`. Các lệnh clone, tag `075c8ff`, `git restore --source lesson-10-solution ...`, `xcodegen generate`, `xcodebuild ... test`, lưu ý `Executed 0 tests` của XCTest compatibility summary, lưu ý `iPhoneSimulator26.2.sdk` vs runtime `26.4`, và mục `Nếu bạn để agent sửa file` đều chính xác và khớp thực tế khi chạy.
- `[nhỏ]` Hai mục `<details>` (`Mở bảng phân loại output khi review` và `Nếu bạn để agent sửa file`) mặc định đóng khi tải trang; nếu người đọc dùng công cụ đọc text thuần (`text of front document`) mà không click mở thì sẽ bỏ sót bảng phân loại output và đoạn script sửa file cho agent.

---

## Sự cố môi trường / công cụ

1. **Safari `make new document` trả về text của cửa sổ cũ ở lần đọc đầu**: Lệnh AppleScript đầu tiên đọc `text of front document` lúc cửa sổ `15-tong-ket.html` vẫn đang đứng trước cửa sổ mới mở `10-xcuitest.html`. Khắc phục bằng cách duyệt `windows` tìm tab có URL chứa `10-xcuitest.html` và đặt `set index of w to 1` trước khi đọc.
2. **JXA duyệt `AXWebArea` bị chậm/timeout và `AXPress` không mở `<details>` trong Safari WebKit**:
   - Duyệt cây Accessibility qua JXA vượt quá 10 giây; chuyển sang biên dịch helper Swift dùng `AXUIElement` chạy dưới 1 giây.
   - `AXPressAction` trên `AXDisclosureTriangle` trong Safari không đổi trạng thái mở (`val` vẫn là `0`); khắc phục bằng `AXScrollToVisible` kết hợp `CGEvent` click chuột trái vào toạ độ của element (`val` chuyển sang `1`).

---

## Tự đánh giá

- **Đã hoàn thành đầy đủ**:
  - Đọc và xác nhận bài 10 trên Safari (`http://127.0.0.1:8765/lessons/10-xcuitest.html`), mở đầy đủ các callout lý thuyết và chỉ mở gợi ý/lời giải sau khi tự làm xong.
  - Clone sạch `notes-lab`, checkout `lesson-10-starter` (`075c8ff`).
  - Xác nhận SwiftPM package pass 2/2 trước sửa.
  - Khôi phục `project.yml` và `NotesLabUITests` từ `lesson-10-solution`, generate project bằng `xcodegen`.
  - Tái hiện lượt đỏ trên Simulator `iPhone 17 Pro Max (iOS 26.4)` với `open-source-red.xcresult` (exit code `65`, fail đúng dòng 19 `OpenSourceTests.swift` sau khi tap `open-source-simulator:0`, màn hình mở `note-detail-testing`).
  - Sửa đúng một callsite `NavigationLink("Mở nguồn") { detail(note) }` trong `NotesLab/NotesLabApp.swift`.
  - Chạy lại cùng XCUITest với `open-source-green.xcresult` (exit code `0`, 1/1 pass).
  - Xác nhận `git diff lesson-10-solution -- NotesLab/NotesLabApp.swift project.yml NotesLabUITests` rỗng và `swift test --package-path NotesCore` vẫn pass 2/2.
  - Reset và tự hoàn thành lại quiz 3/3 trên Safari, hoàn thành bài tập mở rộng.
- **Chưa làm / bỏ qua**: Không có mục bắt buộc nào bị bỏ qua (chỉ chọn đường `Nếu bạn để agent sửa file` thay cho sửa trực tiếp trong cửa sổ Xcode UI để giữ cô lập checkout theo quy tắc môi trường).
- **Kết luận**: Đạt toàn bộ mục tiêu của Bài 10.
