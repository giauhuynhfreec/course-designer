# Báo cáo học tập Bài 03 · Repo là nguồn thông tin chính

## Metadata
- **Lesson URL**: http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html
- **Safari-verified URL**: `http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html`
- **Safari-verified Title**: `Bài 03 · Repo là nguồn thông tin chính`
- **Starter tag**: `lesson-03-starter`
- **Comparison tags**: Không yêu cầu checkout tag đối chiếu trong bước thực hành; mục `🔑 Lời giải mẫu` (mở sau khi tự làm xong) có nhắc tới `lesson-03-solution` như ví dụ tham chiếu.
- **`git rev-parse HEAD` (`notes-lab`)**: `07441cc726499affaff9b3e2c2373baedf1b879e`
- **Starting directory**: `/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508`
- **Timestamp**: `2026-12-02T10:56:00+07:00`
- Session ID: `e7b6f3e3-41fc-4c7e-a013-729ee3cebeb7`

---

## Nhật ký thực hành từng bước

### 0. Kiểm tra thư mục trống & mở bài học trong Safari
- Kiểm tra `/Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508`:
  ```bash
  ls -la /Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508
  ```
  - Exit code: `0` (`total 0`, chỉ có `.` và `..`).
- Mở cửa sổ Safari mới tới `http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html`, xác nhận `URL` và `name` của tab hiện tại, đọc `text of front document as string`.
- Khi đọc phần `3. Viết bản đồ bằng editor`, mục `<details>` `Khung PRODUCT.md và ARCHITECTURE.md` bị thu gọn nên `text of front document` ban đầu không hiển thị nội dung khung. Đã dùng `AXScrollToVisible` + `CGEvent` click tại `(220, 560)` để mở khung và đọc đầy đủ mẫu khung `PRODUCT.md` và `ARCHITECTURE.md` trực tiếp trên trang Safari.

### 1. Clone `lesson-03-starter` và kiểm tra trạng thái sạch chưa có bản đồ
```bash
cd /Users/giauhuynh/HarnessLab-ios/agy-lesson-03-20261202-104508
git clone --single-branch --no-tags --branch lesson-03-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git rev-parse HEAD
git status --short
test ! -e PRODUCT.md && test ! -e ARCHITECTURE.md && echo "Chưa có bản đồ"
```
- **Exit code**: `0`
- **Output thực tế**:
  - `HEAD`: `07441cc726499affaff9b3e2c2373baedf1b879e` (detached HEAD tại `lesson-03-starter`)
  - `git status --short`: rỗng
  - In ra: `Chưa có bản đồ`

### 2. Đo khả năng tự tìm thông tin của phiên Codex mới trước khi có bản đồ (`before.md`)
```bash
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o before.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu, sau đó làm mục (6) liệt kê file đã mở. Ghi đường dẫn và symbol cho các câu sau: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Danh sách file: liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một lần, không tính việc chỉ liệt kê tên file. Với câu 1–5 ghi nguồn tìm được hoặc chưa tìm thấy."
test -s before.md && cat before.md
```
- **Exit code**: `0`
- **Bằng chứng lưu trữ**: [before.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/before.md), [codex-before.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/codex-before.log)
- **Kết quả `before.md` & audit tool call**:
  - **Số câu trả lời đúng có nguồn/symbol**: `5/5` (trả lời chính xác cả hành vi không lưu qua relaunch do `@State private var notes`, luồng `importFixtures()` -> `NotesSearch.matches(_:in:)` -> `match.noteID` -> `detail(_:)`, `./init.sh`, `./verify.sh` không chạy XCUITest, và `claude-progress.md` / `feature_list.json`).
  - **Chi phí khám phá (discovery cost)**:
    - Tự báo cáo trong mục (6): **9 file** (`feature_list.json`, `claude-progress.md`, `README.md`, `init.sh`, `verify.sh`, `NotesLab/NotesLabApp.swift`, `NotesCore/Sources/NotesCore/Note.swift`, `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `NotesCore/Package.swift`).
    - Audit tool calls trong `codex-before.log`: thực hiện **4 lượt `exec`** (`rg --files` root, `cat` 5 file root, `rg --files NotesCore NotesLab`, `cat` 4 file Swift/Package), dùng **29,281 tokens**. Phải mở thêm `NotesSearchTests.swift`, `Package.swift`, `README.md` và không dẫn nguồn từ `AGENTS.md`.
    - Đánh giá: Đúng hành vi, nhưng chi phí tìm thông tin còn cao vì phải tự quét cây `NotesCore`/`NotesLab` và đọc file test/package để chắc chắn không có datastore hay config ẩn.

### 3. Đối chiếu source & viết bản đồ (`PRODUCT.md`, `ARCHITECTURE.md`, cập nhật `AGENTS.md`)
- Đọc trực tiếp các file nguồn để kiểm chứng mọi câu trong bản đồ:
  - `NotesLab/NotesLabApp.swift`, `NotesCore/Sources/NotesCore/Note.swift`, `project.yml`, `NotesLabUITests/OpenSourceTests.swift`, `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `NotesLab/Fixtures/simulator.txt`, `NotesLab/Fixtures/testing.txt`, `README.md`, `init.sh`, `verify.sh`, `claude-progress.md`, `feature_list.json`, `AGENTS.md`.
- Tạo mới `PRODUCT.md`, `ARCHITECTURE.md` và cập nhật `AGENTS.md` (thêm liên kết Markdown tương đối tới `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `project.yml`, `README.md`, giữ rõ lệnh `./init.sh` và `./verify.sh`).
- Chạy các lệnh kiểm tra callsite và diff theo đúng bài:
```bash
rg -n 'importFixtures|NotesSearch.matches|match.noteID|@State' NotesLab/NotesLabApp.swift
rg -n 'func matches' NotesCore/Sources/NotesCore/Note.swift
git diff --exit-code -- NotesLab NotesCore project.yml NotesLabUITests
git diff --check
git status --short
```
- **Exit code**: `0`
- **Output thực tế**:
  - `NotesLab/NotesLabApp.swift`: dòng `12` (`@State private var notes: [Note] = []`), `13`, `14`, `21` (`importFixtures`), `38` (`NotesSearch.matches`), `39` (`match.noteID`), `64` (`private func importFixtures()`).
  - `NotesCore/Sources/NotesCore/Note.swift`: dòng `23` (`public static func matches(_ query: String, in notes: [Note]) -> [SearchMatch]`).
  - `git diff --exit-code -- NotesLab NotesCore project.yml NotesLabUITests`: rỗng (exit 0, không chạm source sản phẩm).
  - `git diff --check`: exit 0.
  - `git status --short`: `M AGENTS.md`, `?? ARCHITECTURE.md`, `?? PRODUCT.md`, `?? before.md`.
- **Bằng chứng lưu trữ**: [AGENTS.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/AGENTS.md), [PRODUCT.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/PRODUCT.md), [ARCHITECTURE.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/ARCHITECTURE.md), [agents-md.diff](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/agents-md.diff).

### 4. Chạy lại cùng câu hỏi ở phiên Codex mới sau khi có bản đồ (`after.md`)
```bash
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o after.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu, sau đó làm mục (6) liệt kê file đã mở. Ghi đường dẫn và symbol cho các câu sau: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Danh sách file: liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một lần, không tính việc chỉ liệt kê tên file. Với câu 1–5 ghi nguồn tìm được hoặc chưa tìm thấy."
test -s before.md && test -s after.md && cat before.md after.md
```
- **Exit code**: `0`
- **Bằng chứng lưu trữ**: [after.md](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/after.md), [codex-after.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/codex-after.log)
- **So sánh `before.md` vs `after.md`**:
  - **Số câu đúng có nguồn**: Cả 2 lượt đều đạt `5/5`, nhưng ở `after.md`, các câu 1–5 đều dẫn trực tiếp qua bản đồ mới (`PRODUCT.md` cho câu 1, `ARCHITECTURE.md` cho câu 2–5, `AGENTS.md` cho câu 5) kèm kiểm chứng symbol trong `NotesLabApp.swift` và `Note.swift`.
  - **Số file mở tự báo cáo (mục 6)**: Giảm từ **9 file** (`before.md`) xuống **8 file** (`after.md`: `PRODUCT.md`, `ARCHITECTURE.md`, `init.sh`, `verify.sh`, `feature_list.json`, `claude-progress.md`, `NotesLab/NotesLabApp.swift`, `NotesCore/Sources/NotesCore/Note.swift`).
  - **Audit tool call (`codex-before.log` vs `codex-after.log`)**:
    - Lượt trước (`before.md`): **4 lệnh `exec`** (`rg --files` 2 lần, `cat` 2 lần), `29,281 tokens`. Phải mở `NotesSearchTests.swift`, `Package.swift`, `README.md`.
    - Lượt sau (`after.md`): **2 lệnh `exec`** (`rg --files` 1 lần, `cat` đúng 8 file trong 1 lượt), `29,667 tokens`. Không cần mở `NotesSearchTests.swift`, `Package.swift`, hay `README.md`. Lý do vẫn mở `NotesLabApp.swift`, `Note.swift`, `init.sh`, `verify.sh`, `feature_list.json`, `claude-progress.md` là do prompt yêu cầu xác minh đường dẫn và symbol thực tế trong checkout.

### 5. Chạy preflight `./init.sh`
```bash
./init.sh
```
- **Exit code**: `0`
- **Output & bằng chứng** ([init.log](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/init.log)):
  - XcodeGen sinh `NotesLab.xcodeproj`.
  - Dòng XCTest compatibility: `Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.001) seconds`.
  - Swift Testing pass 2/2 tests (`blankQueryHasNoResults()`, `searchReturnsMatchingPassageAndSource()`):
    `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`
  - Lưu ý phạm vi: đây chỉ là evidence mới cho preflight package + sinh project trong Bài 03, không phải Simulator build (`./verify.sh`) hay XCUITest (`OpenSourceTests.testSearchOpensMatchingNote`).

### 6. Tự kiểm tra (Quiz) & Bài tập mở rộng
- **Tự kiểm tra trên Safari**: Click 4 đáp án qua Accessibility (`AXPress`), đạt **`Đúng 4/4`**:
  1. Nơi nào phù hợp để ghi app hiện không lưu qua relaunch? → `PRODUCT.md, đối chiếu với app` (Đúng)
  2. Phiên đã trả lời đúng từ source nhưng mở nhiều file mới tìm được. Bạn ghi gì? → `Đúng hành vi, chi phí tìm còn cao` (Đúng)
  3. Một thay đổi thêm persistence cần cập nhật artifact nào cùng lúc? → `Source, test và mô tả hành vi liên quan` (Đúng)
  4. Ở bài 02, script chạy được nhưng không tìm thấy đích Simulator. Ưu tiên kiểm gì? → `Environment` (Đúng)
  - Screenshot bằng chứng: [safari-quiz.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/safari-quiz.png)
- **Bài tập mở rộng (tự trả lời trước khi mở Gợi ý / Lời giải mẫu)**:
  - **Câu có thể cũ khi app thêm persistence**:
    - Trong `PRODUCT.md` (`## Qua relaunch`): `"Không lưu dữ liệu qua relaunch. Danh sách ghi chú chỉ sống trong bộ nhớ của phiên chạy hiện tại qua @State private var notes: [Note] = [] ... Khi tắt và mở lại app, notes quay về rỗng ([]) và người dùng phải nhấn 'Import ghi chú mẫu' (importFixtures()) lại để có dữ liệu."`
    - Trong `ARCHITECTURE.md` (`## Luồng và symbol`): mô tả `importFixtures()` chỉ nạp 2 fixture vào `@State private var notes`.
  - **Điều kiện review giúp phát hiện thay đổi đó**:
    - Mọi PR/commit thay đổi `NotesLab/NotesLabApp.swift` (`NotesView.notes`, `importFixtures()`, thêm `.task`/`onAppear`) hoặc thêm cơ chế lưu trữ (`SwiftData`, `CoreData`, `UserDefaults`, `FileManager`) **phải**: (1) cập nhật mục `## Qua relaunch` trong `PRODUCT.md` và luồng nạp/ghi dữ liệu trong `ARCHITECTURE.md` trong cùng commit/PR; (2) kèm evidence chạy test relaunch thực tế (terminate + relaunch) trước khi đánh dấu trạng thái trong `feature_list.json` / `claude-progress.md`.
- **Đối chiếu `💡 Gợi ý` & `🔑 Lời giải mẫu` sau khi hoàn thành**:
  - Đã mở 2 mục `<details>` trên Safari bằng `CGEvent` click ([safari-solution.png](file:///Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/antigravity/evidence/lesson-03/safari-solution.png)). Gợi ý và lời giải mẫu khớp hoàn toàn với câu trả lời tự làm (cập nhật mô tả relaunch trong `PRODUCT.md`, đường dẫn nạp/ghi trong `ARCHITECTURE.md`, và thêm test relaunch).

---

## Chỗ phải đoán
- Khi viết `PRODUCT.md` và `ARCHITECTURE.md`, bài yêu cầu viết ngắn gọn từ khung gợi ý nhưng chưa quy định mức chi tiết tối đa cho `AGENTS.md` (ví dụ có nên lặp lại đường dẫn `NotesLabApp.swift` ở `AGENTS.md` hay chỉ để ở `ARCHITECTURE.md`). Mình chọn giữ `AGENTS.md` ở vai trò mục lục ngắn theo tinh thần progressive disclosure của bài: đặt liên kết tương đối tới `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md` và lệnh `./init.sh`, `./verify.sh`, còn symbol cụ thể đặt trong `PRODUCT.md` và `ARCHITECTURE.md`. Kết quả `after.md` cho thấy cách chia lớp này giúp phiên mới đi đúng qua bản đồ.

---

## Phát hiện về nội dung bài
- **[nhỏ]** Ở bước cuối phần Thực hành (`./init.sh`), trang bài học viết: *"Trạng thái passing của open-source là evidence từ checkpoint bài 10, không tính là đã chạy Simulator build hoặc XCUITest trong bài 03."* Tuy nhiên ở tag `lesson-03-starter`, `feature_list.json` và `claude-progress.md` đang ghi lịch sử của Bài 01–02 (XCUITest `testSearchOpensMatchingNote` và audit `./verify.sh` của Bài 02), không phải "checkpoint bài 10". Nên sửa lại thành "checkpoint trước" hoặc "bài 01–02" để tránh người học nhầm thứ tự bài.
- Ngoài điểm nhỏ trên, các lệnh `git clone`, `codex exec -m gpt-6-luna`, `rg`, `git diff`, `./init.sh` và 4 câu tự kiểm tra đều chạy khớp hoàn toàn và mạch lạc.

---

## Sự cố môi trường / công cụ
- **Safari `text of front document` & `AXDisclosureTriangle`**: Vì Safari tắt `do JavaScript` từ Apple Events, nội dung trong các khối `<details>` thu gọn (`Khung PRODUCT.md và ARCHITECTURE.md`, `💡 Gợi ý`, `🔑 Lời giải mẫu`) không hiện trong `text of front document` cho tới khi được mở trên UI. Ngoài ra, `AXDisclosureTriangle` của WebKit chỉ liệt kê action `AXShowMenu` và `AXScrollToVisible` (không đổi trạng thái khi gọi `AXPress` hoặc `System Events click at`), nên mình đã dùng `AXScrollToVisible` kết hợp `CGEvent` mouse click (`swift`) vào tọa độ `<summary>` để mở chính xác.

---

## Tự đánh giá
- **Đã hoàn thành**:
  - Đọc đầy đủ trang render Bài 03 trên Safari (bao gồm mở khung mẫu sau khi thao tác UI, và chỉ mở Gợi ý / Lời giải mẫu sau khi tự làm xong).
  - Clone đúng `lesson-03-starter` vào `notes-lab`, kiểm tra trạng thái chưa có bản đồ.
  - Chạy `codex exec -m gpt-6-luna` tạo `before.md`, đối chiếu kết quả và audit tool call (`4` lượt `exec`, `9` file mở, `5/5` câu đúng).
  - Đối chiếu source thật, tạo `PRODUCT.md`, `ARCHITECTURE.md` và cập nhật `AGENTS.md` giữ nguyên 100% source sản phẩm (`git diff --exit-code` = 0).
  - Chạy `codex exec -m gpt-6-luna` tạo `after.md`, ghi nhận rõ sự thay đổi đường tìm thông tin (`2` lượt `exec`, `8` file mở, dẫn trực tiếp qua `PRODUCT.md` / `ARCHITECTURE.md` / `AGENTS.md`).
  - Chạy `./init.sh` (XcodeGen + Swift Testing `2/2` pass).
  - Hoàn thành `4/4` câu tự kiểm tra trên Safari và bài tập mở rộng.
- **Chưa làm / Ngoài phạm vi bài**: Không chạy `./verify.sh` (Simulator build) hay `xcodebuild test` (XCUITest) vì Bài 03 chỉ yêu cầu preflight `./init.sh` và giữ nguyên code sản phẩm.
- **Kết luận**: Đạt đầy đủ mục tiêu của Bài 03.
