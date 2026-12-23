# Bài 15 · Tổng kết và đọc bàn giao

Phiên Học thử (đối chiếu session metadata): `01a234ae-d4e2-77a3-83b5-a6ab070be9f4`.

## Phiếu bàn giao

- **Lệnh startup, lệnh verify và cách chọn simulator:** chạy `./init.sh` để sinh project và kiểm package. Liệt kê simulator bằng `xcrun simctl list devices available`, lấy UUID iPhone phù hợp rồi chạy `./verify.sh <Simulator UUID>`. Checkpoint trước dùng iPhone 17 Pro Max / iOS 26.4; UUID và lệnh cụ thể nằm trong `claude-progress.md` của checkout.
- **Kết quả đã ghi, file nguồn và phạm vi đã kiểm:** `claude-progress.md` ghi `./verify.sh F945DC36-159E-457A-8E93-DC0D4C826563` exit 0: 5 package test pass, SwiftLint 0 violation trên 6 file, 2 XCUITest pass, 0 fail (`TEST SUCCEEDED`). `session-handoff.md` ghi app, fixture, test và project không đổi từ `4925a05`; verify có lint và XCUITest. Đây là evidence lịch sử của bài 12, không phải lượt verify mới trên checkout bài 15. Chưa kiểm thiết bị thật, highlight hoặc empty state.
- **Verdict về đề nghị đổi trạng thái, evidence còn thiếu:** không chấp nhận đánh dấu `highlight-matches` là `passing`. Feature đang `not_started`, priority 3, có 0 evidence. Hai UI test xanh trong checkpoint không chứng minh hành vi highlight; cần triển khai và chạy ca tương ứng, xác nhận phần khớp trong đoạn trích được tô đậm. Giữ `empty-search-message` cũng ở `not_started` (priority 4, 0 evidence).
- **Việc kế, tiêu chí kiểm và hành vi phải giữ:** chọn `highlight-matches` vì là feature `not_started` có priority cao nhất; giới hạn phạm vi vào feature này. Sau khi sửa, chạy verify theo `./verify.sh <Simulator UUID>` và ca UI tương ứng; chỉ chuyển trạng thái khi evidence mới xác nhận đoạn khớp được tô đậm. Giữ `noteID`, fixture và hành vi mở nguồn.

## Checkout mới và lệnh

URL được mở trong Safari và xác nhận trên thanh địa chỉ: `http://127.0.0.1:8765/lessons/15-tong-ket.html`.

```sh
git clone --single-branch --no-tags --branch lesson-15-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git status --short
git rev-parse --short HEAD
cat AGENTS.md
cat session-handoff.md claude-progress.md
jq -r '.features[] | [.priority, .id, .status, (.evidence | length)] | @tsv' feature_list.json
```

Output đáng chú ý:

```text
Cloning into 'notes-lab'...
Note: switching to '219ab7416bb7d5773a58278b3b87cfac5f681cf3'.
[git status --short: không có output]
219ab74
1  open-source          passing      2
2  title-search         passing      1
3  highlight-matches    not_started  0
4  empty-search-message not_started  0
5  long-fixture-tail    passing      3
```

Đối chiếu trạng thái sạch sau khi làm bài:

```text
$ git diff --exit-code HEAD
exit: 0
$ git status --short
[không có output]
exit: 0
```

## Quiz

**10/10 câu đúng.** Các lựa chọn đúng lần lượt: cùng yêu cầu/điều kiện đo/toolchain; `AGENTS.md` ngắn trỏ tài liệu build; record trong repo; chốt `BLOCKED` khi thiếu simulator phù hợp; chọn một feature theo priority; giữ evidence đỏ và `Revise`; đếm đoạn ở parse/store/kết quả theo cùng lượt; chạy startup từ clone sạch; dừng `STOP_BUDGET` kèm feedback; `preflight → BLOCKED`, 0 attempt.

## Lỗ hổng còn lại

- `highlight-matches` và `empty-search-message` chưa bắt đầu, chưa có evidence.
- Kết quả verify duy nhất được nêu là của checkpoint bài 12/revision cũ. Bài 15 không tạo lượt verify mới; chưa có evidence runtime cho highlight hoặc empty state, cũng chưa kiểm thiết bị thật.
- Checkout bài tập vẫn sạch; chưa chạy `./init.sh` hoặc Xcode/Simulator theo đúng phạm vi bài.

## Đối chiếu sau khi hoàn tất

Đã mở “Lời giải mẫu” sau khi hoàn tất phiếu và quiz. Nội dung render hướng tới `docs/recap-handoff-review.md` ở tag `lesson-15-solution`; không đọc tag/checkout khác vì phạm vi yêu cầu chỉ cho phép đọc trang render và checkout mới. Bài được đánh dấu hoàn thành trên trang.
