# Báo cáo learner run — Bài 03

## Phiên và checkout

- `CODEX_THREAD_ID`: `01a2325f-2330-77a3-a92d-cace1f302245`
- Bài đã mở trong tab Safari mới: `http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html`; tiêu đề render: **Repo là nguồn thông tin chính**.
- Thư mục bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-03-clean.Efi3Ha` (không phải Git checkout). Clone mới: `notes-lab`, tag `lesson-03-starter`, commit `07441cc726499affaff9b3e2c2373baedf1b879e` (detached HEAD). Không dùng checkout Học thử cũ và không checkout/đọc tag `lesson-03-solution`.
- Lệnh clone đã chạy từ thư mục phiên:

```sh
git clone --single-branch --no-tags --branch lesson-03-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git status --short
test ! -e PRODUCT.md && test ! -e ARCHITECTURE.md && echo "Chưa có bản đồ"
```

  Output thực tế: `Cloning into 'notes-lab'...`; Git báo detached HEAD tại `07441cc726499affaff9b3e2c2373baedf1b879e`; `git status --short` không in gì; kiểm tra cuối in `Chưa có bản đồ`. `CODEX_THREAD_ID` được đọc từ environment phiên trước clone.

## Các bước đã làm

### 1. Đo trước khi viết bản đồ

Lệnh trang bài, chạy bằng shell trong `notes-lab` (Codex CLI session `01a23260-fde6-7482-9093-091fd8794cf0`):

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o before.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu bằng đường dẫn và symbol: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một lần, không tính việc chỉ liệt kê tên file. Với câu 1–5 ghi nguồn tìm được hoặc chưa tìm thấy."
```

Output thực tế lưu trong `before.md`: Codex trả lời đúng 5/5 nội dung — app import fixture, search và mở nguồn; state dùng `@State`, không persistence; luồng nối ở `NotesLabApp.swift` và `NotesCore/.../Note.swift`; `./init.sh` chạy XcodeGen và Swift Testing; `./verify.sh` còn build Simulator; trạng thái ở `feature_list.json` và `claude-progress.md`. Danh sách tool call cho thấy đã mở 8 file theo thứ tự: `feature_list.json`, `claude-progress.md`, `README.md`, `NotesCore/Sources/NotesCore/Note.swift`, `NotesLab/NotesLabApp.swift`, `NotesLabUITests/OpenSourceTests.swift`, `init.sh`, `verify.sh`.

### 2. Đối chiếu gợi ý và viết bản đồ

Đọc `AGENTS.md`, hai fixture, source app/search, `project.yml` và UI test trong checkout hiện tại. Lệnh source đúng theo trang:

```sh
rg -n 'importFixtures|NotesSearch.matches|match.noteID|@State' NotesLab/NotesLabApp.swift
rg -n 'func matches' NotesCore/Sources/NotesCore/Note.swift
git diff --exit-code -- NotesLab NotesCore project.yml NotesLabUITests
git diff --check
git status --short
```

Output thực tế: các callsite xuất hiện ở dòng 12–14, 21, 38–39, 64 trong app; `func matches` ở dòng 23 của `Note.swift`; lệnh `git diff --exit-code` thành công và không in diff, `git diff --check` thành công. Status trước bước viết là `?? before.md`.

Đã tạo [PRODUCT.md](/Users/giauhuynh/HarnessLab-ios/lesson-03-clean.Efi3Ha/notes-lab/PRODUCT.md), [ARCHITECTURE.md](/Users/giauhuynh/HarnessLab-ios/lesson-03-clean.Efi3Ha/notes-lab/ARCHITECTURE.md), thêm liên kết đến hai file, progress và feature list trong [AGENTS.md](/Users/giauhuynh/HarnessLab-ios/lesson-03-clean.Efi3Ha/notes-lab/AGENTS.md). Nội dung ghi rõ import hai fixture, tìm `simctl`, mở ghi chú khớp, giới hạn relaunch, symbol/callsite, lệnh init/verify và nguồn trạng thái.

### 3. Đo lại trong phiên Codex CLI mới

Giữ nguyên prompt, chỉ đổi `before.md` thành `after.md` (session `01a23263-2f9c-7172-9421-f98b63c86647`):

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o after.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu bằng đường dẫn và symbol: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một lần, không tính việc chỉ liệt kê tên file. Với câu 1–5 ghi nguồn tìm được hoặc chưa tìm thấy."
```

Output thực tế lưu trong `after.md`: lại đúng 5/5, lần này dẫn trực tiếp tới `PRODUCT.md` và `ARCHITECTURE.md`; tool call mở 7 file: `feature_list.json`, `claude-progress.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `README.md`, `init.sh`, `verify.sh`. Audit tool call xác nhận số file đã mở giảm từ 8 xuống 7 (giảm 1); câu trả lời đúng vẫn 5/5.

Lệnh so sánh kết quả trang chỉ định:

```sh
test -s before.md && test -s after.md && cat before.md after.md
```

Output: cả hai file có nội dung; in hai câu trả lời, với file list 8 mục ở `before.md` và 7 mục ở `after.md` như trên.

### 4. Chạy lệnh preflight của bài

```sh
./init.sh
```

Output thực tế: XcodeGen sinh `NotesLab.xcodeproj`; Swift build hoàn tất; Swift Testing chạy `blankQueryHasNoResults()` và `searchReturnsMatchingPassageAndSource()`, cả hai pass (`Test run with 2 tests ... passed`). Không chạy `./verify.sh`, Simulator build hay XCUITest vì bước bài 03 chỉ yêu cầu `./init.sh`; bài cũng phân biệt rõ evidence này với build/UI test.

## Lỗ hổng và mức độ

- **Chặn:** Không có.
- **Gây hiểu nhầm:** Prompt ghi “Trả lời 5 câu” nhưng đánh số thêm mục (6) để liệt kê file đã mở. Nên gọi đó là 5 câu hỏi và một mục audit riêng.
- **Nhỏ:** `swift test` in dòng XCTest wrapper `Executed 0 tests`, sau đó Swift Testing báo rõ 2 test pass. Người mới đọc riêng dòng đầu có thể hiểu nhầm; cần đọc phần `◇ Test ...` đến `Test run with 2 tests ... passed`.
- Codex CLI có warning khởi tạo MCP (Notion/Firebase ở lượt đầu, MCP timeout/retry ở lượt hai); cả hai lệnh vẫn hoàn tất và ghi đủ output vào file.

## Trạng thái cuối

Source sản phẩm giữ nguyên; tài liệu bản đồ đã thêm trong checkout. `git status --short` cuối lượt gồm `M AGENTS.md`, `?? ARCHITECTURE.md`, `?? PRODUCT.md`, `?? before.md`, `?? after.md`; XcodeGen tạo `NotesLab.xcodeproj` (được ignore). Tag solution không được checkout hoặc đọc. Bài hoàn tất; không chạy Xcode/Simulator UI vì không có bước nào yêu cầu trong bài này.
