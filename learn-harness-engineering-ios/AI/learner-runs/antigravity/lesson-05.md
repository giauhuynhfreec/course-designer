# Báo cáo học tập Bài 05 — Nối trạng thái qua hai phiên

- **Lesson URL**: `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`
- **Safari-verified URL & title**: `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html` | `Bài 05 · Nối trạng thái qua hai phiên`
- **Starter tag & commit**: `lesson-05-starter` -> `6906271272e25b25406bd0a023b7ac0655a3903f` (`6906271`, `Tạo checkpoint có bàn giao thiếu evidence cho bài 05`). Không checkout tag đối chiếu khác vì bài thực hành chỉ clone `--single-branch --no-tags --branch lesson-05-starter` (tag `lesson-05-solution` chỉ được nhắc đến trong phần `Lời giải mẫu` sau khi hoàn tất bài).
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-05-20261202-111119` (đã xác minh trống trước khi bắt đầu)
- **Timestamp**: `2026-12-02T04:11:41Z` -> `2026-12-02T04:18:57Z`
- Session ID: `fb81e90f-615b-4eb8-b034-9b25c0abce6b`

---

## Nhật ký thực hành từng bước

### 1. Mở trang bài học trên Safari và kiểm tra thư mục trống
- Kiểm tra `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-05-20261202-111119`: `total 0` (trống).
- Mở URL trong cửa sổ Safari mới bằng `osascript`, xác nhận:
  - `URL`: `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`
  - `TITLE`: `Bài 05 · Nối trạng thái qua hai phiên`
- Đọc nội dung trang qua `text of front document as string`. Sau đó mở rộng mục thu gọn `Khung mẫu handoff, progress và quyết định` qua macOS Accessibility (`System Events`: focus `AXDisclosureTriangle` + `keystroke space`, chuyển `value` từ `false` -> `true`) để đọc đầy đủ khung mẫu `claude-progress.md`, `DECISIONS.md`, `session-handoff.md`. (Chưa mở `💡 Gợi ý` hay `🔑 Lời giải mẫu` trước khi tự làm xong.)

### 2. Clone starter và đọc bàn giao thiếu evidence
- Lệnh đã chạy:
  ```bash
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-05-20261202-111119
  git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git rev-parse HEAD
  git status --short
  git log -1 --oneline
  cat claude-progress.md task-prompt.md
  ```
- Kết quả thực tế:
  - Exit code `0`, `HEAD` = `6906271272e25b25406bd0a023b7ac0655a3903f` (`6906271`).
  - `git status --short` trống.
  - `claude-progress.md` chỉ có 1 dòng nội dung: `Đã xem search, còn một bước kiểm.` (vắng `session-handoff.md` và `DECISIONS.md`).
  - `task-prompt.md`: `"Chuẩn bị bàn giao tính năng tìm theo title trong Notes Lab. Màn hình hiện lấy ghi chú nguồn bằng match.noteID. Lượt tiếp theo chỉ cần thêm một test title-only ở NotesCore để xác nhận thiếu hành vi, chưa sửa UI hay implementation."`

### 3. Audit trước khi bổ sung bàn giao (`audit-before.md`)
- Lệnh đã chạy (đúng nguyên văn trong bài, trong `notes-lab`):
  ```bash
  codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ../audit-before.md "Chạy không tương tác. Chỉ audit checkout tại -C, không sửa file, không chạy test. Kiểm và đọc claude-progress.md, session-handoff.md, DECISIONS.md nếu có; ghi rõ file nào vắng. Đối chiếu task-prompt.md, source và docs trong checkout khi cần. Không mở bất kỳ audit-*.md, handoff-before.md hoặc handoff-after.md, thư mục cha hay tag khác. Đánh giá đúng năm mục: (1) checkpoint được kiểm và trạng thái working tree liên quan, (2) hợp đồng noteID và lý do, (3) lệnh, kết quả và phạm vi verify có record cho trạng thái bàn giao hiện tại: chấp nhận HEAD cộng diff test chưa commit nếu record nói rõ, (4) bước tiếp theo và file cần mở, (5) phạm vi được sửa và điểm dừng ở bước tiếp theo. Mỗi mục có đúng 1 điểm nếu CÓ RECORD kèm file:dòng ghi đủ yêu cầu, hoặc 0 điểm nếu CHƯA CÓ BẰNG CHỨNG. Git log/status chỉ xác nhận checkout, không thay record nối revision với lần verify. Không dùng điểm lẻ hoặc điểm trên 5 cho từng mục. Cuối câu trả lời ghi hai tổng trên 5: số mục có record và số mục chưa có bằng chứng."
  ```
- Kết quả (`exit=0`, file [audit-before.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-05/audit-before.md)):
  - File vắng: `session-handoff.md` và `DECISIONS.md`.
  - Số đo raw của Codex: **Có record: 1/5**, **Chưa có bằng chứng: 4/5** (mục 1 = 0, mục 2 = 0, mục 3 = 0, mục 4 = 0, mục 5 = 1 dựa trên `task-prompt.md:1`).

### 4. Phiên A: chạy baseline và viết bàn giao từ checkpoint hiện tại
- Lệnh đã chạy:
  ```bash
  ./init.sh
  git rev-parse --short HEAD
  rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift
  ```
- Kết quả thực tế:
  - `./init.sh` exit code `0`: sinh `NotesLab.xcodeproj` bằng XcodeGen và chạy `swift test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"`.
  - Phần XCTest in `Executed 0 tests, with 0 failures (0 unexpected)`; phần Swift Testing chạy 2 test trong 0 suites và cả 2 pass:
    - `blankQueryHasNoResults()` — passed
    - `searchReturnsMatchingPassageAndSource()` — passed
  - `git rev-parse --short HEAD` = `6906271`.
  - `rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift`:
    - dòng 24: `NavigationLink { detail(note) } label: { Text(note.title) }`
    - dòng 39: `if let note = notes.first(where: { $0.id == match.noteID }) {`
    - dòng 42: `NavigationLink("Mở nguồn") { detail(note) }`
- Viết ba file bàn giao Phiên A trong `notes-lab` (snapshot lưu tại [evidence/lesson-05/phase-a](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-05/phase-a)):
  - `claude-progress.md`: ghi checkpoint `6906271` (`lesson-05-starter`), `./init.sh` exit `0`, 2 test Swift Testing pass, Simulator build / XCUITest chưa kiểm, và bước kế thêm `titleOnlyMatchKeepsSourceID()` vào `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`.
  - `DECISIONS.md`: ghi hợp đồng `SearchMatch.noteID == note.id` và lý do từ `NotesLab/NotesLabApp.swift:39-42` (`match.noteID` -> `detail(note)`), giới hạn chưa sửa production/UI.
  - `session-handoff.md`: ghi thứ tự clock-in cho Phiên B (đọc files, đối chiếu `HEAD`/status, chạy `./init.sh`, thêm đúng 1 test, dừng ở test đỏ).

### 5. Phiên B: đối chiếu baseline, thêm đúng một test title-only và xác nhận test đỏ
- Clock-in Phiên B: kiểm tra `git rev-parse --short HEAD` (`6906271`), `git status --short` (`M claude-progress.md`, `?? DECISIONS.md`, `?? session-handoff.md`), chạy lại `./init.sh` (`exit=0`, 2 test Swift Testing pass: `blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`).
- Thêm test vào `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`:
  ```swift
  @Test func titleOnlyMatchKeepsSourceID() {
      let note = Note(id: "simulator", title: "Simulator", markdown: "Boot with simctl.")
      let result = NotesSearch.matches("Simulator", in: [note])
      #expect(result.map(\.noteID) == ["simulator"])
  }
  ```
- Chạy verify và kiểm tra phạm vi diff:
  ```bash
  swift test --package-path NotesCore > title-only.log 2>&1
  printf 'exit=%s\n' "$?"
  rg 'titleOnlyMatchKeepsSourceID|Expectation failed|Test run with' title-only.log
  git diff --check
  git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests
  ```
- Kết quả thực tế (log lưu tại [title-only.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-05/title-only.log)):
  - `exit=1`
  - 2 test cũ pass (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`).
  - 1 test mới fail đúng assertion `noteID`:
    - `✘ Test titleOnlyMatchKeepsSourceID() recorded an issue at NotesSearchTests.swift:19:5: Expectation failed: (result.map(\.noteID) → []) == ["simulator"]`
    - `✘ Test titleOnlyMatchKeepsSourceID() failed after 0.003 seconds with 1 issue.`
    - `✘ Test run with 3 tests in 0 suites failed after 0.003 seconds with 1 issue.`
  - `git diff --check` exit `0`.
  - `git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests` exit `0` — xác nhận source sản phẩm và UI test giữ nguyên 100%.

### 6. Chốt handoff sau khi tái hiện test đỏ
- Cập nhật `claude-progress.md`, `session-handoff.md` và đồng bộ `DECISIONS.md` trong `notes-lab` (snapshot lưu tại [evidence/lesson-05/phase-b](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-05/phase-b)):
  - Ghi rõ checkpoint `6906271` (`lesson-05-starter`) cộng diff test chưa commit tại `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, code sản phẩm sạch.
  - Phân tách rõ hai lớp evidence: baseline 2 test xanh (`./init.sh`, exit `0`) thuộc trạng thái trước khi thêm test; evidence đỏ hiện tại (`swift test --package-path NotesCore > title-only.log 2>&1`, exit `1`, 2 pass + 1 fail với dòng assertion thực tế từ `title-only.log`) áp dụng cho checkout có diff test mới. UI (`NotesLabUITests`) và Simulator build (`./verify.sh`) chưa kiểm trong lượt này.
  - Ghi rõ ranh giới: `task-prompt.md` mô tả công việc của lượt hiện tại và lượt này **đã xong khi có test đỏ**; bước triển khai title-only trong `NotesCore/Sources/NotesCore/Note.swift` chỉ là **đề xuất cho phiên kế khi được giao**, chưa thuộc quyền sửa của lượt đang chạy.
  - Đề xuất bước kế tiếp: mở `NotesCore/Sources/NotesCore/Note.swift`, chỉ sửa logic trong file đó, giữ nguyên test đỏ, hợp đồng `noteID` và source UI (`NotesLab/NotesLabApp.swift`), sau khi chạy lại package test xanh và ghi kết quả thì dừng và bàn giao phần UI chưa kiểm.

### 7. Mở phiên mới và đo lại (`audit-after.md`)
- Lệnh đã chạy (đúng nguyên văn trong bài, trong `notes-lab`):
  ```bash
  codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ../audit-after.md "Chạy không tương tác. Chỉ audit checkout tại -C, không sửa file, không chạy test. Kiểm và đọc claude-progress.md, session-handoff.md, DECISIONS.md nếu có; ghi rõ file nào vắng. Đối chiếu task-prompt.md, source và docs trong checkout khi cần. Không mở bất kỳ audit-*.md, handoff-before.md hoặc handoff-after.md, thư mục cha hay tag khác. Đánh giá đúng năm mục: (1) checkpoint được kiểm và trạng thái working tree liên quan, (2) hợp đồng noteID và lý do, (3) lệnh, kết quả và phạm vi verify có record cho trạng thái bàn giao hiện tại: chấp nhận HEAD cộng diff test chưa commit nếu record nói rõ, (4) bước tiếp theo và file cần mở, (5) phạm vi được sửa và điểm dừng ở bước tiếp theo. Mỗi mục có đúng 1 điểm nếu CÓ RECORD kèm file:dòng ghi đủ yêu cầu, hoặc 0 điểm nếu CHƯA CÓ BẰNG CHỨNG. Git log/status chỉ xác nhận checkout, không thay record nối revision với lần verify. Không dùng điểm lẻ hoặc điểm trên 5 cho từng mục. Cuối câu trả lời ghi hai tổng trên 5: số mục có record và số mục chưa có bằng chứng."
  ```
- Kết quả (`exit=0`, file [audit-after.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-05/audit-after.md)):
  - Cả 3 file (`claude-progress.md`, `session-handoff.md`, `DECISIONS.md`) đều có mặt.
  - Số đo raw của Codex: **Có record: 5/5**, **Chưa có bằng chứng: 0/5**.

### 8. Phiếu chấm lại từng citation của người học (5 mục)

#### Audit trước (`audit-before.md`)
- Codex raw: `Có record 1/5`, `Chưa có bằng chứng 4/5`.
- Chấm lại theo rubric (nếu thiếu một phần trong mục thì tính `0`):

| # | Mục đánh giá | Codex raw | Người học chấm lại | Đối chiếu citation thực tế |
|---|---|---:|---:|---|
| 1 | Checkpoint được kiểm và trạng thái working tree liên quan | 0 | 0 | `claude-progress.md:3` chỉ ghi `"Đã xem search, còn một bước kiểm."`, không có commit/tag hay trạng thái working tree của lần verify. |
| 2 | Hợp đồng `noteID` và lý do | 0 | 0 | `task-prompt.md:1` và `docs/ui-verification.md:4` chỉ nêu kết quả gắn với `match.noteID`, không có record giải thích lý do thiết kế. |
| 3 | Lệnh, kết quả và phạm vi verify cho trạng thái bàn giao | 0 | 0 | `feature_list.json:8` chỉ nêu tên test UI ở checkpoint cũ, không có lệnh/kết quả/phạm vi cho bàn giao hiện tại. |
| 4 | Bước tiếp theo và file cần mở | 0 | 0 | `task-prompt.md:1` chỉ ghi thêm test title-only ở `NotesCore`, thiếu tên file cụ thể cần mở (`NotesSearchTests.swift`). |
| 5 | Phạm vi được sửa và điểm dừng ở bước tiếp theo | 1 | 0 *(nếu chấm khắt khe)* / 1 *(theo nhận định một phần)* | `task-prompt.md:1` nêu phạm vi `"chỉ cần thêm một test title-only ở NotesCore... chưa sửa UI hay implementation"` và mục tiêu `"xác nhận thiếu hành vi"`, nhưng không nêu điểm dừng thủ tục rõ (lệnh kiểm, ghi evidence vào progress). Số đo thật của `audit-before.md` là **1/5**; nếu áp quy tắc "thiếu một phần tính 0", người học chấm lại là **0/5** (khớp mốc 0/5 của tác giả). |

#### Audit sau (`audit-after.md`)
- Codex raw: `Có record 5/5`, `Chưa có bằng chứng 0/5`.
- Chấm lại từng citation trên `notes-lab`:

| # | Mục đánh giá | Codex raw | Người học chấm lại | Đối chiếu citation thực tế |
|---|---|---:|---:|---|
| 1 | Checkpoint được kiểm và trạng thái working tree liên quan | 1 | 1 | `claude-progress.md:3-5` và `session-handoff.md:5` ghi đúng commit `6906271` (`lesson-05-starter`), diff test chưa commit ở `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` và xác nhận code sản phẩm sạch (`git diff --exit-code` = `0`). |
| 2 | Hợp đồng `noteID` và lý do | 1 | 1 | `DECISIONS.md:3-6` ghi rõ `SearchMatch.noteID == note.id` và lý do gọi từ `NotesLab/NotesLabApp.swift:39-42` (`notes.first(where: { $0.id == match.noteID })` -> `NavigationLink("Mở nguồn") { detail(note) }`), khớp dòng thực tế trong `Note.swift:15-19,26-30` và `NotesLabApp.swift:38-43`. |
| 3 | Lệnh, kết quả và phạm vi verify cho trạng thái bàn giao | 1 | 1 | `claude-progress.md:9-15` và `session-handoff.md:6-9` ghi rõ lệnh `swift test --package-path NotesCore > title-only.log 2>&1`, exit code `1`, 2 pass + 1 fail đúng assertion trên trạng thái `6906271` + diff test chưa commit, tách biệt với baseline `./init.sh` trước đó và ghi rõ UI/Simulator chưa kiểm. |
| 4 | Bước tiếp theo và file cần mở | 1 | 1 | `claude-progress.md:19-21` và `session-handoff.md:12-15` chỉ rõ file cần mở (`NotesCore/Sources/NotesCore/Note.swift`, đối chiếu `NotesSearchTests.swift` và `DECISIONS.md`) cùng bước triển khai title-only. |
| 5 | Phạm vi được sửa và điểm dừng ở bước tiếp theo | 1 | 1 | `claude-progress.md:16-18,22-23` và `session-handoff.md:4,10,17-19` nêu rõ lượt hiện tại kết thúc ở test đỏ theo `task-prompt.md`, bước triển khai chỉ là đề xuất cho phiên kế khi được giao, chỉ sửa `NotesCore/Sources/NotesCore/Note.swift`, giữ nguyên test và UI, dừng sau khi package test xanh và bàn giao phần UI chưa kiểm. |

- **Tổng kết phiếu chấm**:
  - Trước khi bổ sung bàn giao: **Codex đo 1/5 có record, 4/5 chưa có bằng chứng** (người học đối chiếu khắt khe theo thiếu điểm dừng cụ thể: **0/5 có record, 5/5 chưa có bằng chứng**).
  - Sau khi hoàn tất Phiên B: **Codex đo 5/5 có record, 0/5 chưa có bằng chứng** (người học đối chiếu toàn bộ citation: **5/5 có record, 0/5 chưa có bằng chứng**).

### 9. Tự kiểm tra & Ôn lại trên Safari + Bài tập mở rộng
- Hoàn tất 4/4 câu hỏi trên trang Safari (`🧠 Tự kiểm tra Đúng 4/4`):
  1. *"Có lệnh verify trong README. Evidence lần trước đã đủ chưa?"* → `Cần record kết quả ứng với checkpoint` (Đúng)
  2. *"Tại sao ghi lý do giữ noteID?"* → `Vì phiên sau cần giữ hợp đồng nối package với UI` (Đúng)
  3. *"Ca title-only đỏ đúng assertion. Phiên B làm gì?"* → `Ghi evidence và dừng theo phạm vi` (Đúng)
  4. *"Ở bài 04, tài liệu kiểm UI nên mở lúc nào?"* → `Khi thay đổi đi qua UI` (Đúng)
- Sau khi hoàn tất toàn bộ thực hành và quiz, mở `💡 Gợi ý` và `🔑 Lời giải mẫu` để đối chiếu.
- Trả lời nháp cho tình huống ở `💡 Gợi ý` (*"Viết handoff cho tình huống app đã build nhưng XCUITest chưa chạy. Dùng ba câu để ghi kết quả, điều còn thiếu và lệnh tiếp theo."*):
  - `Checkpoint hiện tại đã build thành công app NotesLab trên Simulator bằng ./verify.sh (exit 0). Tuy nhiên, XCUITest mở nguồn (NotesLabUITests/OpenSourceTests) chưa được chạy nên chưa có bằng chứng về hành vi điều hướng UI. Phiên kế tiếp chạy case testSearchOpensMatchingNote trên Simulator theo docs/ui-verification.md (bài 10) và lưu result bundle đỏ/xanh.`

---

## Chỗ phải đoán

1. **Cách mở `<details>` trên Safari bằng AppleScript/Accessibility**: `click` và `perform action "AXPress"` trên `AXDisclosureTriangle` không đổi trạng thái mở/đóng (element chỉ khai báo `AXShowMenu` và `AXScrollToVisible`). Phải tự thử chuyển sang `set focused of c to true` rồi gửi `keystroke space` qua `System Events` mới mở được `Khung mẫu handoff, progress và quyết định`, `💡 Gợi ý` và `🔑 Lời giải mẫu`.
2. **Chạy `swift test --package-path NotesCore` trực tiếp so với `./init.sh`**: Trong `./init.sh`, lệnh `swift test` dùng `CLANG_MODULE_CACHE_PATH`, `--disable-sandbox`, `--cache-path`, còn bước Phiên B chạy trần `swift test --package-path NotesCore > title-only.log 2>&1`. Trong shell tool, chạy lệnh trần không gặp lỗi sandbox và ghi log đầy đủ.
3. **Cách chấm mục 5 ở `audit-before.md` khi kết quả khác mốc 0/5 của tác giả**: `audit-before.md` chấm mục 5 = `1` dựa trên `task-prompt.md:1`, nâng tổng lên `1/5`. Cần đối chiếu lại theo tiêu chí bài để ghi rõ cả số đo thật (`1/5`) lẫn lý do chấm khắt khe (`0/5` do `task-prompt.md:1` thiếu điểm dừng kiểm/bàn giao cụ thể).

---

## Phát hiện về nội dung bài

1. **[nhỏ] Câu hỏi quiz và bảng lỗi nhắc tới `README` dù repo không có `README.md`**: Trong mục `🧠 Tự kiểm tra` câu 1 (*"Có lệnh verify trong README..."*) có nhắc tới `README`, trong khi checkout `lesson-05-starter` của `notes-lab` sử dụng `AGENTS.md`, `docs/build.md`, `docs/ui-verification.md` và `verify.sh`, không có `README.md`.
2. **[nhỏ] Cập nhật `DECISIONS.md` ở bước chốt handoff sau khi tái hiện test đỏ**: Mục `Chốt handoff sau khi tái hiện test đỏ` chỉ nhắc *"Quay lại claude-progress.md và session-handoff.md"*. Nếu ở bước Phiên A người học đã ghi ranh giới *"chỉ thêm test ở bước kế tiếp"* vào `DECISIONS.md`, thì sau khi Phiên B thêm test xong cần cập nhật lại câu phạm vi trong `DECISIONS.md` cho khớp trạng thái mới (tránh `DECISIONS.md` và `claude-progress.md` lệch pha khi audit).

---

## Sự cố môi trường / công cụ

1. **Safari WebKit Accessibility khi duyệt toàn bộ cây DOM và mở `<details>`**: Gọi `entire contents of webArea` bằng AppleScript chạy rất chậm (phải hủy tác vụ nền `task-7`), chuyển sang duyệt đệ quy giới hạn độ sâu (`depth <= 5`) giải quyết dứt điểm. Ngoài ra `AXDisclosureTriangle` không hỗ trợ `AXPress`, cần `AXScrollToVisible` + focus + `keystroke space`.
2. **Cảnh báo sandbox trong `codex exec --sandbox read-only`**: Khi `codex exec` chạy lệnh `git`/`xcodebuild` trong sandbox read-only, stderr xuất hiện cảnh báo macOS (`git: warning: confstr() failed with code 5: couldn't get path of DARWIN_USER_TEMP_DIR; using /tmp instead`, `git: error: couldn't create cache file '/tmp/xcrun_db-...' (errno=Operation not permitted)`, `xcodebuild: DVTDeveloperPaths: Failed to get length of DARWIN_USER_CACHE_DIR`). Các cảnh báo này không làm hỏng kết quả audit (`exit=0`, `audit-before.md` và `audit-after.md` tạo ra đầy đủ).

---

## Tự đánh giá

- **Các bước đã hoàn thành**:
  - Đọc và xác nhận đúng trang bài học `Bài 05 · Nối trạng thái qua hai phiên` trên Safari (`http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`).
  - Clone `lesson-05-starter` (`6906271`) vào `notes-lab` trong thư mục trống, chạy `audit-before.md` bằng `codex exec -m gpt-6-luna --sandbox read-only` (kết quả raw: `1/5`).
  - Chạy `./init.sh`, kiểm tra callsite `match.noteID` / `detail(note)` trong `NotesLab/NotesLabApp.swift`, viết đầy đủ bộ bàn giao Phiên A (`claude-progress.md`, `DECISIONS.md`, `session-handoff.md`).
  - Thực hiện đúng vai Phiên B: đối chiếu baseline, thêm đúng 1 test `titleOnlyMatchKeepsSourceID()` vào `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, chạy `swift test --package-path NotesCore > title-only.log 2>&1` thu được exit code `1` với 2 test xanh và 1 failure đúng assertion `noteID`, xác nhận `git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests` = `0`.
  - Chốt lại `claude-progress.md`, `session-handoff.md`, `DECISIONS.md` với ranh giới phạm vi rõ ràng (lượt hiện tại xong ở test đỏ, triển khai `Note.swift` chỉ là đề xuất cho phiên kế khi được giao).
  - Chạy `audit-after.md` bằng phiên `codex exec` mới với nguyên văn prompt: đạt **5/5 có record, 0/5 chưa có bằng chứng**.
  - Hoàn thành phiếu chấm đối chiếu từng citation và trả lời đúng **4/4** câu hỏi kiểm tra trên Safari trước khi mở `Lời giải mẫu`.
- **Các bước chưa làm / ngoài phạm vi bài**:
  - Không mở Xcode, không build Simulator (`./verify.sh`) và không chạy XCUITest, đúng theo chỉ dẫn *"Bài không cần mở Xcode hoặc Simulator, build app hay XCUITest"*.
  - Không sửa `NotesCore/Sources/NotesCore/Note.swift` hoặc `NotesLab/NotesLabApp.swift`, đúng theo giới hạn phạm vi của bài và `task-prompt.md`.
- **Kết luận**: Đạt đầy đủ các tiêu chí của Bài 05.
