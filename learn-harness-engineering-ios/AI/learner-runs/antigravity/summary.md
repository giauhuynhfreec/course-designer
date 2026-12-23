# Tổng kết Học thử độc lập 15 bài — Harness Engineering cho iOS Developer (Antigravity)

- **Goal**: Học thử độc lập đủ 15 bài bằng Antigravity, bắt đầu từ bài 10, có report và bằng chứng thực hành cho từng bài
- **Thư mục khóa học**: `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios`
- **Commit kiểm định**: `2a22fb616850e65a9689e98ca6791c1e4025172b` (`2a22fb6`)
- **Repo thực hành**: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- **Phương pháp cô lập**: Mỗi bài chạy bằng một subagent `ios-course-learner` mới tinh, bắt đầu từ thư mục trống riêng dưới `~/HarnessLab-ios/`, chỉ nhận brief gồm URL bài học, starter tag, thư mục trống và đường dẫn report/evidence; đọc bài từ Safari render (không đọc HTML nguồn hoặc report Codex cũ trên ổ đĩa).
- **Model subagent**: Bài 10 & 01 dùng `inherit` (execution model); Bài 02–09 & 11–15 dùng `flash` theo chỉ định của người dùng.

---

## 1. Kết quả tổng thể

- **Tổng số bài đã chạy**: **15 / 15**
- **Đạt**: **15 / 15** (`01`–`15`)
- **Chưa đạt**: **0 / 15**
- **Tình trạng dọn dẹp**: Toàn bộ 15 thư mục thực hành đã kiểm tra sạch tiến trình nền, đóng cửa sổ Safari/Simulator phát sinh, giữ nguyên Xcode của người dùng, và chuyển vào `~/HarnessLab-ios/_done/`.

## 2. Bảng tổng hợp 15 bài

| Bài | Tiêu đề | Model | Session ID | Starter Tag | Trạng thái | Report | Tóm tắt bằng chứng & phát hiện chính |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Model mạnh vẫn có thể thất bại | `inherit` | `742386ce-4033-4bb2-98d5-bf979a83d20f` | `lesson-01-starter` | Đạt | [lesson-01.md](lesson-01.md) | Baseline `codex exec` vướng sandbox SwiftPM + lọt lỗi compile Swift 6 (`EXIT_CODE=1`); Harness `./init.sh` + `codex exec` pass 4/4 (`EXIT_CODE=0`). Quiz 3/3. Ghi 2 `[nhỏ]`. |
| 02 | Năm subsystem của harness | `flash` | `8abcef1f-815e-4be6-b71b-52213fc92948` | `lesson-02-starter` | Đạt | [lesson-02.md](lesson-02.md) | `./verify.sh` starter lỗi `exit=70` (`Notes Lab Device`); ablation 1 biến qua `iPhone 17 Pro Max,OS=26.4` + timeout 10 + nhãn `[1/2][2/2]` -> `exit=0` (`BUILD SUCCEEDED`). Quiz 4/4. Không có lỗi nội dung. |
| 03 | Repo là nguồn thông tin chính | `flash` | `e7b6f3e3-41fc-4c7e-a013-729ee3cebeb7` | `lesson-03-starter` | Đạt | [lesson-03.md](lesson-03.md) | `before.md` (4 `exec`, 9 file) -> thêm `PRODUCT.md`, `ARCHITECTURE.md`, cập nhật `AGENTS.md` -> `after.md` (2 `exec`, 8 file dẫn qua bản đồ); `./init.sh` 2/2. Quiz 4/4. Ghi 1 `[nhỏ]`. |
| 04 | Instructions theo lớp | `flash` | `32c4756a-50c9-468b-b18d-ef8b19d649a1` | `lesson-04-starter` | Đạt | [lesson-04.md](lesson-04.md) | `build-before.md` (6 repo file) -> tách `AGENTS.md` + `CLAUDE.md` + `docs/{build,ui-verification}.md` -> `build-after.md` (2 file), `ui-audit.md` (8 file); `./init.sh` 2/2. Quiz 3/3. Ghi 3 `[nhỏ]`. |
| 05 | Nối trạng thái qua hai phiên | `flash` | `fb81e90f-615b-4eb8-b034-9b25c0abce6b` | `lesson-05-starter` | Đạt | [lesson-05.md](lesson-05.md) | `audit-before.md` (1/5 raw) -> viết handoff Phiên A -> Phiên B thêm test đỏ `titleOnlyMatchKeepsSourceID()` (`exit=1`) -> chốt handoff -> `audit-after.md` (5/5). Quiz 4/4. Ghi 2 `[nhỏ]`. |
| 06 | Khởi động phiên bằng preflight | `flash` | `a76cd2ee-63cc-4445-b454-e97f5eabb40b` | `lesson-06-starter` | Đạt | [lesson-06.md](lesson-06.md) | 4 lượt đo: thiếu script (`127`), toolchain thật (`0` READY 2/2), thiếu tool (`127`), package fail (`1`); `init.sh` khớp 100% `lesson-06-solution` + tạo `docs/startup-readiness.md`. Ghi 1 `[nhỏ]`. |
| 07 | Giữ phạm vi một feature | `flash` | `27d41df2-e3c6-4fb9-85e2-226d8bd0a390` | `lesson-07-starter` | Đạt | [lesson-07.md](lesson-07.md) | WIP `3 -> 1 -> 0` (`1/3` tập đầu), thêm 2 test đỏ (`exit=1`) -> sửa `NotesSearch.matches` -> pass 4/4 (`exit=0`), diff ngoài `NotesCore` rỗng. Quiz 5/5. Ghi 1 `[nhỏ]`. |
| 08 | Feature list là dữ liệu điều khiển | `flash` | `ed1e9474-32fc-4732-be97-7387338bb4fa` | `lesson-08-starter` | Đạt | [lesson-08.md](lesson-08.md) | `jq` gate starter `exit=5` -> `in_progress` + `verification` -> `swift test --filter` pass 2/2 -> `evidence` + `passing` -> gate `0` & negative stdin `5`. Quiz 5/5. Ghi 1 `[nhỏ]`. |
| 09 | Chặn tuyên bố hoàn thành sớm | `flash` | `d8d7c7ab-da9f-4411-b406-a847ef5b0587` | `lesson-09-starter` | Đạt | [lesson-09.md](lesson-09.md) | Lớp 1 `parse_exit=0`, Lớp 2 `./init.sh` 4/4 + `BUILD SUCCEEDED`, Lớp 3 XCUITest fail `65` tại `OpenSourceTests.swift:17` (alert thiếu `verification`); `docs/evaluator-rubric.md` Revise (`0,2,2,1,1,2`). Quiz 5/5. Ghi 2 `[nhỏ]`. |
| 10 | Kiểm đường đi thật bằng XCUITest | `inherit` | `d15d32fd-7d71-4c22-99fd-8cfc1a8d5733` | `lesson-10-starter` | Đạt | [lesson-10.md](lesson-10.md) | *(Pilot)* Restore `project.yml` + `NotesLabUITests`; XCUITest `testSearchOpensMatchingNote` đỏ (`exit=65`, `OpenSourceTests.swift:19`) sau tap `open-source-simulator:0` (mở nhầm `note-detail-testing`) -> sửa `detail(note)` -> xanh (`exit=0`), diff vs solution rỗng. Quiz 3/3. Ghi 1 `[nhỏ]`. |
| 11 | Quan sát lỗi runtime bằng bằng chứng | `flash` | `5efcdf92-f0d4-4972-9845-31a8f682644b` | `lesson-11-starter` | Đạt | [lesson-11.md](lesson-11.md) | `before` fail `65` -> `observed` gắn `OSLog` giữ `.prefix(2)` (`3->2`, `resultCount=0`) -> tách `NoteFixture.parse` (`5/5` + `rg_exit=1`) -> `fixed` `TEST SUCCEEDED` (`3->3`, `resultCount=1`). Quiz 5/5. Ghi 2 `[nhỏ]`. |
| 12 | Bàn giao sạch và capstone | `flash` | `b58515bb-658a-41d9-8885-18a38edef79a` | `lesson-12-starter` | Đạt | [lesson-12.md](lesson-12.md) | Clean state `2/5 -> 5/5`, SwiftLint 0/6 files, XCUITest 2/2 `TEST SUCCEEDED`, cleanup `debug-session.log` 2 lần idempotent, commit `capstone-handoff`, clone `notes-receiver` chạy `codex exec` + `./init.sh` 5/5. Quiz 5/5. Ghi 1 `[nhỏ]`. |
| 13 | Loop có evaluator và điểm dừng | `flash` | `9e761260-e535-4a0a-976e-4d1f3cf85db1` | `lesson-13-starter` | Đạt | [lesson-13.md](lesson-13.md) | 3 vòng thủ công -> `docs/local-loop-goal.md` + `scripts/run-local-loop.sh` (`normal 3` ACCEPT `0`, `stuck 3` STOP_BUDGET `1`, `normal 4` BLOCKED `2`), `cmp -s` candidate khớp 100%, khớp `lesson-13-solution`. Quiz 5/5. Ghi 2 `[nhỏ]`. |
| 14 | Graph có nhánh blocked | `flash` | `03f6cb49-1d86-485f-a814-8fe0113a79b8` | `lesson-14-starter` | Đạt | [lesson-14.md](lesson-14.md) | Tuyến tính `1` -> `docs/local-graph.md` + `scripts/run-local-graph.sh` (`normal` `0`/`ACCEPT`/3, `stuck` `1`/`STOP_BUDGET`/3, `blocked` `2`/`BLOCKED`/attempts=0), khớp byte-for-byte `lesson-14-solution`. Quiz 5/5. Không có lỗi nội dung. |
| 15 | Tổng kết | `flash` | `aa1ce7a2-88d7-4e10-bb61-146b6ca9bc6c` | `lesson-15-starter` | Đạt | [lesson-15.md](lesson-15.md) | Checkout sạch `219ab74`, viết phiếu bàn giao 4 mục ở thư mục cha (`handoff-ticket.md`) từ chối đổi `highlight-matches` sang `passing`, quiz trộn 10/10, đối chiếu khớp `docs/recap-handoff-review.md` (`lesson-15-solution`). Ghi 1 `[nhỏ]`. |

---

## 3. Danh sách vấn đề cần tác giả xử lý (phân theo mức độ)

### Mức `chặn`
- **Không có (0 vấn đề).** Tất cả 15 bài đều hoàn thành được từ starter tag đúng quy trình.

### Mức `gây hiểu nhầm`
- **Không có (0 vấn đề).**

### Mức `nhỏ` (19 điểm nhỏ rải qua 13 bài; Bài 02 và Bài 14 không ghi nhận vấn đề)
1. **Bài 01** ([lesson-01.md](lesson-01.md)):
   - Trạng thái quiz trong trình duyệt lưu sẵn ở `localStorage` từ phiên trước (`Đúng 3/3`), phải bấm `Làm lại câu này`; khi đọc text thuần (`text of front document`), lời giải thích ẩn của quiz có thể đọc được trước khi chọn.
   - Mục `Tự kiểm lại từ Terminal thường` chỉ nêu trường hợp baseline chưa có test target (`no tests found`), trong khi khi Codex tự tạo `NotesCoreTests` nhưng bị sandbox chặn SwiftPM compile thì kết quả chạy ngoài Terminal lại là compile error (`EXIT_CODE=1`).
2. **Bài 03** ([lesson-03.md](lesson-03.md)):
   - Bước cuối nhắc *"Trạng thái passing của open-source là evidence từ checkpoint bài 10..."*, nhưng trong tag `lesson-03-starter`, `feature_list.json` và `claude-progress.md` đang ghi lịch sử của Bài 01–02 (chưa qua Bài 10).
3. **Bài 04** ([lesson-04.md](lesson-04.md)):
   - Mục `🏋️ Bài tập mở rộng` thiếu đoạn đề bài phía trên hai hộp thu gọn `💡 Gợi ý` và `🔑 Lời giải mẫu` — người học chỉ biết nhiệm vụ là gì sau khi mở `💡 Gợi ý`.
   - Khối `<details>` `Khung câu trong AGENTS.md` ở Bước 3 mặc định đóng, dễ bị bỏ sót nếu đọc bằng công cụ plain-text không bấm mở `<details>`.
   - `🔑 Lời giải mẫu` nhắc *"Chuyển quy tắc signing sang tài liệu build..."*, trong khi `lesson-04-starter` thực tế không có dòng signing nào ở `AGENTS.md`.
4. **Bài 05** ([lesson-05.md](lesson-05.md)):
   - Câu 1 của quiz nhắc tới `README` (*"Có lệnh verify trong README..."*), trong khi `lesson-05-starter` dùng `AGENTS.md`, `docs/build.md`, `docs/ui-verification.md` và không có `README.md`.
   - Bước `Chốt handoff sau khi tái hiện test đỏ` chỉ nhắc quay lại `claude-progress.md` và `session-handoff.md`, chưa nhắc cập nhật câu phạm vi trong `DECISIONS.md` nếu Phiên A đã ghi ranh giới tạm ở đó.
5. **Bài 06** ([lesson-06.md](lesson-06.md)):
   - Trong `lesson-06-starter`, `AGENTS.md` và `session-handoff.md` đã nhắc sẵn `./init.sh` dù starter chủ đích xóa `init.sh` (`exit=127` ở bước 1) — dù minh họa đúng ý "không tin tài liệu cũ", có thể chú thích ngắn để người học đỡ khựng.
6. **Bài 07** ([lesson-07.md](lesson-07.md)):
   - Định dạng `task-prompt.md` trong bài dùng 5 nhãn mục (`# Bước kế`), hơi khác bản rút gọn 4 gạch đầu dòng không nhãn ở tag `lesson-07-solution`.
7. **Bài 08** ([lesson-08.md](lesson-08.md)):
   - `🏋️ Bài tập mở rộng` chưa nhắc lại ngắn gọn rằng với trạng thái `not_started` hoặc `blocked` thì `evidence` để `[]` và thông tin runtime thiếu đặt ở `notes`/blocker.
8. **Bài 09** ([lesson-09.md](lesson-09.md)):
   - `🔑 Lời giải mẫu` nhắc `Tag lesson-09-solution có phiếu evaluator`, nhưng lệnh clone đầu bài dùng `--single-branch --no-tags`, nên cần `git fetch` tag đó nếu muốn đối chiếu.
   - `docs/ui-verification.md` trong starter có câu *"Xem bài 10 để chạy XCUITest trên Simulator"* dù Bài 09 đã chạy XCUITest trực tiếp.
9. **Bài 10** ([lesson-10.md](lesson-10.md)):
   - Hai `<details>` kỹ thuật (`Mở bảng phân loại output khi review` và `Nếu bạn để agent sửa file`) mặc định đóng khi tải trang; công cụ đọc plain-text nếu không chủ động bung `<details>` sẽ bỏ sót.
10. **Bài 11** ([lesson-11.md](lesson-11.md)):
    - Văn bản mục `Chốt contract và tái hiện trên starter` nói *"ba mục: phạm vi, verification, phần loại trừ"*, nhưng khung mẫu ngay bên dưới có bốn gạch đầu dòng (`Phạm vi`, `Đạt khi`, `Loại trừ`, `Evidence`).
    - Lệnh `rg -n '^import (SwiftUI|UIKit|OSLog)' NotesCore/Sources` trả exit `1` khi sạch; nếu gộp vào chuỗi `&&` sẽ ngắt lệnh in phía sau.
11. **Bài 12** ([lesson-12.md](lesson-12.md)):
    - `docs/clean-state-checklist.md` commit ở Bước 4 trước khi clone `notes-receiver` ở Bước 5, nên khi `codex exec` đọc ở Bước 5 trước khi chạy `./init.sh`, Codex báo trung thực là chưa có kết quả Startup trên clone mới — có thể ghi chú rõ trong bài để người học không tưởng thiếu sót.
12. **Bài 13** ([lesson-13.md](lesson-13.md)):
    - Gợi ý mở rộng *"thử bổ sung bốn trường này vào phần đầu trace"* chưa chỉ rõ quy ước format (`# key=value` hay thêm cột mới) để khỏi lệch định dạng `loop-state.tsv`.
    - Bảng tổng kết cuối bài ghi dòng thủ công là `PASS ở evaluator` trong khi 3 dòng controller kèm exit code (`ACCEPT · exit 0`, ...).
13. **Bài 15** ([lesson-15.md](lesson-15.md)):
    - Trang mở lần đầu hiển thị sẵn quiz `Đúng 10/10` và `✅ Đã hoàn thành` từ `localStorage` trên origin `127.0.0.1:8765` (tình trạng chung ở nhiều bài nếu người dùng/phiên trước đã làm quiz trên cùng trình duyệt).

---

## 4. Sự cố môi trường / công cụ (tách riêng khỏi lỗi bài học)

1. **Safari Apple Events `do JavaScript` bị tắt & tương tác `<details>`**:
   - `Allow JavaScript from Apple Events` tắt trên Safari, nên các phiên người học dùng `text of front document as string` và `System Events` (Accessibility).
   - `AXDisclosureTriangle` của WebKit chỉ expose `AXShowMenu` và `AXScrollToVisible` (không có `AXPress`); gọi `click`/`AXPress` không bung `<details>`. Giải pháp ổn định mà các phiên tìm ra là `AXScrollToVisible` + `AXFocused = true` + phím Space (`key code 49`), hoặc `CGEvent` click tại tọa độ phần tử khi Safari ở màn hình chính.
   - `entire contents of webArea` chậm/timeout (>10s) trên trang dài; duyệt giới hạn độ sâu hoặc truy cập theo chỉ số group xử lý trong <1s.
2. **Safari `localStorage` giữ kết quả quiz từ phiên trước**:
   - Trên `http://127.0.0.1:8765`, nhiều bài (01, 04, 06, 07, 10, 11, 13, 15) mở lên đã thấy trạng thái `Đúng N/N` sẵn; các phiên đã xử lý bằng cách bấm `Làm lại câu này` trước khi tự làm (trừ Bài 06 & 13 kiểm tra chéo đáp án thay vì reset nút UI).
3. **Cấu hình Codex global & sandbox trên máy**:
   - `~/.codex/AGENTS.md` (symlink tới `/Users/giauhuynh/ai-skills/global/AGENTS.md`) có rule gọi subagent `reviewer` dùng `gpt-6.2-sol`, gây thông báo không hỗ trợ `gpt-6.2-sol` trong phiên `codex exec -m gpt-6-luna` (Bài 01) và đôi khi Codex nạp skill global ngoài repo (`using-superpowers/SKILL.md` ở Bài 04) — đã tách thành nhiễu môi trường.
   - Trong `codex exec --sandbox workspace-write` (Bài 01 baseline), `swift test` bị chặn `~/.cache/clang/ModuleCache` và `sandbox-exec: sandbox_apply: Operation not permitted` nếu thiếu đồng thời `--disable-sandbox` + `CLANG_MODULE_CACHE_PATH` (chính là điều `./init.sh` giải quyết).
   - Trong `codex exec --sandbox read-only` (Bài 05), `git`/`xcodebuild` in cảnh báo `confstr()` / `/tmp/xcrun_db-*`, nhưng không ảnh hưởng exit `0` hay output.
4. **Cửa sổ nền / Simulator / Focus**:
   - Thông báo Microsoft Teams từng cướp focus đúng lúc bắn `CGEvent` ở Bài 04 (đã khắc phục bằng activate Safari trước khi click).
   - Bài 11 boot Simulator `iPhone 17 Pro Max` (`F945DC36-159E-457A-8E93-DC0D4C826563`) khiến `DTService` giữ `cwd` checkout; điều phối viên đã `xcrun simctl shutdown` sạch trước khi dời thư mục sang `_done/`.

---

## 5. Đánh giá dưới góc độ iOS Developer: Mức độ bao phủ so với `https://github.com/walkinglabs/learn-harness-engineering`

Qua đối chiếu trực tiếp 15 báo cáo thực hành của khóa iOS với cấu trúc chương trình gốc tại `walkinglabs/learn-harness-engineering` (14 Lectures `L01–L14`, 8 Projects `P01–P08`, `docs/en/resources/` gồm `templates/`, `reference/`, `openai-advanced/`, cùng `skills/harness-creator` và `tools/audit-harness.sh`):

### 5.1 Bảng đối chiếu bao phủ kiến thức

| Mảng kiến thức trong `walkinglabs/learn-harness-engineering` | Bài tương ứng ở khóa iOS | Mức bao phủ | Nhận xét từ góc độ iOS Developer |
| --- | --- | --- | --- |
| **L01 / P01**: Model mạnh vẫn thất bại; baseline vs minimal harness | Bài 01 | **Đầy đủ + thực hành** | Bản địa hóa rất tốt: cho chạy `codex exec` thật trên `NotesCore`, thấy rõ việc sandbox chặn SwiftPM module cache và lọt lỗi Swift 6 type inference khi thiếu `./init.sh` + TDD. |
| **L02**: 5 subsystem của harness (Instructions, Tools, Environment, State, Feedback) | Bài 02 | **Đầy đủ + thực hành** | Gắn thẳng vào bài toán iOS thật (`-destination 'platform=iOS Simulator,...'` lỗi `exit=70`, kiểm `xcrun simctl` + `deploymentTarget` trong `project.yml`, ablation 1 biến). |
| **L03 / P02**: Repo là system of record (`PRODUCT.md`, `ARCHITECTURE.md`) | Bài 03 | **Đầy đủ + thực hành** | Đo trực tiếp `before.md` vs `after.md` trên `codex exec` (giảm số lần gọi `exec` và mở file thừa), không chỉ nói lý thuyết. |
| **L04**: Progressive disclosure, tách instructions theo lớp (`AGENTS.md`, `CLAUDE.md`, `docs/*`) | Bài 04 | **Đầy đủ + thực hành** | Tách rõ rule build (`project.yml`, `xcodegen`, Simulator) với rule UI (`XCUITest`, `.xcresult`) để task package `NotesCore` không tốn context vô ích. |
| **L05 / P03**: Multi-session continuity (`claude-progress.md`, `session-handoff.md`, `DECISIONS.md`) | Bài 05 | **Đầy đủ + thực hành** | Thử 2 phiên nối tiếp + chấm audit `1/5 -> 5/5` bằng `codex exec`, giữ được hợp đồng `SearchMatch.noteID` giữa package và SwiftUI. |
| **L06**: Initialization / Preflight phase (`init.sh`, `READY` vs `BLOCKED`) | Bài 06 | **Đầy đủ + thực hành** | Mô phỏng đủ 3 nhánh (`READY`, thiếu tool `127`, package fail `1`), tách rõ giới hạn `READY` package với Simulator/UI. |
| **L07 / P04**: Scope discipline (`WIP = 1`), single-feature | Bài 07 | **Đầy đủ + thực hành** | Đo 3 mốc WIP `3 -> 1 -> 0`, phân biệt cohort khi báo cáo (`1/3` vs `1/1`), khóa diff ngoài `NotesCore` bằng `git diff --exit-code`. |
| **L08**: Machine-readable `feature_list.json` & pass-state gating | Bài 08 | **Đầy đủ + thực hành** | Dùng script `jq` (`check-feature-list.jq`) ép ràng buộc `verification` và `evidence`, kèm negative test qua stdin. |
| **L09 / P05**: Verification gaps, evaluator rubric (`Accept`/`Revise`/`Block`) | Bài 09 | **Đầy đủ + thực hành** | 3 lớp kiểm (Static -> Package/Build -> XCUITest); lật mặt lỗi thiếu fixture `"verification"` dù package test xanh 4/4. |
| **L10**: End-to-end testing thay đổi kết quả | Bài 10 | **Đầy đủ + thực hành** | Thực hành XCUITest thật trên Simulator: tái hiện test đỏ đúng assertion sau khi chạm `"Mở nguồn"` (`note-detail-testing` thay vì `note-detail-simulator`), sửa 1 dòng trong `NotesLabApp.swift` rồi chạy xanh cùng test. |
| **L11 / P06**: Runtime observability, Sprint Contract, Evaluator Rubric | Bài 11 | **Đầy đủ + thực hành** | Rất sát thực tế iOS: dùng `OSLog` + `xcrun simctl spawn log show` khoanh vùng mất đoạn `3 -> 2` tại `import_parse`, tách `NoteFixture.parse` vào `NotesCore` và kiểm ranh giới không `import SwiftUI/OSLog` bằng `rg`. |
| **L12**: Clean handoff, idempotent cleanup, Quality Document, nhận bàn giao từ clone mới | Bài 12 & 15 | **Đầy đủ + thực hành** | Tích hợp `SwiftLint`, `.xcresult` summary, idempotent cleanup, `clean-state-checklist.md`, `quality-document.md`, clone `notes-receiver` chạy `codex exec` + `./init.sh`, và bài tập đọc bàn giao tổng kết (Bài 15). |
| **L13 / P07**: Automated Loops (`/goal`, timer `/loop`, `worktrees`, `connectors`, maker-checker separation thật) | Bài 13 | **Một phần (mô phỏng script)** | Truyền đạt được khái niệm Goal + Evaluator độc lập + `ACCEPT`/`STOP_BUDGET`/`BLOCKED`, **nhưng** thực hành chỉ chạy trên script giả lập JSON (`make-loop-candidate.sh` / `evaluate-loop-candidate.sh`), **chưa** chạy một vòng lặp tự động thật nối `codex exec` với `xcodebuild` hoặc `timer`/cron `/loop` hay `git worktree`. |
| **L14 / P08**: Graph Engineering (nodes, edges, state, `blocked` route, **parallel fan-out/fan-in**, **human-in-the-loop approval**) | Bài 14 | **Một phần (chỉ single-branch + rollback + blocked)** | Thực hành tốt single-writer `state.json`, nhánh `preflight -> BLOCKED`, retry edge; **nhưng** mới ở mức graph tuyến tính có rẽ nhánh trên script fixture, **chưa có thực hành parallel fan-out/fan-in** và **human-in-the-loop pause/resume thật** như P08 ở khóa gốc (phần release approval mới dừng ở bài tập mở rộng trên giấy). |
| **Tools & Skills tái sử dụng** (`tools/audit-harness.sh`, `skills/harness-creator`, `reference/initializer-agent-playbook.md`, `openai-advanced/`) | (Rải trong các bài) | **Chưa có đóng gói riêng** | Khóa iOS có các script bài học (`check-feature-list.jq`, `init.sh`, `verify.sh`), nhưng chưa cung cấp bộ tool `audit-harness` tổng quát hay skill/initializer template độc lập để dev mang sang repo iOS khác ngay. |

### 5.2 Nhận xét thẳng từ góc độ iOS Developer

**Điểm khóa học làm rất tốt:**
1. **Không dịch chay lý thuyết web/Electron sang iOS**: Toàn bộ 15 bài xoay quanh đúng các điểm đau của iOS developer khi dùng coding agent: SwiftPM sandbox module cache (`CLANG_MODULE_CACHE_PATH` + `--disable-sandbox`), `XcodeGen` (`project.yml` là nguồn, `.xcodeproj` là artifact sinh lại), `xcrun simctl` chọn destination theo `deploymentTarget`, đọc `.xcresult` qua `xcresulttool`, bóc logic thuần ra `NotesCore` để test nhanh trên macOS mà không phụ thuộc `SwiftUI`/`OSLog`, và dùng `OSLog` + `log show` cho XCUITest.
2. **Nhịp học 15 bài liền mạch hơn 14 Lecture + 8 Project tách rời**: Mỗi bài vừa có mô hình tư duy, vừa bắt tay đo trước/sau bằng số liệu cụ thể (`exit code`, số file mở, `xcresult`, log dòng).

**Khoảng trống kiến thức / thực hành còn thiếu khi áp dụng vào dự án iOS production:**
1. **Chưa thực hành Loop & Graph chạy agent thật trên Xcode/Simulator (Bài 13–14)**: Dev học xong hiểu kiến trúc loop/graph, nhưng chưa tự tay xử lý các vấn đề thực chiến khi cho agent loop thật trên iOS: `DerivedData` tách riêng giữa các round, timeout `xcodebuild test`, parse `.xcresult` tự động để trích feedback cho round kế tiếp, hoặc chạy nhiều worktree/Simulator song song (`fan-out/fan-in` với các `SIM_UDID` clone riêng).
2. **Thiếu nhánh Build/Signing/Release & Modular app lớn**: Toàn khóa dùng app nhỏ `NotesLab` với `SwiftPM` đơn giản; chưa đề cập harness cho `Release` configuration, code signing / entitlements / provisioning profile, `fastlane`/CI runner, hoặc quy ước xử lý project có CocoaPods/nhiều SwiftPM module nội bộ.
3. **Thiếu kỹ thuật kiểm soát flakiness & state của Simulator**: Trong thực tế iOS, XCUITest rất dễ flaky do animation, permission dialog (`Photos`, `Notifications`), dữ liệu `UserDefaults`/`Keychain`/`SwiftData` còn sót giữa các lần chạy. Khóa có nhắc không lưu persistence qua relaunch nhưng chưa dạy cách reset trạng thái app/Simulator (`simctl privacy`, `erase`/uninstall, launch arguments) như một phần của harness.
4. **Chưa có bộ công cụ/skill đóng gói sẵn để mang sang repo khác**: Nếu thêm một trang Tài nguyên/Starter Kit tổng hợp bộ template (`AGENTS.md`, `init.sh`, `verify.sh`, `check-feature-list.jq`, checklist quality/clean-state, `initializer` prompt) tương đương `Resource Library` + `audit-harness.sh` ở repo gốc, iOS developer sẽ áp dụng ngay vào dự án công ty nhanh hơn nhiều.

## 6. Ghi chú tác giả sau đối chiếu

- `lesson-03-starter` (`07441cc`) kế thừa `lesson-10-solution` (`c54fb63`). Nguồn XCUITest lịch sử bài 10 ở trang bài 03 là đúng. Thứ tự tạo checkpoint Git khác thứ tự học.
- `lesson-05-starter` có `README.md`. Câu hỏi được sửa để trỏ vào tài liệu build mà người học vừa sử dụng. Lượt report gốc cùng một người học đóng hai vai A/B và dùng hai phiên audit riêng. Hai phép kiểm này trả lời hai câu hỏi khác nhau.
- Ở bài 07, hai test mới đã chạy trong lượt đỏ. Ca title-only fail hai assertion, ca còn lại pass. Dòng tổng hợp “thêm 2 test đỏ” mô tả lượt đỏ, kết quả từng ca theo [report](lesson-07.md).
- Kết quả 15/15 áp dụng cho phần thực hành chính. Quiz bài 06 và 13 là đối chiếu với điểm đã hiện từ trình duyệt. Các bài mở rộng dùng repo hoặc feature giả định ghi rõ credit riêng.
- [Quy trình Học thử cập nhật](verify-protocol.md) giải thích cách cô lập quiz, phạm vi và lưu evidence. Phần cuối có test ID, summary và file mới bổ sung từ checkout lưu trữ của bài 11.
