# Report thực hành bài 05 — r6

## Kết quả

- URL đã đọc bằng Safari: `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`
- Tiêu đề xác nhận: **Nối trạng thái qua hai phiên**.
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`, tag `lesson-05-starter`, checkout tại `notes-lab`.
- Revision ban đầu: `6906271272e25b25406bd0a023b7ac0655a3903f` (`6906271`). Detached HEAD.
- Codex audit trước: session `01a23399-6366-7f83-a7f5-f073d751b777`, model `gpt-6-luna`; kết quả **Có record 2/5; Chưa có bằng chứng 3/5**.
- Codex audit sau: session `01a2339d-2c7a-7760-ace7-22fe2af37e76`, model `gpt-6-luna`; kết quả **Có record 5/5; Chưa có bằng chứng 0/5**.
- Bài thực hành hoàn tất; sau đó mới mở rộng mục “Lời giải mẫu” trên trang.

## Lệnh và output thực tế

| Lệnh | Output / kết quả |
|---|---|
| `git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab` | Clone thành công; checkout commit `6906271272e25b25406bd0a023b7ac0655a3903f`; detached HEAD. |
| `git status --short`, `git log -1 --oneline`, `cat claude-progress.md task-prompt.md` | Ban đầu không có file thay đổi; HEAD `6906271 Tạo checkpoint có bàn giao thiếu evidence cho bài 05`; progress chỉ ghi “Đã xem search, còn một bước kiểm.” |
| `./init.sh` | PASS; tạo `NotesLab.xcodeproj`; SwiftPM build complete; `Test run with 2 tests ... passed`. Hai test `blankQueryHasNoResults` và `searchReturnsMatchingPassageAndSource` pass. |
| `git rev-parse --short HEAD` | `6906271`. |
| `rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift` | Dòng 39 tra cứu `$0.id == match.noteID`; dòng 42 mở `detail(note)`. |
| `swift test --package-path NotesCore > title-only.log 2>&1` | Exit `1`. Hai test cũ pass; `titleOnlyMatchKeepsSourceID` fail tại `NotesSearchTests.swift:19:5`: `Expectation failed: (result.map(\.noteID) → []) == ["simulator"]`. Tổng: 3 test, 1 issue. |
| `git diff --check` | Không output, exit `0`. |
| `git diff --exit-code -- NotesLab NotesCore/Sources project.yml NotesLabUITests` | Không output, exit `0`; không sửa implementation, UI, project config hoặc UI test. |
| `git status --short` cuối lượt | `M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`; `M claude-progress.md`; untracked `DECISIONS.md`, `session-handoff.md`, `title-only.log`. |
| `codex exec -m gpt-6-luna --max-turns 3 ...` | Bị CLI từ chối trước khi chạy: `error: unexpected argument '--max-turns' found`. `codex exec --help` xác nhận phiên bản `0.165.0` không có option này. Audit sau được chạy với prompt yêu cầu hoàn tất trong một lượt (thực tế trả kết quả một lượt). |

Hai lệnh audit đã dùng `codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ../audit-before.md` và `... -o ../audit-after.md`, cùng prompt audit 5 tiêu chí của bài; không mở các file audit theo đúng yêu cầu. Audit sau được chạy lại sau khi làm rõ ranh giới bước tiếp theo trong `session-handoff.md`.

## Điểm trước / sau

| Mục | Có record | Chưa có bằng chứng |
|---|---:|---:|
| Audit trước | 2/5 | 3/5 |
| Audit sau | 5/5 | 0/5 |

Hồ sơ sau cùng nêu checkpoint/revision và working diff, lý do giữ `match.noteID`, test baseline và failure title-only với phạm vi, bước kế tiếp/điểm dừng, cùng trình tự clock-in không phụ thuộc transcript cũ.

## Vấn đề theo mức độ

- **Cao:** Không có.
- **Trung bình:** Test title-only đang đỏ có chủ đích vì `NotesSearch.matches` hiện chỉ tìm trong body; implementation chưa được sửa theo phạm vi bài. Bàn giao bước triển khai title-only trong `NotesCore/Sources/NotesCore/Note.swift` cho phiên sau.
- **Thấp:** Không kiểm UI, Simulator build hoặc XCUITest trong lượt này. Một số lệnh Git do Codex chạy phát cảnh báo tạo cache `/tmp/xcrun_db-*`; các lần kiểm shell trực tiếp vẫn đọc được revision/status cần thiết. CLI không hỗ trợ cờ `--max-turns`; prompt audit yêu cầu một lượt và hai audit đều hoàn tất trong một lượt.

## File được tạo/cập nhật

Trong checkout:

- `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`: thêm duy nhất test `titleOnlyMatchKeepsSourceID`.
- `claude-progress.md`: ghi checkpoint, test baseline, kết quả đỏ, giới hạn kiểm và bước tiếp.
- `DECISIONS.md`: ghi hợp đồng giữ `SearchMatch.noteID` và lý do.
- `session-handoff.md`: ghi clock-in, evidence, bước tiếp theo và điểm dừng.
- `title-only.log`: output test title-only.

Report: `/Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/lesson-05-r6.md`.
