# Báo cáo học viên — Bài 06: Khởi động phiên bằng preflight

- **Session ID:** `lesson-06-20261202T0510+07` (mã phiên chạy ghi trong report; shell tool không cung cấp ID phiên nền tảng).
- **Thời gian:** 2026-12-02, UTC+7.
- **Safari:** địa chỉ `http://127.0.0.1:8765/lessons/06-khoi-dong-bang-preflight.html`; tiêu đề hiển thị `Bài 06 · Khởi động phiên bằng preflight`.
- **Checkout:** `/Users/giauhuynh/HarnessLab-ios/lesson-06-clean.UKrU7I/work/notes-lab`, tag `lesson-06-starter`, HEAD `c83a0f8`.
- **Toolchain quan sát được:** XcodeGen 2.49.0; Swift 6.2.4. Không mở Xcode hoặc Simulator.

## Thực hiện và evidence

1. **Trước khi có cửa vào**
   - Lệnh: `git clone --branch lesson-06-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab`; trong checkout chạy `git status --short`, `./init.sh`, `printf 'exit=%s\n' "$?"`.
   - Output status ban đầu: rỗng (working tree sạch).
   - `./init.sh`: `/bin/bash: line 1: ./init.sh: No such file or directory`; `exit=127`. Chưa generate, chưa chạy test.

2. **Cửa vào trên toolchain thật**
   - Tạo `init.sh`, chạy `chmod +x init.sh`, sau đó `./init.sh`.
   - Output thật theo thứ tự: `[preflight] 1/2 Sinh project` → XcodeGen `Created project at .../NotesLab.xcodeproj` → `[preflight] 2/2 Kiểm package baseline` → Swift Testing `Test run with 2 tests in 0 suites passed` → `[preflight] READY: package baseline đã kiểm`; `exit=0`.
   - Đo lần đầu, cache lạnh: SwiftPM `Build complete! (4.58s)`; lần đo lại sau cache: `/usr/bin/time -p` cho `real 0.98`, `user 0.55`, `sys 0.21`; build nóng `0.16s`. Số test là 2 theo Swift Testing; dòng XCTest `Executed 0 tests` không được tính nhầm.
   - Log lần cuối: `../preflight-ready.log`; thời gian: `../preflight-ready-time.log`.

3. **Mô phỏng thiếu XcodeGen**
   - Lệnh: `NOTES_LAB_XCODEGEN=notes-lab-missing-generator ./init.sh`.
   - Output: `[preflight] BLOCKED: thiếu tool notes-lab-missing-generator`; `exit=127`. Không xuất hiện mốc 1/2, không có READY. Log: `../preflight-missing.log`.

4. **Mô phỏng package trả lỗi**
   - Lệnh: `NOTES_LAB_SWIFT=false ./init.sh`.
   - Output: XcodeGen generate thành công → `[preflight] 2/2 Kiểm package baseline` → `[preflight] BLOCKED: package baseline thất bại`; `exit=1`, không có READY. `false` chỉ mô phỏng failure và không chạy suite test. Log: `../preflight-baseline.log`.

5. **Đối chiếu và hoàn tất bài**
   - `git diff --exit-code HEAD -- NotesLab NotesCore project.yml NotesLabUITests` trả `0` (`product_diff_exit=0`): không đổi source, test hay cấu hình sản phẩm.
   - `git status --short` sau bài: `?? docs/startup-readiness.md`, `?? init.sh`; `NotesLab.xcodeproj` và cache được `.gitignore` bỏ qua.
   - Tạo `docs/startup-readiness.md`, chỉ rõ cửa vào, điều kiện READY/BLOCKED, nguồn trạng thái, tài liệu build/UI và phạm vi package.
   - Tự kiểm tra trên trang: `5/5` đúng; mở lời giải mẫu sau khi hoàn tất thực hành; trang báo `✅ Đã hoàn thành (2026-12-01)`.

## Đo trước / sau

| Chỉ số | Trước khi tạo cửa vào | Sau khi tạo cửa vào |
|---|---|---|
| Lệnh preflight | Không có `init.sh`, exit 127; 0 bước đạt | Exit 0; generate và package baseline đều đạt |
| Test baseline | Chưa chạy | 2 Swift Testing tests pass |
| Thời gian quan sát | Không có phép kiểm pass để đo | Cache lạnh: build 4.58s; cache nóng: preflight 0.98s tổng, build 0.16s |
| Hai nhánh lỗi | Chưa có script phân loại | Thiếu tool: 127 trước 1/2; package lỗi: 1 tại 2/2 |

## Lỗ hổng theo mức độ

- **Trung bình — ngoài phạm vi READY:** chưa kiểm build app hoặc hành vi UI trên Simulator. READY hiện chỉ chứng minh XcodeGen generate được và 2 package tests pass; với task chạm app/UI phải làm theo `docs/build.md` và `docs/ui-verification.md`.
- **Thấp — lỗi thao tác đã khắc phục:** lần chạy shell đầu dùng biến `status` trong zsh; zsh báo `read-only variable: status`, nên không in được exit code ở lần đó. Chạy lại bằng bash với biến `rc` đã thu được output thật `exit=127` như trên. Không ảnh hưởng checkout.
- **Không còn blocker cho bài:** hai nhánh BLOCKED đều dừng trước READY như yêu cầu; sản phẩm giữ nguyên.

**Trạng thái:** hoàn tất bài 06; checkout có `init.sh` và `docs/startup-readiness.md`. Chưa commit. Bước tiếp theo nếu tiếp tục lab: đối chiếu `claude-progress.md`/`session-handoff.md`, rồi theo đúng task kế tiếp được giao.
