# Báo cáo tự học Bài 08 · Feature list là dữ liệu điều khiển

- **Lesson URL:** `http://127.0.0.1:8765/lessons/08-feature-list.html`
- **Safari-verified URL & Title:** `http://127.0.0.1:8765/lessons/08-feature-list.html` — `Bài 08 · Feature list là dữ liệu điều khiển`
- **Starter / Comparison Tags & Commits:**
  - `lesson-08-starter`: `eabff62e5d4e96f2992c7136e2fc33e9e0a2c72e` (`eabff62`)
  - `lesson-08-solution` (chỉ fetch & đối chiếu sau khi tự làm xong): `6b50bd1621a9d38739bc3bbab4fab1f194fd14ac`
  - `git rev-parse HEAD` tại `notes-lab`: `eabff62e5d4e96f2992c7136e2fc33e9e0a2c72e`
- **Starting Directory:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-08-20261202-113732` (đã kiểm tra trống bằng `ls -la`, `total 0` trước khi clone)
- **Timestamp:** `2026-12-02T11:37:48+07:00` – `2026-12-02T11:44:00+07:00`
- Session ID: `ed1e9474-32fc-4732-be97-7387338bb4fa`

---

## Nhật ký thực hiện từng bước

### 0. Chuẩn bị & đọc bài trên Safari
- Kiểm tra thư mục bắt đầu trống:
  - Lệnh: `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-08-20261202-113732` → exit `0`, `total 0`.
- Kiểm tra công cụ trên máy:
  - `swift --version`: Apple Swift version `6.2.4` (`arm64-apple-macosx26.0`)
  - `xcodebuild -version`: `Xcode 26.3` (`Build version 17C529`)
  - `xcodegen --version`: `Version: 2.49.0`
  - `jq --version`: `jq-1.7.1-apple`
  - `rg --version`: `ripgrep 15.2.0`
- Mở URL bài 08 trong cửa sổ Safari mới bằng AppleScript (`osascript`), xác nhận `URL` và `Title`, đọc toàn bộ nội dung render qua `text of front document as string`. Không mở `💡 Gợi ý` hay `🔑 Lời giải mẫu` ở bước này.

### 1. Đo mâu thuẫn trên starter
- Lệnh chạy:
  ```bash
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-08-20261202-113732
  git clone --single-branch --no-tags --branch lesson-08-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git status --short
  git rev-parse --short HEAD
  ./init.sh
  jq '.features[] | select(.id == "title-search")' feature_list.json
  jq -er -f scripts/check-feature-list.jq feature_list.json
  printf 'gate_exit=%s\n' "$?"
  ```
- Kết quả thực tế:
  - `git rev-parse --short HEAD`: `eabff62` (`eabff62e5d4e96f2992c7136e2fc33e9e0a2c72e`).
  - `./init.sh`: exit `0`, sinh `NotesLab.xcodeproj`, build & chạy package `NotesCore` pass 4/4 tests (`blankQueryHasNoResults()`, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()`, `titleOnlyMatchReturnsTitleAndSource()`, `searchReturnsMatchingPassageAndSource()`), kết thúc với `[preflight] READY: package baseline đã kiểm`.
  - Bản ghi `title-search` trên starter có `"status": "passing"`, `"verification": []`, `"evidence": []`.
  - Gate trước sửa: `gate_exit=5`, diagnostic: `jq: error (at feature_list.json:69): title-search: thiếu verification`.

### 2. Làm rõ lời hứa của record trước khi chạy test
- Đọc `feature_list.json`, `scripts/check-feature-list.jq`, `claude-progress.md`, `session-handoff.md` và `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` trong `notes-lab`.
- Chỉnh riêng row `title-search` trong `feature_list.json`:
  - Đặt `"status": "in_progress"` để thu hồi nhãn `passing` chưa có căn cứ.
  - Điền `"verification"` gồm lệnh SwiftPM lọc đúng 2 test (`swift test --package-path NotesCore --filter 'titleOnlyMatchReturnsTitleAndSource|titleAndBodyMatchKeepsOnlyMatchingBodyPassages'`) và tiêu chí quan sát (`Test run with 2 tests in 0 suites passed`: query title-only trả passage tiêu đề và đúng `noteID`; query khớp cả title lẫn body vẫn trả đoạn body và `paragraph` index cũ).
  - Giữ `"evidence": []`, giữ nguyên các row khác.
- Kiểm tra gate tại trạng thái `in_progress`:
  - Lệnh: `jq -er -f scripts/check-feature-list.jq feature_list.json`
  - Kết quả: `FEATURE LIST OK`, `in_progress_gate_exit=0`.

### 3. Chạy đúng hai ca và giữ output thật
- Lệnh chạy:
  ```bash
  swift test --package-path NotesCore --filter 'titleOnlyMatchReturnsTitleAndSource|titleAndBodyMatchKeepsOnlyMatchingBodyPassages' > ../title-verification.log 2>&1
  printf 'test_exit=%s\n' "$?"
  rg 'titleOnlyMatch|titleAndBodyMatch|Test run with' ../title-verification.log
  ```
- Kết quả thực tế:
  - `test_exit=0`
  - Log lọc từ `../title-verification.log` (đã lưu bản sao tại `evidence/lesson-08/title-verification.log`):
    - `✔ Test titleOnlyMatchReturnsTitleAndSource() passed after 0.002 seconds.`
    - `✔ Test titleAndBodyMatchKeepsOnlyMatchingBodyPassages() passed after 0.002 seconds.`
    - `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`
- Cập nhật bản ghi & bàn giao:
  - `feature_list.json`: giữ nguyên `verification`, điền 1 dòng `evidence` gắn commit `eabff62` (`lesson-08-starter`), `exit 0`, đúng 2 tên test pass và phạm vi SwiftPM package `NotesCore` trên macOS (chưa kiểm app/UI), sau đó đặt `"status": "passing"`.
  - `claude-progress.md`: ghi lại quá trình audit `title-search`, kết quả pass 2/2 test ở `eabff62`, và phạm vi chưa kiểm (app/UI/Simulator và hai mục `highlight-matches`, `empty-search-message`).
  - `session-handoff.md`: trỏ tới `verification` và `evidence` của `title-search` trong `feature_list.json`, ghi rõ lượt này dừng ngay sau audit `title-search` và bước tiếp theo theo priority là `highlight-matches`.

### 4. Đo lại cùng gate và thử bỏ evidence qua stdin
- Lệnh chạy:
  ```bash
  jq -er -f scripts/check-feature-list.jq feature_list.json
  printf 'gate_exit=%s\n' "$?"
  jq '(.features[] | select(.id == "title-search").evidence) = []' feature_list.json | jq -er -f scripts/check-feature-list.jq
  printf 'negative_exit=%s\n' "$?"
  jq '.features[] | select(.id == "title-search")' feature_list.json
  ```
- Kết quả thực tế:
  - Gate sau sửa: `FEATURE LIST OK`, `gate_exit=0`.
  - Gate với `evidence` bị bỏ qua stdin: `negative_exit=5`, diagnostic `jq: error (at <stdin>:72): title-search: passing thiếu evidence`.
  - Lệnh cuối xác nhận `feature_list.json` trên đĩa vẫn giữ nguyên `evidence`.

### 5. Đối chiếu và bàn giao
- Lệnh chạy:
  ```bash
  git diff --check
  git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml
  printf 'protected_diff_exit=%s\n' "$?"
  git status --short
  ```
- Kết quả thực tế:
  - `git diff --check`: exit `0`.
  - `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml`: exit `0` (diff rỗng).
  - `git status --short`: chỉ có `M claude-progress.md`, `M feature_list.json`, `M session-handoff.md`.
  - Diff `feature_list.json` kiểm tra trực tiếp: chỉ thay 3 trường trong `title-search`, các row `open-source`, `highlight-matches`, `empty-search-message` nguyên vẹn.

#### Bảng tổng hợp quan sát theo yêu cầu bài
| Quan sát | Exit | Bằng chứng đã ghi nhận |
| --- | --- | --- |
| Gate trước sửa | `5` | `jq: error (at feature_list.json:69): title-search: thiếu verification` (row `title-search` tự nhận `passing` với `verification: []`, `evidence: []`). |
| Verification theo hành vi | `0` | SwiftPM package `NotesCore` trên macOS: `titleOnlyMatchReturnsTitleAndSource()` passed, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()` passed; `Test run with 2 tests in 0 suites passed after 0.002 seconds.` |
| Gate sau sửa | `0` | `FEATURE LIST OK` trên `feature_list.json` hoàn chỉnh. |
| Gate với evidence bị bỏ qua stdin | `5` | `jq: error (at <stdin>:72): title-search: passing thiếu evidence`; file thật trên đĩa vẫn còn nguyên `evidence`. |

### 6. Tự kiểm tra & Bài tập mở rộng (trước khi mở lời giải mẫu)
- **Quiz trên Safari (5 câu — 🧠 Tự kiểm tra & 🔁 Ôn lại):** Click trực tiếp qua `System Events` (Accessibility), đạt **Đúng 5/5**:
  1. Row passing có lệnh nhưng evidence trống → *Chạy đúng phép kiểm rồi ghi kết quả ở checkout đang xét* (Đúng)
  2. Không thể chạy XCUITest vì thiếu runtime → *Blocked kèm runtime cần để tiếp tục* (Đúng)
  3. Gate trả FEATURE LIST OK. Điều gì còn phải kiểm? → *Đọc execution evidence để xác nhận test chạy đúng hành vi* (Đúng)
  4. Bài 07 giới hạn bao nhiêu feature đang làm trong một phiên? → *Tối đa một* (Đúng)
  5. Bài 05 ghi evidence ở đâu để phiên sau có thể đọc? → *Bản ghi bàn giao và progress gắn revision* (Đúng)
- **Bài tập mở rộng (tự làm độc lập):** Viết mẫu record `highlight-matches` (`NotesLabUITests`) cho 3 trạng thái `not_started`, `blocked` (thiếu iOS 26.4 Simulator runtime, giữ `verification` và ghi điều kiện gỡ chặn), và `passing` (gắn commit, destination `iPhone 17 Pro Max / iOS 26.4`, exit 0, `TEST SUCCEEDED`, tên test và result bundle), lưu tại `evidence/lesson-08/extension-exercise-own-attempt.md`.
- **Mở `💡 Gợi ý`, `🔑 Lời giải mẫu` và đối chiếu tag `lesson-08-solution` (sau khi hoàn thành độc lập):**
  - Mở cả 2 mục `<details>` trên Safari (lưu ảnh chụp màn hình tại `evidence/lesson-08/safari-lesson-08-expanded.png`).
  - Fetch tag `lesson-08-solution` (`6b50bd1621a9d38739bc3bbab4fab1f194fd14ac`) để đối chiếu `feature_list.json`, `claude-progress.md`, `session-handoff.md`: cấu trúc, bộ lọc SwiftPM, thông tin revision/phạm vi và bàn giao của bài tự làm khớp với lời giải mẫu.

### Artifacts đã lưu trong `evidence/lesson-08/`
- `title-verification.log` — Log chạy `swift test` thật của 2 test lọc.
- `feature_list.json` — Bản sao `feature_list.json` sau khi hoàn tất audit.
- `git-diff.patch` — Toàn bộ `git diff` trong `notes-lab`.
- `extension-exercise-own-attempt.md` — Bài tập mở rộng tự làm trước khi mở lời giải mẫu.
- `safari-lesson-08.png` — Ảnh chụp Safari xác nhận quiz đúng 5/5.
- `safari-lesson-08-expanded.png` — Ảnh chụp Safari sau khi mở `💡 Gợi ý` và `🔑 Lời giải mẫu`.

---

## Chỗ phải đoán

1. **Câu văn cụ thể cho phần tử thứ 2 của `verification` và dòng `evidence`:** Bài học hướng dẫn rõ nội dung cần có (lệnh SwiftPM lọc 2 test, hai hành vi cần thấy, HEAD, exit code, hai tên test và phạm vi package) nhưng không ép một chuỗi cố định từng chữ, nên tôi tự viết câu diễn đạt rõ ràng trong `feature_list.json`.
2. **Mức chi tiết của `claude-progress.md` và `session-handoff.md`:** Bài yêu cầu ghi kết quả audit, phạm vi chưa kiểm, trỏ tới `verification`/`evidence` của `title-search` và ghi rõ dừng sau audit; tôi tự tổ chức bố cục gạch đầu dòng phù hợp với file starter sẵn có.
3. **Nơi lưu điều kiện gỡ chặn trong bài tập mở rộng (`blocked`):** `feature_list.json` có trường `notes` nên tôi ghi điều kiện gỡ chặn (runtime cần cài) vào `notes` và giữ `evidence: []` cho trạng thái `blocked` để phù hợp schema hiện tại của `scripts/check-feature-list.jq`.

---

## Phát hiện về nội dung bài

- Không có lỗi `chặn` hay `gây hiểu nhầm`. Toàn bộ lệnh git, `./init.sh`, `jq -er -f scripts/check-feature-list.jq`, `swift test --filter`, phép thử âm qua stdin và đối chiếu `git diff` đều chạy khớp 100% với mô tả trong bài (kể cả mã exit `5` của `jq`).
- **`nhỏ`:** Trong mục `🏋️ Bài tập mở rộng`, đề yêu cầu viết `verification` và `evidence` mẫu cho ba tình huống (trong đó có `chưa bắt đầu` và `thiếu runtime`), nhưng chưa nhắc lại ngắn gọn rằng khi `not_started` hoặc `blocked` thì `evidence` để rỗng `[]` và thông tin runtime thiếu đặt ở `notes`/blocker (dù phần lý thuyết phía trên và `🔑 Lời giải mẫu` đã thể hiện ý này).

---

## Sự cố môi trường / công cụ

1. **Safari `text of front document as string` và `<details>/<summary>` qua Accessibility:**
   - Khi chưa mở `<details>`, `text of front document as string` không chứa nội dung bên trong `💡 Gợi ý` / `🔑 Lời giải mẫu`.
   - Trong Safari WebKit, phần tử `AXDisclosureTriangle` của `<details>/<summary>` chỉ công bố hai action `AXShowMenu` và `AXScrollToVisible` (không có `AXPress`), và lệnh `click` / `click at` của `System Events` không bật mở `<details>`. Cách khắc phục ổn định là đặt focus (`set focused of el to true`) rồi gửi phím Space (`key code 49`).
2. **Độ trễ khi duyệt `entire contents` của Safari WebArea:**
   - Truy vấn `entire contents of webArea` qua `System Events` mất ~20–25 giây mỗi lần; sau khi xác định vị trí nhóm (`group 36`, `group 37`), truy cập trực tiếp theo đường dẫn UI element chạy trong < 1 giây.
3. **Công cụ CLI:** `swift`, `xcodegen`, `jq`, `rg`, `git` hoạt động bình thường, không phát sinh lỗi môi trường hay Xcode/Simulator.

---

## Tự đánh giá

- **Đã hoàn thành:** 100% các bước thực hành trong bài (đo mâu thuẫn starter, thu hồi `passing` về `in_progress` kèm `verification`, chạy 2 test lọc của `NotesCore` và lưu log thật, cập nhật `evidence` + `passing` + `claude-progress.md` + `session-handoff.md`, kiểm gate pass và negative stdin fail, kiểm `git diff` sạch cho source/test/UI/project), hoàn thành quiz 5/5 trên Safari, tự làm bài tập mở rộng rồi mới mở `💡 Gợi ý` / `🔑 Lời giải mẫu` và đối chiếu tag `lesson-08-solution`.
- **Chưa hoàn thành:** Không có bước nào bị bỏ sót.
- **Kết luận:** Đạt trọn vẹn mục tiêu Bài 08 — hiểu và thực hành cơ chế tách biệt **structure/state gate** (`check-feature-list.jq`) với **behavior verification** (`swift test` kèm log gắn revision), đảm bảo `passing` chỉ có giá trị vận hành khi đi kèm `verification` rõ ràng và `evidence` thực chứng.
