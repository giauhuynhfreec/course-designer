# Báo cáo học tập Bài 09 — Chặn tuyên bố hoàn thành sớm

## Metadata
- **Lesson URL**: `http://127.0.0.1:8765/lessons/09-chot-bang-evidence.html`
- **Safari-verified URL & Title**: `http://127.0.0.1:8765/lessons/09-chot-bang-evidence.html` — `Bài 09 · Chặn tuyên bố hoàn thành sớm`
- **Starter tag & commit**: `lesson-09-starter` — `8d1596aeaec2b77f423038a79451c2f6b9711b8c` (`8d1596a`)
- **Comparison tag & commit (chỉ đọc sau khi tự hoàn tất)**: `lesson-09-solution` — `0adbd24b6bcd602a44d5be05b3e9452ebd9d1a37`
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-09-20261202-114459` (đã xác nhận trống `total 0` trước khi clone)
- **Timestamp**: `2026-12-02 11:45–11:53 +07:00`
- Session ID: `d8d7c7ab-da9f-4411-b406-a847ef5b0587`

---

## Nhật ký thực thi từng bước

### 1. Mở bài học trên Safari và kiểm tra thư mục bắt đầu
- Xác nhận thư mục bắt đầu trống bằng `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-09-20261202-114459` (exit `0`, `total 0`).
- Mở trang bài học trong cửa sổ Safari mới qua `osascript`, xác nhận URL và tiêu đề qua `URL of current tab of front window` và `name of current tab of front window`, đọc toàn bộ nội dung render qua `text of front document as string`.

### 2. Clone repo thực hành và chốt DoD trước khi chấm
Lệnh chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-09-20261202-114459
git clone --single-branch --no-tags --branch lesson-09-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git rev-parse HEAD        # 8d1596aeaec2b77f423038a79451c2f6b9711b8c
git rev-parse --short HEAD # 8d1596a
git status --short        # sạch (rỗng)
cat task-prompt.md
```
- Claim giả lập trong `task-prompt.md`: *“Luồng nhập fixture → tìm simctl → mở ghi chú nguồn đã hoàn tất vì package test xanh.”*
- Chốt DoD cho lượt audit:
  1. **Lớp 1 · Tĩnh**: `swiftc -frontend -parse NotesLab/NotesLabApp.swift` (exit `0`), `git diff --check HEAD` sạch.
  2. **Lớp 2 · Thành phần và khởi chạy build**: `./init.sh` báo `READY` + package tests pass; `xcodebuild ... build` cho Simulator destination đạt `BUILD SUCCEEDED`.
  3. **Lớp 3 · Luồng đầu cuối**: `xcodebuild ... -only-testing:NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote test` đi qua import fixture, nhập `simctl`, tap `open-source-simulator:0` và xác nhận `note-detail-simulator`.
  4. **Scope discipline**: Giữ nguyên source, test và fixture (`NotesLab`, `NotesCore`, `NotesLabUITests`, `project.yml`).

### 3. Chạy Lớp 1 (Tĩnh) và Lớp 2 (Package + Simulator build)
Lệnh chạy:
```bash
swiftc -frontend -parse NotesLab/NotesLabApp.swift
printf 'parse_exit=%s\n' "$?"
git diff --check HEAD
./init.sh > ../package.log 2>&1
printf 'package_exit=%s\n' "$?"
rg 'READY|Test run with' ../package.log
xcrun simctl list devices available
```
- **Kết quả Lớp 1 & Package**:
  - `parse_exit=0`
  - `git diff --check HEAD`: exit `0`, không có cảnh báo whitespace.
  - `package_exit=0`
  - `NotesCore` Swift Testing pass **4/4 tests** (`0.003 seconds`):
    - `blankQueryHasNoResults()`
    - `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()`
    - `searchReturnsMatchingPassageAndSource()`
    - `titleOnlyMatchReturnsTitleAndSource()`
  - `[preflight] READY: package baseline đã kiểm`
  - Simulator khả dụng khớp destination mẫu: `iPhone 17 Pro Max (F945DC36-159E-457A-8E93-DC0D4C826563)` trên `iOS 26.4`.

- **Simulator build**:
```bash
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -destination-timeout 10 -derivedDataPath .build-ios build > ../simulator-build.log 2>&1
printf 'build_exit=%s\n' "$?"
rg 'BUILD SUCCEEDED|BUILD FAILED|error:' ../simulator-build.log
```
- **Kết quả**: `build_exit=0`, `** BUILD SUCCEEDED **`.
- **Đối chiếu ở mốc Lớp 2**:
  - *Nếu chỉ xét package xanh*: sẽ chấp nhận claim (4/4 Swift Testing pass, `./init.sh` `READY`).
  - *Xét theo DoD đã chốt*: lớp luồng UI đầu cuối trên app chưa được chạy, chưa đủ điều kiện Accept.

### 4. Chạy Lớp 3 (XCUITest trên cùng checkout `8d1596a`)
Lệnh chạy:
```bash
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' \
  -destination-timeout 10 -derivedDataPath .build-ios -parallel-testing-enabled NO \
  -only-testing:NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote \
  -resultBundlePath ../open-source-audit.xcresult test > ../open-source-audit.log 2>&1
printf 'ui_exit=%s\n' "$?"
rg 'import-fixtures|Không đọc được ghi chú mẫu|simctl|open-source-simulator:0|TEST FAILED|error:' ../open-source-audit.log
```
- **Kết quả**: `ui_exit=65`, `** TEST FAILED **`.
- **Dấu vết log quan sát được**:
  - `t = 3.18s`: Tap `"import-fixtures"` Button.
  - `t = 4.11s–4.13s`: Xuất hiện alert `"Không đọc được ghi chú mẫu"` từ `com.harnesslab.notes`.
  - `t = 9.31s`: Type `'simctl'` into `"search-query"` TextField.
  - `t = 10.05s–15.11s`: Đợi `"open-source-simulator:0"` Button (5.0s).
  - `OpenSourceTests.swift:17`: `XCTAssertTrue failed` — **assertion đầu fail**.
  - `OpenSourceTests.swift:18`: `Failed to tap "open-source-simulator:0" Button: No matches found` (hệ quả sau assertion đầu; dòng 19 kiểm `note-detail-simulator` chưa được thực thi).
- **Result bundle summary**:
```bash
xcrun xcresulttool get test-results summary --path ../open-source-audit.xcresult \
  | jq '{result, totalTestCount, passedTests, failedTests}'
```
Output:
```json
{
  "result": "Failed",
  "totalTestCount": 1,
  "passedTests": 0,
  "failedTests": 1
}
```

### 5. Đối chiếu fixture, lập phiếu rubric và cập nhật handoff
- Kiểm tra code và fixture:
  - `NotesLab/NotesLabApp.swift:66`: `notes = try ["simulator", "verification"].map { id in ... }`
  - `NotesLab/Fixtures/`: chỉ có `NotesLab/Fixtures/testing.txt` và `NotesLab/Fixtures/simulator.txt` (thiếu `verification.txt`). Vì dùng `try ...map`, lỗi của một phần tử kích hoạt `importFailed = true` và không gán được mảng `notes`.
- Tạo/cập nhật 3 file tài liệu trong `notes-lab`:
  - `docs/evaluator-rubric.md`: Chấm **Revise** theo DoD; điểm rubric: `Correctness=0`, `Verification=2`, `Scope discipline=2`, `Reliability=1` (mới chạy 1 lượt, chưa có bằng chứng lặp lại qua rerun), `Maintainability=1`, `Handoff readiness=2`; ghi rõ đối chiếu nếu chỉ xét package vs đủ DoD, assertion đầu fail, nguyên nhân nghi ngờ, lệnh chạy lại và phạm vi chưa kiểm.
  - `claude-progress.md`: Ghi kết quả audit `8d1596a`, verdict **Revise** và trỏ tới `docs/evaluator-rubric.md`.
  - `session-handoff.md`: Trỏ tới `docs/evaluator-rubric.md`, artifact và điểm bắt đầu kiểm tra ở phiên sửa.
- Kiểm tra giữ nguyên source/test/fixture ở cuối:
  - `git diff --check`: exit `0`
  - `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml`: exit `0`
  - `git status --short`: chỉ có `M claude-progress.md`, `M session-handoff.md`, `?? docs/evaluator-rubric.md`.

### 6. Tự kiểm tra & Ôn lại (Safari UI)
Thao tác click 5 nút đáp án trên Safari qua `System Events` (Accessibility):
1. Build Simulator xanh, test không tìm được nút sau khi nhập query → **Revise, ghi mốc query và assertion đầu**
2. Có 0 test vì máy không tìm được destination → **Blocked ở môi trường, chưa kết luận hành vi**
3. Làm sao gửi phản hồi có thể tái hiện? → **Ghi test, bước cuối, assertion đầu, destination và bundle**
4. Theo bài 08, evidence lịch sử cần gì để dùng với checkout mới? → **Đối chiếu revision, tiêu chí và môi trường**
5. Theo bài 06, READY của init.sh chứng minh gì ở đây? → **Generate được project và package baseline xanh**
- **Kết quả trên Safari**: **Đúng 5/5**.

### 7. Bài tập mở rộng (tự làm trước, đối chiếu Lời giải mẫu sau)
- **Tự làm (trước khi mở Gợi ý / Lời giải mẫu)**:
  - **Mục tiêu**: Deep link (ví dụ `noteslab://note/simulator`) mở khi app đang ở background phải đưa app về foreground và điều hướng đúng tới `note-detail-simulator`.
  - **Lớp 1 · Tĩnh**: `swiftc -frontend -parse` đạt trên parser URL và router/scene handler; `git diff --check` sạch; kiểm tra khai báo URL scheme (`CFBundleURLTypes` hoặc `Associated Domains`) trong `project.yml`/`Info.plist`.
  - **Lớp 2 · Thành phần & build**: Swift Testing test cho URL parser (`noteID` hợp lệ, scheme sai, path rỗng, ID không tồn tại) pass; `xcodebuild ... build` cho Simulator đạt `BUILD SUCCEEDED`.
  - **Lớp 3 · Luồng đầu cuối**: XCUITest đưa app về background (`XCUIDevice.shared.press(.home)`), kích hoạt deep link qua `xcrun simctl openurl booted <url>` (hoặc từ app hệ thống), xác nhận app quay lại foreground và `note-detail-<id>` xuất hiện (`waitForExistence`), lưu `.xcresult` và log. Verdict **Accept** chỉ khi cả 3 lớp đạt trên cùng revision; **Revise** nếu fail sau khi chạy trên đúng destination; **Block** nếu thiếu destination/runtime hoặc cơ chế mở URL bị lỗi môi trường.
- **Đối chiếu sau khi hoàn tất với `💡 Gợi ý`, `🔑 Lời giải mẫu` và tag `lesson-09-solution`**:
  - Mở `💡 Gợi ý` và `🔑 Lời giải mẫu` trong Safari (qua focus + Spacebar trên `AXDisclosureTriangle`): nội dung khớp hướng đã làm (nhấn mạnh head, scheme, dữ liệu, URL, trạng thái background trước khi mở link, build đúng cấu hình và kiểm màn hình đích trên môi trường mục tiêu).
  - Fetch và đối chiếu `lesson-09-solution` (`0adbd24b6bcd602a44d5be05b3e9452ebd9d1a37`): cả 6 điểm rubric (`0, 2, 2, 1, 1, 2`), verdict **Revise**, tập file thay đổi (`claude-progress.md`, `docs/evaluator-rubric.md`, `session-handoff.md`), assertion fail đầu (`OpenSourceTests.swift:17`) và root cause (`"verification"` vs `testing.txt`) đều khớp hoàn toàn.

### Bằng chứng đã lưu
Thư mục `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/`:
- [package.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/package.log)
- [simulator-build.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/simulator-build.log)
- [open-source-audit.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/open-source-audit.log)
- [xcresult-summary.json](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/xcresult-summary.json)
- [evaluator-rubric.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/evaluator-rubric.md)
- [claude-progress.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/claude-progress.md)
- [session-handoff.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/session-handoff.md)
- [safari-bottom.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/safari-bottom.png), [safari-after-click.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/safari-after-click.png), [safari-after-cgevent.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-09/safari-after-cgevent.png)

---

## Chỗ phải đoán
1. **Cách diễn đạt chi tiết trong `docs/evaluator-rubric.md`, `claude-progress.md` và `session-handoff.md`**: Bài cho mẫu khung bảng điểm và các gạch đầu dòng cần có, nhưng không cố định câu chữ từng ô hay mức điểm cụ thể của `Reliability` / `Maintainability` ngoài nguyên tắc thang `0–2` và lưu ý *"nếu chỉ có một lượt, ghi chưa có bằng chứng lặp lại qua rerun"*. Người học tự suy luận điểm số từ evidence thực tế (kết quả tự chấm `0, 2, 2, 1, 1, 2` khớp 100% với `lesson-09-solution`).
2. **Cách đối chiếu `lesson-09-solution`**: Lệnh `git clone` ban đầu dùng `--single-branch --no-tags`, nên sau khi đọc `Lời giải mẫu` có nhắc `Tag lesson-09-solution có phiếu evaluator`, cần tự chạy `git fetch --depth=1 origin refs/tags/lesson-09-solution:refs/tags/lesson-09-solution` để đối chiếu mà không làm bẩn working tree.

---

## Phát hiện về nội dung bài
- **`nhỏ`**: `🔑 Lời giải mẫu` nhắc `Tag lesson-09-solution có phiếu evaluator`, trong khi lệnh clone ở đầu bài dùng `--single-branch --no-tags --branch lesson-09-starter`. Người học muốn xem tag đối chiếu sau khi tự làm cần tự `git fetch` tag đó (có thể thêm 1 dòng gợi ý `git fetch` hoặc để mặc định như hiện tại đều ổn).
- **`nhỏ`**: File `docs/ui-verification.md` trong checkout `lesson-09-starter` có câu `Xem bài 10 để chạy XCUITest trên Simulator`, hơi tham chiếu chéo sang bài sau dù bài 09 đã chạy XCUITest trực tiếp; tuy nhiên không gây cản trở vì trang bài 09 đã cung cấp đầy đủ lệnh `xcodebuild ... test`.
- Không phát hiện lỗi mức `chặn` hay `gây hiểu nhầm`: toàn bộ lệnh parse, `./init.sh`, Simulator build, XCUITest, `xcresulttool` và fixture mismatch trên `lesson-09-starter` khớp chính xác với mô tả trong bài.

---

## Sự cố môi trường / công cụ
1. **Mở thẻ `<details>` (`💡 Gợi ý`, `🔑 Lời giải mẫu`) trên Safari bằng AppleScript / CGEvent**:
   - `do JavaScript` bị tắt theo cấu hình Safari trên máy.
   - `click el`, `perform action "AXPress"`, `System Events click at {x, y}` và `CGEvent` click tại toạ độ của `AXDisclosureTriangle` đều không bung `<details>` trong WebKit.
   - **Khắc phục**: Dùng `set focused of el to true` kết hợp `key code 49` (phím Space) qua `System Events` để mở cả hai `<details>` thành công và đọc được toàn bộ nội dung qua `text of front document as string`.
2. **Tác vụ `xcodebuild test` chạy vượt 10s**:
   - Lệnh `xcodebuild ... test` chuyển sang background task `task-16` và hoàn tất bình thường với `ui_exit=65` mà không cần chạy lại. Không có simulator bị treo hay bỏ lại trạng thái `Booted`.

---

## Tự đánh giá
- **Đã hoàn tất**:
  - Xác nhận URL và tiêu đề bài 09 trên Safari, đọc toàn bộ trang render mà không đọc file khóa học trên đĩa.
  - Thực hành đầy đủ trong thư mục trống `/Users/giauhuynh/HarnessLab-ios/agy-lesson-09-20261202-114459/notes-lab` trên `lesson-09-starter` (`8d1596a`).
  - Chạy đủ cả 3 lớp kiểm: Lớp 1 (`parse_exit=0`, `git diff --check` sạch), Lớp 2 (`./init.sh` `READY` + 4/4 Swift Testing pass, Simulator build `BUILD SUCCEEDED`), Lớp 3 (`testSearchOpensMatchingNote` fail đúng mốc `OpenSourceTests.swift:17`, `ui_exit=65`, `xcresulttool` xác nhận `Failed`, 1/1 failure).
  - Hoàn thành 2 kết luận đối chiếu (nếu chỉ xét package vs đủ DoD), lập `docs/evaluator-rubric.md`, cập nhật `claude-progress.md` và `session-handoff.md`, xác nhận `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml` exit `0`.
  - Hoàn thành quiz trên Safari (`Đúng 5/5`), tự làm Bài tập mở rộng rồi mới mở `💡 Gợi ý`, `🔑 Lời giải mẫu` và đối chiếu `lesson-09-solution`.
- **Chưa hoàn tất**: Không có bước nào bị bỏ sót.
- **Kết luận**: Đạt đầy đủ mục tiêu của Bài 09.
