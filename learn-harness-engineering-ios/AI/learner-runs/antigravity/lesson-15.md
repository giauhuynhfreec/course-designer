# Báo cáo thực hành · Bài 15 · Tổng kết và đọc bàn giao

- **Lesson URL:** `http://127.0.0.1:8765/lessons/15-tong-ket.html`
- **Safari-verified URL:** `http://127.0.0.1:8765/lessons/15-tong-ket.html`
- **Safari-verified Title:** `Bài 15 · Tổng kết và đọc bàn giao`
- **Starter tag:** `lesson-15-starter` (`219ab7416bb7d5773a58278b3b87cfac5f681cf3` / `219ab74`)
- **Comparison tag (chỉ đọc sau khi tự làm xong):** `lesson-15-solution` (`504f8cdba9f7e8dcb55985e38fd16c942d899023` / `504f8cd`)
- **Starting directory:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-15-20261202-124212`
- **Timestamp:** `2026-12-02T12:42:35+07:00` → `2026-12-02T12:47:03+07:00`
- Session ID: `aa1ce7a2-88d7-4e10-bb61-146b6ca9bc6c`

---

## Nhật ký thực hiện từng bước

### 1. Kiểm tra thư mục bắt đầu & mở bài học trong Safari
- Kiểm tra thư mục trống:
  `ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-15-20261202-124212` → exit `0`, trống (`total 0`).
- Mở URL trong cửa sổ Safari mới bằng `osascript` và xác nhận:
  - `URL of current tab of front window`: `http://127.0.0.1:8765/lessons/15-tong-ket.html`
  - `name of current tab of front window`: `Bài 15 · Tổng kết và đọc bàn giao`
- Đọc nội dung trang render bằng `text of front document as string` (exit `0`), nắm rõ yêu cầu:
  - Bài đọc record, **không gọi Codex con**, **không mở Xcode hoặc Simulator**.
  - Clone `lesson-15-starter` vào `notes-lab`, đọc các record (`AGENTS.md`, `session-handoff.md`, `claude-progress.md`, `feature_list.json`), viết phiếu ngắn 4 mục ở thư mục cha để giữ checkout `notes-lab` sạch.
  - Làm quiz trộn toàn khóa (10 câu) và bài tập mở rộng trước khi mở `💡 Gợi ý` / `🔑 Lời giải mẫu`.

### 2. Clone starter & đọc record bàn giao Notes Lab
- Chạy chính xác lệnh trong bài:
  ```bash
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-15-20261202-124212
  git clone --single-branch --no-tags --branch lesson-15-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  ```
  → exit `0`, `HEAD` tại `219ab7416bb7d5773a58278b3b87cfac5f681cf3` (`219ab74`).
- Chạy các lệnh kiểm tra trong `notes-lab`:
  - `git status --short` → exit `0`, không có thay đổi.
  - `git rev-parse --short HEAD` → `219ab74`.
  - `cat AGENTS.md`, `cat session-handoff.md claude-progress.md` → exit `0`.
  - `jq -r '.features[] | [.priority, .id, .status, (.evidence | length)] | @tsv' feature_list.json`:
    - `1	open-source	passing	2`
    - `2	title-search	passing	1`
    - `3	highlight-matches	not_started	0`
    - `4	empty-search-message	not_started	0`
    - `5	long-fixture-tail	passing	3`
- Đọc chi tiết `feature_list.json`, `init.sh`, `verify.sh`, `docs/quality-document.md` để xác nhận tên các ca kiểm thực tế:
  - Package `NotesCore`: 5 package test pass (gồm `titleOnlyMatchReturnsTitleAndSource` và `titleAndBodyMatchKeepsOnlyMatchingBodyPassages`).
  - XCUITest trên iPhone 17 Pro Max / iOS 26.4 (từ Bài 12, source/test từ `4925a05`): 2 ca pass là `OpenSourceTests.testSearchOpensMatchingNote` (`open-source`) và `ImportTailTests.testSearchFindsImportedTail` (`long-fixture-tail`), cùng SwiftLint 0 violation / 6 file.
  - Hai mục `highlight-matches` (`priority: 3`) và `empty-search-message` (`priority: 4`) đều đang `not_started` với `0` evidence.

### 3. Viết phiếu bàn giao ngắn ở thư mục cha & kiểm tra checkout sạch
- Tạo `/Users/giauhuynh/HarnessLab-ios/agy-lesson-15-20261202-124212/handoff-ticket.md` (và lưu bản sao tại `evidence/lesson-15/handoff-ticket.md`) với đầy đủ 4 mục:
  1. **Lệnh startup, lệnh verify và cách chọn simulator:** `./init.sh`, `xcrun simctl list devices available`, `./verify.sh <Simulator UUID>` (ghi nhận UUID lịch sử Bài 12 `F945DC36-159E-457A-8E93-DC0D4C826563`), đợi lệnh thoát trước khi đọc result bundle ngoài checkout (`AGENTS.md`, `session-handoff.md`).
  2. **Kết quả đã ghi, file nguồn và phạm vi đã kiểm:** Ghi rõ đây là **evidence lịch sử từ Bài 12** (không phải lượt verify mới ở Bài 15); từ `claude-progress.md`, `session-handoff.md`, `feature_list.json`: 5 package test pass, 0 lỗi lint, 2 XCUITest pass (`OpenSourceTests.testSearchOpensMatchingNote` và `ImportTailTests.testSearchFindsImportedTail`) trên iPhone 17 Pro Max / iOS 26.4; chưa kiểm thiết bị thật, chưa kiểm `highlight-matches` và `empty-search-message`.
  3. **Verdict về đề nghị đổi trạng thái, evidence còn thiếu:** **Từ chối** đổi `highlight-matches` sang `passing`, giữ nguyên `not_started` vì 2 XCUITest lịch sử chỉ kiểm mở nguồn và tìm đoạn cuối, thiếu test và evidence xác minh phần chữ khớp được tô đậm trên UI.
  4. **Việc kế, tiêu chí kiểm và hành vi phải giữ:** Chọn `highlight-matches` (`priority: 3`, việc `not_started` ưu tiên cao nhất theo `single_active_feature: true`); tiêu chí kiểm là nhập query khớp một phần đoạn trích và xác minh phần khớp được tô đậm trên UI cùng `./verify.sh` xanh trên revision mới; giữ nguyên `noteID`, fixture và hành vi mở nguồn (`open-source`, `title-search`, `long-fixture-tail`).
- Kiểm tra checkout sạch trong `notes-lab`:
  - `git diff --exit-code HEAD` → exit `0`.
  - `git status --short` → exit `0`, output rỗng (`CLEAN_OK`).

### 4. Làm lại & hoàn thành Quiz trộn toàn khóa (10/10) và Bài tập mở rộng
- Vì Safari ban đầu hiển thị sẵn `Đúng 10/10` từ `localStorage`, đã dùng `System Events` bấm toàn bộ 10 nút `Làm lại câu này` (`Clicked Làm lại câu này count: 10`), sau đó tự chọn đáp án cho cả 10 câu qua UI (`Clicked quiz answers: 10`):
  1. So hai lượt Codex có và thiếu harness → `Cùng yêu cầu, điều kiện đo và toolchain`
  2. Agent mất thời gian đọc ghi chú UI khi chỉ cần kiểm build → `Dùng AGENTS.md ngắn trỏ tới tài liệu build`
  3. Phiên mới có thể đọc handoff tốt nhất từ đâu → `Từ record trong repo ghi lệnh, evidence và phạm vi bước tiếp`
  4. Không có simulator phù hợp ngay đầu phiên → `Chốt BLOCKED và ghi cách kiểm hoặc khôi phục destination`
  5. Có hai feature cùng trạng thái not_started → `Chọn một việc sẵn sàng theo priority và ghi phạm vi`
  6. Package và build xanh, XCUITest mở nguồn đỏ sau import → `Revise, giữ evidence đỏ của ca mở nguồn`
  7. Tìm thấy ít đoạn sau import, log nào có ích nhất → `Số đoạn ở parse, store và số kết quả, gắn với cùng lượt chạy`
  8. Bàn giao nói startup chạy được, phép kiểm sát nhất → `Chạy startup từ clone sạch của checkpoint cần bàn giao`
  9. Maker trả candidate chưa đạt sau hết budget → `Ghi STOP_BUDGET cùng feedback cuối`
  10. Preflight không đọc được reference của graph → `preflight → BLOCKED, 0`
- Xác nhận lại trên Safari rendered text: `🧠 Quiz trộn toàn khóa Đúng 10/10` và `✅ Đã hoàn thành (2026-12-02)`.
- Tự hoàn thành `🏋️ Bài tập mở rộng` tại `/Users/giauhuynh/HarnessLab-ios/agy-lesson-15-20261202-124212/extension-exercise.md` (bản sao tại `evidence/lesson-15/extension-exercise.md`) theo đúng khung 4 dòng cho feature giả định `offline-note-sync` cùng phép kiểm phiên sau bắt buộc phải chạy lại (`./init.sh` và `./verify.sh <Simulator UUID>` trên checkout sạch).

### 5. Mở Gợi ý, Lời giải mẫu & đối chiếu `lesson-15-solution` (sau khi tự làm xong)
- Dùng `System Events` focus vào hai `AXDisclosureTriangle` (`💡 Gợi ý`, `🔑 Lời giải mẫu`) và gửi Space (`key code 49`) để mở cả hai phần trong Safari; chụp màn hình kiểm chứng (`evidence/lesson-15/safari-expanded-2.png`).
- `🔑 Lời giải mẫu` hướng dẫn đối chiếu phiếu với `docs/recap-handoff-review.md` ở tag `lesson-15-solution`.
- Clone `lesson-15-solution` vào thư mục đối chiếu riêng `notes-lab-solution` (`504f8cdba9f7e8dcb55985e38fd16c942d899023` / `504f8cd`, giữ nguyên `notes-lab` ở `lesson-15-starter`) và đọc `docs/recap-handoff-review.md`:
  - Mục 1 (Startup/Verify/Simulator): Khớp hoàn toàn (`./init.sh`, `xcrun simctl list devices available`, `./verify.sh <Simulator UUID>`, đợi thoát trước khi đọc result bundle, nguồn `AGENTS.md` và `session-handoff.md`).
  - Mục 2 (Kết quả lịch sử & phạm vi): Khớp hoàn toàn (`claude-progress.md` ghi verify exit 0 trên iPhone 17 Pro Max / iOS 26.4, 5 package test pass, 0 SwiftLint violation, 2 XCUITest pass cho mở nguồn và tìm đoạn cuối; chưa kiểm thiết bị thật, highlight hoặc empty state).
  - Mục 3 (Verdict): Khớp hoàn toàn (giữ `highlight-matches` ở `not_started` vì 0 evidence trong `feature_list.json` và cần test xác minh phần chữ khớp được tô đậm).
  - Mục 4 (Việc kế & hành vi giữ): Khớp hoàn toàn (chọn `highlight-matches` priority 3; giữ noteID, fixture và hành vi mở nguồn; chờ ca liên quan pass và có evidence đúng revision mới đổi trạng thái).

### 6. Bằng chứng đã lưu
- [handoff-ticket.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-15/handoff-ticket.md)
- [extension-exercise.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-15/extension-exercise.md)
- [safari-lesson-15.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-15/safari-lesson-15.png)
- [safari-expanded.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-15/safari-expanded.png)
- [safari-expanded-2.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-15/safari-expanded-2.png)

---

## Chỗ phải đoán

- Không có điểm mơ hồ cản trở. Chỉ tự đặt tên file phiếu ngắn ở thư mục cha là `handoff-ticket.md` (vì bài chỉ yêu cầu viết phiếu ngắn ở thư mục cha để giữ checkout sạch mà không ép tên file cụ thể) và tự chọn feature ví dụ `offline-note-sync` cho mục `🏋️ Bài tập mở rộng`.

## Phát hiện về nội dung bài

- **`[nhỏ]`** Trang Bài 15 khi mở lần đầu hiển thị sẵn quiz `Đúng 10/10` và trạng thái `✅ Đã hoàn thành (2026-12-02)` do `localStorage` của trình duyệt còn lưu trạng thái từ phiên trước; người học mới có thể bấm `Làm lại câu này` từng câu để tự kiểm tra lại (đã thực hiện đầy đủ 10/10 câu trong lượt này).
- Không phát hiện lỗi `chặn` hoặc `gây hiểu nhầm` trong nội dung bài học.

## Sự cố môi trường / công cụ

- `click` AppleScript hoặc tọa độ chuột qua `System Events` lên `AXDisclosureTriangle` (`💡 Gợi ý`, `🔑 Lời giải mẫu`) không mở được thẻ `<details>` trong Safari vì element này chỉ expose `AXShowMenu` và `AXScrollToVisible` (không có `AXPress`). Đã khắc phục bằng cách đặt focus (`set focused of e to true`) rồi gửi phím Space (`key code 49`), mở thành công cả hai mục và xác minh qua `safari-expanded-2.png`.
- Python môi trường không có sẵn module `Quartz` (`ModuleNotFoundError: No module named 'Quartz'`), đã chuyển sang dùng `System Events` AppleScript.
- `do JavaScript` của Safari bị tắt trên máy (hành vi môi trường chuẩn), nên toàn bộ việc đọc và tương tác đều dùng `text of front document as string` và `System Events`.

## Tự đánh giá

- **Đã hoàn thành đầy đủ tất cả yêu cầu Bài 15:** đọc trang render trên Safari, clone sạch `lesson-15-starter` (`219ab74`) vào `notes-lab`, giữ checkout sạch hoàn toàn (`git diff --exit-code HEAD` exit `0`, `git status --short` rỗng), không gọi Codex con hay mở Xcode/Simulator đúng chỉ dẫn bài, hoàn thành phiếu bàn giao 4 mục ở thư mục cha, làm lại và đạt `10/10` quiz toàn khóa qua UI Safari, hoàn thành bài tập mở rộng, và sau đó đối chiếu khớp hoàn toàn với `docs/recap-handoff-review.md` ở `lesson-15-solution` (`504f8cd`).
- **Mục tiêu bài học:** Đạt trọn vẹn — nắm chắc quy trình nhận bàn giao từ bộ ba record (`AGENTS.md`, `session-handoff.md`, `claude-progress.md`) + `feature_list.json`, phân biệt evidence lịch sử với xác minh hiện tại và chốt đúng bước tiếp theo.
