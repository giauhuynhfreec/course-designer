# Bài 11 · Quan sát lỗi runtime bằng bằng chứng

## Kết quả

Đã hoàn tất bài trên checkout sạch `lesson-11-starter` (`673ccc5`). Root cause là `NotesView.importFixtures()` chỉ giữ hai đoạn đầu của body qua `prefix(2)`, làm rơi đoạn cuối trước khi search chạy. Parser chuyển vào `NotesCore`; XCUITest tìm được `tailmarker`, package test pass và feature `long-fixture-tail` được ghi `passing`.

- Safari: xác nhận thanh địa chỉ `http://127.0.0.1:8765/lessons/11-quan-sat-runtime.html`, tiêu đề “Bài 11 · Quan sát lỗi runtime bằng bằng chứng”; chỉ đọc nội dung render. Hoàn tất self-check 5/5; chỉ mở “Lời giải mẫu” sau khi code và verification hoàn tất.
- Repo: `/Users/giauhuynh/HarnessLab-ios/lesson-11-clean.mr1kL0/work/notes-lab`.
- Device: iPhone 17 Pro Max Simulator, iOS 26.4; UUID `F945DC36-159E-457A-8E93-DC0D4C826563` cho cả ba lượt.
- Revision gốc: `673ccc5` (`lesson-11-starter`); working tree ban đầu trống.
- Xcode result xác nhận test node `ImportTailTests/testSearchFindsImportedTail()`. `xcresulttool` không expose UUID session riêng trong summary/test tree, nên không có session UUID để ghi.

## Lệnh và output của ba lượt

Cả ba lượt dùng cùng lệnh, thay `stage` lần lượt bằng `before`, `observed`, `fixed`; `SIM_ID` không đổi. Mốc bắt đầu lấy từ host và ghi theo UTC+07.

```sh
SIM_ID='F945DC36-159E-457A-8E93-DC0D4C826563'
stage=before # sau đó là observed, fixed
date '+%Y-%m-%d %H:%M:%S %Z' > "../$stage-start.txt"
ui_exit=0
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination "platform=iOS Simulator,id=$SIM_ID" \
  -derivedDataPath .build-ios -parallel-testing-enabled NO \
  -only-testing:NotesLabUITests/ImportTailTests/testSearchFindsImportedTail \
  -resultBundlePath "../$stage.xcresult" test > "../$stage-test.log" 2>&1 || ui_exit=$?
printf 'ui_exit=%s\n' "$ui_exit"
rg 'Đoạn cuối|TEST SUCCEEDED|TEST FAILED|error:|failed \(' "../$stage-test.log" || true
```

### 1. `before` · 2026-12-02 05:53:26 +07

Output thật:

```text
ui_exit=65
/Users/giauhuynh/HarnessLab-ios/lesson-11-clean.mr1kL0/work/notes-lab/NotesLabUITests/ImportTailTests.swift:16: error: -[NotesLabUITests.ImportTailTests testSearchFindsImportedTail] : XCTAssertTrue failed - Đoạn cuối đã import phải có kết quả tìm.
Test Case '-[NotesLabUITests.ImportTailTests testSearchFindsImportedTail]' failed (13.156 seconds).
** TEST FAILED **
```

Chưa có event runtime trong phiên này, nên assertion đỏ chưa xác định được tầng gây lỗi. Artifact: `before-test.log`, `before.xcresult`, `before-start.txt` (cạnh thư mục repo).

### 2. `observed` · 2026-12-02 05:54:30 +07

Thêm `Logger` nhưng giữ `prefix(2)` và không đổi test/fixture. Thu log bằng `xcrun simctl spawn "$SIM_ID" log stream --style compact --level info --predicate 'subsystem == "com.harnesslab.notes" AND category == "NotePipeline"'`; output thật:

```text
ui_exit=65
/Users/giauhuynh/HarnessLab-ios/lesson-11-clean.mr1kL0/work/notes-lab/NotesLabUITests/ImportTailTests.swift:16: error: -[NotesLabUITests.ImportTailTests testSearchFindsImportedTail] : XCTAssertTrue failed - Đoạn cuối đã import phải có kết quả tìm.
Test Case '-[NotesLabUITests.ImportTailTests testSearchFindsImportedTail]' failed (13.362 seconds).
** TEST FAILED **
2026-12-02 05:54:39.869 Df NotesLab[9439:c8aaf] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=simulator inputParagraphs=3 outputParagraphs=2
2026-12-02 05:54:39.869 Df NotesLab[9439:c8aaf] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=testing inputParagraphs=2 outputParagraphs=2
2026-12-02 05:54:44.318 Df NotesLab[9439:c8aaf] [com.harnesslab.notes:NotePipeline] event=search_submit resultCount=0
```

Evidence chỉ ra số đoạn mất ngay ở parse/import trước search: `simulator` 3 → 2; submit search trả 0. Artifact: `observed-test.log`, `observed-runtime.log`, `observed.xcresult`, `observed-start.txt`.

### 3. `fixed` · 2026-12-02 05:55:43 +07

Chuyển parser vào `NotesCore`, giữ toàn bộ body; thu runtime log bằng cùng predicate `NotePipeline`. Output thật:

```text
ui_exit=0
** TEST SUCCEEDED **
2026-12-02 05:55:53.069 Df NotesLab[9704:ca18b] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=simulator inputParagraphs=3 outputParagraphs=3
2026-12-02 05:55:53.069 Df NotesLab[9704:ca18b] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=testing inputParagraphs=2 outputParagraphs=2
2026-12-02 05:55:57.450 Df NotesLab[9704:ca18b] [com.harnesslab.notes:NotePipeline] event=search_submit resultCount=1
```

XCUITest xanh; `simulator` 3 → 3 và search trả một kết quả. `fixed.xcresult` xác nhận 1 test pass, 0 fail, device UUID khớp ba lượt. Artifact: `fixed-test.log`, `fixed-runtime.log`, `fixed.xcresult`, `fixed-start.txt`.

## Thay đổi và verification

- `NotesLab/NotesLabApp.swift`: thêm `OSLog` events `import_parse` và `search_submit`; sau khi xác định lỗi, app gọi parser trong package. Log chỉ chứa fixture ID và số đoạn/kết quả.
- `NotesCore/Sources/NotesCore/NoteFixture.swift`: hàm `NoteFixture.parse(id:text:)` tách title ở đoạn đầu, giữ mọi đoạn body bằng separator `\n\n`.
- `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: thêm `fixtureParserPreservesTailParagraph`, kiểm title, toàn bộ body, note ID và index đoạn cuối.
- `ARCHITECTURE.md`, `docs/sprint-contract.md`, `claude-progress.md`, `feature_list.json`, `session-handoff.md`: cập nhật ranh giới module, phạm vi, evidence và trạng thái.
- `./init.sh`: `READY`, baseline 4 package tests pass.
- `swift test --package-path NotesCore`: `package_exit=0`; `fixtureParserPreservesTailParagraph` pass, tổng 5 tests pass.
- `rg -n '^import (SwiftUI|UIKit|OSLog)' NotesCore/Sources`: `rg_exit=1`, không tìm thấy import các module này trong package.
- `git diff --check`: exit 0.
- `git diff --exit-code HEAD -- NotesLab/Fixtures NotesLabUITests project.yml`: exit 0; fixture, UI test và cấu hình project không đổi.
- `jq -er -f scripts/check-feature-list.jq feature_list.json`: `FEATURE LIST OK`.
- Log runtime không chứa `tailmarker`, nội dung ghi chú hoặc query; có tên fixture tổng hợp và số lượng.

Giờ bắt đầu được ghi bằng `date` trên host, UTC+07. Timestamp của `log stream` được hiển thị không kèm zone; host đang ở UTC+07. Phép dò `xcrun simctl spawn <UUID> date ...` trả `NSPOSIXErrorDomain code=2` vì Simulator không tìm thấy executable `date`; đổi sang ghi mốc bằng host trước mỗi lượt và dùng timestamp của unified log làm mốc sự kiện. Lỗi dò giờ này không ảnh hưởng test/build. Không có thao tác Xcode editor hoặc UI Simulator thủ công.

## Lỗ hổng theo mức độ

| Mức | Lỗ hổng | Trạng thái/evidence |
|---|---|---|
| Cao · lỗi chức năng | Parser của app cắt body còn hai đoạn, làm mất dữ liệu cuối và khiến search trả 0. | Đã sửa ở `NotesCore`; log quan sát 3 → 2, sau sửa 3 → 3; XCUITest xanh. |
| Trung bình · khả năng điều tra | Lượt đầu chỉ có assertion thất bại, chưa có số đo import/search để phân biệt parser với search hoặc UI. | Đã thêm hai event ổn định; log không ghi nội dung ghi chú/query. |
| Thấp · liên kết evidence | Không có session UUID riêng từ `xcresulttool`; liên kết dựa trên tên lượt, mốc bắt đầu, cùng UUID Simulator, log và `.xcresult`. Log runtime cũng hiển thị giờ mà không kèm zone. | Ghi nhận trong handoff; mọi artifact ba lượt được tách file; mốc host ghi UTC+07. |

Trạng thái: hoàn tất, không còn verification bắt buộc cho `long-fixture-tail`.

## Đối chiếu của tác giả sau khi phiên kết thúc

- ID phiên Codex: `01a233cf-2162-72a2-99e1-96282e4ccc7a`. ID này thuộc phiên Học thử, tách khỏi dữ liệu trong xcresult.
- Đọc độc lập ba bundle: Failed 1/1 → Failed 1/1 → Passed 1/1. Tác giả dùng `log show` theo múi giờ nguồn trên đúng mốc giờ của ba lượt. Lượt before có 0 event; observed và fixed mỗi lượt 3 event. Các số khớp với log stream của người học. Đã bổ sung một câu về giữ định dạng mốc thời gian cho lệnh log show và ghi múi giờ riêng trong report.
