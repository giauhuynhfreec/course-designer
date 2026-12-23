# Learner run — Lesson 05

- Session ID (`CODEX_THREAD_ID`): `01a23393-fdc5-7441-8dc7-c09177b58c7c`
- Bài: `http://127.0.0.1:8765/lessons/05-ban-giao-qua-hai-phien.html`
- Repo/tag: `harness-engineering-ios-lab`, `lesson-05-starter`
- Checkout mới: `/Users/giauhuynh/HarnessLab-ios/lesson-05-clean.yaDsXM/work/notes-lab`
- Starter HEAD: `6906271272e25b25406bd0a023b7ac0655a3903f` (`6906271`)

## Đã xác nhận

- Safari hiển thị đúng URL và tiêu đề **Bài 05 · Nối trạng thái qua hai phiên**. Nội dung bài mô tả Notes Lab, yêu cầu audit-before, thêm một test title-only, ghi test đỏ, rồi audit-after.
- Thư mục làm việc ban đầu trống. Clone đúng lệnh và đúng thư mục con `notes-lab`:

```sh
git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

- Output clone: `Cloning into 'notes-lab'...`; Git chuyển đến `6906271272e25b25406bd0a023b7ac0655a3903f`.
- `git status --short` sau clone: không có output (working tree sạch).
- `git log -1 --oneline`: `6906271 Tạo checkpoint có bàn giao thiếu evidence cho bài 05`.
- `cat claude-progress.md task-prompt.md` cho thấy progress chỉ ghi “Đã xem search, còn một bước kiểm”; task ghi màn hình lấy nguồn bằng `match.noteID`, lượt kế thêm test title-only, chưa sửa UI/implementation.
- Audit-before chạy bằng Codex CLI (`-m gpt-6-luna`, `--sandbox read-only`, `-C "$PWD"`, output `../audit-before.md`). File được tạo ở thư mục cha, kích thước 3076 bytes. Không mở/đọc audit output theo quy định bài.
- CLI in session ID `01a23394-d29c-7e22-b9ce-7d1818d50326`; ID phiên người học theo `CODEX_THREAD_ID` là `01a23393-fdc5-7441-8dc7-c09177b58c7c`.
- `./init.sh` thành công, tạo `NotesLab.xcodeproj`.
- `git rev-parse --short HEAD`: `6906271`.
- `rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift`:
  - `24: NavigationLink { detail(note) } ...`
  - `39: if let note = notes.first(where: { $0.id == match.noteID }) {`
  - `42: NavigationLink("Mở nguồn") { detail(note) }`
- `swift test --package-path NotesCore` exit `0`. Output Swift Testing: `searchReturnsMatchingPassageAndSource()` pass và `blankQueryHasNoResults()` pass. Phần XCTest summary in `Executed 0 tests`; Swift Testing summary ghi 2 tests pass.
- `git status --short` cuối lượt không có output; source/test trong checkout chưa bị thay đổi.

## Chỗ kẹt và phân loại

- **Chặn bước thực hành:** Xcode đang mở project khác. Dùng `Cmd+O`, sau đó `Cmd+Shift+G` để nhập đường dẫn test của checkout mới, nhưng Go To sheet vẫn giữ `/` và không mở file. Tôi dừng tại đây để không sửa nhầm repo/check-out khác. Chưa thêm `titleOnlyMatchKeepsSourceID()`, chưa chạy `swift test --package-path NotesCore` trên test mới, chưa có failure assertion để chép vào handoff.
- Do bước test đỏ chưa hoàn tất, **chưa chạy audit-after**. Không mở “Lời giải mẫu”.
- Audit-before là file được sinh trước thực hành; chưa ghi nhận blocker về tool CLI. Một số cảnh báo môi trường Codex/Xcode xuất hiện trong output, nhưng lệnh audit vẫn tạo output và lệnh init/test chạy thành công.
- Mức chặn: **chặn hoàn tất bài**; không có blocker ở clone, init hoặc baseline SwiftPM. Mức gây hiểu nhầm: **nhỏ** — SwiftPM in `Executed 0 tests` ở XCTest summary, nhưng phần Swift Testing ngay sau đó xác nhận 2 test đã chạy và pass.

## Lệnh đã chạy và kết quả

1. `git clone --single-branch --no-tags --branch lesson-05-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab` — thành công.
2. `git status --short && git log -1 --oneline && cat claude-progress.md task-prompt.md` — working tree sạch; HEAD `6906271`; đọc được bàn giao starter.
3. `codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ../audit-before.md "…audit năm mục…"` — đã tạo `../audit-before.md`; không đọc nội dung.
4. `./init.sh && git rev-parse --short HEAD && rg -n 'match.noteID|detail\(note\)' NotesLab/NotesLabApp.swift && swift test --package-path NotesCore` — init thành công; HEAD `6906271`; callsite ID được xác nhận; hai Swift Testing test pass.
5. `swift test --package-path NotesCore` — exit `0`, 2 Swift Testing test pass.
6. `printf 'CODEX_THREAD_ID=%s\\n' "$CODEX_THREAD_ID"; ls -l ../audit-before.md 2>/dev/null || true; git status --short` — session ID như trên; audit file 3076 bytes; working tree sạch.

## Tiếp tục

Mở đúng checkout `.../lesson-05-clean.yaDsXM/work/notes-lab/NotesLab.xcodeproj` trong Xcode, thêm duy nhất test `titleOnlyMatchKeepsSourceID()` theo code hiển thị trên trang, chạy `swift test --package-path NotesCore`, ghi nguyên assertion đỏ vào progress/handoff, rồi mới chạy audit-after bằng một phiên Codex mới với `-m gpt-6-luna`. Không sửa implementation.
