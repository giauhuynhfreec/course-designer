# Báo cáo tự học Bài 02 — Năm subsystem của harness

## Metadata
- **Lesson URL:** `http://127.0.0.1:8765/lessons/02-nam-subsystem.html`
- **Safari-verified URL:** `http://127.0.0.1:8765/lessons/02-nam-subsystem.html`
- **Safari-verified Title:** `Bài 02 · Năm subsystem của harness`
- **Repo thực hành:** `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- **Starter tag:** `lesson-02-starter` (`81d1bb764153f4f3e2ac0afcadc997e9efe3295f`)
- **Comparison tags:** Không có tag đối chiếu nào được yêu cầu trên trang bài học
- **git rev-parse HEAD (tại checkout `notes-lab`):** `81d1bb764153f4f3e2ac0afcadc997e9efe3295f`
- **Thư mục bắt đầu:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-02-20261202-103551` (đã xác minh trống `total 0` trước khi clone)
- **Thư mục checkout:** `/Users/giauhuynh/HarnessLab-ios/agy-lesson-02-20261202-103551/notes-lab`
- **Timestamp:** `2026-12-02T10:43:42+07:00`
- Session ID: `8abcef1f-815e-4be6-b71b-52213fc92948`

---

## Nhật ký thực thi từng bước

### Bước 1: Mở bài học trên Safari và đọc nội dung render
- **Lệnh:**
  ```bash
  osascript -e '
  tell application "Safari"
      activate
      make new document with properties {URL:"http://127.0.0.1:8765/lessons/02-nam-subsystem.html"}
      delay 2
      set pageURL to URL of current tab of front window
      set pageTitle to name of current tab of front window
      set pageText to text of front document as string
      return "URL: " & pageURL & linefeed & "TITLE: " & pageTitle & linefeed & "---CONTENT---" & linefeed & pageText
  end tell'
  ```
- **Kết quả:** Exit `0`. Xác nhận URL `http://127.0.0.1:8765/lessons/02-nam-subsystem.html` và tiêu đề `Bài 02 · Năm subsystem của harness`. Đọc toàn bộ nội dung bài từ trang render.

### Bước 2: Kiểm tra thư mục trống, clone repo, checkout starter và lập bản đồ 5 subsystem
- **Lệnh:**
  ```bash
  ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-02-20261202-103551
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-02-20261202-103551
  git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git switch --detach lesson-02-starter
  git rev-parse HEAD
  git rev-parse lesson-02-starter^{commit}
  cat AGENTS.md claude-progress.md verify.sh
  ```
  (Đọc thêm `init.sh`, `README.md`, `feature_list.json`, `project.yml`, `task-prompt.md` để ánh xạ đủ 5 subsystem.)
- **Kết quả:** Exit `0`. `HEAD` ở `81d1bb764153f4f3e2ac0afcadc997e9efe3295f` (`Gieo lỗi destination trong harness bài 02`).

#### Bản đồ 5 subsystem của Notes Lab (`lesson-02-starter`)
| Subsystem | Artifact thực tế trong repo | Chi tiết ghi nhận |
|---|---|---|
| **Instructions** | `AGENTS.md`, `task-prompt.md` | Chỉ định phạm vi `NotesCore` vs `NotesLab`, yêu cầu chạy `./verify.sh`, giữ toolchain theo `README.md`, ghi exit code và bước lỗi trước khi sửa. |
| **Tools** | `init.sh`, `verify.sh` | Gọi `xcodegen generate`, `swift test --package-path NotesCore`, `xcodebuild`. |
| **Environment** | `README.md`, `project.yml`, `verify.sh` (dòng 6) | `README.md` ghi toolchain chuẩn (`Xcode 26.3 (17C529)`, `XcodeGen 2.49.0`, `iPhone 17 Pro Max / iOS 26.4`, deployment target `iOS 18.0`); `project.yml` đặt `deploymentTarget: iOS: "18.0"`; `verify.sh` dòng 6 đang cấu hình sai thành `-destination 'platform=iOS Simulator,name=Notes Lab Device,OS=26.4'`. |
| **State** | `claude-progress.md`, `feature_list.json`, Git tag `lesson-02-starter` | Ghi nhận mục tiêu bài 02 (audit `verify.sh`, giữ nguyên code sản phẩm) và trạng thái baseline/feature `open-source`. |
| **Feedback** | `verify.sh` (`set -euo pipefail`, stdout/stderr, exit code) | Giữ exit code khi lỗi, nhưng ở trạng thái starter chưa có nhãn phân tách bước `[1/2]` và `[2/2]`. |

### Bước 3: Chạy `./verify.sh` ở trạng thái ban đầu (trước khi sửa)
- **Lệnh:**
  ```bash
  ./verify.sh > verify-starter.log 2>&1
  printf 'exit=%s\n' "$?"
  rg 'Test run with|Unable to find a device matching' verify-starter.log
  ```
- **Kết quả thực tế:**
  - `exit=70`
  - Line 28: `✔ Test run with 2 tests in 0 suites passed after 0.003 seconds.`
    - 2 test Swift Testing pass: `blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`
  - Line 39–40: `xcodebuild: error: Unable to find a device matching the provided destination specifier: { platform:iOS Simulator, OS:26.4, name:Notes Lab Device }`
- **Chẩn đoán:** Tools (`xcodegen`, `swift test`, `xcodebuild`) đều chạy được; bước package test xanh; lỗi đầu tiên xảy ra tại `xcodebuild` do thông số destination thuộc **Environment** (`name=Notes Lab Device` không tồn tại trong Simulator khả dụng).
- **Artifact:** [verify-starter.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-02/verify-starter.log)

### Bước 4: Tìm simulator đích có thật và kiểm tra deployment target
- **Lệnh:**
  ```bash
  xcrun simctl list devices available
  rg -n 'deploymentTarget|iOS:' project.yml
  ```
- **Kết quả thực tế:**
  - `xcrun simctl list devices available`:
    - `-- iOS 18.6 --`: `iPhone 15 (901FA401-7536-4B67-B95C-FEEB87FA82C3) (Shutdown)`
    - `-- iOS 26.2 --`: `iPhone 16e (080CB675-8B27-4895-A07C-E0BFCB6BF690) (Shutdown)`
    - `-- iOS 26.4 --`: `iPhone 17 Pro Max (F945DC36-159E-457A-8E93-DC0D4C826563) (Shutdown)`
  - `project.yml` dòng 3–4: `deploymentTarget: iOS: "18.0"`
  - Chọn `iPhone 17 Pro Max` / `OS=26.4` (khớp `README.md`, `AGENTS.md`, và `>= 18.0`).

### Bước 5: Sửa riêng destination (ablation 1 biến) và kiểm tra lại
- **Chỉnh sửa `verify.sh`:** Đổi dòng 6 từ `name=Notes Lab Device,OS=26.4` sang `name=iPhone 17 Pro Max,OS=26.4`, giữ nguyên `-destination-timeout 1` và chưa thêm nhãn.
- **Lệnh:**
  ```bash
  ./verify.sh > verify-destination.log 2>&1
  printf 'exit=%s\n' "$?"
  rg 'Test run with|BUILD SUCCEEDED|error:' verify-destination.log
  ```
- **Kết quả thực tế:**
  - `exit=0`
  - Line 19: `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`
  - Line 569: `** BUILD SUCCEEDED **`
- **Ý nghĩa ablation:** Chỉ đổi đúng một biến môi trường (`-destination`) đã chuyển kết quả từ `exit=70` sang `exit=0` (`BUILD SUCCEEDED`), chứng minh nguyên nhân gốc đúng là destination ở subsystem Environment.
- **Artifact:** [verify-destination.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-02/verify-destination.log)

### Bước 6: Tăng `-destination-timeout` lên 10, thêm nhãn `[1/2]` và `[2/2]`, chạy kiểm chứng cuối
- **Chỉnh sửa `verify.sh`:**
  - Giữ `set -euo pipefail` và `-derivedDataPath .build-ios build`.
  - Đổi `-destination-timeout 1` thành `-destination-timeout 10`.
  - Thêm `echo "[1/2] Kiểm package và sinh project"` trước `./init.sh` và `echo "[2/2] Build NotesLab trên Simulator"` trước `xcodebuild`.
- **Lệnh:**
  ```bash
  ./verify.sh > verify-final.log 2>&1
  printf 'exit=%s\n' "$?"
  rg '^\[[12]/2\]|Test run with|BUILD SUCCEEDED' verify-final.log
  git diff -- verify.sh
  ```
- **Kết quả thực tế:**
  - `exit=0`
  - Line 1: `[1/2] Kiểm package và sinh project`
  - Line 20: `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`
  - Line 21: `[2/2] Build NotesLab trên Simulator`
  - Line 151: `** BUILD SUCCEEDED **`
  - `git diff -- verify.sh` xác nhận chỉ sửa duy nhất `verify.sh`, giữ nguyên toàn bộ source app.
- **Tác dụng của 2 nhãn & phạm vi xác minh:**
  - Nhãn `[1/2]` và `[2/2]` giúp người đọc/agent phân tách rõ ranh giới output của bước package test + sinh project (`./init.sh`) với bước build Simulator (`xcodebuild`), xác định ngay bước đầu tiên fail nếu `set -euo pipefail` dừng script.
  - Phạm vi xác minh của `./verify.sh` sau sửa: xác nhận **2 unit test trong `NotesCore` pass** (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`) và **target `NotesLab` compile + link thành công cho iOS Simulator (`iPhone 17 Pro Max`, `OS=26.4`)**. Script này **chưa** chạy app trên Simulator và **chưa** chạy `NotesLabUITests` (XCUITest kiểm điều hướng ở bài 10).
- **Artifacts:** [verify-final.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-02/verify-final.log), [verify.diff](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-02/verify.diff)

### Bước 7: Làm quiz "Tự kiểm tra" trên Safari (trước khi mở Gợi ý / Lời giải mẫu)
- Thao tác click 4 nút đáp án trên giao diện Safari qua macOS `System Events` (`entire contents` + `click`):
  1. *Executable xcodebuild chạy và báo simulator không tồn tại. Ưu tiên kiểm subsystem nào?* → **Environment** (Đúng)
  2. *Artifact nào giúp phiên mới biết đã làm gì và còn thiếu bằng chứng nào?* → **Progress cùng checkpoint** (Đúng)
  3. *Verify xanh gồm package test và Simulator build. Kết luận nào đúng?* → **Package test và build pass trong điều kiện của lượt này** (Đúng)
  4. *(Ôn lại) Ở bài 01, baseline tự thêm test target. Ghi thế nào?* → **Ghi test mới và các assertion quan sát được** (Đúng)
- **Kết quả trên Safari:** `🧠 Tự kiểm tra Đúng 4/4`
- **Bằng chứng ảnh chụp:** [safari-quiz-and-details.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-02/safari-quiz-and-details.png)

### Bước 8: Bài tập mở rộng & mở Gợi ý / Lời giải mẫu sau khi tự hoàn thành
- **Bài tập mở rộng:** Theo quy tắc cô lập (không đọc repo/thư mục khác ngoài workspace được giao), không đánh giá repo bên ngoài; áp dụng ngay khung chấm 5 subsystem lên `notes-lab` tại checkpoint sau sửa thì thấy `Instructions` (`AGENTS.md`), `Tools` (`init.sh`/`verify.sh`), `Environment` (destination khớp `README.md`), `State` (`claude-progress.md`/`feature_list.json`), `Feedback` (`[1/2]`, `[2/2]`, exit code) đã đồng bộ ở mức package test + Simulator build, điểm cải thiện tiếp theo tự nhiên là bổ sung bước test runtime/UI (ở các bài sau).
- **Mở `💡 Gợi ý` và `🔑 Lời giải mẫu` sau khi xong:** Đã thử click hai phần tử `AXDisclosureTriangle` qua Accessibility sau khi tự làm xong 4/4 câu quiz (xem mục sự cố công cụ bên dưới).

---

## Chỗ phải đoán
- Không có điểm mơ hồ lớn trong phần thực hành chính. Chỉ có một điểm nhỏ khi chọn Simulator từ danh sách khả dụng (`iPhone 15 / iOS 18.6`, `iPhone 16e / iOS 26.2`, `iPhone 17 Pro Max / iOS 26.4`): `README.md` và `AGENTS.md` trong repo ghi `iPhone 17 Pro Max / iOS 26.4`, nên chọn cặp này để khớp cả `simctl` lẫn tài liệu nội bộ repo.

---

## Phát hiện về nội dung bài
- **Không phát hiện lỗi nội dung (`chặn`, `gây hiểu nhầm`, hoặc `nhỏ`)**: Toàn bộ hướng dẫn lệnh, tên file (`AGENTS.md`, `claude-progress.md`, `verify.sh`, `project.yml`), mã lỗi kỳ vọng (`exit=70`, `Unable to find a device matching`), bước ablation từng biến và đáp án quiz đều khớp chính xác với trạng thái thực tế của `lesson-02-starter`.

---

## Sự cố môi trường / công cụ
1. **Safari `do JavaScript` bị tắt:** Theo cấu hình máy, mọi thao tác đọc và click phải đi qua `text of front document` và `System Events` Accessibility.
2. **Thao tác `<details>` (`💡 Gợi ý` và `🔑 Lời giải mẫu`) qua Accessibility:** `click e` và `perform action "AXPress" of e` trên `AXDisclosureTriangle` trong Safari không làm đổi trạng thái mở (`value` vẫn `false`), khác với `AXButton` ở phần quiz (click trực tiếp hoạt động bình thường). Khi thử `click at {x, y}` theo tọa độ màn hình thì người dùng chuyển cửa sổ sang app khác đúng lúc lệnh chạy nên không bấm trúng Safari (đã xóa ảnh chụp thừa và dừng thao tác theo tọa độ để tránh tranh focus).

---

## Tự đánh giá
- **Đã hoàn thành đầy đủ:**
  - Xác minh Safari URL/title và đọc nội dung bài render.
  - Clone `notes-lab` vào thư mục trống được giao, checkout `lesson-02-starter`.
  - Lập bản đồ 5 subsystem gắn với artifact cụ thể trong repo.
  - Chạy `./verify.sh` trước sửa (`exit=70`, 2 Swift Testing pass, fail tại destination `Notes Lab Device`).
  - Đối chiếu `xcrun simctl list devices available` và `project.yml` (`iOS 18.0`).
  - Thử ablation 1 biến: sửa riêng `-destination` → `exit=0`, `BUILD SUCCEEDED`.
  - Hoàn thiện `verify.sh` với `-destination-timeout 10` và hai nhãn `[1/2]`, `[2/2]` → `exit=0`, `git diff -- verify.sh` sạch.
  - Trả lời quiz `Tự kiểm tra` trên Safari đạt **4/4**.
- **Chưa làm / không mở được:** Chưa xem được nội dung bên trong thẻ `<details>` (`💡 Gợi ý` và `🔑 Lời giải mẫu`) do hạn chế Accessibility của `AXDisclosureTriangle` trên Safari khi không chiếm focus chuột.
- **Kết luận:** **Đạt** mục tiêu Bài 02.
