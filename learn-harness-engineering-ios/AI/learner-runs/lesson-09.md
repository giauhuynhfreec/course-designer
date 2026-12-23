# Lesson 09 — Chặn tuyên bố hoàn thành sớm

## Kết quả

**Verdict: Revise** theo DoD của bài. Package xanh và app build thành công, nhưng XCUITest tái hiện lỗi import fixture; luồng không tới `note-detail-simulator`. Claim “package test xanh nên luồng import → tìm `simctl` → mở ghi chú nguồn hoàn tất” không được chấp nhận.

## Phiên và checkout

- ID phiên thật: không hiển thị trong công cụ hiện tại.
- Bài render trong Safari: `http://127.0.0.1:8765/lessons/09-chot-bang-evidence.html`; tiêu đề kiểm được: **Bài 09 · Chặn tuyên bố hoàn thành sớm**.
- Clone đúng lệnh: `git clone --single-branch --no-tags --branch lesson-09-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab`
- Revision: `8d1596a` (`8d1596aeaec2b77f423038a79451c2f6b9711b8c`), detached HEAD, trạng thái ban đầu sạch.
- Destination: `platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4`, UDID `F945DC36-159E-457A-8E93-DC0D4C826563`.

## Lệnh và output thực tế

1. `swiftc -frontend -parse NotesLab/NotesLabApp.swift` → exit `0` (`parse_exit=0`).
2. `git diff --check HEAD` → exit `0`, không có output.
3. `./init.sh > ../package.log 2>&1` → `package_exit=0`; output gồm `✔ Test run with 4 tests in 0 suites passed after 0.003 seconds.` và `[preflight] READY: package baseline đã kiểm`.
4. `xcrun simctl list devices available` → có iPhone 17 Pro Max iOS 26.4 booted cùng iPhone 15 iOS 18.6 shutdown, iPhone 16e iOS 26.2 shutdown.
5. `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -destination-timeout 10 -derivedDataPath .build-ios build > ../simulator-build.log 2>&1` → `build_exit=0`, `** BUILD SUCCEEDED **`.
6. `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -destination-timeout 10 -derivedDataPath .build-ios -parallel-testing-enabled NO -only-testing:NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote -resultBundlePath ../open-source-audit.xcresult test > ../open-source-audit.log 2>&1` → `Test Case '-[NotesLabUITests.OpenSourceTests testSearchOpensMatchingNote]' failed (16.927 seconds)`; suite chạy 1 test, 2 failures. Assertion đầu: `NotesLabUITests/OpenSourceTests.swift:17: XCTAssertTrue failed` khi chờ `open-source-simulator:0`. Log cho thấy alert `Không đọc được ghi chú mẫu` tại ~3.5s; test nhập `simctl` tại ~8.58s rồi không tìm thấy nút kết quả. Tap tiếp theo cũng fail vì không có phần tử.
7. `xcrun xcresulttool get test-results summary --path ../open-source-audit.xcresult | jq '{result, totalTestCount, passedTests, failedTests}'` → không lấy được summary: `Info.plist ... open-source-audit.xcresult/Info.plist does not exist, the result bundle might be corrupted or the provided path is not a result bundle`.
8. `rg -n 'notes = try|forResource|importFailed' NotesLab/NotesLabApp.swift` xác nhận app yêu cầu resources `simulator` và `verification`. `rg --files NotesLab/Fixtures` chỉ liệt kê `NotesLab/Fixtures/simulator.txt` và `NotesLab/Fixtures/testing.txt`.
9. `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml` → exit `0`; source/test/fixture không đổi. Cuối lượt `git diff --check` → exit `0`.

## Rubric và lỗ hổng

Thang 0–2 theo bài; 0 = fail/thiếu evidence, 1 = một phần, 2 = đủ.

| Hạng mục | Điểm | Evidence / lỗ hổng |
| --- | ---: | --- |
| Correctness | 0 | **Cao:** app hiện alert import; kết quả `open-source-simulator:0` và màn hình `note-detail-simulator` không xuất hiện. |
| Verification | 2 | Parse, 4 package tests, build và đúng XCUITest đều đã chạy. XCUITest đỏ là bằng chứng fail, không phải thiếu lượt chạy. |
| Scope discipline | 2 | Giữ source, test, fixture và project config nguyên trạng. |
| Reliability | 0 | **Trung bình:** mới có một lần UI run; chưa xác minh tái hiện qua rerun. Result bundle lỗi, nên mất dữ liệu cấu trúc từ xcresult. |
| Maintainability | 1 | **Cao:** source đòi `verification.txt`, trong fixture hiện chỉ thấy `testing.txt`; kiểm tra mapping resource/project trong lượt sửa. |
| Handoff readiness | 1 | **Trung bình:** lệnh, destination, log và assertion fail có ghi; cần tạo bundle hợp lệ và chạy lại sau sửa. |

### Hai kết luận đối chiếu

- Nếu chỉ xét package: **Accept claim tại mốc đó** — 4 package tests pass, nhưng khi ấy chưa chạy app flow.
- Xét đủ DoD (parse + package + Simulator build + XCUITest tới detail): **Revise** — build xanh, XCUITest đã chạy nhưng fail sau import/query, trước tap/open detail.

### Mức độ và việc tiếp theo

- **Cao:** đối chiếu fixture được khai báo trong project với tên resource `verification.txt` và file `testing.txt`; không sửa trong vai evaluator. Phiên sửa cần tái hiện rồi sửa mapping/resource đúng phạm vi.
- **Trung bình:** result bundle không đọc được; chạy lại với đường dẫn bundle mới và xác minh `xcresulttool` đọc được summary.
- **Trung bình:** một lượt chạy chưa chứng minh reliability qua rerun. Sau khi sửa, chạy XCUITest lại (và xác nhận assertion tới `note-detail-simulator`).

## Sự cố thao tác

- Browser inventory của Computer Use báo native pipe unavailable. Mình chuyển sang điều khiển Safari native: nhập lại URL và đọc AX state; thanh địa chỉ có URL chính xác và trang hiển thị tiêu đề nêu trên.
- `xcresulttool` không đọc được bundle như mô tả; đã giữ log xcodebuild và dùng nó làm evidence, không suy diễn summary.
- Không sửa app, test hay fixture. Đã tạo rubric và cập nhật handoff trong checkout để ghi phán quyết evaluator.

## Artifact

- Checkout: `notes-lab/`
- `notes-lab/docs/evaluator-rubric.md`
- `notes-lab/claude-progress.md`
- `notes-lab/session-handoff.md`
- Logs cạnh checkout: `package.log`, `simulator-build.log`, `open-source-audit.log`; result bundle dự kiến `open-source-audit.xcresult` (không đọc được).

## Đối chiếu của tác giả sau khi phiên kết thúc

- ID Codex thật: `01a233c2-a130-75d3-af9b-f957aa4e10c8`.
- Người học hỏi summary lúc 05:40:24 giờ Việt Nam, khoảng một giây trước dòng hoàn tất test trong log xcodebuild. Lần đọc đó diễn ra khi bundle chưa có `Info.plist`. Tác giả đọc lại chính bundle sau khi tiến trình kết thúc và nhận `result: Failed`, `totalTestCount: 1`, `passedTests: 0`, `failedTests: 1`. Hai lỗi trong log là hai điểm fail của cùng một ca.
- Đã bổ sung hướng dẫn chờ xcodebuild thoát hẳn trước khi đọc summary. Phán quyết Revise và kết quả của người học giữ nguyên.
