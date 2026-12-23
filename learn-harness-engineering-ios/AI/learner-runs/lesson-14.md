# Bài 14 · Graph có nhánh blocked

## Trạng thái

Phiên Học thử (đối chiếu session metadata): `01a234a8-cfd3-7c53-8f88-b7f8909a5f0c`.

Đã làm trên `/Users/giauhuynh/HarnessLab-ios/lesson-14-clean.jd7x4K/work/notes-lab`, clone tag `lesson-14-starter` tại revision `9dedd5d`. Làm bằng Bash/jq và Safari; không chạy Xcode, Simulator hoặc gọi thêm Codex cho bài. Sau khi hoàn tất mới mở mục “Lời giải mẫu”; nội dung nêu tag đối chiếu `lesson-14-solution` và yêu cầu kiểm state, revision, artifact cùng thao tác đã thực hiện trước khi resume. Không checkout tag lời giải.

## Lệnh và output thực tế

| Bước | Lệnh / thao tác | Output chính | Exit |
| --- | --- | --- | ---: |
| Clone | `git clone --single-branch --no-tags --branch lesson-14-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab` | `Cloning into 'notes-lab'...`; checkout `9dedd5d34aecfdf60a13dacb8a681650fac4d09e` | 0 |
| Kiểm tra baseline | `git status --short` | Không có output, working tree sạch | 0 |
| Xác nhận revision | `git rev-parse --short HEAD` | `9dedd5d` | 0 |
| Chạy graph tuyến tính | `scripts/run-local-graph.sh > ../linear.log 2>&1` | `run_dir=/tmp/noteslab-linear.fqo0k4` và `RETRY title_only` | 1 |
| Kiểm cú pháp mới | `bash -n scripts/run-local-graph.sh` | Không có lỗi | 0 |
| `normal` | `scripts/run-local-graph.sh normal 3` | `ACCEPT`; state `/tmp/noteslab-graph.giNxli/state.json`; 3 attempts | 0 |
| `stuck` | `scripts/run-local-graph.sh stuck 3` | `STOP_BUDGET`; state `/tmp/noteslab-graph.egEAAu/state.json`; 3 attempts | 1 |
| `blocked` | `scripts/run-local-graph.sh blocked 3` | `BLOCKED`; state `/tmp/noteslab-graph.8qQhx6/state.json`; 0 attempts | 2 |
| Assertion state blocked | `jq -e '.node == "BLOCKED" and .attempts == 0 and (.history | length) == 1' "$blocked_state"` | `true` | 0 |
| Kiểm whitespace | `git diff --check` | Không có lỗi | 0 |
| Kiểm vùng được giữ nguyên | `git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml LoopFixtures scripts/run-local-loop.sh scripts/graph-preflight.sh scripts/make-loop-candidate.sh scripts/evaluate-loop-candidate.sh` | Không có output, không có thay đổi ở các đường dẫn này | 0 |

## Cạnh đã đi

- Baseline tuyến tính: gọi maker một lần, evaluator trả `RETRY title_only`; script dừng với exit `1`. Có candidate nhưng chưa có `state.json` hoặc cạnh route.
- `normal`: `preflight → implement → verify → implement → verify → implement → verify → ACCEPT`. Feedback lần lượt là `RETRY title_only`, `RETRY title_and_body`; candidate thứ ba đạt `PASS`. State ghi history 7 cạnh và attempts tăng 1, 2, 3.
- `stuck`: `preflight → implement → verify → implement → verify → implement → verify → STOP_BUDGET`. Cả ba candidate đều trả `RETRY title_only`; dừng đúng budget 3, exit `1`.
- `blocked`: `preflight → BLOCKED`, detail `MISSING_REFERENCE`; `attempts=0`, history có đúng 1 cạnh, không gọi maker; exit `2`.

## Thay đổi

- `scripts/run-local-graph.sh`: thay loop tuyến tính bằng controller nhận mode và budget, chạy preflight/implement/verify, định tuyến `ACCEPT`, `STOP_BUDGET`, `BLOCKED`, đồng thời lưu state JSON và history qua file tạm rồi `mv`.
- `docs/local-graph.md`: ghi hợp đồng state và bảng node/kết quả/đích chuyển.
- Fixture, maker, evaluator và phần app/test không đổi. Working tree cuối gồm `M scripts/run-local-graph.sh` và `?? docs/local-graph.md`.

## Lỗ hổng / giới hạn theo mức độ

- **Cao – resume chưa tự động:** checkpoint phục vụ tra cứu; chưa validate schema/revision, xác minh candidate tương ứng, hay phân giải trường hợp side effect đã chạy nhưng state chưa kịp ghi. Không dùng state này để tự động tiếp tục một thao tác có hệ quả.
- **Trung bình – chỉ bảo đảm một writer:** ghi file tạm cùng filesystem rồi `mv` giúp tránh đọc JSON đang ghi dở trong luồng một writer, nhưng không khóa/merge giữa hai controller đồng thời; state có thể bị ghi đè.
- **Trung bình – state không lưu diff làm việc:** `revision` chỉ là `9dedd5d` của HEAD; các sửa đổi local trong controller và docs không được mô tả bởi revision. Report là bằng chứng kèm theo cho diff này.
- **Thấp – baseline không route lỗi:** lần chạy tuyến tính đầu chỉ tạo candidate và in verdict, không lưu state/history nên không truy được cạnh kế tiếp từ artifact của lần đó.
- **Thấp – artifact nằm trong scratch:** `history.detail` ghi `candidate-N.json` tương đối; log có `state=` nhưng không ghi riêng đường dẫn đầy đủ tới candidate. Artifact ở `/tmp` phù hợp quan sát trong lượt, không phải lưu trữ lâu dài.

## Lỗi thao tác và số lần thử

- Lần đầu đọc `using-superpowers` bằng đường dẫn alias sai (`/Users/giauhuynh/.codex/skills/.system/../superpowers/...`) nhận `No such file or directory`; đã thử lại bằng skill root đúng `/Users/giauhuynh/.agents/skills/superpowers/using-superpowers/SKILL.md`. Không ảnh hưởng repo.
- Computer Use ban đầu báo inventory browser lỗi `native pipe path unavailable`; đã đổi cách, lấy app Safari trực tiếp, nhập URL và xác nhận URL `127.0.0.1:8765/lessons/14-graph-co-nhanh.html` cùng tiêu đề `Bài 14 · Graph có nhánh blocked`. Không cần đổi URL hay đọc nguồn khác.
- Các lệnh clone, baseline, ba mode và kiểm chứng đều hoàn tất theo output/exit ở trên; không có lần chạy lại do lỗi script.

**Kết quả:** hoàn tất bài, các nhánh và mã thoát đạt tiêu chí render; không build iOS. Bước tiếp theo nếu cần kiểm tra resume thực tế là thiết kế thêm validation/recovery có kiểm soát, không tự động chạy lại side effect từ checkpoint hiện tại.
