# Quy trình Học thử độc lập

## Trước mỗi bài

1. Ghi SHA khóa, tag và SHA lab, model, phiên bản toolchain, UUID Simulator nếu có. Dùng phiên người học mới và checkout trống riêng. Lượt nào cần Safari/Xcode/Simulator dùng một người học tại một thời điểm.
2. Mở khóa bằng origin mới dành riêng cho đợt Học thử, chẳng hạn chạy `bash serve.sh 8875` ở thư mục khóa và dùng nhất quán `http://localhost:8875`. Chọn cổng còn trống, chưa dùng ở đợt trước. Kiểm URL trả HTTP 200. Dùng profile trình duyệt riêng sạch nếu dùng lại cổng. Dùng origin mới hoặc profile mới khi chạy lại cùng bài trong một đợt. Giữ server và tiến độ cá nhân đang dùng ổn định.
3. Người học xác nhận URL, tiêu đề và quiz ở trạng thái chưa trả lời (`0/N`). Nếu có điểm cũ, đổi origin hoặc profile trước khi đọc quiz. Chỉ đọc phần đang hiển thị, tự mở `<details>` khi bài dẫn tới tiêu đề đó. Có thể đưa focus tới tiêu đề và bấm Space. Mở lời giải sau khi nộp lần thử đầu tiên.
4. Với bài 05, phiên A kết thúc sau handoff. Phiên B mới chỉ nhận checkout và lời nhắn mở `session-handoff.md`. Giữ ID của cả hai phiên. Nếu cùng người đổi vai, ghi đó là diễn tập. Giữ audit trước và sau ở ngoài checkout.

## Ghi một report cho mỗi lượt

| Phần | Ghi kết quả |
| --- | --- |
| Thực hành | Đạt, chưa đạt hoặc blocked. Ghi milestone thực tế, lệnh, exit, assertion đầu và đường dẫn evidence. |
| Quiz | Điểm lần đầu và bằng chứng trạng thái trước/sau. Nếu xem sẵn lời giải, ghi “đối chiếu”. |
| Bài mở rộng | Đã làm, đã mô phỏng, bỏ qua hoặc chưa đủ bằng chứng. Ghi artifact hoặc lý do. |
| Phạm vi | HEAD, `git status --short`, diff tracked và danh sách file mới. Với bài 02, diff riêng `verify.sh` chỉ mô tả script. Dùng status và diff từ HEAD để xác nhận vùng sản phẩm. |
| Môi trường | Ghi vấn đề tool, sandbox, cấu hình global và bước khắc phục. |

Khi so hai lượt tìm tài liệu ở bài 03–04, ghi file thuộc repo và file ngoài repo riêng. Dùng số câu có evidence, file đúng phạm vi và số lần mở nhầm để diễn giải. Nếu muốn đo token, giữ cùng model, prompt, cấu hình global và cách tính token, rồi chạy nhiều cặp trước/sau. Khi đo lỗi destination ở bài 02, ghi riêng lượt chỉ sửa destination và lượt chỉnh timeout/nhãn log.

## Gói evidence

- Giữ log ngắn chứa lệnh, exit và assertion đầu. Với XCTest, xuất summary **và** test ID của ca bắt buộc cho từng phase. Lưu SHA/revision cùng diff của lượt. Khi package fail trước khi test chạy, ghi lỗi đầu và đánh dấu assertion chưa chạy.
- Bảo toàn cả file untracked thuộc scope. `git diff HEAD` chỉ bao gồm tracked file. Lưu patch và file mới theo đường dẫn tương đối, hoặc bản snapshot có manifest. Kiểm độc lập rằng evidence đủ để dựng lại phạm vi đã sửa.
- Dùng link tương đối trong report. Ưu tiên JSON, log trích đoạn và ảnh đúng cửa sổ. Cất bundle hoặc video lớn ở kho artifact thích hợp khi cần giữ bản thô và ghi đường dẫn theo run ID. Kiểm ảnh trước khi chia sẻ nếu cửa sổ khác đã cướp focus.
- Chờ agent và tiến trình chạy nền dừng, dọn đúng app/Simulator của lượt học rồi chuyển checkout vào `~/HarnessLab-ios/_done/`. Giữ report và evidence đủ để xem lại sau.

## Bằng chứng bổ sung ở bài 11

Khôi phục từ checkout Antigravity đã lưu ở HEAD `673ccc5`. Patch tracked khớp byte-for-byte với patch trong commit `c44eb65`. Ba summary và log trích đoạn xác nhận các verdict; hai file mới trước đó nằm ngoài patch.

| Phase | XCUITest | Evidence |
| --- | --- | --- |
| before | Failed 1/1 | [Summary](evidence/lesson-11/before-test-summary.json), [test ID](evidence/lesson-11/before-cases.json), [log](evidence/lesson-11/before-test-excerpt.log) |
| observed | Failed 1/1 | [Summary](evidence/lesson-11/observed-test-summary.json), [test ID](evidence/lesson-11/observed-cases.json), [log](evidence/lesson-11/observed-test-excerpt.log) |
| fixed | Passed 1/1 | [Summary](evidence/lesson-11/fixed-test-summary.json), [test ID](evidence/lesson-11/fixed-cases.json), [log](evidence/lesson-11/fixed-test-excerpt.log) |

File mới: [NoteFixture.swift](evidence/lesson-11/new-files/NotesCore/Sources/NotesCore/NoteFixture.swift) và [sprint-contract.md](evidence/lesson-11/new-files/docs/sprint-contract.md).

## Kiểm lại sau khi sửa khóa

- **Quiz bài 06:** cùng một Safari, cổng thử đầu đi từ `0/5` tới `1/5 đúng 1`. Cổng thử thứ hai mở cùng bài ở `0/5`. Quay lại cổng đầu vẫn còn `1/5`. Hai tab và hai server thử đã đóng. Cách này dùng origin khác để giữ riêng trạng thái từng đợt.
- **Bài 05:** clone sạch tag `lesson-05-starter` tại `6906271`. Phiên A Codex `01a23637-84be-7900-82bf-2600d5a544c3` chạy `./init.sh` xanh 2/2 và viết ba file handoff. Phiên B Codex mới `01a23639-90ba-7e92-8d75-6743f4cd1bae` chỉ nhận checkout và lời nhắn mở handoff. B thêm đúng một ca `titleMatchReturnsSourceNoteID()`. SwiftPM trong sandbox cần cache Clang trong checkout + `--disable-sandbox`. Lượt đã chạy assertion tại `NotesSearchTests.swift:19` trả exit 1, `[]` thay vì `["simulator"]`. Hai test cũ pass. Diff implementation, app, UI test và project từ HEAD rỗng. Phiên B đã dừng ở test đỏ. Lượt Codex xác minh đường bàn giao, còn 15 report Antigravity lịch sử vẫn là đợt thử riêng.
- **Bài 12:** chạy chính script trích từ trang khóa trên clone `lesson-12-starter`. Lượt đủ hai ca có `TEST SUCCEEDED`, exit 0, `[verify] READY`. Lượt chỉ chạy ca OpenSource cũng có `TEST SUCCEEDED` nhưng `verify.sh` trả exit 2 và in `[verify] BLOCKED`. Kiểm thêm bằng bundle đã có cho thấy gate trả 2 khi không đọc được danh sách test.
- **Lab Release:** Notes Lab ghi `CONFIGURATION = Release`, `PRODUCT_BUNDLE_IDENTIFIER = com.harnesslab.notes` và build Release Simulator với `CODE_SIGNING_ALLOWED=NO` trả `BUILD SUCCEEDED`. Phép kiểm dùng repo mẫu và không xác nhận signing/distribution thực tế.
- **Lab loop nâng cao:** runner chạy thật trên `lesson-10-solution` `c54fb63` đã gieo lại regression bằng một dòng. XCUITest đầu tiên exit 65 tại `OpenSourceTests.swift:19`. Codex chỉ sửa route, rồi XCUITest tiếp theo exit 0 với cùng test ID. Runner trả `ACCEPT`, exit 0, source khớp lại checkpoint solution. UUID không hợp lệ trả `BLOCKED` trước maker. Dùng result bundle đỏ đã lưu để kiểm thêm controller `STOP_BUDGET` (exit 1), generated project bị đổi `BLOCKED` (exit 2) và hủy process group khi ngắt. [Trace chạy thật](evidence/post-review/live-loop-trace.jsonl).
- **Hai lượt gate capstone:** [đủ hai test ID](evidence/post-review/capstone-full-tests.json) và [chỉ có một test ID](evidence/post-review/capstone-partial-tests.json). Đây là danh sách trích trực tiếp từ hai bundle của script mới.
- **Starter Kit:** audit ở mode `docs` đỏ khi thiếu rule, xanh sau khi thêm rule và vẫn pass từ clone mới. Lab gom kết quả đi được hai nhánh `WAITING_REVIEW` và `BLOCKED`. Mode `ios` chạy thật trên clone Notes Lab và pass ca OpenSource 1/1 bằng Xcode 26.3. [Summary mode iOS](evidence/post-review/starter-kit-ios-summary.json).
