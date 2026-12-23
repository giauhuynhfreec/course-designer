# Learner run — Bài 03: Repo là nguồn thông tin chính

- Ngày chạy: 2026-12-01 (Asia/Ho_Chi_Minh)
- Bài: `http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html?revision=phase3`
- Repo/tag: `harness-engineering-ios-lab`, `lesson-03-starter`
- Checkout: `/Users/giauhuynh/HarnessLab-ios/lesson-03.6Yscox/notes-lab`
- Commit: `07441cc`
- `CODEX_THREAD_ID`: `01a23250-a228-70c1-9056-9c0f1a688c7c`

## Trình tự và kết quả

1. Mở URL trong Safari. Tiêu đề hiển thị đúng “Bài 03 · Repo là nguồn thông tin chính”. Đọc trang đã render, cuộn tới phần thực hành và mở disclosure “💡 Gợi ý” ở bài tập mở rộng. Không mở “🔑 Lời giải mẫu”. Bài không yêu cầu Xcode hoặc Simulator UI.
2. Chạy lệnh clone của bài từ thư mục bắt đầu:
   ```sh
   git clone --single-branch --no-tags --branch lesson-03-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
   cd notes-lab
   git status --short
   test ! -e PRODUCT.md && test ! -e ARCHITECTURE.md && echo "Chưa có bản đồ"
   ```
   Output: clone checkout tại `07441cc726499affaff9b3e2c2373baedf1b879e`, detached HEAD; `git status --short` không có dòng nào; cuối cùng in `Chưa có bản đồ`.
3. Baseline Codex CLI (hai invocation do lần đầu output bị cắt bởi công cụ; tổng lượt CLI trước đo sau là 2):
   ```sh
   codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file, không đọc tag khác. Trả lời 5 câu bằng đường dẫn và symbol: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? Với mỗi câu ghi nguồn tìm được hoặc chưa tìm thấy."
   ```
   Session IDs: `01a23251-60ca-7b60-ac5a-1bd43aa6ea92` (output tool bị cắt trước phần câu trả lời) và `01a23252-2192-7d61-b2ed-f226c28c3ece` (hoàn tất, exit 0). Baseline trả lời đủ 5 câu từ source/tài liệu, nhưng phải tự dò nhiều file. Bằng chứng chính: `NotesLab/NotesLabApp.swift`, `NotesCore/Sources/NotesCore/Note.swift`, `README.md`, `init.sh`, `verify.sh`, `claude-progress.md`, `feature_list.json`.
4. Đọc các vị trí được bài chỉ định bằng `rg`/`sed`: `importFixtures`, `NotesSearch.matches`, `match.noteID`, `@State`, lệnh/toolchain và trạng thái. Xác nhận import lấy `simulator.txt` và `testing.txt` từ `Bundle.main`; `NotesView.notes` là `@State`; không thấy persistence; UI tìm `NotesSearch.matches` và dùng `match.noteID` để mở đúng `detail(note)`.
5. Tạo bản đồ sản phẩm/kiến trúc và nối từ `AGENTS.md` theo bài. Chỉ thay tài liệu: `PRODUCT.md`, `ARCHITECTURE.md`, `AGENTS.md`; không sửa source app.
6. Chạy preflight đúng bước 4:
   ```sh
   ./init.sh
   ```
   Exit `0`. XcodeGen tạo `NotesLab.xcodeproj`. Swift build hoàn tất. XCTest wrapper in `Executed 0 tests`; tiếp đó Swift Testing chạy và pass `blankQueryHasNoResults()` cùng `searchReturnsMatchingPassageAndSource()`; kết luận có 2 Swift Testing tests pass. Lệnh này không build app lên Simulator và không chạy XCUITest.
7. Chạy lại cùng lệnh Codex CLI sau khi thêm bản đồ, vẫn `-m gpt-6-luna --sandbox read-only`, lưu raw output tại `/tmp/lesson03-after-codex.log`. Session `01a23253-c9cc-7992-9748-71332a432ef4`, exit `0`. Codex trả lời đủ 5/5 câu, dẫn tới các bản đồ mới và file nguồn; phân biệt đúng package test, Simulator build và XCUITest.
8. Kiểm `git diff --check`: không có lỗi. `git status --short`:
   ```text
    M AGENTS.md
   ?? ARCHITECTURE.md
   ?? PRODUCT.md
   ```
   Kiểm `git diff -- AGENTS.md NotesLab NotesCore project.yml NotesLabUITests`: chỉ có phần thêm liên kết trong `AGENTS.md`; không có diff source sản phẩm. Các file log Codex nằm ngoài checkout tại `/tmp`.

## So sánh trước / sau

| Câu hỏi | Baseline | Sau bản đồ |
|---|---|---|
| Hành vi và relaunch | Tìm được từ `@State` và `importFixtures()` sau khi dò source | `PRODUCT.md` nêu rõ app import/tìm/mở nguồn và không lưu qua relaunch, kèm file đối chiếu |
| Import → search → mở nguồn | Có thể lần theo callsite và symbol trong hai file Swift | `ARCHITECTURE.md` nối fixture, `importFixtures()`, `NotesSearch.matches`, `match.noteID` và `detail(note)` |
| Khởi tạo/verify | Phải mở `init.sh`, `verify.sh`, `README.md` | Bản đồ trỏ tới đúng ba file và nêu ranh giới package / build / UI test |
| Trạng thái phiên | Tìm riêng `claude-progress.md`, `feature_list.json` | `AGENTS.md` chỉ đường thẳng tới cả hai và Git checkpoint |
| Độ đúng | 5 câu trả lời được với source hiện có | Vẫn 5 câu; phiên mới tìm ra từ bản đồ rồi đối chiếu source |

## Lỗ hổng và mức độ

- **Chặn:** Không có. Checkout, Codex CLI và `./init.sh` đều chạy xong.
- **Có thể gây hiểu nhầm:** `feature_list.json` đang ghi `open-source` là `passing` dựa trên XCUITest, nhưng lần chạy bài này chỉ chạy `./init.sh` (package tests). Không nên diễn giải lượt preflight này là đã kiểm UI hoặc Simulator build. `verify.sh` có build Simulator nhưng không chạy XCUITest.
- **Nhỏ:** Baseline đã trả lời đúng dù phải tự mở nhiều file, nên một phép đo một lần chưa chứng minh thời gian tìm kiếm giảm. Bản đồ có thể cũ nếu callsite hoặc persistence thay đổi; cần cập nhật cùng thay đổi source và test.
- Codex CLI có warning khởi tạo MCP cho `firebase`/`notion_ne` và một lần retry do stream timeout; hai lượt có kết quả hoàn chỉnh vẫn exit `0`. Đây là nhiễu môi trường, không làm thay đổi kết luận 5 câu.

## Kết luận

Bài hoàn thành trên starter tag. Baseline và lượt sau đều tìm được 5 câu; bản đồ mới làm rõ đường dẫn và trạng thái từ `AGENTS.md`. `./init.sh` pass với 2 Swift Testing tests. Chưa chạy `./verify.sh` hoặc XCUITest trong bài này vì bước thực hành được chỉ định chỉ yêu cầu preflight `./init.sh`; không có bằng chứng mới cho Simulator build/UI.
