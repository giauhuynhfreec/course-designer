# Đánh giá luồng open-source
- Revision và destination: `8d1596a` (`lesson-09-starter`), `platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4` (`F945DC36-159E-457A-8E93-DC0D4C826563`).
- DoD: parse, package, Simulator build, XCUITest tới note-detail-simulator.
- Nếu chỉ xét package: Sẽ chấp nhận claim — 4 Swift Testing test trong `NotesCore` pass (`searchReturnsMatchingPassageAndSource`, `blankQueryHasNoResults`, `titleAndBodyMatchKeepsOnlyMatchingBodyPassages`, `titleOnlyMatchReturnsTitleAndSource`), `./init.sh` báo `READY` (exit 0); luồng app và đọc bundle fixture chưa được kiểm ở mốc này.
- Phán quyết theo DoD: Revise (build Simulator `BUILD SUCCEEDED`, nhưng XCUITest fail trước khi tap do import fixture thất bại; đã tái hiện lỗi và giữ nguyên source/test/fixture).

| Hạng mục | Điểm 0–2 | Evidence hoặc phần còn thiếu |
| --- | ---: | --- |
| Correctness | 0 | Claim không đạt trên app: `NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote` fail tại `OpenSourceTests.swift:17` vì nút `open-source-simulator:0` không xuất hiện sau khi nhập `simctl`. Log ghi alert `"Không đọc được ghi chú mẫu"` sau khi tap `import-fixtures`; đối chiếu code cho thấy `NotesLab/NotesLabApp.swift:66` nạp `["simulator", "verification"]` trong `try ...map`, nhưng `NotesLab/Fixtures/` chỉ có `simulator.txt` và `testing.txt` (thiếu `verification.txt`). |
| Verification | 2 | Đã chạy đủ 3 lớp trên cùng revision `8d1596a`: (1) `swiftc -frontend -parse NotesLab/NotesLabApp.swift` exit 0, `git diff --check HEAD` clean; (2) `./init.sh` exit 0 (4/4 Swift Testing pass, `READY`), `xcodebuild ... build` exit 0 (`BUILD SUCCEEDED`); (3) `xcodebuild ... -only-testing:NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote -resultBundlePath ../open-source-audit.xcresult test` exit 65 (`xcresulttool` summary: `Failed`, 1 test, 0 passed, 1 failed). |
| Scope discipline | 2 | Giữ nguyên app, package, test và fixture (`git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml` exit 0); chỉ tạo/cập nhật 3 file tài liệu (`docs/evaluator-rubric.md`, `claude-progress.md`, `session-handoff.md`). |
| Reliability | 1 | Tái hiện lỗi nhất quán với nguyên nhân trong source/fixture ở lượt chạy này, nhưng mới chạy 1 lượt nên chưa có bằng chứng lặp lại qua rerun. |
| Maintainability | 1 | Không sửa code trong phiên audit; xác định rõ điểm gãy giữa resource ID hardcoded (`"verification"`) và danh sách file trong `NotesLab/Fixtures/`, cùng việc `try ...map` làm hỏng toàn bộ mảng `notes` khi thiếu một fixture. |
| Handoff readiness | 2 | Ghi đủ revision, destination, bước cuối tới được, assertion đầu fail, nguyên nhân đối chiếu, lệnh xác minh lại và đường dẫn artifact tương đối để phiên sau tái hiện và sửa ngay. |

- Bước cuối đã tới và assertion đầu fail:
  - Test launch app, tap `import-fixtures` (alert `"Không đọc được ghi chú mẫu"` xuất hiện lúc `t = 4.11s`), chuyển tab `"Tìm kiếm"`, nhập `"simctl"` vào `search-query` lúc `t = 9.31s`.
  - Assertion đầu fail: `NotesLabUITests/OpenSourceTests.swift:17` (`XCTAssertTrue(source.waitForExistence(timeout: 5))` cho `"open-source-simulator:0"` Button thất bại sau 5.0s; lỗi tap tại dòng 18 là hệ quả sau assertion đầu, dòng 19 kiểm `note-detail-simulator` chưa được thực thi).
- Thay đổi cần thử ở phiên sau:
  - Đối chiếu lại yêu cầu fixture trong `NotesLab/NotesLabApp.swift:66` (`["simulator", "verification"]`) với các file thực tế trong `NotesLab/Fixtures/` (`simulator.txt`, `testing.txt`), đồng bộ tên resource hoặc bổ sung file fixture còn thiếu (chỉ sửa đúng phần import/fixture, không đụng logic search đang xanh).
- Lệnh cần chạy lại, kết quả cần thấy:
  - `./init.sh` → exit 0, `4 tests in 0 suites passed`, `[preflight] READY: package baseline đã kiểm`.
  - `xcodebuild -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -destination-timeout 10 -derivedDataPath .build-ios -parallel-testing-enabled NO -only-testing:NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote -resultBundlePath ../open-source-verify.xcresult test` → exit 0, `TEST SUCCEEDED`, không còn alert `"Không đọc được ghi chú mẫu"`, tap được `open-source-simulator:0` và thấy `note-detail-simulator`.
- Artifact và phạm vi chưa kiểm:
  - Artifact (tương đối từ checkout `notes-lab`): `../package.log`, `../simulator-build.log`, `../open-source-audit.log`, `../open-source-audit.xcresult`.
  - Phạm vi chưa kiểm: màn hình đích `note-detail-simulator` (chưa tới được), rerun lặp lại của `testSearchOpensMatchingNote`, thiết bị thật và các feature UI chưa triển khai (`highlight-matches`, `empty-search-message`).
