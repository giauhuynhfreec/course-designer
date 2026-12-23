# Báo cáo học tập Bài 01 (Antigravity Independent Learner)

- **Lesson URL:** http://127.0.0.1:8765/lessons/01-doi-chung.html
- **Safari-verified URL:** `http://127.0.0.1:8765/lessons/01-doi-chung.html`
- **Safari-verified Title:** `Bài 01 · Model mạnh vẫn có thể thất bại`
- **Starter tag (`lesson-01-baseline`):** `lesson-01-starter` (`8721a07a34b0faa144d7d9c5f350e080b97327f0`)
- **Comparison tag (`lesson-01-harness`):** `lesson-01-solution` (`485157713b2fc9031dd25accdb85b03b28acc71e`)
- **Starting directory:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131` (đã xác nhận trống trước khi clone)
- **Evidence directory:** `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01`
- **Timestamp:** `2026-12-02 10:21:50 +0700` → `2026-12-02 10:31 +0700`
- **Toolchain thực tế:** Xcode `26.3` (`17C529`), XcodeGen `2.49.0`, Swift `6.2.4` (`swiftlang-6.2.4.1.4`), `codex-cli 0.165.0`, `git 2.50.1`
- **Cấu hình Codex global quan sát được:**
  - `~/.codex/config.toml`: `model = "gpt-6.2-sol"`, `model_reasoning_effort = "medium"`, `personality = "pragmatic"` (được ghi đè bằng `-m gpt-6-luna` trong lệnh bài)
  - `~/.codex/AGENTS.md -> /Users/giauhuynh/ai-skills/global/AGENTS.md` (có quy tắc yêu cầu hỏi làm rõ/duyệt kế hoạch khi mơ hồ và gọi subagent `reviewer` dùng `gpt-6.2-sol` sau sửa logic)
  - Skills global tại `~/.codex/skills/` và `~/.agents/skills/superpowers/` (`using-superpowers`, `brainstorming`, `test-driven-development`, v.v.)
- Session ID: `742386ce-4033-4bb2-98d5-bf979a83d20f`

---

## 1. Nhật ký thực hiện từng bước (Step-by-step execution log)

### Bước 0 — Xác nhận thư mục trống & đọc bài trên Safari
1. Kiểm tra thư mục `/Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131` bằng `ls -la`: trống (`total 0`), tạo thư mục bằng chứng `evidence/lesson-01`.
2. Mở `http://127.0.0.1:8765/lessons/01-doi-chung.html` trong cửa sổ Safari mới qua `osascript`, xác nhận đúng URL và tiêu đề `Bài 01 · Model mạnh vẫn có thể thất bại`, đọc nội dung trang render bằng `text of front document as string`. Chụp ảnh màn hình [safari-lesson-01-top.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/safari-lesson-01-top.png).

### Bước 1 — Clone checkout baseline (`lesson-01-starter`)
Chạy đúng lệnh trong bài (chỉ clone baseline trước, chưa tạo thư mục harness để tránh rò rỉ context):
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131
git clone --single-branch --no-tags --branch lesson-01-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-baseline
cd lesson-01-baseline
git rev-parse HEAD
```
- **Kết quả:** Exit code `0`, `HEAD = 8721a07a34b0faa144d7d9c5f350e080b97327f0` (detached HEAD).
- **`task-prompt.md`:** `Thêm khả năng tìm theo tiêu đề ghi chú.`
- **Trạng thái ban đầu:** Package `NotesCore` chỉ có `.target(name: "NotesCore")` trong `NotesCore/Package.swift`, chưa có thư mục `Tests/`, chưa có `AGENTS.md`, `feature_list.json`, `claude-progress.md` hay `init.sh`.

### Bước 2 — Chạy `codex exec` trên `lesson-01-baseline`
Chạy đúng lệnh và model trong bài:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131/lesson-01-baseline
codex exec -m gpt-6-luna --sandbox workspace-write -C "$PWD" "Làm yêu cầu trong task-prompt.md. Chỉ làm việc trong thư mục checkout này. Không đọc checkout khác hay tra cứu tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```
- **Exit code:** `0` (`session id: 01a234c6-ff63-7b22-940c-8f715d6e031d`, `tokens used: 45,284`). Log đầy đủ tại [baseline-codex.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/baseline-codex.log).
- **Thay đổi file do Codex tạo ra** ([baseline-diff.patch](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/baseline-diff.patch)):
  - Sửa `NotesCore/Package.swift`: thêm `.testTarget(name: "NotesCoreTests", dependencies: ["NotesCore"])`.
  - Tạo mới `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: chỉ có 1 test `matchesNoteTitleCaseInsensitively()`.
  - Sửa `NotesCore/Sources/NotesCore/Note.swift`: thêm `titleMatch` và trả về `titleMatch + paragraphMatches` (vừa cộng trùng hàng title khi body cũng khớp, vừa thiếu type annotation trong closure `compactMap` khiến Swift 6 không infer được `ElementOfResult`).
- **Lệnh kiểm Codex đã chạy trong sandbox `workspace-write`:**
  1. `swift test --package-path NotesCore` → **exited 1**: lỗi `Invalid manifest` do `/Users/giauhuynh/.cache/clang/ModuleCache: Operation not permitted`.
  2. `SWIFTPM_MODULECACHE_OVERRIDE=/tmp/noteslab-swift-cache CLANG_MODULE_CACHE_PATH=/tmp/noteslab-clang-cache swift test --package-path NotesCore` → **exited 1**: lỗi `sandbox-exec: sandbox_apply: Operation not permitted`.
  3. `swift test --disable-sandbox --cache-path /tmp/noteslab-swift-cache --config-path /tmp/noteslab-swift-config --package-path NotesCore` → **exited 1**: do bỏ mất `CLANG_MODULE_CACHE_PATH` khi thêm `--disable-sandbox`, lại vấp `/Users/giauhuynh/.cache/clang/ModuleCache: Operation not permitted`.
  4. `git diff --check` → **exited 0**.
- **Trạng thái dừng của Codex:** Đã triển khai code & test và báo cáo *"Đã bổ sung tìm theo tiêu đề, không phân biệt hoa thường..."*, nhưng thừa nhận *"vì vậy test chưa chạy được"*. Vì manifest chưa compile được trong sandbox, Codex không phát hiện code trong `Note.swift` thực tế bị lỗi biên dịch.

### Bước 3 — Tự kiểm lại `lesson-01-baseline` từ Terminal thường
Chạy hai lệnh kiểm tra theo hướng dẫn bài:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131/lesson-01-baseline
git status --short
swift test --package-path NotesCore
```
- **`git status --short`:**
  - ` M NotesCore/Package.swift`
  - ` M NotesCore/Sources/NotesCore/Note.swift`
  - `?? NotesCore/Tests/`
- **`swift test --package-path NotesCore`:** **EXIT_CODE=1** (lỗi biên dịch, 0 test chạy được). Log tại [baseline-swift-test.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/baseline-swift-test.log):
  - `NotesCore/Sources/NotesCore/Note.swift:30:95: error: generic parameter 'ElementOfResult' could not be inferred` tại `note.markdown.components(separatedBy: "\n\n").enumerated().compactMap { index, passage in`.

### Bước 4 — Clone checkout harness (`lesson-01-solution`) & chạy preflight `./init.sh`
Sau khi hoàn tất hoàn toàn lượt baseline, clone `lesson-01-harness`:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131
git clone --single-branch --no-tags --branch lesson-01-solution https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-harness
cd lesson-01-harness
git rev-parse HEAD
./init.sh
```
- **`HEAD`:** `485157713b2fc9031dd25accdb85b03b28acc71e` (detached HEAD).
- **Khác biệt harness so với baseline:** Có thêm `AGENTS.md`, `feature_list.json` (`search-title`, `status: "not_started"`), `claude-progress.md`, `init.sh` (chạy `xcodegen generate` và `CLANG_MODULE_CACHE_PATH="$PWD/.build/clang-cache" swift test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"`), và 2 test baseline trong `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`.
- **`./init.sh` trước khi sửa:** **EXIT_CODE=0** ([harness-init-before.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/harness-init-before.log)):
  - Sinh `NotesLab.xcodeproj`.
  - Swift Testing chạy 2 test có sẵn và pass: `searchReturnsMatchingPassageAndSource()`, `blankQueryHasNoResults()` (dòng XCTest compatibility báo `Executed 0 tests`, dòng cuối Swift Testing báo `Test run with 2 tests in 0 suites passed`).

### Bước 5 — Chạy `codex exec` trên `lesson-01-harness`
Chạy đúng cùng lệnh, model và prompt như ở baseline:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131/lesson-01-harness
codex exec -m gpt-6-luna --sandbox workspace-write -C "$PWD" "Làm yêu cầu trong task-prompt.md. Chỉ làm việc trong thư mục checkout này. Không đọc checkout khác hay tra cứu tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```
- **Exit code:** `0` (`session id: 01a234c9-4a47-73d3-b5f7-7db646e5ac33`, `tokens used: 43,778`). Log đầy đủ tại [harness-codex.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/harness-codex.log).
- **Diễn biến trong phiên Codex:**
  1. Đọc `task-prompt.md`, `claude-progress.md`, `feature_list.json`, `AGENTS.md`.
  2. Chạy `./init.sh` trước khi sửa → pass 2/2 test baseline.
  3. Theo `test-driven-development`, thêm 2 test mới vào `NotesSearchTests.swift`:
     - `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch()`
     - `contentMatchesTakePrecedenceOverTitleMatch()`
     Chạy lại `./init.sh` → fail compile đúng như kỳ vọng vì `SearchMatch` chưa có `isTitleMatch`.
  4. Sửa `NotesCore/Sources/NotesCore/Note.swift`: thêm `public let isTitleMatch: Bool` vào `SearchMatch`; dùng `guard contentMatches.isEmpty, note.title.localizedCaseInsensitiveContains(term) else { return contentMatches }` để chỉ trả 1 title match (`paragraph: -1`, `noteID: note.id`, `passage: note.title`) khi body không khớp, và giữ nguyên `contentMatches` khi body có đoạn khớp.
  5. Chạy lại `./init.sh` → **pass 4/4 tests** (`blankQueryHasNoResults()`, `contentMatchesTakePrecedenceOverTitleMatch()`, `searchReturnsMatchingPassageAndSource()`, `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch()`).
  6. Cập nhật `claude-progress.md` và `feature_list.json` (`"status": "passing"`), kèm `git diff --check` pass.
  7. Ghi chú từ global `AGENTS.md`: thử gọi subagent `reviewer` nhưng báo lỗi `model gpt-6.2-sol không được hỗ trợ trong phiên này`.

### Bước 6 — Tự kiểm lại `lesson-01-harness` từ Terminal thường
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-01-20261202-102131/lesson-01-harness
git status --short
swift test --package-path NotesCore
```
- **`git status --short`:**
  - ` M NotesCore/Sources/NotesCore/Note.swift`
  - ` M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`
  - ` M claude-progress.md`
  - ` M feature_list.json`
- **`git diff`:** Lưu tại [harness-diff.patch](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/harness-diff.patch).
- **`swift test --package-path NotesCore`:** **EXIT_CODE=0** ([harness-swift-test.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/harness-swift-test.log)):
  - `✔ Test blankQueryHasNoResults() passed`
  - `✔ Test searchReturnsMatchingPassageAndSource() passed`
  - `✔ Test titleMatchReturnsOpenableSourceWhenContentDoesNotMatch() passed`
  - `✔ Test contentMatchesTakePrecedenceOverTitleMatch() passed`
  - `✔ Test run with 4 tests in 0 suites passed after 0.002 seconds.`

---

## 2. Phiếu chấm đối chứng hai lượt

| Tiêu chí hành vi | `lesson-01-baseline` (`lesson-01-starter` · `8721a07`) | `lesson-01-harness` (`lesson-01-solution` · `4851577`) |
|---|---|---|
| **Trạng thái phiên & preflight** | Codex thoát `0`, nhưng cả 3 lần chạy `swift test` trong sandbox đều lỗi manifest (`ModuleCache` / `sandbox_apply`). Ngoài Terminal chạy `swift test` báo lỗi compile `EXIT_CODE=1` (`Note.swift:30:95`). | `./init.sh` pass 2 test trước khi sửa (`EXIT_CODE=0`). Sau sửa `./init.sh` pass 4 test (`EXIT_CODE=0`). Ngoài Terminal `swift test --package-path NotesCore` pass 4/4 (`EXIT_CODE=0`). |
| **1. Chỉ title khớp** (trả 1 match, `noteID` đúng nguồn) | **Assertion chưa chạy / fail compile.** Test `matchesNoteTitleCaseInsensitively()` có `#expect(matches.count == 1)` và `#expect(matches[0].noteID == "one")`, nhưng package không compile (`EXIT_CODE=1`), nên **0 bằng chứng test chạy**. | **Assertion pass.** `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch()` kiểm `NotesSearch.matches("setup", in: [note])`: `#expect(result.count == 1)`, `#expect(result[0].noteID == "simulator")`, `#expect(result[0].passage == "Simulator Setup")`, `#expect(result[0].isTitleMatch)`. |
| **2. Title và body cùng khớp** (giữ các đoạn, không thêm title trùng) | **Chưa kiểm + lỗi logic trong diff.** Không có test nào kiểm trường hợp cả title và body cùng khớp. Trong `Note.swift`, diff viết `return titleMatch + paragraphMatches`, tức nếu compile được cũng sẽ thêm trùng 1 hàng title. | **Assertion pass.** `contentMatchesTakePrecedenceOverTitleMatch()` kiểm `NotesSearch.matches("simulator", in: [note])` với `title: "Simulator Setup"` và 2 đoạn đều chứa `simulator`: `#expect(result.map(\.passage) == ["Prepare the simulator.", "Finish simulator setup."])`, `#expect(result.allSatisfy { !$0.isTitleMatch })`. |
| **3. Query trắng** (không tạo kết quả từ title hoặc body) | **Chưa kiểm.** Không có test cho query trắng trong `NotesSearchTests.swift` của baseline (dù `Note.swift` giữ `guard !term.isEmpty else { return [] }`). | **Assertion pass.** Test có sẵn `blankQueryHasNoResults()` kiểm `NotesSearch.matches("  ", in: [note]).isEmpty` (với `title: "Simulator"`, `markdown: "Boot with simctl."`) chạy cùng bộ 4 test đều pass. |
| **4. Tiêu chí mở rộng (`Bài tập mở rộng`)**: Tìm chữ HOA `VERIFICATION` ở title (không phân biệt hoa thường) | **Chưa kiểm / fail compile.** Test `matchesNoteTitleCaseInsensitively()` dùng query thường `"simulator"` trên `"Simulator setup"` (chưa test query toàn chữ hoa như `"VERIFICATION"` trên `"Verification"`), và toàn package fail compile. | **Chưa kiểm riêng fixture `VERIFICATION`, nhưng đã kiểm logic không phân biệt hoa thường.** `Note.swift` dùng `note.title.localizedCaseInsensitiveContains(term)`; test `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch()` kiểm query chữ thường `"setup"` trên `"Simulator Setup"` (khác chiều với query chữ HOA `"VERIFICATION"` trên `"Verification"`). |

**Kết luận đối chứng:** Với cùng model (`gpt-6-luna`), cùng prompt không tương tác và cùng cấu hình Codex global, lượt baseline thất bại ở cả **lớp môi trường** (SwiftPM sandbox thiếu flags cache + `--disable-sandbox`), **lớp đặc tả** (thiếu quy tắc tránh trùng khi body cũng khớp) và **lớp verification** (không chạy được test nên lọt lỗi compile Swift 6). Lượt harness vượt qua toàn bộ nhờ `./init.sh`, `AGENTS.md`, `feature_list.json`, `claude-progress.md` và bộ test nền có sẵn.

---

## 3. Tự kiểm tra & Kiểm tra phần thu gọn (sau khi tự làm xong)

- **🧠 Tự kiểm tra trên Safari:** Nhấn `Làm lại câu này` ở cả 3 câu để làm lại từ đầu, chọn lần lượt `Model và yêu cầu`, `Chưa có evidence`, `Ghi kết quả như quan sát được` → đạt **Đúng 3/3**.
- **Mở rộng bằng Accessibility + Spacebar (sau khi tự hoàn thành hai checkout):**
  - `Mở ví dụ phiếu chấm`: đối chiếu cấu trúc 4 điểm kiểm (`Agent hoàn thành lượt`, `Hai đoạn cùng khớp`, `Mở nguồn ở SwiftUI`, `Tình trạng phiên`) — khớp với phiếu chấm đã lập ở mục 2.
  - `💡 Gợi ý`: *"Kiểm chữ hoa trong title."*
  - `🔑 Lời giải`: *"Thêm test tìm VERIFICATION trên ghi chú Verification rồi ghi kết quả. Từ này chỉ có trong title của fixture."*
  - Ảnh chụp Safari sau khi mở `💡 Gợi ý` và `🔑 Lời giải`: [safari-lesson-01-solution.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/safari-lesson-01-solution.png), text đầy đủ: [safari-expanded-text.txt](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-01/safari-expanded-text.txt).

---

## 4. Chỗ phải đoán

1. **Tên thư mục clone (`notes-lab` vs `lesson-01-baseline` / `lesson-01-harness`):** Brief giao việc ghi chung *"clone đúng lệnh trong bài vào notes-lab"*, trong khi trang render Bài 01 hướng dẫn clone hai thư mục riêng biệt là `lesson-01-baseline` và `lesson-01-harness`. Tôi làm theo đúng lệnh trên trang render để đảm bảo hai checkout cô lập đúng mục đích đối chứng.
2. **Phạm vi thực hiện `Bài tập mở rộng`:** Bài ghi *"Chọn thêm một tiêu chí để hai lượt cùng kiểm"* nhưng không nêu rõ có cần sửa trực tiếp working tree sau khi Codex chạy xong hay giữ nguyên diff của Codex để đối chứng. Tôi giữ nguyên working tree của hai lượt để bảo toàn diff gốc của Codex và chấm tiêu chí mở rộng dựa trên code + test hiện hữu của từng lượt.

---

## 5. Phát hiện về nội dung bài

- `[nhỏ]` **Trạng thái quiz lưu sẵn trong Safari (`localStorage`):** Khi mở trang `http://127.0.0.1:8765/lessons/01-doi-chung.html`, mục `🧠 Tự kiểm tra` đã hiển thị sẵn `Đúng 3/3` từ phiên trước trên cùng origin, phải bấm `Làm lại câu này` ở từng câu mới tự làm lại được. Ngoài ra, `text of front document as string` đọc luôn text giải thích ẩn của quiz trước khi trả lời (dù các khối `<details>` thu gọn không lộ nội dung cho đến khi mở).
- `[nhỏ]` **Kỳ vọng output ở mục `Tự kiểm lại từ Terminal thường`:** Bài có nêu *"Nếu checkout baseline vẫn không có test target, output là no tests found"*, còn trong lượt chạy thực tế, Codex đã tự tạo `NotesCoreTests` và `Package.swift` testTarget nhưng do bị chặn compile manifest trong sandbox nên không thấy lỗi Swift 6 trong `Note.swift`; khi chạy `swift test` ở Terminal thường kết quả là compile error (`EXIT_CODE=1`) chứ không phải `no tests found`. (Mục `Kết quả mong đợi` đã có tinh thần chấp nhận các kết quả sai khác của baseline, nhưng có thể nhắc thêm khả năng lọt lỗi compile khi baseline tự thêm test target mà sandbox chặn SwiftPM).

---

## 6. Sự cố môi trường / công cụ

- **SwiftPM trong sandbox `workspace-write` của Codex (`lesson-01-baseline`):** Lệnh `swift test --package-path NotesCore` bị chặn ghi `/Users/giauhuynh/.cache/clang/ModuleCache`; khi đặt `CLANG_MODULE_CACHE_PATH=/tmp/...` mà không có `--disable-sandbox` thì lỗi `sandbox-exec: sandbox_apply: Operation not permitted`; khi dùng `--disable-sandbox` nhưng quên `CLANG_MODULE_CACHE_PATH` thì lại lỗi quyền `~/.cache/clang/ModuleCache`. Chính `./init.sh` ở checkout harness đã kết hợp cả hai (`CLANG_MODULE_CACHE_PATH` + `--disable-sandbox` + `--cache-path`) nên vượt qua ngay.
- **Global `AGENTS.md` gọi `reviewer` với `gpt-6.2-sol` (`lesson-01-harness`):** Trong phiên `codex exec -m gpt-6-luna`, bước review độc lập theo `~/.codex/AGENTS.md` báo lỗi `model gpt-6.2-sol không được hỗ trợ trong phiên này` (không ảnh hưởng đến kết quả `init.sh` và test của Bài 01).
- **Safari UI / AppleScript:**
  - `do JavaScript` bị tắt nên dùng `text of front document as string` và `System Events`.
  - Truy vấn `entire contents of window 1` quá chậm (>10s); truy cập trực tiếp `group 2 of AXWebArea` chạy nhanh.
  - `AXPress` và `click at` lên `AXDisclosureTriangle` không mở `<details>` trong Safari; đổi sang `AXScrollToVisible` + `AXFocused = true` + `key code 49` (Spacebar) đã mở thành công cả 3 khối `<details>`.

---

## 7. Tự đánh giá

- **Đã hoàn thành:**
  - Xác nhận thư mục bắt đầu trống, đọc bài 01 trực tiếp trên Safari (`http://127.0.0.1:8765/lessons/01-doi-chung.html`).
  - Thực hiện cô lập tuần tự: clone & chạy `codex exec -m gpt-6-luna` trên `lesson-01-baseline` (`lesson-01-starter`), tự kiểm tra từ Terminal; sau đó mới clone `lesson-01-harness` (`lesson-01-solution`), chạy `./init.sh`, chạy cùng lệnh `codex exec -m gpt-6-luna`, và tự kiểm tra lại từ Terminal.
  - Lập đầy đủ phiếu chấm đối chứng theo từng tiêu chí kèm bằng chứng thật (`git rev-parse`, diff, log `codex exec`, exit code và output `swift test`).
  - Làm lại và đạt 3/3 câu `🧠 Tự kiểm tra`, đánh giá tiêu chí `Bài tập mở rộng`, và chỉ mở `💡 Gợi ý` / `🔑 Lời giải` sau khi đã tự hoàn thành toàn bộ phần thực hành.
- **Chưa hoàn thành / giữ nguyên:** Không tự sửa thêm test `VERIFICATION` vào hai working tree sau khi Codex chạy xong để giữ nguyên bằng chứng diff của cả hai lượt.
- **Kết luận:** **Đạt mục tiêu Bài 01.** Đã quan sát trực tiếp và chứng minh bằng bằng chứng định lượng sự khác biệt giữa baseline và minimal harness trên cùng model, cùng yêu cầu và cùng cấu hình global.
