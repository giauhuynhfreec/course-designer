# Report học bài 10 — revision sequential

- Session ID (`CODEX_THREAD_ID`): `01a23240-2fb3-74c3-884c-8a87574bbcb8`
- Trang render trên Safari: `http://127.0.0.1:8765/lessons/10-xcuitest.html?revision=sequential`; tiêu đề xác nhận “Kiểm đường đi thật bằng XCUITest”.
- Repo thao tác: `/Users/giauhuynh/HarnessLab-ios/lesson-10-sequential.nhlRct/notes-lab`

## Các bước và bằng chứng

1. Checkout starter:
   ```sh
   git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
   cd notes-lab
   git switch --detach lesson-10-starter
   git rev-parse HEAD
   ```
   Output: `HEAD is now at 075c8ff`; commit `075c8ffcfa3a726a0084a946af0932a2a7f89ede`.
2. `swift test --package-path NotesCore` — Swift Testing xanh: `blankQueryHasNoResults()` và `searchReturnsMatchingPassageAndSource()` pass; `Test run with 2 tests in 0 suites passed`. Compatibility summary báo `Executed 0 tests` trước Swift Testing.
3. `git restore --source lesson-10-solution --staged --worktree -- project.yml NotesLabUITests && xcodegen generate` — thành công, tạo `NotesLab.xcodeproj`. Chỉ restore đúng hai đường dẫn theo bài.
4. Chạy lệnh xcodebuild lượt đỏ theo bài với destination iPhone 17 Pro Max / iOS 26.4, result bundle `open-source-red.xcresult`. Output xác nhận import-fixtures, chuyển tab tìm kiếm, nhập `simctl`, tap `open-source-simulator:0`; fail tại `NotesLabUITests/OpenSourceTests.swift:19`, `XCTAssertTrue failed` khi chờ `note-detail-simulator`. Result bundle được tạo. `xcodebuild` kết thúc `** TEST FAILED **`.
5. Dừng tại bước sửa: Xcode Computer Use đang mở một checkout khác (`/Users/giauhuynh/HarnessLab-ios/lesson-10-final.DGTMfK/notes-lab/NotesLab/NotesLabApp.swift`), không phải checkout của bài. Không sửa nhầm source. Bởi vậy chưa chạy lượt xanh hoặc lệnh diff cuối.

## Lỗ hổng bài học

- **Chặn:** hướng dẫn cần nhấn mạnh xác nhận Xcode đang mở đúng checkout/project trước khi sửa. Trên máy đã có Xcode mở checkout khác, giao diện dễ khiến người học sửa repo không liên quan.
- **Nhỏ:** tổng lệnh test dài; output bị cắt trong terminal hiển thị, nhưng assertion cuối và result bundle vẫn xác nhận đỏ đúng regression.
- Không ghi nhận lỗ hổng gây hiểu nhầm ở phần khái niệm qua lần đọc này.

## Trạng thái

Report ghi nhận đầy đủ phần đã chạy và blocker. Chưa hoàn tất red→green; cần mở đúng `notes-lab/NotesLab.xcodeproj`, sửa destination `NavigationLink` theo bài, chạy lại cùng UI test với bundle tên mới và hoàn tất diff/package test.
