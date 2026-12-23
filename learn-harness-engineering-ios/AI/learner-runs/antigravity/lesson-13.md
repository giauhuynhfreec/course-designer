# Báo cáo thực hành Bài 13 · Loop có evaluator và điểm dừng

- **Lesson URL**: http://127.0.0.1:8765/lessons/13-loop-co-diem-dung.html
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/13-loop-co-diem-dung.html`
- **Safari-verified Title**: `Bài 13 · Loop có evaluator và điểm dừng`
- **Starter tag & commit**: `lesson-13-starter` · `58b9d4d7a6d46782c18411adf25920f361525267` (`58b9d4d`)
- **Comparison tag & commit** *(chỉ đối chiếu sau khi tự hoàn thành bài và mở Lời giải mẫu)*: `lesson-13-solution` · `20e1761779b41e69b3b0b2ab7034f1060b847c13` (`20e1761`)
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327`
- **Timestamp**: `2026-12-02 12:23:49 +0700` → `2026-12-02 12:34:02 +0700`
- Session ID: `9e761260-e535-4a0a-976e-4d1f3cf85db1`

---

## 1. Nhật ký thực hành từng bước

### Bước 0 · Kiểm tra thư mục trống và môi trường
- Kiểm tra thư mục khởi đầu: `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327` → trống (`total 0`, exit `0`).
- Mở trang bài học bằng Safari window mới qua `osascript`, xác nhận URL và title khớp.
- Kiểm tra công cụ chuẩn bị (`jq --version && rg --version && bash --version | head -n 1`, exit `0`):
  - `jq-1.7.1-apple`
  - `ripgrep 15.2.0 (rev e89fff89ac)`
  - `GNU bash, version 3.2.57(1)-release (arm64-apple-darwin25)`

### Bước 1 · Clone starter và đọc prompt/fixture/script
Lệnh đã chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327 && \
git clone --single-branch --no-tags --branch lesson-13-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab && \
cd notes-lab && \
git status --short && \
git rev-parse HEAD && \
git rev-parse --short HEAD && \
cat task-prompt.md && \
jq 'keys' LoopFixtures/expected.json
```
- Exit code: `0`
- `git status --short`: rỗng
- `git rev-parse HEAD`: `58b9d4d7a6d46782c18411adf25920f361525267` (`58b9d4d`)
- `LoopFixtures/expected.json` keys: `["blank_query", "body_only", "title_and_body", "title_only"]`
- Đọc 2 script được phép (`scripts/make-loop-candidate.sh` và `scripts/evaluate-loop-candidate.sh`):
  - Maker map `normal:start|stuck:start|stuck:title_only -> body_search`, `normal:title_only -> duplicate_title`, `normal:title_and_body -> body_priority`, giá trị khác exit `2` với `BLOCKED: maker không xử lý được ...`.
  - Evaluator dùng `jq -ern` đối chiếu từng key trong `LoopFixtures/expected.json`, trả `PASS` hoặc `RETRY <failed_cases>`.

### Bước 2 · Chạy vòng lặp thủ công (baseline)
Chạy 3 lượt thủ công trong `notes-lab`, ghi thư mục tạm vào [manual-dir.txt](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/manual-dir.txt) (`/tmp/noteslab-manual.kAwy8e`):

1. Vòng 1:
   ```bash
   manual_dir="$(mktemp -d /tmp/noteslab-manual.XXXXXX)"
   printf '%s\n' "$manual_dir" > ../manual-dir.txt
   scripts/make-loop-candidate.sh normal start > "$manual_dir/candidate-1.json"
   scripts/evaluate-loop-candidate.sh "$manual_dir/candidate-1.json"
   ```
   - Exit code: `0` · Verdict: `RETRY title_only`
2. Vòng 2 (người học tự bóc tiền tố `RETRY ` → truyền `title_only`):
   ```bash
   manual_dir="$(cat ../manual-dir.txt)"
   scripts/make-loop-candidate.sh normal title_only > "$manual_dir/candidate-2.json"
   scripts/evaluate-loop-candidate.sh "$manual_dir/candidate-2.json"
   ```
   - Exit code: `0` · Verdict: `RETRY title_and_body`
3. Vòng 3 (người học tự chuyển feedback lần 2 → truyền `title_and_body`):
   ```bash
   manual_dir="$(cat ../manual-dir.txt)"
   scripts/make-loop-candidate.sh normal title_and_body > "$manual_dir/candidate-3.json"
   scripts/evaluate-loop-candidate.sh "$manual_dir/candidate-3.json"
   ```
   - Exit code: `0` · Verdict: `PASS`

Baseline thủ công: **3 vòng**, **2 lần người học tự chuyển feedback** (`RETRY title_only` → `title_only`, `RETRY title_and_body` → `title_and_body`), kết thúc `PASS`.

### Bước 3 · Viết Goal và tạo Controller
1. Tạo [docs/local-loop-goal.md](file:///Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327/notes-lab/docs/local-loop-goal.md) (bản lưu chứng cứ: [local-loop-goal.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/local-loop-goal.md)), ghi rõ:
   - Goal kiểm được trên 4 case (`blank_query`, `body_only`, `title_and_body`, `title_only`).
   - Đầu vào maker (`start`, sau đó case lỗi đã bỏ `RETRY `).
   - Evaluator và reference cố định (`LoopFixtures/expected.json`), không sửa trong loop.
   - Ba điều kiện dừng: `PASS` → `ACCEPT` (exit `0`), hết budget `1..3` → `STOP_BUDGET` (exit `1`), tham số/maker/evaluator/I/O lỗi → `BLOCKED` (exit `2`).
   - Scope đường dẫn được ghi vs giữ nguyên.
2. Tạo [scripts/run-local-loop.sh](file:///Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327/notes-lab/scripts/run-local-loop.sh) (bản lưu chứng cứ: [run-local-loop.sh](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/run-local-loop.sh)), chạy:
   ```bash
   chmod +x scripts/run-local-loop.sh
   bash -n scripts/run-local-loop.sh
   ```
   - Exit code: `0`.

### Bước 4 · So ba đường dừng và kiểm tra artifact / Git scope
Chạy lần lượt 3 kịch bản:

1. `scripts/run-local-loop.sh normal 3 > ../auto-normal.log 2>&1`
   - `normal_exit=0`
   - Output ([auto-normal.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/auto-normal.log)):
     ```text
     run_dir=/tmp/noteslab-loop.SlAAkq
     1	start	RETRY title_only
     2	title_only	RETRY title_and_body
     3	title_and_body	PASS
     ACCEPT
     ```
2. `scripts/run-local-loop.sh stuck 3 > ../auto-stuck.log 2>&1`
   - `stuck_exit=1`
   - Output ([auto-stuck.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/auto-stuck.log)):
     ```text
     run_dir=/tmp/noteslab-loop.aJjXjL
     1	start	RETRY title_only
     2	title_only	RETRY title_only
     3	title_only	RETRY title_only
     STOP_BUDGET
     ```
3. `scripts/run-local-loop.sh normal 4 > ../auto-invalid.log 2>&1`
   - `invalid_exit=2`
   - Output ([auto-invalid.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/auto-invalid.log)):
     ```text
     BLOCKED: budget phải nằm trong 1..3
     ```

Kiểm tra trace, candidate và Git diff:
- `cat "$normal_dir/loop-state.tsv" "$stuck_dir/loop-state.tsv"` khớp log chạy ([normal-loop-state.tsv](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/normal-loop-state.tsv), [stuck-loop-state.tsv](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/stuck-loop-state.tsv)).
- `find "$normal_dir" "$stuck_dir" -name 'candidate-*.json' -print | sort`: có đủ 6 file (`candidate-1..3.json` trong `/tmp/noteslab-loop.SlAAkq` và `/tmp/noteslab-loop.aJjXjL`).
- Đối chiếu byte-for-byte `cmp -s` giữa `candidate-1..3.json` của lượt thủ công và `normal 3`: cả 3 file đều `identical` (exit `0`).
- `git diff --check`: exit `0` (sạch).
- `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml LoopFixtures scripts/make-loop-candidate.sh scripts/evaluate-loop-candidate.sh`: exit `0` (không chạm bất kỳ file cấm nào).
- `git status --short`: chỉ có đúng 2 file mới:
  ```text
  ?? docs/local-loop-goal.md
  ?? scripts/run-local-loop.sh
  ```

| Lượt | Số vòng | Lần người học chuyển feedback | Kết thúc |
|---|---:|---:|---|
| Thủ công `normal` | 3 | 2 | `PASS` ở evaluator |
| Controller `normal 3` | 3 | 0 | `ACCEPT` · exit `0` |
| Controller `stuck 3` | 3 | 0 | `STOP_BUDGET` · exit `1` |
| Budget không hợp lệ (`normal 4`) | 0 | 0 | `BLOCKED` · exit `2` |

### Bước 5 · Tự kiểm tra (Quiz) & Bài tập mở rộng
- **Quiz (Tự kiểm tra 3 câu + Ôn lại 2 câu)**:
  - Câu 1 ("Cùng lỗi xuất hiện đủ ba vòng. Verdict nào?"): `STOP_BUDGET, giữ trace của ba vòng`
  - Câu 2 ("Ai quyết định candidate đạt?"): `Evaluator đối chiếu với reference độc lập`
  - Câu 3 ("Không thể đọc file reference. Cần làm gì?"): `BLOCKED và ghi lý do phép kiểm chưa thực hiện`
  - Ôn lại Bài 12 ("Bài 12 cần làm gì để chứng minh startup cho phiên sau?"): `Chạy từ clone checkpoint mới`
  - Ôn lại Bài 10 ("Bài 10 giữ gì khi so đỏ và xanh?"): `Cùng test và cùng fixture`
  - Trên trang Safari hiển thị `Đúng 5/5` và `✅ Đã hoàn thành (2026-12-02)` (đã lưu sẵn trong localStorage trình duyệt từ trước; cả 5 đáp án trùng khớp với tự kiểm tra độc lập của người học).

- **Bài tập mở rộng (tự làm trước khi mở gợi ý & lời giải mẫu)**:
  - Chọn test case thật trong repo: `NotesLabUITests/ImportTailTests.swift` → `ImportTailTests/testSearchFindsImportedTail`.
  - Giả mã 3 đường `PASS`, `RETRY`, `BLOCKED` cho budget `3`, cố định `SIM_UDID` và file test:
    ```text
    goal: ImportTailTests/testSearchFindsImportedTail passes on fixed simulator SIM_UDID within budget=3
    state_dir = mktemp -d /tmp/xctest-loop.XXXXXX
    feedback = "initial: run ImportTailTests/testSearchFindsImportedTail"

    for round in 1..budget:
      if round > 1:
        maker_result = make_patch(feedback, allowed_paths=["NotesCore/", "NotesLab/"])
        if maker_result.failed or maker_result.touched("NotesLabUITests/", "project.yml"):
          record(round, feedback, "BLOCKED_MAKER")
          exit 2

      if not simulator_booted(SIM_UDID) or not derived_data_writable():
        record(round, feedback, "BLOCKED_ENV: simulator runtime or destination unavailable")
        exit 2

      xcresult = "$state_dir/round-$round.xcresult"
      (exit_code, log) = run("xcodebuild test -project NotesLab.xcodeproj -scheme NotesLab -destination id=$SIM_UDID -only-testing:NotesLabUITests/ImportTailTests/testSearchFindsImportedTail -resultBundlePath $xcresult")

      if exit_code == 0 and xcresult_passed(xcresult, "ImportTailTests/testSearchFindsImportedTail"):
        record(round, feedback, "PASS")
        record("ACCEPT")
        exit 0

      if is_infra_error(log): # thiếu destination, xcodebuild crash, simulator timeout trước khi chạy test, thiếu xcresult
        record(round, feedback, "BLOCKED_EVALUATOR: " + extract_infra_reason(log))
        exit 2

      if is_assertion_failure(xcresult):
        failure_summary = extract_first_failure(xcresult) # tên test, message assertion, đường dẫn screenshot
        record(round, feedback, "RETRY " + failure_summary)
        feedback = failure_summary
      else:
        record(round, feedback, "BLOCKED_UNKNOWN_VERDICT")
        exit 2

    record("STOP_BUDGET: still failing after " + budget + " rounds; last_feedback=" + feedback)
    exit 1
    ```

### Bước 6 · Mở "Gợi ý", "Lời giải mẫu" và đối chiếu `lesson-13-solution` (sau khi hoàn thành độc lập)
- Mở `💡 Gợi ý` và `🔑 Lời giải mẫu` trong Safari (bằng chứng ảnh chụp: [safari-hint.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/safari-hint.png), [safari-solution.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-13/safari-solution.png)):
  - Gợi ý: *"Tách lỗi assertion và lỗi destination."*
  - Lời giải mẫu: *"Tag lesson-13-solution lưu controller và goal. Trong XCTest, đọc bundle để chấm assertion, phân loại lỗi môi trường là blocked, giữ cùng device cho test retry."*
- Đối chiếu với tag `lesson-13-solution` (clone tạm vào `/tmp/noteslab-sol-13` rồi xoá sau khi đọc):
  - `diff -u` giữa `scripts/run-local-loop.sh` của `lesson-13-solution` và bản tự tạo trong `notes-lab`: rỗng (khớp 100%).
  - `docs/local-loop-goal.md` của `lesson-13-solution` ngắn gọn hơn một chút nhưng phủ cùng 5 ý chính (4 case, maker, evaluator + `expected.json`, 3 đường dừng `ACCEPT`/`STOP_BUDGET`/`BLOCKED`, phạm vi ngoài checkout và giữ nguyên source/fixture/evaluator).

---

## 2. Chỗ phải đoán

1. **Khung `docs/local-loop-goal.md` có `[…]`**: Người học tự điền chi tiết cho 5 gạch đầu dòng dựa trên `task-prompt.md`, `LoopFixtures/expected.json`, và hai script đã đọc trước khi đối chiếu với `lesson-13-solution`.
2. **Gợi ý mở rộng trace trong bài**: Bài viết ghi *"Mẫu cố ý giữ trace tối thiểu, chưa ghi mode, budget, commit và thời điểm. Nếu cần tái lập mà không còn lệnh gốc, thử bổ sung bốn trường này vào phần đầu trace."* Người học phải chọn giữa giữ đúng mẫu `scripts/run-local-loop.sh` để khớp cấu trúc `loop-state.tsv` mặc định của bài hay tự thêm metadata header vào đầu TSV; đã chọn giữ nguyên mẫu chuẩn để khớp hành vi và đối chiếu sạch với `lesson-13-solution`.

---

## 3. Phát hiện về nội dung bài

- **nhỏ**: Câu gợi ý nâng cao *"Nếu cần tái lập mà không còn lệnh gốc, thử bổ sung bốn trường này vào phần đầu trace"* chưa chỉ rõ quy ước định dạng khi thêm vào `loop-state.tsv` (dòng `# key=value` hay thêm cột mới), dễ khiến người học phân vân liệu có làm lệch định dạng TSV nếu bước sau dùng script đọc trace.
- **nhỏ**: Bảng tổng kết cuối phần "So ba đường dừng" ghi kết thúc của dòng `Thủ công normal` là `PASS ở evaluator` trong khi 3 dòng controller ghi kèm exit code (`ACCEPT · exit 0`, `STOP_BUDGET · exit 1`, `BLOCKED · exit 2`), hoàn toàn đúng thực tế nhưng có thể ghi thêm `exit 0` cho dòng thủ công nếu muốn đồng nhất cột.
- Không phát hiện lỗi mức `chặn` hay `gây hiểu nhầm`: toàn bộ lệnh clone, fixture, script mẫu, tiêu chí đạt và giải thích khái niệm trên trang đều chạy chính xác từ lần thử đầu tiên.

---

## 4. Sự cố môi trường / công cụ

1. **Trạng thái quiz đã hoàn thành sẵn trong Safari `localStorage`**: Khi mới mở `http://127.0.0.1:8765/lessons/13-loop-co-diem-dung.html`, Safari đã hiển thị sẵn `Đúng 5/5` và `✅ Đã hoàn thành (2026-12-02)` từ phiên trình duyệt trước.
2. **Mở `<details>` qua AppleScript `System Events`**:
   - Cửa sổ Safari ban đầu nằm ở toạ độ màn hình phụ (`x=-1710`), và `AXDisclosureTriangle` trong WebKit chỉ khai báo `AXShowMenu`, `AXScrollToVisible` (không có `AXPress`).
   - Lệnh `perform action "AXPress"` và `System Events` `click` không mở `<details>`; sau khi dời cửa sổ Safari về màn hình chính (`{100, 80, 1000, 960}`) và gửi `CGEvent` click chuột trái bằng Swift tại toạ độ `<summary>` thì cả `💡 Gợi ý` và `🔑 Lời giải mẫu` mở ra bình thường.
3. **Tốc độ truy vấn Accessibility**: Duyệt toàn bộ cây `AXWebArea` bằng AppleScript đệ quy tốn ~30–45 giây mỗi lần gọi.

---

## 5. Tự đánh giá

- **Đã hoàn thành đầy đủ**:
  - Đọc trọn vẹn bài 13 từ trang render trong Safari (`URL` và tiêu đề đã xác nhận).
  - Clone đúng `lesson-13-starter` vào `/Users/giauhuynh/HarnessLab-ios/agy-lesson-13-20261202-122327/notes-lab` (`58b9d4d`).
  - Chạy đủ 3 lượt thủ công (`RETRY title_only` → `RETRY title_and_body` → `PASS`), xác nhận baseline 3 vòng / 2 lần chuyển feedback.
  - Viết `docs/local-loop-goal.md` và `scripts/run-local-loop.sh`, kiểm tra cú pháp `bash -n` đạt.
  - Chạy và kiểm chứng đủ 3 đường dừng: `normal 3` (`ACCEPT`, exit `0`), `stuck 3` (`STOP_BUDGET`, exit `1`), `normal 4` (`BLOCKED`, exit `2`).
  - Kiểm tra trace (`loop-state.tsv`), candidate (`cmp -s` khớp tuyệt đối giữa manual và `normal 3`), `git diff --check`, `git diff --exit-code` trên toàn bộ phạm vi cấm, và `git status --short` chỉ có đúng 2 file mới.
  - Hoàn thành cả 5 câu quiz và bài tập mở rộng (`ImportTailTests/testSearchFindsImportedTail`) trước khi mở Gợi ý, Lời giải mẫu và đối chiếu `lesson-13-solution`.
- **Chưa hoàn thành**: Không có bước nào bị bỏ sót.
- **Kết luận**: Đạt 100% mục tiêu Bài 13.
