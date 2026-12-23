# Báo cáo học Bài 14 · Graph có nhánh blocked

## Metadata
- **Lesson URL:** `http://127.0.0.1:8765/lessons/14-graph-co-nhanh.html`
- **Safari-verified URL:** `http://127.0.0.1:8765/lessons/14-graph-co-nhanh.html`
- **Safari-verified title:** `Bài 14 · Graph có nhánh blocked`
- **Starter tag & commit:** `lesson-14-starter` (`9dedd5d34aecfdf60a13dacb8a681650fac4d09e`, short `9dedd5d`)
- **Comparison tag (đối chiếu sau khi tự làm xong):** `lesson-14-solution` (`219ab7416bb7d5773a58278b3b87cfac5f681cf3`)
- **Starting directory:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-14-20261202-123541` (đã kiểm tra trống `total 0` trước khi clone)
- **Môi trường kiểm tra:** macOS `arm64`, `jq-1.7.1-apple`, `GNU bash, version 3.2.57(1)-release`
- **Timestamp:** `2026-12-02 12:40:58 +07`
- Session ID: `03f6cb49-1d86-485f-a814-8fe0113a79b8`

---

## Nhật ký thực thi từng bước

### 1. Mở bài học trong Safari và xác minh thư mục trống
- Kiểm tra thư mục bắt đầu: `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-14-20261202-123541` → trống (`total 0`).
- Mở `http://127.0.0.1:8765/lessons/14-graph-co-nhanh.html` trong cửa sổ Safari mới, xác minh đúng URL và tiêu đề `Bài 14 · Graph có nhánh blocked`, đọc toàn bộ nội dung render bằng `text of front document as string`.

### 2. Clone starter và đo đường tuyến tính (baseline)
- Lệnh đã chạy:
  ```bash
  git clone --single-branch --no-tags --branch lesson-14-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git status --short
  git rev-parse HEAD
  git rev-parse --short HEAD
  cat task-prompt.md
  scripts/run-local-graph.sh > ../linear.log 2>&1
  printf 'linear_exit=%s\n' "$?"
  cat ../linear.log
  ```
- Kết quả thực tế:
  - `git status --short`: sạch (trống).
  - `HEAD`: `9dedd5d34aecfdf60a13dacb8a681650fac4d09e` (`9dedd5d`).
  - `linear_exit=1`.
  - Nội dung [linear.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/linear.log):
    - `run_dir=/tmp/noteslab-linear.xWZkGK`
    - `RETRY title_only`
  - Trong `/tmp/noteslab-linear.xWZkGK`: chỉ có `candidate-1.json` (284 bytes), chưa có `state.json` và chưa route vòng lặp retry hay nhánh `blocked`.
- Đã đọc `scripts/graph-preflight.sh` và xác nhận: `normal` và `stuck` kiểm `LoopFixtures/expected.json`, còn `blocked` trỏ tới `LoopFixtures/unavailable.json` và trả `MISSING_REFERENCE` (exit `2`).

### 3. Tạo tài liệu bảng node, edge và state (`docs/local-graph.md`)
- Tạo mới `notes-lab/docs/local-graph.md` theo đúng khung của bài, ghi rõ:
  - Các trường state (`mode`, `budget`, `attempts`, `feedback`, `revision`, `startedAt` UTC, `node`, `history`) và quy tắc single-writer (`$state.next` → `mv` sang `state.json`).
  - Bảng chuyển trạng thái 3 node (`preflight`, `implement`, `verify`) sang `implement`, `verify`, `ACCEPT`, `STOP_BUDGET`, `BLOCKED`.
  - Ghi rõ các exit code (`ACCEPT` = `0`, `STOP_BUDGET` = `1`, `BLOCKED` = `2`), `attempts` chỉ tăng khi gọi maker (`blocked` tại preflight giữ `attempts = 0`), lỗi evaluator đi `BLOCKED` không tính vào `RETRY`, kèm mô tả baseline tuyến tính trước khi sửa và phạm vi giữ nguyên app/test/fixture/maker/evaluator.

### 4. Cập nhật controller graph (`scripts/run-local-graph.sh`)
- Thay nội dung `scripts/run-local-graph.sh` bằng hai khối code theo đúng thứ tự trong bài (xóa chữ `Copy` dính cuối block từ plain-text render của Safari), giữ nguyên quyền thực thi `-rwxr-xr-x`.
- Chạy kiểm tra cú pháp:
  - `bash -n scripts/run-local-graph.sh` → `bash_n_exit=0` (không có lỗi cú pháp).

### 5. Chạy kiểm thử trên ba đường (`normal`, `stuck`, `blocked`) và đối chiếu phiếu
- Chạy vòng lặp kiểm chứng:
  ```bash
  for mode in normal stuck blocked; do
    code=0
    scripts/run-local-graph.sh "$mode" 3 > "../$mode.log" 2>&1 || code=$?
    printf '%s exit=%s\n' "$mode" "$code"
    cat "../$mode.log"
    state_file="$(sed -n 's/^state=//p' "../$mode.log")"
    jq '{mode,node,attempts,budget,revision,startedAt,history}' "$state_file"
  done
  ```
- Bảng đối chiếu kết quả thực tế:

| Lượt | Exit code | Node cuối (`Chốt`) | `attempts` | Scratch dir & artifacts | Cạnh / bằng chứng chính trong `history` | Log & State lưu chứng |
| --- | --- | --- | --- | --- | --- | --- |
| Starter tuyến tính | `1` | `RETRY title_only` (chưa route) | `1` | `/tmp/noteslab-linear.xWZkGK` (`candidate-1.json`) | Chưa có `state.json`, chưa route | [linear.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/linear.log) |
| Graph `normal` (budget 3) | `0` | `ACCEPT` | `3` | `/tmp/noteslab-graph.BYDwDP` (`candidate-1..3.json`, `state.json`) | `preflight→implement` (`READY`), 2 cạnh retry `verify→implement` (`RETRY title_only`, `RETRY title_and_body`), cuối cùng `verify→ACCEPT` (`PASS`) | [normal.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/normal.log), [normal-state.json](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/normal-state.json) |
| Graph `stuck` (budget 3) | `1` | `STOP_BUDGET` | `3` | `/tmp/noteslab-graph.36AkWj` (`candidate-1..3.json`, `state.json`) | `preflight→implement` (`READY`), 2 cạnh retry `verify→implement` (`RETRY title_only`), cuối cùng `verify→STOP_BUDGET` (`RETRY title_only`) | [stuck.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/stuck.log), [stuck-state.json](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/stuck-state.json) |
| Graph `blocked` (budget 3) | `2` | `BLOCKED` | `0` | `/tmp/noteslab-graph.yWetM3` (chỉ có `state.json`, 0 candidate) | Đúng 1 cạnh `preflight→BLOCKED` với `detail: "MISSING_REFERENCE"` | [blocked.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/blocked.log), [blocked-state.json](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/blocked-state.json) |

- Chạy các phép kiểm ràng buộc sau cùng:
  - `blocked_state="$(sed -n 's/^state=//p' ../blocked.log)" && jq -e '.node == "BLOCKED" and .attempts == 0 and (.history | length) == 1' "$blocked_state"` → in `true`, exit `0`.
  - `git diff --check` → exit `0` (sạch whitespace).
  - `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml LoopFixtures scripts/run-local-loop.sh scripts/graph-preflight.sh scripts/make-loop-candidate.sh scripts/evaluate-loop-candidate.sh` → exit `0` (`protected_paths_exit=0`, không chạm app/test/fixture/script chung).
  - `git status --short`:
    - ` M scripts/run-local-graph.sh`
    - `?? docs/local-graph.md`

### 6. Tự kiểm tra (Quiz trên Safari)
- Đã click chọn đáp án trên giao diện Safari qua `System Events` cho cả 5 câu (`🧠 Tự kiểm tra` + `🔁 Ôn lại`):
  1. `Preflight phát hiện reference thiếu. Attempt nên là bao nhiêu?` → `0, maker chưa chạy` (Đúng)
  2. `Evaluator không đọc được candidate. Route nào?` → `BLOCKED, ghi lỗi phép kiểm` (Đúng)
  3. `Khi nào được lưu node mới?` → `Sau khi snapshot mới ghi đủ và thay được state` (Đúng)
  4. `Bài 13 vì sao giữ evaluator độc lập?` → `Giữ tiêu chí tách khỏi phần maker được quyền sửa` (Đúng)
  5. `Bài 11 dùng trường nào để ghép đúng runtime evidence với một lượt?` → `Revision, UUID, thời điểm và tên lượt` (Đúng)
- Kết quả trên trang Safari: **`🧠 Tự kiểm tra Đúng 5/5`**.

### 7. Bài tập mở rộng (tự làm trước khi mở Lời giải mẫu)
- **Đề bài:** Thiết kế thêm điểm pause trước thao tác phát hành một build iOS. Liệt kê dữ liệu cần kiểm để resume an toàn.
- **Bài làm độc lập:**
  - Thêm node `await_release_approval` giữa `verify` (`PASS`) và node có side-effect phát hành (`publish_release`). Khi `verify` đạt `PASS`, ghi checkpoint ở trạng thái `await_release_approval` và dừng chờ review thay vì phát hành ngay.
  - Dữ liệu cần kiểm trước khi resume an toàn sang `publish_release`:
    1. `revision` (commit SHA) và trạng thái working tree sạch khớp với lượt `verify` đã `PASS`.
    2. `artifact` build/archive (đường dẫn `.ipa`/`.xcarchive`, `CFBundleShortVersionString`, `CFBundleVersion`, SHA-256 checksum) còn tồn tại và khớp hash.
    3. `state.json` hợp lệ schema, `node == "await_release_approval"` (chưa chuyển sang `PUBLISHED`/`ACCEPT`).
    4. `operation_id` / idempotency key của lần phát hành (`revision` + version + run ID) kèm kiểm tra phía ngoài xem bản build/tag này đã được phát hành trước đó chưa (tránh phát hành lặp nếu side-effect đã chạy trước khi kịp ghi state).
    5. Quyết định phê duyệt hợp lệ của reviewer (`approvedBy`, `approvedAt`, khớp `operation_id` & `revision`) và hạn dùng signing/profile. Nếu thiếu hoặc lệch bất kỳ điều kiện nào, chuyển về `preflight` hoặc `BLOCKED` để kiểm lại thay vì resume mù.

### 8. Mở Gợi ý / Lời giải mẫu và đối chiếu `lesson-14-solution` (sau khi tự làm xong)
- Mở `💡 Gợi ý` và `🔑 Lời giải mẫu` trên Safari ([safari-solution.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-14/safari-solution.png)):
  - Gợi ý: *"Gắn artifact với revision và một ID của lần phát hành."*
  - Lời giải mẫu: *"Tag lesson-14-solution có graph fixture và bảng route. Với resume thật, kiểm state, revision, artifact và quyết định đã có trước khi giao lại node. Trạng thái chưa xác minh nên chuyển về preflight hoặc yêu cầu review."*
  → Khớp với thiết kế độc lập đã nêu ở mục 7.
- Fetch tag `lesson-14-solution` (`219ab7416bb7d5773a58278b3b87cfac5f681cf3`) để đối chiếu:
  - `git diff lesson-14-solution -- scripts/run-local-graph.sh` → rỗng hoàn toàn (khớp byte-for-byte).
  - `git show lesson-14-solution:docs/local-graph.md` → khớp đầy đủ bảng chuyển 3 node, state fields, cơ chế single-writer qua file tạm, `attempts = 0` khi `preflight` lỗi và phạm vi giữ nguyên app/fixture.

---

## Chỗ phải đoán
1. **Điền bảng khung `docs/local-graph.md`:** Khung mẫu trong bài dùng `[…]` cho cột `Node kế`, nên cần tự điền chi tiết tên các lý do lỗi (`MISSING_REFERENCE`, `INVALID_REFERENCE`, `MAKER_ERROR`, `EVALUATOR_ERROR`, `INVALID_VERDICT`) và tách rõ `ACCEPT` / `implement` / `STOP_BUDGET` / `BLOCKED` khớp với logic trong `scripts/run-local-graph.sh` và `scripts/graph-preflight.sh`.
2. **Tách nhãn nút `Copy` khi đọc từ Safari text:** Do đọc nội dung trang qua `text of front document as string`, cuối mỗi code block có dính chuỗi `Copy` của nút giao diện; cần loại bỏ chữ `Copy` ở dòng cuối block trước khi ghi file `scripts/run-local-graph.sh`.

---

## Phát hiện về nội dung bài
- **Không có lỗi mức `chặn`, `gây hiểu nhầm` hoặc `nhỏ`.** Mọi lệnh, đường dẫn file, tag `lesson-14-starter`, biến state, exit code (`0`/`1`/`2`) và kết quả dự kiến đều khớp chính xác khi chạy thực tế trên máy.

---

## Sự cố môi trường / công cụ
1. **Safari Apple Events JS bị tắt:** `do JavaScript` trả lỗi `Allow JavaScript from Apple Events` chưa bật (đúng như ghi chú môi trường). Đã đọc trang qua `text of front document as string` và thao tác UI qua `System Events`.
2. **Mở `<details>` trong Safari bằng Accessibility:** Gọi `click`, `perform action "AXPress"`, và `click at {x, y}` trực tiếp lên `AXDisclosureTriangle` của `💡 Gợi ý` và `🔑 Lời giải mẫu` không làm đổi trạng thái `value` (`false`). Cách khắc phục thành công là `set focused of e to true` rồi gửi phím Space (`key code 49`) qua `System Events`.

---

## Tự đánh giá
- **Đã hoàn thành:** Đầy đủ toàn bộ các bước của Bài 14: xác minh môi trường trống & trang Safari, clone `lesson-14-starter`, đo baseline tuyến tính, viết `docs/local-graph.md`, triển khai `scripts/run-local-graph.sh`, kiểm cú pháp `bash -n`, chạy đủ 3 mode (`normal` exit `0` / `ACCEPT` / `3` lượt, `stuck` exit `1` / `STOP_BUDGET` / `3` lượt, `blocked` exit `2` / `BLOCKED` / `0` lượt & 1 phần tử `history`), kiểm `git diff` bảo toàn các file ngoài phạm vi, hoàn thành quiz `5/5`, tự làm bài tập mở rộng trước khi mở lời giải và đối chiếu khớp `lesson-14-solution`.
- **Chưa hoàn thành:** Không có bước nào bị bỏ sót.
- **Kết luận:** Đạt đầy đủ mục tiêu của Bài 14.
