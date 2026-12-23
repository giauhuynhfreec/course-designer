# Báo cáo học tập — Bài 06 · Khởi động phiên bằng preflight

## Metadata
- **Lesson URL**: `http://127.0.0.1:8765/lessons/06-khoi-dong-bang-preflight.html`
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/06-khoi-dong-bang-preflight.html`
- **Safari-verified Title**: `Bài 06 · Khởi động phiên bằng preflight`
- **Starter tag**: `lesson-06-starter` (`c83a0f8384a6e783a4bbc4656ba7c21499eb82ae`)
- **Working `git rev-parse HEAD`**: `c83a0f8384a6e783a4bbc4656ba7c21499eb82ae` (detached HEAD tại `lesson-06-starter`, chưa commit thay đổi mới)
- **Comparison tag (chỉ đọc sau khi tự hoàn tất bài thực hành)**: `lesson-06-solution` (`2414bc8726075aed96cb29d90d5d3bc160493664`)
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957` (đã xác minh trống trước khi bắt đầu)
- **Toolchain trên máy**: Xcode `26.3` (`17C529`), XcodeGen `2.49.0`, Apple Swift `6.2.4` (`arm64-apple-macosx26.0`)
- **Timestamp**: `2026-12-02 11:20–11:26 +07:00` (`2026-12-02T04:20:10Z`)
- Session ID: `a76cd2ee-63cc-4445-b454-e97f5eabb40b`

---

## Nhật ký thực hành từng bước

### 1. Xác minh thư mục trống & đọc bài học trên Safari
- Kiểm tra thư mục bắt đầu trống:
  ```zsh
  ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957
  ```
  Exit code: `0` (`total 0`, chỉ có `.` và `..`).
- Mở bài học trong cửa sổ Safari mới bằng `osascript`, kiểm tra `URL of current tab of front window`, `name of current tab of front window`, và đọc toàn bộ `text of front document as string`. Chụp ảnh màn hình đầu trang tại `evidence/lesson-06/safari-top.png`.
- Không mở `💡 Gợi ý` và `🔑 Lời giải mẫu` trong lúc tự làm bài; chỉ đọc sau khi hoàn tất toàn bộ phần thực hành và bài tập mở rộng.

### 2. Lượt 1 — Thử cửa vào trên starter (`lesson-06-starter`)
- Lệnh thực thi:
  ```zsh
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957
  git clone --branch lesson-06-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
  cd notes-lab
  git rev-parse HEAD
  git rev-parse lesson-06-starter
  git status --short
  ./init.sh
  printf 'exit=%s\n' "$?"
  ```
- Kết quả thực tế:
  - `HEAD` = `c83a0f8384a6e783a4bbc4656ba7c21499eb82ae` (`lesson-06-starter`)
  - `git status --short`: rỗng (working tree sạch)
  - `./init.sh`: `zsh:7: no such file or directory: ./init.sh`
  - Exit code: `127`

### 3. Tạo `init.sh` và `docs/startup-readiness.md`
- Đọc các file định hướng sẵn có trong `notes-lab` (`AGENTS.md`, `CLAUDE.md`, `session-handoff.md`, `claude-progress.md`, `feature_list.json`, `.gitignore`, `docs/build.md`, `docs/ui-verification.md`) để điền đúng đường dẫn thật vào tài liệu readiness.
- Tạo `/Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957/notes-lab/init.sh` theo đúng khung của bài và cấp quyền thực thi (`chmod +x init.sh`, exit `0`):
  - Kiểm tra biến `NOTES_LAB_XCODEGEN` (mặc định `xcodegen`) và `NOTES_LAB_SWIFT` (mặc định `swift`), thiếu tool trả exit `127`.
  - Mốc `1/2 Sinh project`: chạy `"$generator" generate`, thất bại trả exit `1`.
  - Mốc `2/2 Kiểm package baseline`: chạy `CLANG_MODULE_CACHE_PATH="$PWD/.build/clang-cache" "$swift_tool" test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"`, thất bại trả exit `1`.
  - Hoàn tất in `[preflight] READY: package baseline đã kiểm`.
- Tạo `/Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957/notes-lab/docs/startup-readiness.md` theo khung 3 mục trong bài (`## Chạy và kiểm`, `## Trạng thái và bước tiếp theo`, `## Phạm vi`), trỏ tới `./init.sh`, `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `session-handoff.md`, `docs/build.md`, `docs/ui-verification.md`, và ghi rõ phạm vi của `READY` chỉ ở mức XcodeGen generate + `NotesCore` package baseline (chưa kiểm Simulator build hoặc XCUITest).

### 4. Lượt 2 — Chạy cửa vào trên toolchain thật (`READY`)
- Lệnh thực thi:
  ```zsh
  cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957/notes-lab
  ./init.sh > ../preflight-ready.log 2>&1
  printf 'exit=%s\n' "$?"
  cat ../preflight-ready.log
  ```
- Kết quả thực tế:
  - Exit code: `0`
  - Sinh project thành công: `Created project at /Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957/notes-lab/NotesLab.xcodeproj`
  - SwiftPM build xong sau `4.52s`, XCTest wrapper in `Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.002) seconds`, Swift Testing thực thi 2 test cases:
    - `blankQueryHasNoResults()` — passed after `0.001 seconds`
    - `searchReturnsMatchingPassageAndSource()` — passed after `0.002 seconds`
    - `✔ Test run with 2 tests in 0 suites passed after 0.003 seconds.`
  - Dòng cuối: `[preflight] READY: package baseline đã kiểm`
- Log lưu tại `evidence/lesson-06/preflight-ready.log`.

### 5. Lượt 3 & 4 — Đo hai nhánh `BLOCKED`
- **Lượt 3 (Mô phỏng thiếu XcodeGen)**:
  ```zsh
  NOTES_LAB_XCODEGEN=notes-lab-missing-generator ./init.sh > ../preflight-missing.log 2>&1
  printf 'exit=%s\n' "$?"
  cat ../preflight-missing.log
  ```
  - Exit code: `127`
  - Output duy nhất: `[preflight] BLOCKED: thiếu tool notes-lab-missing-generator` (dừng trước mốc `1/2`, không chạy `1/2` hay `2/2`; `NotesLab.xcodeproj` còn tồn tại trên đĩa là từ lượt 2).
  - Log lưu tại `evidence/lesson-06/preflight-missing.log`.
- **Lượt 4 (Mô phỏng package trả lỗi)**:
  ```zsh
  NOTES_LAB_SWIFT=false ./init.sh > ../preflight-baseline.log 2>&1
  printf 'exit=%s\n' "$?"
  cat ../preflight-baseline.log
  ```
  - Exit code: `1`
  - Output: qua mốc `[preflight] 1/2 Sinh project` (`Created project at .../NotesLab.xcodeproj`), tới `[preflight] 2/2 Kiểm package baseline` rồi dừng với `[preflight] BLOCKED: package baseline thất bại` (không có `READY`).
  - Log lưu tại `evidence/lesson-06/preflight-baseline.log`.

### 6. Đối chiếu trạng thái trước và sau
- Lệnh thực thi:
  ```zsh
  git diff --exit-code HEAD -- NotesLab NotesCore project.yml NotesLabUITests
  git status --short
  ```
- Kết quả thực tế:
  - `git diff --exit-code`: exit `0` (diff phần sản phẩm rỗng).
  - `git status --short`:
    ```
    ?? docs/startup-readiness.md
    ?? init.sh
    ```
  - Các file `.build/` và `NotesLab.xcodeproj/` được `.gitignore` bỏ qua, log preflight đặt ở thư mục cha đúng như hướng dẫn.

### 7. Bảng evidence theo lượt

| Lượt đo | Exit thật | Bước xa nhất | Dòng evidence |
| --- | --- | --- | --- |
| Trước khi có cửa vào | `127` | Chưa chạy (script chưa tồn tại) | `zsh:7: no such file or directory: ./init.sh` |
| Cửa vào trên toolchain thật | `0` | `READY` (qua `1/2 Sinh project` và `2/2 Kiểm package baseline`) | `Created project at .../NotesLab.xcodeproj`; `Test run with 2 tests in 0 suites passed after 0.003 seconds.` (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`); `[preflight] READY: package baseline đã kiểm` |
| Mô phỏng thiếu XcodeGen | `127` | Dừng trước `1/2` (bước kiểm tool; `1/2` và `2/2` chưa chạy) | `[preflight] BLOCKED: thiếu tool notes-lab-missing-generator` |
| Mô phỏng package trả lỗi | `1` | `2/2 Kiểm package baseline` (`BLOCKED`, chưa tới `READY`) | `[preflight] 1/2 Sinh project` -> `Created project at .../NotesLab.xcodeproj` -> `[preflight] 2/2 Kiểm package baseline` -> `[preflight] BLOCKED: package baseline thất bại` |

- **Phạm vi của `READY`**: Chỉ xác minh XcodeGen sinh được `NotesLab.xcodeproj` từ `project.yml` và `NotesCore` pass 2 Swift Testing baseline tests trên macOS SwiftPM. Không xác minh Simulator build (`xcodebuild`) hay XCUITest UI route (`OpenSourceTests` trên iPhone 17 Pro Max / iOS 26.4).

### 8. Tự kiểm tra (Quiz) & Bài tập mở rộng
- **Tự kiểm tra (5/5)**: Khi mở trang trên Safari, giao diện quiz và nút cuối trang đã hiển thị trạng thái `Đúng 5/5` và `✅ Đã hoàn thành (2026-12-01)` từ `localStorage` sẵn có của trình duyệt trên `127.0.0.1:8765` (ảnh chụp tại `evidence/lesson-06/safari-quiz.png` và `evidence/lesson-06/safari-bottom.png`). Tự đối chiếu độc lập cả 5 câu trả lời đều khớp:
  1. Handoff nói package xanh hôm qua -> **Chạy preflight trên checkout và máy đang dùng**.
  2. XcodeGen xong, lệnh package trả 1 -> **Generate thành công, package BLOCKED và diagnostic đầu**.
  3. Hai package test đã xanh -> **Chạy XCUITest có assertion màn hình đích**.
  4. (Ôn lại Bài 05) Lưu thông tin nào -> **Checkpoint, lệnh, kết quả và phạm vi**.
  5. (Ôn lại Bài 03) Đặt chi tiết build ở đâu -> **Tài liệu gần code, có đường dẫn từ bản đồ**.
- **Bài tập mở rộng** (tự viết trước khi mở Gợi ý / Lời giải mẫu — checklist cho một task sửa navigation trong app iOS thật):
  1. *Toolchain & Generate*: Chạy `xcode-select -p`, `xcodebuild -version`, và lệnh generate project (`xcodegen generate` / `tuist generate`) trên checkout sạch. Đầu ra quan sát được: exit `0`, developer dir trỏ tới `Xcode.app` (không phải `CommandLineTools`), file `.xcodeproj`/`.xcworkspace` được sinh mới trong log.
  2. *Unit / Package Routing Baseline*: Chạy unit test cho tầng Router/DeepLinkParser (`swift test --package-path AppRouter` hoặc `xcodebuild test -scheme AppCoreTests`). Đầu ra quan sát được: exit `0`, log test runner ghi nhận số test > 0 pass và `0 failures` cho các route hiện có.
  3. *Simulator Build & UI Route Baseline*: Kiểm tra runtime/device khả dụng (`xcrun simctl list devices available`), build for testing cho Simulator (`xcodebuild build-for-testing -scheme App -destination ...`), và chạy ít nhất 1 XCUITest smoke test từ màn hình nguồn tới màn hình đích. Đầu ra quan sát được: Simulator destination hợp lệ (đúng deployment target trở lên), `TEST SUCCEEDED` với `.xcresult` có assertion xác nhận màn hình đích hiển thị đúng.
  4. *Trạng thái & Bước kế tiếp*: Chạy `git status --short`, `git rev-parse --short HEAD`, đối chiếu với handoff/progress/task spec để khóa phạm vi sửa (route nguồn -> đích, tiêu chí chấp nhận, test case regression dự kiến đỏ trước khi sửa navigation). Đầu ra quan sát được: working tree sạch, `HEAD` khớp checkpoint, xác định rõ tên test mới cần thêm trước khi đụng code navigation.

### 9. Đối chiếu sau khi hoàn tất (`💡 Gợi ý`, `🔑 Lời giải mẫu`, `lesson-06-solution`)
- Sau khi hoàn thành toàn bộ các bước trên, đã mở `💡 Gợi ý` và `🔑 Lời giải mẫu` trên Safari (ảnh chụp tại `evidence/lesson-06/safari-solution.png`) và chạy `git diff lesson-06-solution -- init.sh docs/startup-readiness.md`.
- Kết quả đối chiếu:
  - `init.sh` tự tạo khớp **100% từng byte** với `lesson-06-solution:init.sh`.
  - `docs/startup-readiness.md` tự viết dùng cấu trúc 3 mục theo đúng khung bài học và trỏ tới đúng toàn bộ các file/phạm vi như bản rút gọn 4 gạch đầu dòng trong `lesson-06-solution:docs/startup-readiness.md` (`./init.sh`, `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `session-handoff.md`, `docs/build.md`, `docs/ui-verification.md`, và ranh giới không kiểm Simulator build / XCUITest).
  - Trong `🔑 Lời giải mẫu` cho bài tập mở rộng, gợi ý bổ sung thêm bước đọc deployment target từ project, chọn runtime khả dụng, ghi scheme + destination cụ thể và lưu kết quả từng lớp theo checkpoint trong task record — rất nhất quán với checklist đã viết.

---

## Chỗ phải đoán
1. **Định dạng cụ thể của `docs/startup-readiness.md`**: Khung trên bài dùng placeholder `[hai file]`, `[feature list, progress và handoff]`, `[phạm vi của init.sh]`, `[hai tài liệu tương ứng]`. Phải tự đọc `AGENTS.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `docs/build.md`, `docs/ui-verification.md`, `feature_list.json`, `claude-progress.md`, `session-handoff.md` trong checkout để điền chính xác tên file và ranh giới phạm vi (không có chỗ nào phải đoán mò sau khi đọc repo).

---

## Phát hiện về nội dung bài
- `nhỏ`: Trong `lesson-06-starter`, hai file `AGENTS.md` và `session-handoff.md` đã ghi sẵn câu lệnh `./init.sh` (từ bài trước khi starter bài 06 cố tình bỏ `init.sh` ở commit `c83a0f8`), còn `claude-progress.md` ghi checkpoint `lesson-05-starter (6906271)`. Người học kỹ tính có thể thoáng thắc mắc vì sao tài liệu handoff/AGENTS đã nhắc `./init.sh` dù ở bước 1 chạy `./init.sh` bị `exit 127`; tuy nhiên thực tế điều này minh họa tự nhiên cho thông điệp của bài (tài liệu cũ có thể giả định có sẵn cửa vào hoặc checkpoint cũ, nên phải tự chạy preflight trên checkout hiện tại). Không gây chặn.

---

## Sự cố môi trường / công cụ
1. **Safari `localStorage` giữ trạng thái cũ trên `127.0.0.1:8765`**: Khi mở bài 06 lần đầu trong phiên này, Safari đã hiển thị sẵn `Đúng 5/5` ở mục Tự kiểm tra và nút `✅ Đã hoàn thành (2026-12-01)` ở cuối trang do `localStorage` từ phiên trình duyệt trước trên cùng origin `127.0.0.1:8765`.
2. **Tương tác Accessibility với `<details>` và DOM tree lớn trên Safari**:
   - Truy vấn `entire contents of window 1` qua `System Events` quá chậm với trang web dài (đã hủy task chạy nền và chuyển sang truy vấn trực tiếp các phần tử con cuối của `AXWebArea`).
   - Trên WebKit/Safari, `AXDisclosureTriangle` (`💡 Gợi ý`, `🔑 Lời giải mẫu`) không hỗ trợ `AXPress` qua `System Events` (`actions` chỉ có `AXShowMenu`, `AXScrollToVisible`), và `System Events click at` không kích hoạt toggle `<details>`. Đã khắc phục bằng cách gửi sự kiện chuột phần cứng qua CoreGraphics (`CGEvent` qua `swift -`) đúng tọa độ của từng `<summary>` để mở rộng và chụp ảnh xác minh.
   - Khi `<details>` đang đóng, `text of front document as string` không chứa nội dung ẩn bên trong; sau khi mở bằng `CGEvent`, `text of front document as string` đọc được đầy đủ cả nội dung `Gợi ý` và `Lời giải mẫu`.

---

## Tự đánh giá
- **Hoàn thành đầy đủ (100% tiêu chí đạt của Bài 06)**:
  - Đọc và xác minh trang bài học trực tiếp trên Safari (`http://127.0.0.1:8765/lessons/06-khoi-dong-bang-preflight.html`).
  - Clone đúng starter tag `lesson-06-starter` vào thư mục bắt đầu trống, thực hiện đủ 4 lượt đo (`exit=127` trước khi có script, `exit=0` trên toolchain thật với 2 Swift Testing test pass, `exit=127` mô phỏng thiếu XcodeGen, `exit=1` mô phỏng SwiftPM fail).
  - Tạo `init.sh` (khớp hoàn toàn `lesson-06-solution`) và `docs/startup-readiness.md` chỉ rõ cửa vào, nguồn bản đồ/tiến độ và phạm vi `READY`.
  - Xác minh `git diff --exit-code` phần sản phẩm rỗng (`exit=0`) và `git status --short` chỉ có 2 file harness mới.
  - Hoàn tất đối chiếu quiz, bài tập mở rộng và chỉ mở `Gợi ý` / `Lời giải mẫu` / `lesson-06-solution` sau khi tự làm xong.
- **Lưu ý trạng thái còn lại**: Thư mục làm việc `/Users/giauhuynh/HarnessLab-ios/agy-lesson-06-20261202-111957` và các file log/evidence được giữ nguyên để điều phối viên kiểm tra; không có tiến trình nền nào còn chạy.
