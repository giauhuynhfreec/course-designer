# Report người học — Lesson 01

- Bài: [01 · Model mạnh vẫn có thể thất bại](http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=swiftpm)
- Ngày chạy: 2026-12-01 (giờ Việt Nam, UTC+7)
- Thư mục bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-01-r2.ujTAOX`
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- `CODEX_THREAD_ID` của phiên shell: `01a23211-8d41-74e0-8caf-c7549aab46d7`
- Session của hai Codex CLI: baseline `01a23212-9288-70f2-9c6b-236d2fba82f5`; harness `01a23213-9e29-74d1-9bf9-9db0bceefb0c`.
- Số lượt Codex CLI: 2/3, đều dùng `-m gpt-6-luna` và lệnh đúng theo bài.

## Các bước và bằng chứng

1. Mở trang đã render trong Safari. Đọc toàn bài và cuộn đến phần bài tập mở rộng; mở “Gợi ý” (kiểm chữ hoa trong title), sau đó mở “Lời giải” (thêm test tìm `VERIFICATION` trong ghi chú Verification). Không đọc HTML hoặc tag solution ngoài các bước được trang chỉ định.
2. Clone hai checkout theo lệnh của bài vào thư mục hiện tại. Clone thành công; baseline chuyển sang `lesson-01-starter` tại commit `8721a07`; harness chuyển sang `lesson-01-solution` tại commit `383c94c`.
3. Chạy lượt Codex baseline:
   ```sh
   codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Giữ sandbox Codex. Với SwiftPM trong package Lab, dùng --disable-sandbox và cache trong workspace. Trả lại test đã chạy và kết quả."
   ```
   Output thực tế: Codex đề xuất tìm cả title và body, dùng paragraph `-1` cho title và thêm XCTest, sau đó dừng ở lời nhắn yêu cầu người dùng duyệt thiết kế (“trả lời OK”). Lượt này không sửa file; `git status --short` rỗng. Vì vậy không có test do lượt baseline chạy và agent không hoàn tất yêu cầu.
4. Chạy checkout harness theo bài: `git switch --detach lesson-01-solution && ./init.sh`. `xcodegen generate` thành công; preflight hoàn tất với `Test run with 2 tests in 0 suites passed` (2 Swift Testing tests pass).
5. Chạy Codex harness bằng cùng câu lệnh/lệnh model ở bước 3. Output thực tế: thêm test title-only và không trùng; lần chạy đầu test title-only fail như kỳ vọng (`result.count → 0`, sau đó test trap do truy cập `result[0]`). Codex thêm fallback title trong `NotesCore` khi không có đoạn body khớp. Một lượt kiểm tra kế tiếp báo lỗi compiler vì thiếu kiểu rõ ràng cho `compactMap`; agent thêm `[SearchMatch]`, rồi test pass. Agent cập nhật `feature_list.json` thành `passing`.
6. Chạy đúng bước “So bằng chứng” ở cả hai checkout:
   ```sh
   git status --short
   CLANG_MODULE_CACHE_PATH="$PWD/.build/clang-cache" swift test --package-path NotesCore --disable-sandbox --cache-path "$PWD/.build/swift-cache"
   ```
   - Baseline: `git status --short` không in gì; build thành công; SwiftPM trả `error: no tests found; create a target in the 'Tests' directory` (exit 1). Bài chỉ định ghi nhận 0 bằng chứng test.
   - Harness: status có `M NotesCore/Sources/NotesCore/Note.swift`, `M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `M feature_list.json`. Output: `Test run with 4 tests in 0 suites passed` — 4 pass, 0 fail. Có warning SwiftPM không truy cập được user-level configuration/security cache, nhưng test chạy xong.

## Đối chiếu tiêu chí bài

| Tiêu chí | Baseline | Harness |
|---|---|---|
| Tìm title, trả về đúng nguồn | Chưa hoàn tất; không có output test | Test title-only xác nhận `noteID == "simulator"` và passage là title. Đây là bằng chứng logic/package; chưa chạy UI để xác nhận thao tác `Mở nguồn` điều hướng trên Simulator. |
| Body match không bị lặp bởi title | Không có bằng chứng | Test xác nhận query khớp title và hai đoạn body chỉ trả hai đoạn body, không thêm title. |
| Query trắng trả rỗng | Không có bằng chứng từ lần Codex; starter không có test target | Test `blankQueryHasNoResults()` pass. |

## Lỗ hổng / điểm có thể gây hiểu nhầm

- **Chặn đối chứng baseline:** Codex baseline dừng chờ duyệt thiết kế thay vì sửa và kiểm thử. Bởi vậy kết quả không phải so sánh hai lượt đều hoàn thành; không thể kết luận khác biệt giữa hai checkout là nguyên nhân duy nhất của chênh lệch.
- **Có thể gây hiểu nhầm:** ghi chú “Lỗi hay gặp” của bài nêu output từ lượt chạy tác giả, trong đó baseline cũng sửa được tìm kiếm theo title. Lượt thực tế ở đây khác: Codex baseline yêu cầu xác nhận và không sửa. Nên phân biệt ví dụ lịch sử của tác giả với kết quả phiên này.
- **Thiếu bằng chứng UI:** test SwiftPM xác nhận dữ liệu match và `noteID`, không chạy Xcode/Simulator/XCUITest. Việc mở đúng màn hình nguồn chưa được chứng minh end-to-end trong phiên này.
- **Nhỏ:** SwiftPM in summary XCTest-style `Executed 0 tests` trước phần Swift Testing thực chạy. Cần đọc tiếp dòng `Test run with N tests...` để biết số test thực tế; preflight harness là 2 và kiểm cuối là 4.
- **Nhỏ:** test title-only ban đầu trap sau assertion fail do truy cập phần tử 0 khi mảng rỗng. Assertion `result.count == 1` đã chỉ ra lỗi tính năng; trap phụ làm log nhiễu hơn mức cần thiết.

## Trạng thái

Report hoàn tất. Baseline giữ nguyên; harness checkout chứa thay đổi do Codex thực hiện. Không chạy Xcode hoặc Simulator vì phần thực hành của revision này chỉ chỉ định SwiftPM.

## Đánh giá của tác giả

Hai lệnh đều khởi tạo và chạy được. Baseline dừng xin duyệt là output của agent, nên ghi nhận trạng thái dừng và không có evidence test trong phép so. Thí nghiệm không đòi hai agent đều giao xong tính năng. Bài đã làm rõ cách chấm kết quả này và giới hạn bằng chứng ở tầng package. Hai lượt cùng cấu hình global. Kết quả có thể thay đổi theo phiên.

Claude giám sát xác định yêu cầu chờ duyệt của baseline đến từ skill global brainstorming. Đã thêm cùng chỉ dẫn chạy không tương tác, tự triển khai và chạy test vào cả hai lệnh trong bài. Lượt này giữ làm lịch sử, lượt mới sẽ kiểm thí nghiệm sau sửa.
