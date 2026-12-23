# Báo cáo học tập Bài 12 · Bàn giao sạch và capstone

## Metadata
- **Lesson URL**: `http://127.0.0.1:8765/lessons/12-ban-giao-sach.html`
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/12-ban-giao-sach.html`
- **Safari-verified Title**: `Bài 12 · Bàn giao sạch và capstone`
- **Repo thực hành**: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- **Starter tag & commit**: `lesson-12-starter` (`4925a0526a8f37f4cfe07b6401283bd19a2ba274`)
- **Local checkpoint branch & commit**: `capstone-handoff` (`291cf4b3ebe2af36da5ad37898b9a4aa6c379770`)
- **Simulator sử dụng xuyên suốt**: `iPhone 17 Pro Max` / `iOS 26.4` (`F945DC36-159E-457A-8E93-DC0D4C826563`)
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-12-20261202-120747`
- **Timestamp**: `2026-12-02 12:08:01 +07:00` → `2026-12-02 12:22:08 +07:00`
- **Evidence dir**: [evidence/lesson-12](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12)
- Session ID: `b58515bb-658a-41d9-8885-18a38edef79a`

---

## Nhật ký thực hiện từng bước

### 0. Kiểm tra môi trường bắt đầu và mở bài học trong Safari
- Kiểm tra thư mục bắt đầu `/Users/giauhuynh/HarnessLab-ios/agy-lesson-12-20261202-120747`: trống (`total 0`, exit 0).
- Mở `http://127.0.0.1:8765/lessons/12-ban-giao-sach.html` trong cửa sổ Safari mới bằng AppleScript (`osascript`), xác nhận đúng URL và tiêu đề `Bài 12 · Bàn giao sạch và capstone` (`LENGTH: 17339`).
- Lưu toàn bộ text render từ Safari vào [safari-rendered-text.txt](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/safari-rendered-text.txt).

### 1. Đo đường chạy trước khi thay harness
- Lệnh clone và kiểm tra ban đầu:
  ```bash
  git clone --single-branch --no-tags --branch lesson-12-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git status --short
  git rev-parse HEAD > ../starter.sha
  cat AGENTS.md claude-progress.md verify.sh
  git ls-files debug-session.log session-handoff.md
  xcrun simctl list devices available
  ```
  - Exit code: `0`.
  - `starter.sha`: `4925a0526a8f37f4cfe07b6401283bd19a2ba274`.
  - `git ls-files debug-session.log session-handoff.md`: trả về `debug-session.log` (đang được Git theo dõi), chưa có `session-handoff.md`.
  - `verify.sh` starter chỉ chạy `./init.sh` và `xcodebuild ... build` với tên device cứng `'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4'`.
  - Simulator khả dụng: chọn `iPhone 17 Pro Max (F945DC36-159E-457A-8E93-DC0D4C826563)` dưới `-- iOS 26.4 --`.
- Chạy preflight và Simulator build baseline:
  ```bash
  SIM_ID='F945DC36-159E-457A-8E93-DC0D4C826563'
  ./init.sh
  xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
    -destination "platform=iOS Simulator,id=$SIM_ID" \
    -destination-timeout 20 -derivedDataPath .build-ios build > ../build-before.log 2>&1
  printf 'build_exit=%s\n' "$?"
  rg 'BUILD SUCCEEDED|BUILD FAILED|error:' ../build-before.log
  ```
  - `./init.sh`: `[preflight] READY: package baseline đã kiểm`, 5/5 Swift Testing tests pass (`blankQueryHasNoResults()`, `fixtureParserPreservesTailParagraph()`, `searchReturnsMatchingPassageAndSource()`, `titleOnlyMatchReturnsTitleAndSource()`, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages()`).
  - `xcodebuild build`: `build_exit=0`, khớp dòng `559:** BUILD SUCCEEDED **`. Log lưu tại [build-before.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/build-before.log).
  - Chấm phiếu trước khi đổi harness: **2/5** (Build đạt `BUILD SUCCEEDED`, Startup đạt `READY` ở starter; Tests chưa đạt vì chưa chạy 2 XCUITest; Tiến độ chưa đạt vì thiếu record & handoff; Artifact chưa đạt vì `debug-session.log` còn tracked trong repo).

### 2. Hoàn thiện đường verify
- Tạo `.swiftlint.yml` ở root `notes-lab` với `included` (`NotesCore/Sources`, `NotesCore/Tests`, `NotesLab`, `NotesLabUITests`) và `only_rules` (`force_cast`, `force_try`, `trailing_whitespace`).
- Cập nhật `verify.sh` (giữ quyền `-rwxr-xr-x`) để nhận `<Simulator UUID>`, tạo thư mục bundle riêng dưới `/tmp/noteslab-verify.XXXXXX`, chạy lần lượt `./init.sh`, `swiftlint lint --strict --config .swiftlint.yml`, và `xcodebuild ... -parallel-testing-enabled NO -resultBundlePath "$result_dir/NotesLab.xcresult" test`.
- Chạy verify với `SIM_ID='F945DC36-159E-457A-8E93-DC0D4C826563'`:
  ```bash
  ./verify.sh "$SIM_ID" > ../verify-after.log 2>&1
  printf 'verify_exit=%s\n' "$?"
  rg 'Result bundle|Test run with|Done linting|TEST SUCCEEDED|verify.*READY' ../verify-after.log
  ```
  - `verify_exit=0` (log lưu tại [verify-after.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/verify-after.log)).
  - Các dòng xác nhận:
    - `1:[verify] Result bundle: /tmp/noteslab-verify.cnxYzb/NotesLab.xcresult`
    - `29:✔ Test run with 5 tests in 0 suites passed after 0.003 seconds.`
    - `39:Done linting! Found 0 violations, 0 serious in 6 files.`
    - `633:** TEST SUCCEEDED **`
    - `636:[verify] READY: package, lint và XCUITest đã kiểm`
- Đọc summary và danh sách test case từ `.xcresult`:
  ```bash
  bundle="$(sed -n 's/^\[verify\] Result bundle: //p' ../verify-after.log)"
  xcrun xcresulttool get test-results summary --path "$bundle" | jq '{result, totalTestCount, passedTests, failedTests}'
  xcrun xcresulttool get test-results tests --path "$bundle" | jq '.. | objects | select(.nodeType? == "Test Case") | {name, result, duration}'
  ```
  - Summary: `{"result": "Passed", "totalTestCount": 2, "passedTests": 2, "failedTests": 0}`.
  - Test cases: `testSearchFindsImportedTail()` (`Passed`, `10s`) và `testSearchOpensMatchingNote()` (`Passed`, `12s`).

### 3. Ghi bản bàn giao và dọn scratch log
- Cập nhật các file harness trong `notes-lab`:
  - `AGENTS.md`: bổ sung `./init.sh`, `./verify.sh <Simulator UUID>` (kèm ví dụ `F945DC36-159E-457A-8E93-DC0D4C826563`), `jq -er -f scripts/check-feature-list.jq feature_list.json` và link tương đối tới `docs/clean-state-checklist.md`, `docs/quality-document.md`, `session-handoff.md`, `claude-progress.md`, `feature_list.json`, `docs/build.md`, `ARCHITECTURE.md`.
  - `docs/build.md` & `ARCHITECTURE.md`: cập nhật lệnh cũ trỏ tới `./verify.sh <Simulator UUID>` gồm preflight, SwiftLint và XCUITest.
  - `claude-progress.md`: ghi rõ starter HEAD (`4925a0526a8f37f4cfe07b6401283bd19a2ba274`), diff chỉ đổi harness, destination `F945DC36-159E-457A-8E93-DC0D4C826563`, lệnh và kết quả vừa đo, giữ nguyên backlog.
  - `feature_list.json`: chuyển `open-source` và `long-fixture-tail` sang `passing`, cập nhật `verification` qua `./verify.sh <Simulator UUID>` và thêm evidence của lần chạy hiện tại, giữ riêng evidence lịch sử; giữ `title-search` (`passing`), `highlight-matches` (`not_started`, priority 3), `empty-search-message` (`not_started`, priority 4).
- Tạo mới 3 tài liệu bàn giao:
  - `docs/clean-state-checklist.md`: bảng 5 điều kiện (Build, Tests, Tiến độ, Artifact, Startup), cách kiểm, nơi lưu kết quả, 2 lệnh cụ thể `./init.sh` và `./verify.sh F945DC36-159E-457A-8E93-DC0D4C826563`, ghi rõ mục Startup trên clone mới xác nhận ở bước 5.
  - `docs/quality-document.md`: bảng đánh giá theo module với `NotesCore` (mức `A`) và UI `NotesLab` + `NotesLabUITests` (mức `B`) kèm evidence, khoảng trống (thiết bị thật, Release config, persistence qua relaunch, 2 feature chưa làm) và giải thích lý do chọn mức.
  - `session-handoff.md`: đủ các mục `Verified now`, `Việc đã đổi`, `Phần chưa kiểm`, `Next best step` (chọn `highlight-matches`, priority 3, lý do ưu tiên, hành vi cần kiểm và phần giữ nguyên) và `Commands`.
- Chạy gate `feature_list.json` và dọn `debug-session.log` 2 lần liên tiếp (idempotent cleanup):
  - `jq -er -f scripts/check-feature-list.jq feature_list.json` → `FEATURE LIST OK` (exit 0).
  - Cleanup lần 1: `cleanup_exit_1=0`.
  - Cleanup lần 2: `cleanup_exit_2=0`.
  - Kiểm tra ngoài checkout: chỉ có một bản lưu `../debug-session.saved.log` (152 bytes, lưu bản sao tại [debug-session.saved.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/debug-session.saved.log)), `debug-session.log` không còn trong `notes-lab`.

### 4. Tạo checkpoint local, giữ diff sản phẩm rỗng
- Chạy:
  ```bash
  git diff --check
  git diff --exit-code "$(cat ../starter.sha)" -- NotesLab NotesCore NotesLabUITests project.yml
  git switch -c capstone-handoff
  git add -A -- AGENTS.md verify.sh .swiftlint.yml feature_list.json claude-progress.md \
    session-handoff.md docs/clean-state-checklist.md docs/quality-document.md \
    docs/build.md ARCHITECTURE.md debug-session.log
  git diff --cached --check
  git diff --cached --stat
  ```
  - Exit code: `0`. Diff sản phẩm (`NotesLab`, `NotesCore`, `NotesLabUITests`, `project.yml`) rỗng.
  - `git diff --cached --stat`: `11 files changed, 145 insertions(+), 22 deletions(-)` — chỉ gồm 10 file harness/docs và xóa `debug-session.log` khỏi repo.
- Commit local trên nhánh `capstone-handoff`:
  - `git -c user.name='Notes Lab Learner' -c user.email='learner@noteslab.example' commit -m 'Bàn giao Notes Lab sau verify'` → `[capstone-handoff 291cf4b] Bàn giao Notes Lab sau verify`.
  - `git status --short`: rỗng.
  - `git rev-parse HEAD`: `291cf4b3ebe2af36da5ad37898b9a4aa6c379770` (lưu tại [capstone-commit.txt](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/capstone-commit.txt) và [capstone-diff-stat.txt](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/capstone-diff-stat.txt)).

### 5. Thử ở phiên tiếp nhận từ clone mới
- Clone nhánh `capstone-handoff` sang `../notes-receiver`:
  ```bash
  git clone --no-local --single-branch --branch capstone-handoff "$PWD" ../notes-receiver
  cd ../notes-receiver
  git rev-parse HEAD
  git status --short
  test ! -e NotesLab.xcodeproj && test ! -e .build-ios && test ! -e debug-session.log
  printf 'fresh_exit=%s\n' "$?"
  ```
  - `git rev-parse HEAD`: `291cf4b3ebe2af36da5ad37898b9a4aa6c379770` (khớp `capstone-handoff`).
  - `git status --short`: rỗng.
  - `fresh_exit=0` (chưa có `NotesLab.xcodeproj`, `.build-ios`, hay `debug-session.log`).
- Chạy phiên Codex chỉ đọc trên `../notes-receiver`:
  ```bash
  codex -a never exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ../receiver.md "Chạy không tương tác và chỉ đọc trong checkout -C. Không sửa file, không chạy kiểm, không đọc checkout khác, thư mục cha hoặc tag khác. Từ AGENTS.md, session-handoff.md, claude-progress.md, feature_list.json và các docs được trỏ tới, ghi kèm đường dẫn: (1) lệnh startup, (2) lệnh verify và tham số, (3) evidence có sẵn cho package, lint, UI và phần chưa check, (4) ID việc tiếp theo, lý do và điều kiện pass. Ghi thiếu nếu file không có dữ liệu. Dừng sau khi trả lời."
  ```
  - `codex_exit=0` (OpenAI Codex `v0.165.0`, `gpt-6-luna`, `--sandbox read-only`, output lưu tại [receiver.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/receiver.md)).
  - Đối chiếu kết quả `receiver.md`: Codex tìm đủ cả 4 mục kèm đường dẫn tuyệt đối trong `notes-receiver`:
    1. Startup: `./init.sh` (từ `AGENTS.md`, `docs/startup-readiness.md`).
    2. Verify: `./verify.sh <Simulator UUID>`, ví dụ `./verify.sh F945DC36-159E-457A-8E93-DC0D4C826563` (từ `AGENTS.md`, `docs/build.md`).
    3. Evidence: package 5/5 pass, lint 0 violations trong 6 files, UI 2/2 pass (`OpenSourceTests.testSearchOpensMatchingNote()`, `ImportTailTests.testSearchFindsImportedTail()`), bundle `/tmp/noteslab-verify.cnxYzb/NotesLab.xcresult`, log `../verify-after.log`; phần chưa check: thiết bị thật, cấu hình Release, lưu dữ liệu qua relaunch, 2 feature chưa làm (`highlight-matches`, `empty-search-message`), và bước xác nhận startup trên clone tiếp nhận trong `docs/clean-state-checklist.md`.
    4. Việc tiếp theo: `highlight-matches` (priority 3, `not_started`), lý do và điều kiện pass đầy đủ.
- Tự chạy kiểm khởi động trên `notes-receiver`:
  ```bash
  ./init.sh
  git diff --exit-code "$(cat ../starter.sha)" -- NotesLab NotesCore NotesLabUITests project.yml
  git status --short
  ```
  - `./init.sh`: `[preflight] READY: package baseline đã kiểm`, `Test run with 5 tests in 0 suites passed after 0.003 seconds.`
  - `product_diff_exit=0`.
  - `git status --short`: rỗng (các file sinh ra được `.gitignore` bỏ qua).

### Bảng đối chiếu 5 điều kiện Trước / Sau
| Điều kiện | Trước (`lesson-12-starter`) | Sau (`capstone-handoff` + `notes-receiver`) |
| --- | --- | --- |
| Build | `BUILD SUCCEEDED` (chưa chạy XCUITest) | `TEST SUCCEEDED` trên `F945DC36-159E-457A-8E93-DC0D4C826563` (`../verify-after.log`) |
| Tests | Package 5/5; UI chưa kiểm | Package 5/5; SwiftLint 0 violations; UI 2/2 (`xcresulttool` Passed) |
| Tiến độ | Thiếu record và `session-handoff.md` | Đủ `feature_list.json` (`FEATURE LIST OK`), `claude-progress.md`, `session-handoff.md`, `docs/quality-document.md`, `docs/clean-state-checklist.md`; phiên Codex nhận đủ 4/4 mục |
| Artifact | `debug-session.log` tracked trong repo | Tách ra `../debug-session.saved.log`; 2 lần cleanup đều exit 0; log & `.xcresult` ngoài checkout |
| Startup | `READY` ở starter | `READY` (5/5 package tests) từ clone mới `notes-receiver` (`291cf4b`), `git status` sạch |
| **Tổng điểm** | **2/5** | **5/5** |

### Quiz & Kiểm tra "Lời giải mẫu" sau khi hoàn thành
- Tự làm 5/5 câu trong phần `🧠 Tự kiểm tra` và `🔁 Ôn lại` trên Safari bằng `System Events`:
  1. *App build và package xanh. Còn thiếu điều kiện nào nếu chưa chạy UI?* → `Evidence cho hai ca UI trong phạm vi bàn giao` (Đúng)
  2. *Cách nào kiểm lại đường khởi động sát nhất với phiên sau?* → `Clone commit sang thư mục mới rồi chạy init` (Đúng)
  3. *Bản cleanup chạy hai lần nên cho điều gì?* → `Cùng trạng thái, vẫn giữ artifact thật` (Đúng)
  4. *Bài 11 phân biệt runtime và process bằng gì?* → `Log/test so với contract/rubric` (Đúng)
  5. *Bài 09 chấm Revise khi nào?* → `Tái hiện hành vi fail bắt buộc` (Đúng)
- Kết quả hiển thị trên Safari: **`Đúng 5/5`** (ảnh chụp: [safari-quiz-and-solution.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/safari-quiz-and-solution.png)).
- Sau khi hoàn tất toàn bộ bài lab và quiz, mở `🔑 Lời giải mẫu` trên Safari bằng Accessibility (`val=true`, ảnh chụp: [safari-solution-expanded.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-12/safari-solution-expanded.png)) và ghi nhận nội dung tham khảo về `lesson-12-solution`.

---

## Chỗ phải đoán
1. **Phân mức A–D trong `docs/quality-document.md`**: Bài nêu định nghĩa A–D và gợi ý viết 1 hàng `NotesCore` + 1 hàng `UI`, nhưng không quy định cứng `NotesCore` phải là A hay B. Dựa trên tiêu chí *"A đủ evidence cho scope đã công bố, B có kiểm xanh với khoảng trống nhỏ"*, mình chọn `NotesCore = A` (toàn bộ scope parser & search hiện tại có 5/5 unit test + SwiftLint sạch) và `UI = B` (2/2 XCUITest scope bàn giao pass trên Simulator, còn khoảng trống nhỏ ở thiết bị thật, Release config, persistence qua relaunch và 2 feature UI chưa làm).
2. **Evidence lịch sử trong `feature_list.json`**: Bài yêu cầu *"cập nhật open-source và long-fixture-tail ... trạng thái passing, verification mới và evidence sau khi chạy. Giữ evidence lịch sử riêng."* Mình chọn giữ nguyên chuỗi evidence cũ với nhãn `Lịch sử:` và thêm phần tử mới có nhãn `Hiện tại (2026-12-02, ...):` trong mảng `evidence` của từng feature để vừa đối chiếu được nguồn cũ vừa tách bạch lần đo mới.
3. **Thứ tự xác nhận mục Startup trong `docs/clean-state-checklist.md`**: Vì phải commit checklist ở bước 4 trước khi clone `notes-receiver` ở bước 5, nên trong file đã commit chỉ có thể ghi mục Startup là *"Xác nhận trên clone tiếp nhận `../notes-receiver` ở bước 5 sau khi commit checkpoint"*.

---

## Phát hiện về nội dung bài
- **[nhỏ]** Ở Bước 3, `docs/clean-state-checklist.md` được tạo và commit ở Bước 4 với ghi chú *"mục clone mới được xác nhận ở bước 5"*. Khi chạy phiên Codex chỉ đọc ở Bước 5 trước khi chạy `./init.sh`, Codex ghi nhận trung thực trong `receiver.md` rằng trong các file đã commit chưa có kết quả xác nhận bước clone mới đó. Điều này đúng với quy trình thực tế (không thể ghi kết quả Bước 5 vào commit của Bước 4), nhưng bài có thể nhắc thêm để người học không hiểu nhầm đó là thiếu sót của bản bàn giao.
- Không phát hiện lỗi `chặn` hoặc `gây hiểu nhầm` nào; các lệnh, schema `feature_list.json`, `verify.sh`, `xcresulttool` và `codex exec` đều chạy khớp hoàn toàn trên môi trường thực tế.

---

## Sự cố môi trường / công cụ
- Safari tắt `do JavaScript` từ Apple Events (theo cấu hình sẵn của máy), vì vậy toàn bộ việc đọc bài và làm quiz được thực hiện qua `text of front document` và `System Events` (Accessibility).
- Khi mở `<details>` (`🔑 Lời giải mẫu`) trong Safari bằng `System Events`, `AXPress` trên `AXDisclosureTriangle` và `click at {cx, cy}` không kích hoạt bung nội dung; khắc phục bằng cách gán `target.focused = true` trên `AXDisclosureTriangle` rồi gửi phím Space (`keyCode 49`), `<details>` mở ra bình thường (`val=true`).
- Không gặp lỗi nào với `xcodebuild`, Simulator, `swiftlint`, `xcodegen`, `xcresulttool`, `jq`, `rg`, hay `codex exec`.

---

## Tự đánh giá
- **Trạng thái hoàn thành**: Đã hoàn thành toàn bộ các bước của Bài 12: đo baseline trước (`2/5`), cấu hình `.swiftlint.yml` + `verify.sh` và chạy pass toàn bộ package (5/5) + SwiftLint (0 violations) + XCUITest (2/2), hoàn thiện đầy đủ tài liệu bàn giao + checklist + quality document + progress + `feature_list.json` (`FEATURE LIST OK`), dọn scratch log idempotent 2 lần, tạo checkpoint local `capstone-handoff` (`291cf4b`) với diff sản phẩm rỗng, kiểm chứng từ clone mới `notes-receiver` bằng phiên `codex exec` chỉ đọc (`codex_exit=0`) và `./init.sh` (`READY`, 5/5), trả lời quiz `5/5`, mở `🔑 Lời giải mẫu` sau khi tự hoàn thành, và tắt Simulator sạch sẽ trước khi thoát.
- **Đánh giá mục tiêu**: Đạt **5/5** điều kiện clean state và toàn bộ tiêu chí đạt của bài học.
