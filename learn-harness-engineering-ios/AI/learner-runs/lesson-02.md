# Report học bài 02 · Năm subsystem của harness

- Session ID (`CODEX_THREAD_ID`): `01a23246-d0bb-7590-a196-603fc5a9a139`
- Bài đã đọc trong Safari: `Bài 02 · Năm subsystem của harness`, URL `http://127.0.0.1:8765/lessons/02-nam-subsystem.html?revision=phase3` (đã kiểm tra tiêu đề sau khi tải).
- Checkout trong thư mục bắt đầu `/Users/giauhuynh/HarnessLab-ios/lesson-02.xnOYDu/notes-lab`, tag `lesson-02-starter`, HEAD `81d1bb7`, detached HEAD.
- Codex CLI: không sử dụng (0/3 lượt).

## Các bước và bằng chứng

1. **Checkout và audit artifact**
   - Chạy đúng lệnh bài: `git clone https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab`, `git switch --detach lesson-02-starter`, `cat AGENTS.md claude-progress.md verify.sh`.
   - Đã đọc thêm đúng các dấu vết được yêu cầu: `README.md`, `project.yml`; script trỏ đến `name=Notes Lab Device`, README yêu cầu Xcode 26.3 (17C529), XcodeGen 2.49.0, iPhone 17 Pro Max / iOS 26.4, deployment target 18.0. `project.yml` ghi iOS 18.0.
   - Ánh xạ năm subsystem từ artifact thật:
     - **Instructions:** `AGENTS.md` quy định phạm vi, lệnh baseline và yêu cầu ghi evidence; `claude-progress.md` lưu feature và checkpoint.
     - **Tools:** shell gọi `./init.sh`, SwiftPM, XcodeGen và `xcodebuild` qua `verify.sh`.
     - **Environment:** README/project.yml nêu toolchain, runtime và deployment target; `xcrun simctl list devices available` kiểm đích runtime thực tế.
     - **State:** `claude-progress.md`, `feature_list.json` và checkpoint/tag Git cho biết việc đang làm và trạng thái ban đầu. `feature_list.json` ghi `open-source` đang `passing`, verification là `OpenSourceTests.testSearchOpensMatchingNote` trên iPhone 17 Pro Max / iOS 26.4. HEAD đúng tag `lesson-02-starter` (`81d1bb7`).
     - **Feedback:** `verify.sh` chạy package rồi build; output và exit code trong các log cho biết bước nào đã chạy/đã fail.

2. **Chạy baseline**
   - Lệnh: `./verify.sh > verify-starter.log 2>&1`, sau đó đọc exit và dò output bằng `rg 'Test run with|Unable to find a device matching' verify-starter.log`.
   - Output thực tế: `exit=70`; `✔ Test run with 2 tests in 0 suites passed after 0.003 seconds.`; `xcodebuild: error: Unable to find a device matching the provided destination specifier:`.
   - Kết luận: package pass, Simulator build chưa bắt đầu thành công; nguyên nhân quan sát được là destination không khớp.

3. **Tìm destination có thật**
   - `xcrun simctl list devices available` cho thấy iPhone 17 Pro Max trên iOS 26.4 ở trạng thái **Booted**.
   - `rg -n 'deploymentTarget|iOS:|Xcode|XcodeGen' README* project.yml` xác nhận deployment target 18.0 và toolchain được ghi trong README. Deployment target là mức iOS tối thiểu; runtime 26.4 là môi trường chạy build trong bài.

4. **Sửa destination và chạy lại**
   - Dùng đúng Python snippet của bài để thay `name=Notes Lab Device` thành `name=iPhone 17 Pro Max` trong `verify.sh`, rồi chạy `./verify.sh > verify-destination.log 2>&1`.
   - Output: `exit=0`; `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`; `** BUILD SUCCEEDED **`.

5. **Tăng timeout, thêm mốc, chạy verify cuối**
   - Theo bài, chỉ sửa `verify.sh`: timeout `1` thành `10`; in `[1/2] Kiểm package và sinh project` trước `./init.sh`, in `[2/2] Build NotesLab trên iPhone 17 Pro Max / iOS 26.4` trước `xcodebuild`. Giữ `set -euo pipefail`.
   - Lệnh: `./verify.sh > verify-final.log 2>&1`; dò marker, test và build bằng `rg '^\\[[12]/2\\]|Test run with|BUILD SUCCEEDED' verify-final.log`.
   - Output: `exit=0`; `[1/2] Kiểm package và sinh project`; `✔ Test run with 2 tests in 0 suites passed after 0.002 seconds.`; `[2/2] Build NotesLab trên iPhone 17 Pro Max / iOS 26.4`; `** BUILD SUCCEEDED **`.
   - `git diff -- verify.sh` cho thấy chỉ script đổi: thêm hai marker, sửa destination, timeout. `git diff --check` exit 0. Working tree còn `verify.sh` đã sửa và ba log vừa tạo; source app không bị sửa.

## Kết luận và lỗ hổng

- **Đã xác nhận:** lỗi baseline nằm ở tên destination không tồn tại trong cấu hình máy. Đổi sang thiết bị có thật làm package pass và build xanh; tăng timeout và marker không làm đổi phạm vi kiểm tra. Package test chứng minh hai test logic pass; build chứng minh app build được trên Simulator/runtime đã chọn.
- **Mức chặn:** không còn. Baseline ban đầu bị chặn ở destination, đã xử lý theo bài.
- **Mức gây hiểu nhầm:** lệnh baseline nêu expected exit 70 và lỗi destination. Giá trị này phụ thuộc trạng thái máy; trên máy này nó khớp. Cần dựa vào lỗi đầu tiên thực tế, không coi mọi exit 70 là cùng nguyên nhân.
- **Mức nhỏ:** `verify.sh` kết thúc bằng `exit_code=0` nhưng không in biến này; với `set -e`, lỗi dừng script trước đó. Exit code được ghi trong report bằng shell bên ngoài. Marker `[1/2]` gom cả package test và sinh project trong `init.sh`, nên người đọc cần xem output bên dưới để biết phạm vi cụ thể.
- **Giới hạn evidence:** đây là package test và Simulator build, không phải XCUITest hay xác nhận hành vi điều hướng. Bài 10 được nêu là nơi kiểm phần đó.
