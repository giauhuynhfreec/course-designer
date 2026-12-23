# Báo cáo học độc lập · Bài 11: Quan sát lỗi runtime bằng bằng chứng

- **Lesson URL**: http://127.0.0.1:8765/lessons/11-quan-sat-runtime.html
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/11-quan-sat-runtime.html`
- **Safari-verified title**: `Bài 11 · Quan sát lỗi runtime bằng bằng chứng`
- **Starter tag & commit**: `lesson-11-starter` (`673ccc5e632eba520e8a409c8b43175195353c79`, short `673ccc5`)
- **Comparison tag & commit (mở sau khi tự hoàn tất lab)**: `lesson-11-solution` (`fc52171d8ccb6b4bbf0337f1a462617b8c8adca3`, short `fc52171`)
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-11-20261202-115328`
- **Simulator destination**: `iPhone 17 Pro Max` / `iOS 26.4` (`SIM_ID=F945DC36-159E-457A-8E93-DC0D4C826563`)
- **Timestamp**: `2026-12-02T12:06:40+07:00` (`+0700`)
- Session ID: `5efcdf92-f0d4-4972-9845-31a8f682644b`

---

## Nhật ký thực hiện từng bước

### 1. Kiểm tra thư mục trống, mở bài học trong Safari và clone starter
- Kiểm tra `/Users/giauhuynh/HarnessLab-ios/agy-lesson-11-20261202-115328`: trống (`total 0`), exit `0`.
- Mở URL bài 11 trong cửa sổ Safari mới bằng AppleScript (`osascript`), xác nhận đúng URL `http://127.0.0.1:8765/lessons/11-quan-sat-runtime.html` và tiêu đề `Bài 11 · Quan sát lỗi runtime bằng bằng chứng`. Đọc nội dung trang render bằng `text of front document as string` (không mở `💡 Gợi ý` hay `🔑 Lời giải mẫu` trước khi tự làm xong).
- Clone đúng lệnh từ bài học và chạy preflight:
  ```bash
  git clone --single-branch --no-tags --branch lesson-11-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git status --short
  git rev-parse --short HEAD
  ./init.sh
  xcrun simctl list devices available
  ```
  - `git rev-parse HEAD`: `673ccc5e632eba520e8a409c8b43175195353c79` (`673ccc5`).
  - `./init.sh`: exit `0`, sinh `NotesLab.xcodeproj`, chạy `NotesCore` baseline pass `4 tests in 0 suites` (`searchReturnsMatchingPassageAndSource`, `blankQueryHasNoResults`, `titleOnlyMatchReturnsTitleAndSource`, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages`), in `[preflight] READY: package baseline đã kiểm`.
  - Boot Simulator `F945DC36-159E-457A-8E93-DC0D4C826563` (`iPhone 17 Pro Max`, iOS 26.4) bằng `xcrun simctl bootstatus "$SIM_ID" -b`: exit `0` (`Status=4294967295, isTerminal=YES, Finished`).

### 2. Chốt contract và tái hiện lượt `before`
- Tạo `docs/sprint-contract.md` với phạm vi (`OSLog` biên import + search; tách parse text sang `Note` vào `NotesCore`), điều kiện đạt (`before` -> `observed` thấy mất đoạn, sau sửa `tailmarker` xuất hiện, package và `ImportTailTests/testSearchFindsImportedTail` pass), phần loại trừ (`NotesLab/Fixtures`, `NotesLabUITests`, route, `project.yml`) và danh sách evidence.
- Chạy nguyên khối XCUITest với `stage=before`, `SIM_ID='F945DC36-159E-457A-8E93-DC0D4C826563'`:
  - `before-start.txt`: `2026-12-02 11:55:06` (`+0700`)
  - `ui_exit=65`
  - Diagnostic fail: `NotesLabUITests/ImportTailTests.swift:16: error: -[NotesLabUITests.ImportTailTests testSearchFindsImportedTail] : XCTAssertTrue failed - Đoạn cuối đã import phải có kết quả tìm.` và `** TEST FAILED **`
  - `../before-runtime.log`: chỉ có dòng header `Timestamp               Ty Process[PID:TID]`, không có `event=` (do starter chưa gắn `OSLog`).
  - Nguyên nhân còn có thể xảy ra tại mốc `before`: loader đọc thiếu resource, bước parse cắt bớt đoạn, `NotesSearch.matches` không match đoạn cuối, hoặc UI lọc mất kết quả.

### 3. Thêm mốc đo (`OSLog`), giữ nguyên hành vi để khoanh vùng — lượt `observed`
- Sửa `NotesLab/NotesLabApp.swift`:
  - Thêm `import OSLog`.
  - Khai báo `private static let pipelineLog = Logger(subsystem: "com.harnesslab.notes", category: "NotePipeline")` trong `NotesView`.
  - Trong `importFixtures()`, giữ nguyên `let stored = parts.dropFirst().prefix(2)` và ghi `event=import_parse fixture=\(id, privacy: .public) inputParagraphs=\(parts.count - 1, privacy: .public) outputParagraphs=\(stored.count, privacy: .public)`.
  - Gắn `.onSubmit` ngay sau `.accessibilityIdentifier("search-query")` để log `event=search_submit resultCount=\(count, privacy: .public)`.
- Chạy lại cùng khối XCUITest với `stage=observed` và cùng `SIM_ID`:
  - `observed-start.txt`: `2026-12-02 11:56:24` (`+0700`)
  - `ui_exit=65`, fail đúng cùng assertion `ImportTailTests.swift:16` (`** TEST FAILED **`).
  - `../observed-runtime.log`:
    - `2026-12-02 11:56:36.019 Df NotesLab[57304:11faef] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=simulator inputParagraphs=3 outputParagraphs=2`
    - `2026-12-02 11:56:36.019 Df NotesLab[57304:11faef] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=testing inputParagraphs=2 outputParagraphs=2`
    - `2026-12-02 11:56:40.503 Df NotesLab[57304:11faef] [com.harnesslab.notes:NotePipeline] event=search_submit resultCount=0`
  - Kết luận định vị: dữ liệu fixture `simulator` mất 1 đoạn (`3 -> 2`) ngay tại bước parse trong `importFixtures()` trước khi `search_submit` chạy (`resultCount=0`).

### 4. Đưa parse vào `NotesCore`, thêm unit test và chạy lượt `fixed`
- Tạo `NotesCore/Sources/NotesCore/NoteFixture.swift` với `NoteFixture.parse(id:text:)` giữ toàn bộ phần sau tiêu đề (`parts.first ?? ""` và `parts.dropFirst().joined(separator: "\n\n")`).
- Cập nhật `importFixtures()` trong `NotesLab/NotesLabApp.swift` để gọi `NoteFixture.parse(id: id, text: text)` và đo `inputParagraphs` vs `outputParagraphs`.
- Thêm `@Test func fixtureParserPreservesTailParagraph()` vào `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`.
- Cập nhật `ARCHITECTURE.md` mô tả ranh giới `NoteFixture.swift` (app đọc `Bundle.main` + `OSLog`, `NotesCore` chỉ nhận `text`).
- Chạy kiểm package và architecture import audit:
  ```bash
  swift test --package-path NotesCore > ../package-final.log 2>&1
  printf 'package_exit=%s\n' "$?"
  rg 'fixtureParserPreservesTailParagraph|Test run with' ../package-final.log
  rg -n '^import (SwiftUI|UIKit|OSLog)' NotesCore/Sources
  ```
  - `package_exit=0`: `Test run with 5 tests in 0 suites passed after 0.002 seconds` (có `fixtureParserPreservesTailParagraph()` pass sau `0.002 seconds`).
  - `rg -n '^import (SwiftUI|UIKit|OSLog)' NotesCore/Sources`: `rg_exit=1` (không có import UI/OSLog trong `NotesCore/Sources`).
- Chạy lại cùng khối XCUITest với `stage=fixed` và cùng `SIM_ID`:
  - `fixed-start.txt`: `2026-12-02 11:57:38` (`+0700`)
  - `ui_exit=0`, `** TEST SUCCEEDED **`
  - `../fixed-runtime.log`:
    - `2026-12-02 11:57:49.019 Df NotesLab[57626:1214a9] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=simulator inputParagraphs=3 outputParagraphs=3`
    - `2026-12-02 11:57:49.019 Df NotesLab[57626:1214a9] [com.harnesslab.notes:NotePipeline] event=import_parse fixture=testing inputParagraphs=2 outputParagraphs=2`
    - `2026-12-02 11:57:53.422 Df NotesLab[57626:1214a9] [com.harnesslab.notes:NotePipeline] event=search_submit resultCount=1`

### 5. Kiểm tra phạm vi, bàn giao, quiz và bài tập mở rộng
- Kiểm tra diff và phạm vi:
  - `git diff --check`: exit `0`.
  - `git diff --exit-code HEAD -- NotesLab/Fixtures NotesLabUITests project.yml`: exit `0` (không thay đổi fixture, UI test hay `project.yml`).
  - `git status --short`: `M ARCHITECTURE.md`, `M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `M NotesLab/NotesLabApp.swift`, `M claude-progress.md`, `M feature_list.json`, `M session-handoff.md`, `?? NotesCore/Sources/NotesCore/NoteFixture.swift`, `?? docs/sprint-contract.md`.
- Cập nhật `claude-progress.md` (bảng 3 lượt, revision, UUID, tên log/xcresult, 3 tiêu chí bàn giao), `feature_list.json` (`long-fixture-tail` -> `"passing"` kèm `evidence`), và `session-handoff.md` (trỏ `docs/sprint-contract.md`, `claude-progress.md`, `feature_list.json`, `ARCHITECTURE.md`).
- Chạy `jq -er -f scripts/check-feature-list.jq feature_list.json`: exit `0`, in `FEATURE LIST OK`.
- **Quiz trên Safari (`Tự kiểm tra` + `Ôn lại`)**:
  - Do Safari đã lưu sẵn đáp án từ phiên trước trong `localStorage`, đã bấm `Làm lại câu này` cho cả 5 câu và tự chọn lại đáp án qua Accessibility:
    1. `Kiểm phép biến đổi trong import`
    2. `Revision, destination, mốc bắt đầu và tên lượt`
    3. `Đối chiếu diff và architecture check với contract`
    4. `Cùng test, query và fixture`
    5. `Verification đạt và evidence có phạm vi`
  - Kết quả xác nhận trên trang: `🧠 Tự kiểm tra Đúng 5/5`.
- **Bài tập mở rộng (tự làm trước khi mở lời giải mẫu)**:
  - Luồng 3 lớp: Layer 1 `ResourceLoader` (`Bundle.main`) đọc text -> Layer 2 `NoteFixture.parse` + state `[Note]` -> Layer 3 `NotesSearch.matches` + `SearchResultsView`.
  - Hai event: `pipeline_parse` (`fixture`, `inputParagraphs`, `outputParagraphs`, `durationMs`) ở biên Layer 1->2 và `pipeline_search` (`resultCount`, `renderedRowCount`) ở biên Layer 2->3.
  - Hai tiêu chí đánh giá: (1) bảo toàn số lượng qua từng biên (`outputParagraphs == inputParagraphs`, `renderedRowCount == resultCount`) giúp khoanh vùng lớp lỗi trước khi sửa; (2) ranh giới module (`NotesCore` không import UI/`OSLog`) và vệ sinh log (chỉ log ID tổng hợp + số đếm, không log nội dung ghi chú hay chuỗi query).
- **Mở `💡 Gợi ý` & `🔑 Lời giải mẫu` và đối chiếu `lesson-11-solution` (sau khi hoàn tất lab)**:
  - Mở cả hai `<details>` trên Safari, đọc gợi ý và lời giải mẫu (`Tag lesson-11-solution lưu ranh giới parse, log theo mốc, unit test và contract...`).
  - Clone đối chiếu `lesson-11-solution` (`fc52171`) vào thư mục tạm rồi xoá sau khi `diff`: code sửa trong `NotesSearchTests.swift` khớp 100%, `NoteFixture.swift` và `NotesLabApp.swift` tương đương hoàn toàn (khác duy nhất `parts.first ?? ""` an toàn hơn `parts[0]` và một dòng trống sau `pipelineLog`).

### Bảng tổng hợp 3 lượt XCUITest & bằng chứng lưu ngoài repo

| Lượt | Start (`+0700`) | XCUITest (`ui_exit`) | `import_parse` (`simulator`) | `import_parse` (`testing`) | `search_submit` |
| --- | --- | --- | --- | --- | --- |
| `before` | `2026-12-02 11:55:06` | Đỏ (`ui_exit=65`) | Chưa quan sát | Chưa quan sát | Chưa quan sát |
| `observed` | `2026-12-02 11:56:24` | Đỏ ở cùng assertion (`ui_exit=65`) | `3 -> 2` | `2 -> 2` | `0` |
| `fixed` | `2026-12-02 11:57:38` | Xanh (`ui_exit=0`, `TEST SUCCEEDED`) | `3 -> 3` | `2 -> 2` | `1` |

Thư mục bằng chứng: `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-11/`
- `before-start.txt`, `before-runtime.log`
- `observed-start.txt`, `observed-runtime.log`
- `fixed-start.txt`, `fixed-runtime.log`
- `package-final.log`, `git-diff.patch`, `safari-bottom.png`

---

## Chỗ phải đoán

- Trong khung `NoteFixture.parse`, hai chỗ `/* phần đầu của parts */` và `/* nối mọi phần sau title, không giới hạn số đoạn */` được điền bằng `parts.first ?? ""` và `parts.dropFirst().joined(separator: "\n\n")` dựa trên quy ước phần đầu là title và các phần sau nối bằng `"\n\n"`.
- Bài yêu cầu cập nhật `ARCHITECTURE.md`, `claude-progress.md`, `feature_list.json` và `session-handoff.md` mà không đưa template cố định cho từng file, nên tự tổ chức nội dung bám sát format sẵn có và chạy `jq -er -f scripts/check-feature-list.jq feature_list.json` để kiểm tính hợp lệ.

---

## Phát hiện về nội dung bài

- `[nhỏ]` Mục "Chốt contract và tái hiện trên starter" viết "Ghi docs/sprint-contract.md với ba mục: phạm vi, verification, phần loại trừ", nhưng khung mẫu ngay bên dưới có bốn gạch đầu dòng (`Phạm vi`, `Đạt khi`, `Loại trừ`, `Evidence`).
- `[nhỏ]` Lệnh `rg -n '^import (SwiftUI|UIKit|OSLog)' NotesCore/Sources` trả exit `1` khi sạch (đã được giải thích rõ trong bài); nếu người học gộp vào chuỗi `&&` thay vì `;` sẽ dừng lệnh kế tiếp (`printf`).

---

## Sự cố môi trường / công cụ

- **Safari `localStorage` của quiz**: khi mở trang lần đầu, 5 câu hỏi đã hiện sẵn `Đúng 5/5` từ phiên trình duyệt trước trên máy; đã nhấn `Làm lại câu này` ở cả 5 câu và tự chọn lại đáp án để kiểm chứng độc lập.
- **Safari `do JavaScript` bị tắt & `<details>` Accessibility**: không dùng được AppleScript `do JavaScript`; dùng `text of front document as string` để đọc trang và `System Events` để thao tác. Với `<details>` (`AXDisclosureTriangle`), `click` và `AXPress` không tự bung khối nội dung, cần set `AXFocused` rồi gửi phím Space (`key code 49`) mới mở được `💡 Gợi ý` và `🔑 Lời giải mẫu`.
- **Window focus khi chụp màn hình**: một lần `screencapture` chụp nhầm cửa sổ Chrome khi focus đổi sang cửa sổ khác giữa hai lệnh; đã xoá ảnh sai đó và chỉ giữ `safari-bottom.png`.
- **Cảnh báo `xcodebuild`**: log runner in dòng vô hại `getpwuid_r did not find a match for uid 501`, không ảnh hưởng quá trình chạy XCUITest hay `log show`.

---

## Tự đánh giá

- **Hoàn thành đầy đủ 100% yêu cầu bài học**: tái hiện đỏ ở `before`, gắn `OSLog` không đổi hành vi ở `observed` và chứng minh dữ liệu rơi `3 -> 2` tại `import_parse` trước `search_submit`, tách `NoteFixture.parse` vào `NotesCore`, thêm unit test `fixtureParserPreservesTailParagraph`, `swift test` pass `5/5`, kiểm biên module (`rg_exit=1`), XCUITest `fixed` pass (`3 -> 3`, `resultCount=1`, `TEST SUCCEEDED`), `git diff` trên fixture/UITest/project rỗng, hoàn thiện toàn bộ tài liệu contract/progress/handoff/`feature_list.json` (`FEATURE LIST OK`), tự làm quiz `5/5` và bài tập mở rộng trước khi mở lời giải mẫu và đối chiếu `lesson-11-solution`.
- **Mục tiêu bài 11 đạt trọn vẹn**: chứng minh được lỗi runtime qua log có cấu trúc tại ranh giới dữ liệu qua ba lượt đối chứng trên cùng fixture và ca UI.
