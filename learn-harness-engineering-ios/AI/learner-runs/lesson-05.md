# Report người học — Bài 05: Nối trạng thái qua hai phiên

## Trạng thái

Đã hoàn thành checkpoint theo vai phiên B và dừng ở test title-only đỏ đúng assertion. Không sửa source implementation hoặc UI. Report này ghi kết quả thật của clone mới tại `/Users/giauhuynh/HarnessLab-ios/lesson-05.ovTdwf/notes-lab`.

## Mở bài

- Safari mở tab mới tới `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`.
- Thanh địa chỉ hiển thị đúng URL; tiêu đề cửa sổ/tab và heading là “Bài 05 · Nối trạng thái qua hai phiên” / “Nối trạng thái qua hai phiên”.
- Đã cuộn trang, mở “Gợi ý”, “Lời giải mẫu” và “Khung mẫu handoff, progress và quyết định”. Không đọc source HTML, repo gốc, tag solution hay ghi chú tác giả.

## Clone và baseline

Lệnh clone dùng đúng theo trang:

```sh
git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

Output xác nhận clone checkout commit `6906271272e25b25406bd0a023b7ac0655a3903f` (`lesson-05-starter`), detached HEAD. Ban đầu working directory trống ngoài file khởi chạy bài học; clone mới được tạo ngay tại đây, không dùng checkout cũ.

Lệnh đọc starter:

```sh
cd notes-lab
git status --short
git log -1 --oneline
cat claude-progress.md task-prompt.md
```

Output: commit `6906271 Tạo checkpoint có bàn giao thiếu evidence cho bài 05`; progress chỉ ghi “Đã xem search, còn một bước kiểm.” Task yêu cầu thêm một test title-only để xác nhận hành vi còn thiếu, chưa sửa UI/implementation. `task-prompt.md` tồn tại dù lệnh ghép `cat` ban đầu chỉ in file có nội dung.

Baseline:

```sh
./init.sh
```

Output thật: XcodeGen tạo `NotesLab.xcodeproj`; package compile thành công; Swift Testing chạy `searchReturnsMatchingPassageAndSource()` và `blankQueryHasNoResults()` — 2 tests pass. Commit được xác nhận lại bằng `git rev-parse --short HEAD`: `6906271`. Lệnh `rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift` tìm thấy kết quả ở dòng 39 (lookup theo `match.noteID`) và dòng 42 (điều hướng `detail(note)`). Không chạy Simulator hoặc XCUITest.

## Hai phiên Codex

Tối đa ba lệnh Codex CLI được cho phép; đã dùng 2 lệnh, cả hai đều `-m gpt-6-luna`, sandbox read-only, trong checkout mới. Không có lượt Codex thứ ba.

### Phiên A — audit handoff hiện có

- Session ID: `01a23385-8093-7040-8c55-3b34622babdc`
- Lệnh: `codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o handoff-before.md "..."`
- Kết quả: audit tách được record khỏi suy luận. Có task title-only và hợp đồng `noteID` trong docs/source, nhưng chưa có evidence ghi lệnh/kết quả verify. Codex kết luận không có bằng chứng độc lập cho verify UI cũ; bước tiếp là thêm test tại `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`; giới hạn là không sửa UI/implementation.
- Output được lưu trong `notes-lab/handoff-before.md`.
- Output thật cũng có cảnh báo MCP (Notion OAuth chưa cấu hình, Firebase handshake đóng) và cảnh báo analytics/network; lệnh audit vẫn kết thúc exit 0. Đây không ngăn đọc checkout.

### Phiên B — audit sau khi ghi handoff

- Session ID: `01a23387-2eae-7b50-8ff0-87a3040cbfb7`
- Lệnh: cùng prompt audit, output `handoff-after.md`; yêu cầu không chạy test hoặc sửa file.
- Kết quả: audit đọc trạng thái Git `HEAD (no branch)` tại đúng commit starter, kiểm tra decision/source/docs/test và nêu rõ tài liệu build không chứng minh UI. Audit xác nhận hợp đồng `noteID`, task title-only và giới hạn không sửa implementation/UI. Nó phát hiện tôi đã vô tình đọc `claude-progress.md` lúc kiểm trạng thái; vì vậy audit không dùng file đó để xác nhận kết quả verify.
- Output được lưu trong `notes-lab/handoff-after.md`; lệnh kết thúc exit 0. Có cảnh báo cache/DARWIN_TEMP_DIR và MCP network/OAuth nhưng không chặn audit.
- Đối chiếu học được: trước khi bổ sung, checkpoint/evidence test, lý do quyết định và kết quả verify thiếu trong handoff; sau khi bổ sung, các record được ghi cụ thể, nhưng phải giữ progress/handoff đồng bộ khi trạng thái thay đổi.

## Handoff và test của phiên B

Đã ghi các file trong clone:

- `claude-progress.md`: commit, baseline package pass, phạm vi chưa kiểm, test đỏ và vị trí dừng.
- `DECISIONS.md`: giữ `match.noteID` vì `NotesLabApp.swift` dùng ID đó để tìm note nguồn trước khi mở detail.
- `session-handoff.md`: thứ tự clock-in, checkpoint, evidence test đỏ, phần việc có thể tiếp tục và giới hạn không sửa UI.
- `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: thêm duy nhất test `titleOnlyMatchKeepsSourceID` theo mẫu bài.

Lệnh thực hiện test:

```sh
swift test --package-path NotesCore
```

Output thật: build thành công; `blankQueryHasNoResults` và `searchReturnsMatchingPassageAndSource` pass; `titleOnlyMatchKeepsSourceID` fail tại `NotesSearchTests.swift:19`: `result.map(\\.noteID)` là `[]`, kỳ vọng `["simulator"]`. Tổng cộng 3 tests, 2 pass, 1 fail; lệnh exit 1. Đây là test đỏ đúng hành vi còn thiếu, không phải lỗi compile/toolchain. Đã cập nhật handoff ghi chính xác trạng thái sau khi test chạy; implementation giữ nguyên.

## File thay đổi và phạm vi

Trong `notes-lab`: thay đổi test `NotesSearchTests.swift`, progress `claude-progress.md`; tạo `DECISIONS.md`, `session-handoff.md`, cùng output audit `handoff-before.md` và `handoff-after.md`. `./init.sh` sinh `NotesLab.xcodeproj` (được ignore bởi Git theo trạng thái quan sát). Không sửa `NotesCore/Sources`, `NotesLab`, `project.yml` hay UI tests. Không commit.

## Mức độ vướng mắc

| Mức | Quan sát |
|---|---|
| Chặn | Không có blocker khiến không thể hoàn thành checkpoint. Simulator/XCUITest không thuộc yêu cầu checkpoint này và bài nêu không cần chạy. |
| Gây hiểu nhầm | `feature_list.json` ghi một XCUITest cũ là `passing`, nhưng starter không có output/result bundle nối nó với checkpoint; không thể dùng record này làm bằng chứng lần chạy hiện tại. `./init.sh` xác nhận package tests, không chứng minh UI. |
| Nhỏ | Hai phiên audit phát cảnh báo MCP/OAuth/network; `git`/Xcode phát cảnh báo cache temp trên môi trường sandbox. Cả hai lệnh audit và `./init.sh` vẫn hoàn tất. |

## Điểm cần cải thiện khi học

Bản handoff đầu thiếu revision, kết quả chạy, phạm vi verify và lý do giữ ID nên phiên mới phải suy luận từ source. Sau khi có output thật, việc ghi rõ checkpoint và test đỏ giúp phiên sau bắt đầu đúng chỗ. Một lỗi tôi tự tạo trong lúc làm là handoff ban đầu vẫn nói “cần thêm test” sau khi test đã chạy; đã sửa lại để checkpoint, progress và bước tiếp theo nhất quán.
