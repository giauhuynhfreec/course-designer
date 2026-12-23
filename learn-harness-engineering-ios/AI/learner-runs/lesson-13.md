# Report học bài 13 · Loop có evaluator và điểm dừng

- Ngày: 2026-12-02
- URL đã kiểm trên Safari: `http://127.0.0.1:8765/lessons/13-loop-co-diem-dung.html`
- Tiêu đề đã thấy: `Bài 13 · Loop có evaluator và điểm dừng`
- Repo: `/Users/giauhuynh/HarnessLab-ios/lesson-13-clean.0DQWD2/work/notes-lab`
- Checkout: tag `lesson-13-starter`, commit `58b9d4d7a6d46782c18411adf25920f361525267` (detached HEAD)
- ID phiên Codex: `01a2349e-6789-7f00-aba8-c59d13c28250`

## Thực hiện và output

Clone từ thư mục làm việc trống:

```sh
git clone --single-branch --no-tags --branch lesson-13-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

Output xác nhận checkout tag, detached HEAD; `git rev-parse --short HEAD` → `58b9d4d`; `git status --short` ban đầu rỗng. Lệnh `git status` đầu tiên chạy trước clone trả `fatal: not a git repository`; đó là do thư mục bắt đầu trống, sau clone tiếp tục bình thường.

Baseline thủ công gọi maker/evaluator trực tiếp:

```text
RETRY title_only
RETRY title_and_body
PASS
```

Kết quả: 3 vòng, người học chuyển feedback 2 lần giữa các vòng.

Đã tạo `docs/local-loop-goal.md` và `scripts/run-local-loop.sh`. Controller nhận mode `normal|stuck`, budget 1..3; candidate và trace nằm trong thư mục riêng `/tmp/noteslab-loop.*`.

```text
bash -n scripts/run-local-loop.sh
# exit 0

scripts/run-local-loop.sh normal 3
round=1 verdict=RETRY title_only
round=2 verdict=RETRY title_and_body
round=3 verdict=PASS
ACCEPT
# exit 0

scripts/run-local-loop.sh stuck 3
round=1 verdict=RETRY title_only
round=2 verdict=RETRY title_only
round=3 verdict=RETRY title_only
STOP_BUDGET
# exit 1

scripts/run-local-loop.sh normal 4
BLOCKED: budget phải nằm trong 1..3
# exit 2
```

Trace `normal`:

```text
round  feedback       verdict
1      start          RETRY title_only
2      title_only     RETRY title_and_body
3      title_and_body PASS
```

Trace `stuck` có ba hàng RETRY `title_only` rồi hàng kết thúc `STOP_BUDGET`. Số vòng: thủ công 3, auto normal 3, auto stuck 3, budget sai 0. Số lần người học phải chuyển feedback giữa vòng: thủ công 2, auto normal 0, auto stuck 0, budget sai 0.

## Kiểm tra phạm vi

- `bash -n scripts/run-local-loop.sh`: pass.
- `git diff --check`: pass.
- `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml LoopFixtures scripts/make-loop-candidate.sh scripts/evaluate-loop-candidate.sh`: exit 0, không có thay đổi ở source app, package, tests, config, fixtures, maker hoặc evaluator.
- `git status --short`: chỉ có `?? docs/local-loop-goal.md` và `?? scripts/run-local-loop.sh`.
- Không chạy Xcode, Simulator hoặc model bổ sung.
- Tự kiểm trên trang: 5/5 đúng. Đã mở “Lời giải mẫu” sau khi hoàn thành bài và đánh dấu bài hoàn thành ngày 2026-12-02.

## Lỗ hổng còn lại theo mức độ

- Trung bình: nếu maker/evaluator/I/O lỗi sau khi tạo run directory, controller trả `BLOCKED` và diagnostic ra stderr nhưng chưa append verdict `BLOCKED` vào `loop-state.tsv`; người tiếp nhận cần đọc stderr/log chạy để hiểu lý do. Các đường lỗi này chưa được chủ động làm hỏng để kiểm nghiệm.
- Thấp: trace chưa ghi mode, budget, commit hoặc thời điểm chạy; hiện cần ghép với lệnh khởi chạy và trạng thái checkout để tái lập đầy đủ.
- Thấp: feedback hợp lệ được giới hạn vào bốn ID case hiện có. Khi evaluator thêm case mới, controller cần cập nhật allowlist tương ứng.

## Lỗi thao tác / feedback

Không gặp lỗi công cụ cần đổi phương thức. `git status` trước khi clone không chạy được vì thư mục khởi đầu thật sự trống; đã clone rồi tiếp tục đúng quy trình. Feedback thủ công đã được chuyển đúng hai lần theo verdict evaluator.

## Đối chiếu của tác giả

- Bản controller người học tự viết cho đúng kết quả ở ba kịch bản, nhưng khác mẫu ở cột trace và handling lỗi. Các lưu ý còn lại trong report về allowlist và trace maker/evaluator áp dụng cho bản đó.
- Mẫu trong bài và solution đã được tác giả kiểm trên clone riêng. Mẫu ghi BLOCKED_MAKER/BLOCKED_EVALUATOR khi còn ghi được trace. Hai phép mô phỏng lỗi mktemp/tee đều cho BLOCKED và exit 2. Đã thêm lời nhắc dùng nút Copy nếu preview script bị cắt, và giải thích đọc stderr khi không thể ghi trace.
