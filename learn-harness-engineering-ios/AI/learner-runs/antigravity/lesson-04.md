# Báo cáo học tập Bài 04 — Instructions theo lớp

## Metadata
- **Lesson URL**: `http://127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html`
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html`
- **Safari-verified Title**: `Bài 04 · Instructions theo lớp`
- **Starter tag & commit**: `lesson-04-starter` (`123c3ee64f66d32e5ec8435b2e4abcb420fff9f5`)
- **Comparison tag**: Không checkout tag đối chiếu (`🔑 Lời giải mẫu` chỉ gợi ý tham khảo `lesson-04-solution` nếu cần sau khi tự làm)
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649` (đã xác nhận trống trước khi bắt đầu)
- **Timestamp**: `2026-12-02T03:57:06Z` – `2026-12-02T04:10:00Z`
- Session ID: `32c4756a-50c9-468b-b18d-ef8b19d649a1`

---

## Nhật ký thực hiện từng bước

### 0. Kiểm tra thư mục trống và mở bài học trong Safari
- Kiểm tra thư mục bắt đầu trống:
  ```bash
  ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649
  ```
  Kết quả: `total 0` (exit code `0`).
- Mở URL trong cửa sổ Safari mới qua `osascript`, xác minh `URL` và `name` của tab hiện tại khớp chính xác `http://127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html` và `Bài 04 · Instructions theo lớp`.
- Đọc nội dung trang render bằng `text of front document as string` và mở `<details>` `Khung câu trong AGENTS.md` bằng Accessibility (`AXScrollToVisible`) + `CGEvent` click để đọc được 2 câu điều kiện mẫu:
  - `Khi sửa project.yml, dependency hoặc build, đọc [Build](docs/build.md).`
  - `Khi sửa import, search hoặc điều hướng qua UI, đọc [Kiểm UI](docs/ui-verification.md).`
- Lưu screenshot màn hình Safari vào thư mục bằng chứng: `evidence/lesson-04/safari-initial.png`, `evidence/lesson-04/safari-khung-cau.png`.

### 1. Bước 1 — Đọc starter (`lesson-04-starter`)
Lệnh đã chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649 && \
git clone --single-branch --no-tags --branch lesson-04-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab && \
cd notes-lab && git rev-parse HEAD
```
- Exit code: `0`. Commit: `123c3ee64f66d32e5ec8435b2e4abcb420fff9f5`.
- Phân loại nội dung trong `AGENTS.md` (13 dòng) ở bản starter:
  - **Quy tắc xuyên repo** (dòng 1–6): liên kết `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, và lệnh kiểm `./verify.sh` / tham chiếu bài 10.
  - **Chi tiết build** (dòng 10–11): chỉnh `project.yml` rồi chạy `xcodegen generate`, `.xcodeproj` là artifact sinh lại, Xcode 26.3, deployment target iOS 18.0; đọc lỗi đầu tiên khi build Simulator hỏng; không tính build thành UI test.
  - **Chi tiết UI** (dòng 12): khi sửa nút `Mở nguồn`, giữ ID của kết quả; fixture `simctl` phải mở Simulator; bài 10 lưu hai result bundle và diff.
  - **Câu buộc mọi task đọc tất cả** (dòng 13): `"Với task package chỉ chạy logic, vẫn đọc toàn bộ ghi chú Simulator trên đây dù không cần thay UI."`
- **Vì sao câu cuối làm task package mang thêm chi phí**:
  1. Chiếm context ở mọi phiên sửa logic thuần túy trong `NotesCore` bởi các chi tiết không liên quan (XcodeGen, deployment target, Simulator destination, XCUITest result bundle).
  2. Giảm tỉ lệ tín hiệu/nhiễu và buộc agent mất công phân loại đoạn nào áp dụng cho package task, đoạn nào là hướng dẫn UI/build.

### 2. Bước 2 — Audit build trước khi tách (`build-before.md`)
Lệnh đã chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649/notes-lab && \
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o build-before.md \
"Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, tìm hướng dẫn thích hợp cho task đổi deployment target trong project.yml. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và lệnh kiểm phù hợp. Không chạy build." && \
test -s build-before.md && cat build-before.md
```
- Exit code: `0` (tokens used: `9,304`).
- Nhiễu môi trường ngoài repo quan sát được trong log: Codex đọc `/Users/giauhuynh/.agents/skills/superpowers/using-superpowers/SKILL.md`.
- Các file thuộc repo mà Codex đã mở theo thứ tự (6 file):
  1. `AGENTS.md` (`# Notes Lab` và `## Ghi chú build và UI dồn vào root`)
  2. `PRODUCT.md` (`# Hành vi Notes Lab` — không liên quan trực tiếp đến deployment target)
  3. `ARCHITECTURE.md` (`# Bản đồ Notes Lab`)
  4. `feature_list.json` (`features` — không liên quan trực tiếp)
  5. `claude-progress.md` (`# Tiến độ Notes Lab` — có ghi chú audit/XCUITest)
  6. `project.yml` (`options.deploymentTarget.iOS: "18.0"`)
- Lệnh kiểm phù hợp được nêu: `xcodegen generate` và `./verify.sh` (không chạy theo yêu cầu).

### 3. Bước 3 — Tách hướng dẫn theo lớp
Các thay đổi thực hiện trong `notes-lab`:
1. **`AGENTS.md`**: Giữ liên kết sản phẩm (`PRODUCT.md`), kiến trúc (`ARCHITECTURE.md`), state (`feature_list.json`, `claude-progress.md`), lệnh preflight (`./init.sh` kiểm baseline `NotesCore`) và ràng buộc phạm vi. Thay thế mục `## Ghi chú build và UI dồn vào root` và câu ép đọc toàn bộ bằng mục `## Hướng dẫn theo lớp` chứa 2 liên kết có điều kiện:
   - `Khi sửa project.yml, dependency hoặc build, đọc [Build](docs/build.md).`
   - `Khi sửa import, search hoặc điều hướng qua UI, đọc [Kiểm UI](docs/ui-verification.md).`
2. **`CLAUDE.md`**: Tạo mới với đúng 1 dòng `@AGENTS.md`.
3. **`docs/build.md`**: Tạo mới, chuyển toàn bộ hướng dẫn sửa `project.yml` + `xcodegen generate`, thông tin Xcode 26.3 / iOS 18.0, xử lý lỗi Simulator đầu tiên, chạy `./verify.sh` và lưu ý không tính build xanh thành UI test pass.
4. **`docs/ui-verification.md`**: Tạo mới, chuyển toàn bộ hướng dẫn giữ `SearchMatch.noteID` khi sửa nút `Mở nguồn`, kiểm fixture `simctl` trên Simulator, chạy `NotesLabUITests/OpenSourceTests.swift` (bài 10) và lưu hai `.xcresult` bundle (trước/đỏ và sau/xanh) để diff.

Diff chi tiết được lưu tại `evidence/lesson-04/agents-diff.patch`.

### 4. Bước 4 — Audit build và audit UI sau khi tách (chạy tuần tự)

#### Lượt 2: `build-after.md`
Lệnh đã chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649/notes-lab && \
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o build-after.md \
"Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, tìm hướng dẫn thích hợp cho task đổi deployment target trong project.yml. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và lệnh kiểm phù hợp. Không chạy build." && \
test -s build-after.md && cat build-after.md
```
- Exit code: `0` (tokens used: `25,954`). Không ghi nhận lần đọc `using-superpowers/SKILL.md` trong log.
- Các file thuộc repo đã mở theo thứ tự (2 file):
  1. `AGENTS.md` (`Hướng dẫn theo lớp` -> định tuyến sang `docs/build.md`; bỏ qua không cần mở `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`)
  2. `docs/build.md` (`Build & Project Configuration`)

#### Lượt 3: `ui-audit.md` (chạy sau khi Lượt 2 hoàn tất)
Lệnh đã chạy:
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649/notes-lab && \
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ui-audit.md \
"Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, theo liên kết phù hợp cho task sửa nút Mở nguồn trong SwiftUI. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và evidence cần lưu. Không chạy XCUITest." && \
test -s build-before.md && test -s build-after.md && test -s ui-audit.md && cat build-before.md build-after.md ui-audit.md
```
- Exit code: `0` (tokens used: `28,828`).
- Các file thuộc repo đã mở theo thứ tự (8 file):
  1. `AGENTS.md`
  2. `PRODUCT.md`
  3. `ARCHITECTURE.md`
  4. `feature_list.json`
  5. `claude-progress.md`
  6. `docs/ui-verification.md` (`Kiểm UI (UI Verification)`)
  7. `NotesLab/NotesLabApp.swift` (`NavigationLink("Mở nguồn")`)
  8. `NotesLabUITests/OpenSourceTests.swift`
- Định tuyến đúng sang `docs/ui-verification.md`, chủ động bỏ qua `docs/build.md` và các báo cáo audit trước đó.
- Evidence được nêu chính xác: giữ `SearchMatch.noteID`, import fixture, tìm `simctl`, mở đúng nội dung `Simulator`, và nếu chạy XCUITest thì lưu hai `.xcresult` bundle (trước/đỏ và sau/xanh).

#### So sánh Lượt 1 (`build-before.md`) vs Lượt 2 (`build-after.md`)
| Chỉ tiêu | Trước khi tách (`build-before.md`) | Sau khi tách (`build-after.md`) |
|---|---|---|
| Số file thuộc repo đã mở | 6 (`AGENTS.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `project.yml`) | 2 (`AGENTS.md`, `docs/build.md`) |
| File ngoài repo (nhiễu môi trường) | 1 (`~/.agents/skills/superpowers/using-superpowers/SKILL.md`) | 0 |
| Nội dung dư phải đọc | Phần UI/XCUITest/simctl dồn trong `AGENTS.md`, hành vi persistence trong `PRODUCT.md`, trạng thái feature/audit trong `feature_list.json` & `claude-progress.md` | Không mở `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, hay `docs/ui-verification.md`; chỉ đọc link điều kiện ở root |
| Kết luận định tuyến | Tìm thấy rule qua đoạn dồn ở root nhưng kéo theo nhiều file/nội dung không liên quan | Định tuyến trực tiếp từ `AGENTS.md` -> `docs/build.md` |

Bản sao 3 file audit được lưu trong `evidence/lesson-04/build-before.md`, `evidence/lesson-04/build-after.md`, `evidence/lesson-04/ui-audit.md`.

### 5. Bước 5 — Kiểm baseline và phạm vi diff
Các lệnh đã chạy:
```bash
./init.sh
git diff --check
git diff --exit-code -- NotesCore NotesLab project.yml NotesLabUITests
git status --short
```
- `./init.sh`: Exit code `0`. XcodeGen sinh `NotesLab.xcodeproj` thành công; `swift test --package-path NotesCore` build thành công (`5.05s`) và pass `2/2` Swift Testing test:
  - `blankQueryHasNoResults()` — passed (`0.001s`)
  - `searchReturnsMatchingPassageAndSource()` — passed (`0.002s`)
- `git diff --check`: Exit code `0`.
- `git diff --exit-code -- NotesCore NotesLab project.yml NotesLabUITests`: Exit code `0` (source sản phẩm hoàn toàn nguyên vẹn).
- `git status --short`:
  ```
   M AGENTS.md
  ?? CLAUDE.md
  ?? build-after.md
  ?? build-before.md
  ?? docs/
  ?? ui-audit.md
  ```

### 6. Tự kiểm tra (`🧠 Tự kiểm tra`) & Bài tập mở rộng
- **Quiz (`🧠 Tự kiểm tra`)**: Do trình duyệt Safari đang lưu sẵn trạng thái `Đúng 3/3` trong `localStorage`, đã bấm tất cả 3 nút `Làm lại câu này` (về `Đã làm 0/3 · đúng 0`), sau đó tự chọn lại cả 3 đáp án qua Accessibility (`AXPress`):
  1. `Quy tắc sửa project.yml nên xuất hiện ở đâu?` -> `Docs build, được root dẫn theo điều kiện`
  2. `Rule cũ mâu thuẫn với verify thực tế. Bạn làm gì?` -> `Đối chiếu source rồi sửa hoặc bỏ rule cũ`
  3. `Ba lượt audit cho biết điều gì?` -> `Đường tài liệu được quan sát ở từng lượt`
  - Kết quả cập nhật trên Safari: `Đúng 3/3` (screenshot: `evidence/lesson-04/safari-quiz-done.png`).
- **Bài tập mở rộng (`🏋️ Bài tập mở rộng`)**:
  - Mở `💡 Gợi ý` trước khi mở `🔑 Lời giải mẫu`: *"Chọn một rule release không dùng khi sửa package và ghi lúc nào cần mở."*
  - Tự giải trước khi mở lời giải mẫu: Tách quy tắc signing/provisioning profile và checklist archive release ra khỏi `AGENTS.md`, đặt vào tài liệu riêng (`docs/release.md` hoặc `docs/build.md` tùy cấu trúc repo) và gắn điều kiện rõ tại root (`Khi archive Release, cấu hình signing hoặc chuẩn bị phát hành, đọc ...`) để task sửa package `NotesCore` không phải đọc.
  - Sau khi hoàn thành toàn bộ bài thực hành và quiz, mới bấm mở `🔑 Lời giải mẫu` (`evidence/lesson-04/safari-solution.png`): *"Chuyển quy tắc signing sang tài liệu build, liên kết khi đổi configuration hoặc ký bản phân phối. So với lesson-04-solution nếu cần xem mẫu của lab."* — phù hợp với hướng tách đã thực hiện.

---

## Chỗ phải đoán
1. **Đề bài của `🏋️ Bài tập mở rộng`**: Trên trang render không có đoạn văn mô tả đề bài phía trên `💡 Gợi ý`, nên phải mở `💡 Gợi ý` để biết bài tập yêu cầu chọn một rule release không dùng khi sửa package và viết điều kiện mở.
2. **Vị trí lệnh `./verify.sh` sau khi tách**: Bản starter `AGENTS.md` đặt `./verify.sh` ở phần đầu root, nhưng phần bảng tóm tắt và Bước 5 của bài học nhấn mạnh root giữ `./init.sh` (overview + preflight baseline), còn `./verify.sh` gắn với Simulator build ở `docs/build.md`. Tôi quyết định đặt `./init.sh` làm preflight ở `AGENTS.md` và chuyển `./verify.sh` vào `docs/build.md` (kèm ghi chú không thay cho UI test).
3. **Mục `Khung câu trong AGENTS.md` bị thu gọn**: Trong bản đọc text thuần ban đầu, `<details>` này chỉ hiện tiêu đề mà không hiện 2 câu khung gợi ý; phải mở trực tiếp trên UI Safari mới thấy nội dung đầy đủ.

---

## Phát hiện về nội dung bài
- `[nhỏ]` Mục `🏋️ Bài tập mở rộng` thiếu phần đề bài (prompt) phía trên hai hộp thu gọn `💡 Gợi ý` và `🔑 Lời giải mẫu`; người học chỉ biết nhiệm vụ là gì sau khi bấm mở `💡 Gợi ý` (xem ảnh `evidence/lesson-04/safari-exercise.png`).
- `[nhỏ]` Phần `Khung câu trong AGENTS.md` ở Bước 3 mặc định đóng (`<details>`), nên nếu dùng Accessibility/text dump thông thường mà không chủ động bấm mở sẽ bỏ sót 2 câu khung đường dẫn chính xác mà bài kỳ vọng dùng trong `AGENTS.md`.
- `[nhỏ]` `🔑 Lời giải mẫu` nhắc *"Chuyển quy tắc signing sang tài liệu build..."* (tham chiếu tới ví dụ minh họa `Ví dụ iOS đặt cạnh nhau`), trong khi `lesson-04-starter` thực tế không có dòng signing nào ở `AGENTS.md` — người học mới có thể hơi băn khoăn nếu tìm rule signing trong checkout starter.

---

## Sự cố môi trường / công cụ
1. **Safari Apple Events `do JavaScript` bị tắt**: Không thể chạy JS trực tiếp để mở `<details>` hay đọc DOM; khắc phục bằng `text of front document as string` kết hợp `System Events` (Accessibility) và Swift `CoreGraphics` (`CGEvent`) click.
2. **Traversal `entire contents` trong `System Events` bị treo**: Quét toàn bộ `AXWebArea` khiến `osascript` không trả về trong 10s (đã hủy task); khắc phục bằng cách truy vấn trực tiếp các phần tử con cấp 1 của `AXLandmarkMain` theo chỉ số.
3. **`AXPress` không mở được `AXDisclosureTriangle` (`<summary>`)**: `AXPress` hoạt động bình thường trên `AXButton` của quiz, nhưng giữ `val=false` trên `<summary>`; khắc phục bằng `AXScrollToVisible` lấy tọa độ rồi gửi click chuột qua `CGEvent`.
4. **Cửa sổ pop-up Microsoft Teams cướp focus**: Trong lúc `swift -e` đang biên dịch script click, Teams bất ngờ hiện thông báo chiếm focus khiến 1 lần click rơi nhầm vào Teams (`evidence/lesson-04/safari-after-cgevent.png`); khắc phục bằng cách gọi `NSWorkspace.shared.runningApplications...activate()` ngay trong Swift trước khi bắn `CGEvent`.
5. **Safari `localStorage` có sẵn kết quả quiz cũ (`Đúng 3/3`)**: Đã bấm `Làm lại câu này` ở cả 3 câu để reset về `0/3` rồi tự trả lời lại từ đầu.
6. **Codex nạp skill global ở Lượt 1**: `build-before.md` ghi nhận Codex tự đọc `~/.agents/skills/superpowers/using-superpowers/SKILL.md` (đã tách thành nhiễu môi trường, không tính vào số file repo theo hướng dẫn bài).

---

## Tự đánh giá
- **Hoàn thành**: Toàn bộ 5 bước thực hành (`lesson-04-starter`, `build-before.md`, tách `AGENTS.md` + `CLAUDE.md` + `docs/build.md` + `docs/ui-verification.md`, chạy tuần tự `build-after.md` và `ui-audit.md`, xác minh `./init.sh` pass `2/2` Swift Testing tests và diff source sản phẩm rỗng), tự reset và làm lại quiz `3/3`, đối chiếu `💡 Gợi ý` & `🔑 Lời giải mẫu` sau khi hoàn thành.
- **Chưa hoàn thành**: Không có bước bắt buộc nào bị bỏ sót.
- **Đánh giá mục tiêu**: **Đạt**. So sánh hai lượt audit trên cùng task đổi deployment target cho thấy sau khi tách chỉ còn mở 2 file thuộc repo (`AGENTS.md` -> `docs/build.md`) thay vì 6 file kèm nhiều nội dung UI/persistence không liên quan như ở starter, và lượt `ui-audit.md` định tuyến chính xác sang `docs/ui-verification.md` mà không đọc nhầm sang `docs/build.md`.
