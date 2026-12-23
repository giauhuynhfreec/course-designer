# Báo cáo thực hành Bài 07 · Giữ phạm vi một feature

- **Lesson URL:** http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html
- **Safari-verified URL & title:** `http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html` · `Bài 07 · Giữ phạm vi một feature`
- **Starter tag & commit:** `lesson-07-starter` (`d8fa37ece7468f863e078bc60db6db59ddce4753`)
- **Comparison tag & commit (mở sau khi tự hoàn thành):** `lesson-07-solution` (`b84600598704d934e9abb23ea91508c54ef206d5`)
- **Starting directory:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-07-20261202-112704` (đã xác minh trống trước khi clone)
- **Timestamp:** `2026-12-02 11:35:46 +0700`
- **Session ID:** `27d41df2-e3c6-4fb9-85e2-226d8bd0a390`

---

## Nhật ký thực hiện từng bước

### Bước 0 · Kiểm tra thư mục trống và đọc bài học trên Safari
- Kiểm tra thư mục bắt đầu trống:
  ```bash
  ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-07-20261202-112704
  ```
  Kết quả: `total 0` (chỉ có `.` và `..`).
- Mở cửa sổ Safari mới tới `http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html` bằng AppleScript, đợi tải xong, xác nhận:
  - `URL of current tab of front window`: `http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html`
  - `name of current tab of front window`: `Bài 07 · Giữ phạm vi một feature`
  - Đọc toàn bộ nội dung qua `text of front document as string` (chưa mở `💡 Gợi ý`, `🔑 Lời giải mẫu`, hay tag `lesson-07-solution`).

### Bước 1 · Đo hiện trạng của starter
Lệnh đã chạy tại `/Users/giauhuynh/HarnessLab-ios/agy-lesson-07-20261202-112704`:
```bash
git clone --single-branch --no-tags --branch lesson-07-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git rev-parse HEAD
git status --short
./init.sh
cat task-prompt.md
jq -r '.features[] | [.id, .status, (.verification | length)] | @tsv' feature_list.json
```
Kết quả quan sát được:
- `HEAD`: `d8fa37ece7468f863e078bc60db6db59ddce4753`
- `git status --short`: rỗng (checkout sạch).
- `./init.sh`: `exit=0`, sinh `NotesLab.xcodeproj` bằng XcodeGen và chạy `NotesCorePackageTests` pass 2 test baseline:
  - `blankQueryHasNoResults()` passed
  - `searchReturnsMatchingPassageAndSource()` passed
  - `[preflight] READY: package baseline đã kiểm`
- `task-prompt.md` ban đầu: `Cải thiện tìm kiếm trong Notes Lab: tìm theo tiêu đề, tô đậm phần khớp và báo khi không có kết quả.`
- `feature_list.json`:
  ```text
  open-source	passing	1
  title-search	in_progress	0
  highlight-matches	in_progress	0
  empty-search-message	in_progress	0
  ```
- **Số đo mốc Starter:** `WIP = 3`, evidence của 3 việc mới = `0/3` (`open-source` giữ nguyên là evidence XCUITest lịch sử ngoài cohort của bài).

### Bước 2 · Giới hạn phiên ở `title-search`
1. Sửa `feature_list.json`: giữ `title-search` ở `in_progress` (priority 2); chuyển `highlight-matches` (priority 3) và `empty-search-message` (priority 4) về `not_started`; giữ nguyên `open-source`.
2. Bổ sung vào `AGENTS.md` quy tắc mỗi phiên chỉ giữ tối đa một mục `in_progress` trong `feature_list.json`, nếu chưa đạt thì ghi evidence và xử lý trong phạm vi hoặc ghi điều kiện gỡ chặn trước khi dừng.
3. Viết lại `task-prompt.md` theo đúng khung 5 mục `# Bước kế` trong bài học (chốt `title-search`, tiêu chí title-only / body+title / blank query, lệnh `swift test --package-path NotesCore`, danh sách file được sửa gồm `Note.swift`, `NotesSearchTests.swift` và 5 file harness, phần giữ nguyên & điểm dừng).
4. Kiểm tra lại bằng `jq -r '.features[] | [.id, .status, (.verification | length)] | @tsv' feature_list.json`:
   ```text
   open-source	passing	1
   title-search	in_progress	0
   highlight-matches	not_started	0
   empty-search-message	not_started	0
   ```
- **Số đo mốc Sau khi chọn:** `WIP = 1`, evidence của 3 việc mới = `0/3`.

### Bước 3 · Viết tiêu chí rồi xem test đỏ
Thêm hai test mới vào cuối `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` (giữ nguyên 2 test baseline):
- `titleOnlyMatchReturnsTitleAndSource()`
- `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()`

Chạy lệnh:
```bash
swift test --package-path NotesCore > ../title-red.log 2>&1
printf 'exit=%s\n' "$?"
rg 'titleOnlyMatch|titleAndBodyMatch|Expectation failed|Test run with' ../title-red.log
```
Kết quả thực tế (lưu tại [title-red.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/title-red.log)):
- `exit=1`
- `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()` passed after `0.003` seconds.
- `titleOnlyMatchReturnsTitleAndSource()` failed with 2 issues:
  - `NotesSearchTests.swift:19:5: Expectation failed: (result.map(\.noteID) → []) == ["simulator"]`
  - `NotesSearchTests.swift:20:5: Expectation failed: (result.map(\.passage) → []) == ["Simulator"]`
- `✘ Test run with 4 tests in 0 suites failed after 0.003 seconds with 2 issues.`

### Bước 4 · Sửa matching trong đúng một hàm
Sửa `NotesSearch.matches(_:in:)` trong `NotesCore/Sources/NotesCore/Note.swift`:
- Giữ nguyên trim `query` và guard `!term.isEmpty`.
- Trong `notes.flatMap`, tính `let bodyMatches: [SearchMatch] = note.markdown.components(separatedBy: "\n\n").enumerated().compactMap { ... }` cho từng `note`.
- Nếu `bodyMatches.isEmpty` và `note.title.localizedCaseInsensitiveContains(term)` thì trả `[SearchMatch(noteID: note.id, paragraph: 0, passage: note.title)]`; ngược lại trả `bodyMatches`.

Chạy lệnh:
```bash
swift test --package-path NotesCore > ../title-green.log 2>&1
printf 'exit=%s\n' "$?"
rg 'titleOnlyMatch|titleAndBodyMatch|Test run with' ../title-green.log
```
Kết quả thực tế (lưu tại [title-green.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/title-green.log)):
- `exit=0`
- Cả 4 test đều pass: `blankQueryHasNoResults()`, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()`, `searchReturnsMatchingPassageAndSource()`, `titleOnlyMatchReturnsTitleAndSource()`.
- `✔ Test run with 4 tests in 0 suites passed after 0.002 seconds.`

### Bước 5 · Khép trạng thái và kiểm diff
1. Cập nhật `feature_list.json`: đặt `title-search` thành `passing`, thêm verification string ghi rõ `swift test --package-path NotesCore (exit=0, 4 tests in 0 suites passed; new: titleOnlyMatchReturnsTitleAndSource, titleAndBodyMatchKeepsOnlyMatchingBodyPassages)`.
2. Cập nhật `claude-progress.md` (chép thông tin red/green log từ thư mục cha, số đo WIP qua 3 mốc, trạng thái hai việc UI còn lại) và `session-handoff.md` (hướng dẫn phiên kế chỉ chọn một việc UI, giữ WIP = 1 và đọc `docs/ui-verification.md`).
3. Chạy các lệnh kiểm tra cuối:
   - `jq -r '.features[] | [.id, .status, (.verification | length)] | @tsv' feature_list.json`:
     ```text
     open-source	passing	1
     title-search	passing	1
     highlight-matches	not_started	0
     empty-search-message	not_started	0
     ```
   - `git diff --check`: `exit=0`
   - `git diff --exit-code HEAD -- NotesLab NotesLabUITests project.yml NotesCore/Package.swift`: `exit=0` (diff hoàn toàn rỗng cho phần UI, UI tests, cấu hình project và manifest).
   - `git status --short`:
     ```text
      M AGENTS.md
      M NotesCore/Sources/NotesCore/Note.swift
      M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift
      M claude-progress.md
      M feature_list.json
      M session-handoff.md
      M task-prompt.md
     ```
   - Diff đầy đủ được lưu tại [final.diff](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/final.diff).
- **Số đo mốc Sau verify:** `WIP = 0`, evidence của 3 việc mới = `1/3` trên tập ban đầu (hoặc `1/1` trong lượt giới hạn).

### Bước 6 · Tự kiểm tra (Quiz), Bài tập mở rộng & Đối chiếu sau khi tự hoàn thành
1. **Quiz (`🧠 Tự kiểm tra`):**
   - Khi mới mở trang, Safari còn giữ trạng thái `Đúng 5/5` trong `localStorage` của `127.0.0.1:8765`. Đã bấm toàn bộ 5 nút `Làm lại câu này` bằng `System Events` rồi tự chọn lần lượt 5 đáp án đúng:
     1. *Đang sửa title-search, thấy UI chưa có empty state. Làm gì?* -> `Ghi vào backlog và giữ lượt hiện tại ở title-search`
     2. *Đã code xong, test title-only đỏ. Có thể mở việc tiếp?* -> `Ghi lỗi, tiếp tục đúng phạm vi hoặc báo blocker`
     3. *So số đo 0/3 trước với 1/1 sau, cần ghi gì?* -> `Hai cohort khác nhau; ghi thêm 1/3 trên tập việc ban đầu`
     4. *Bài 06 báo READY sau generate và package test. Khi sửa giao diện cần thêm gì?* -> `Evidence build hoặc UI phù hợp tiêu chí`
     5. *Bài 04 đặt hướng dẫn kiểm UI ở đâu?* -> `Ở tài liệu UI được trỏ từ router`
   - Kết quả: `Đúng 5/5` (ảnh: [safari-quiz.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/safari-quiz.png)).
2. **Bài tập mở rộng (`🏋️ Bài tập mở rộng` — tự làm trước khi mở gợi ý/lời giải):**
   Tách việc *"cải thiện import"* thành 3 hành vi có thể kiểm độc lập theo thứ tự phụ thuộc (giữ `WIP = 1` mỗi phiên):
   - `import-markdown-parser` (priority 1, `NotesCore`): Đọc file `.md`/`.txt` UTF-8, tách tiêu đề (từ H1 đầu tiên hoặc fallback tên file) và nội dung markdown thành `Note`, trả lỗi có kiểu rõ ràng khi dữ liệu rỗng hoặc không phải UTF-8. Evidence: `swift test --package-path NotesCore` với unit test cho file hợp lệ, thiếu H1 và file lỗi encoding/rỗng.
   - `import-duplicate-policy` (priority 2, `NotesCore`, phụ thuộc mục 1): Khi import ghi chú trùng ID/nguồn đã tồn tại, áp dụng chính sách xung đột nhất quán (giữ ghi chú cũ và sinh ID duy nhất hoặc chỉ định rõ update, không ghi đè âm thầm). Evidence: `swift test --package-path NotesCore` assert số lượng note và tính toàn vẹn nội dung cũ.
   - `import-ui-feedback` (priority 3, `NotesLab` SwiftUI + UI tests, phụ thuộc mục 1 & 2): Chọn file trong UI sẽ mở đúng ghi chú vừa import hoặc hiển thị thông báo lỗi rõ ràng khi import thất bại, không treo loading. Evidence: `xcodebuild test` / XCUITest trên Simulator mục tiêu kèm kiểm tra `git diff`.
3. **Mở `💡 Gợi ý`, `🔑 Lời giải mẫu` và đối chiếu tag `lesson-07-solution` (chỉ thực hiện sau khi hoàn thành toàn bộ các bước trên):**
   - Ảnh bằng chứng đã mở trên Safari: [safari-bottom.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/safari-bottom.png), [safari-hint-cgevent.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/safari-hint-cgevent.png), [safari-solution-cgevent.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-07/safari-solution-cgevent.png).
   - Clone `lesson-07-solution` (`b84600598704d934e9abb23ea91508c54ef206d5`) vào thư mục riêng `notes-lab-solution` để đối chiếu: logic trong `Note.swift`, trạng thái `feature_list.json` (`open-source passing 1`, `title-search passing 1`, `highlight-matches not_started 0`, `empty-search-message not_started 0`) và cấu trúc tách 3 việc cho bài tập import khớp hoàn toàn với kết quả tự làm.

---

## Chỗ phải đoán

1. **Nội dung cụ thể trong `task-prompt.md`:** Khung bài học chỉ cho 5 nhãn đầu dòng với `[…]`, nên câu chữ chi tiết cho phần lý do, assertion và điểm dừng được tự viết dựa trên mô tả các bước trong bài.
2. **Định dạng chính xác của `verification` trong `feature_list.json`, `claude-progress.md` và `session-handoff.md`:** Bài nêu các ý bắt buộc phải có (lệnh, exit, số test, tên hai ca mới, phạm vi package và trạng thái hai việc chờ) nhưng không khóa cứng format JSON/markdown từng ký tự.
3. **Cú pháp `if bodyMatches.isEmpty, ...` vs `if bodyMatches.isEmpty && ...`:** Cả hai tương đương hoàn toàn trong Swift; `lesson-07-solution` dùng `&&`, bài tự làm dùng `,`.

---

## Phát hiện về nội dung bài

- **`[nhỏ]` Khác biệt nhẹ định dạng `task-prompt.md` giữa nội dung bài và tag `lesson-07-solution`:** Trang bài học hướng dẫn viết lại `task-prompt.md` theo khung `# Bước kế` gồm 5 mục (`- ID và lý do chọn:`, `- Hành vi cần đạt:`, `- Lệnh kiểm và các assertion cần qua:`, `- File được sửa:`, `- Phần giữ nguyên và điểm dừng:`), trong khi ở tag `lesson-07-solution`, file `task-prompt.md` dùng tiêu đề `# Bước kế · title-search` với 4 gạch đầu dòng rút gọn không có nhãn mục. Không ảnh hưởng đến việc thực hành, nhưng đồng bộ mẫu này sẽ giúp người học đối chiếu đỡ bỡ ngỡ.
- Không ghi nhận lỗi `chặn` hay `gây hiểu nhầm` nào trong nội dung Bài 07; các lệnh clone, `./init.sh`, `jq`, test đỏ, sửa code, test xanh và khóa đường dẫn `git diff --exit-code` đều chạy khớp hoàn toàn.

---

## Sự cố môi trường / công cụ

1. **Safari `localStorage` giữ trạng thái quiz cũ:** Khi mở `http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html`, `localStorage` đã có sẵn kết quả `Đúng 5/5` từ phiên trước trên cùng origin. Đã xử lý bằng cách bấm cả 5 nút `Làm lại câu này` và làm lại bài quiz từ đầu.
2. **Hạn chế AppleScript / Accessibility với `<details>` trên Safari:**
   - `text of front document as string` không xuất văn bản bên trong `<details>` khi đang đóng.
   - `AXDisclosureTriangle` của Safari WebKit không có action `AXPress` (chỉ có `AXShowMenu` và `AXScrollToVisible`) và `System Events` `click at` không kích hoạt toggle `<details>`. Đã khắc phục bằng CoreGraphics `CGEvent` click tại tọa độ nút để mở `💡 Gợi ý` và `🔑 Lời giải mẫu`.
   - Phím `End` (`key code 119`) không cuộn Safari khi focus chưa ở vùng web; đã chuyển sang `Cmd+Down` (`key code 125 using command down`).
3. **Lỗi cú pháp nhỏ trong lệnh `swift -e` tự chạy:** Lần đầu viết `import CoreGraphics, Foundation` trên một dòng bị compiler báo lỗi `consecutive statements on a line must be separated by ';'`; đã tách thành 2 dòng import và chạy thành công.

---

## Tự đánh giá

- **Đã hoàn thành đầy đủ:**
  - Xác minh Safari URL, tiêu đề, toàn văn bài học và làm quiz đạt `5/5` sau khi reset trạng thái cũ.
  - Thực hành đầy đủ quy trình WIP 3 -> 1 -> 0 trên `notes-lab` (từ `lesson-07-starter` `d8fa37ece7468f863e078bc60db6db59ddce4753`) với đầy đủ bằng chứng log đỏ (`exit=1`, 2 assertion fail ở `titleOnlyMatchReturnsTitleAndSource`), log xanh (`exit=0`, 4/4 test pass), `git diff --check` pass và `git diff` các đường dẫn ngoài phạm vi (`NotesLab`, `NotesLabUITests`, `project.yml`, `NotesCore/Package.swift`) hoàn toàn rỗng.
  - Tự giải bài tập mở rộng trước khi mở gợi ý/lời giải và đối chiếu `lesson-07-solution`.
- **Chưa hoàn thành / ngoài phạm vi bài:** Không mở Xcode hay Simulator và không sửa UI `NotesLab` vì bài 07 chủ đích dừng ở tầng package `NotesCore` để giữ `WIP = 1`.
- **Kết luận:** Đạt toàn bộ mục tiêu và tiêu chí đạt của Bài 07.
