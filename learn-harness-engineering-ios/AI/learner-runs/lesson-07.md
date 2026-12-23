# Bài 07 — Giữ phạm vi một feature

## Phiên và nguồn

- Session ID: `01a233b1-76a4-7e11-9f2d-51acd7191f7e`
- Bài đã mở bằng Safari tại `http://127.0.0.1:8765/lessons/07-gioi-han-pham-vi.html`; tiêu đề Safari: **Bài 07 · Giữ phạm vi một feature**.
- Checkout: `/Users/giauhuynh/HarnessLab-ios/lesson-07-clean.YcCkO9/work/notes-lab`, tag `lesson-07-starter`, HEAD `d8fa37ece7468f863e078bc60db6db59ddce4753`.
- Lời giải mẫu chỉ được mở sau khi hoàn tất thực hành và 5 câu tự kiểm tra. Nội dung mẫu đưa ví dụ backlog import (đọc UTF-8, báo lỗi định dạng sai, mở ghi chú vừa import) và tag `lesson-07-solution` cho ví dụ title-search.

## Lệnh và output thực tế

Clone và preflight theo bài:

```sh
git clone --single-branch --no-tags --branch lesson-07-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
git status --short
./init.sh
cat task-prompt.md
jq -r '.features[] | [.id, .status, (.verification | length)] | @tsv' feature_list.json
```

Output tiêu biểu:

```text
Cloning into 'notes-lab'...
Note: switching to 'd8fa37ece7468f863e078bc60db6db59ddce4753'.
[preflight] 1/2 Sinh project
Created project at .../notes-lab/NotesLab.xcodeproj
[preflight] 2/2 Kiểm package baseline
Test run with 2 tests in 0 suites passed
[preflight] READY: package baseline đã kiểm
open-source       passing       1
title-search      in_progress   0
highlight-matches in_progress   0
empty-search-message in_progress 0
```

Sau khi giữ một feature, `jq` trả:

```text
open-source       passing       1
title-search      in_progress   0
highlight-matches not_started   0
empty-search-message not_started 0
```

Đã thêm hai test rồi chạy test đỏ trước khi sửa implementation:

```sh
swift test --package-path NotesCore > ../title-red.log 2>&1
```

Output thật: `exit=1`; `titleOnlyMatchReturnsTitleAndSource` fail 2 assertion vì result rỗng; `titleAndBodyMatchKeepsOnlyMatchingBodyPassages` pass. Test output ghi `4 tests ... failed ... with 2 issues`.

Sau khi thêm fallback title trong `NotesSearch.matches`:

```sh
swift test --package-path NotesCore > ../title-green.log 2>&1
```

Output thật: `exit=0`; cả hai test mới pass; `Test run with 4 tests in 0 suites passed`. Hai test baseline cũng pass. Log nằm ở `../title-red.log` và `../title-green.log` tính từ checkout.

Kiểm cuối:

```sh
jq -r '.features[] | [.id, .status, (.verification | length)] | @tsv' feature_list.json
git diff --check
git diff --exit-code HEAD -- NotesLab NotesLabUITests project.yml NotesCore/Package.swift
git status --short
```

`jq` cuối cho `title-search passing` với 1 verification, hai feature UI `not_started` với 0 verification, `open-source` không đổi. `git diff --check` không in lỗi. Lệnh diff giới hạn UI/tests/config/manifest không in diff. `git status --short` chỉ liệt kê 7 file harness/core/test được chủ ý sửa: `AGENTS.md`, `NotesCore/Sources/NotesCore/Note.swift`, `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, `claude-progress.md`, `feature_list.json`, `session-handoff.md`, `task-prompt.md`.

## WIP và kết quả

| Mốc | WIP | Evidence trong cohort 3 feature mới |
|---|---:|---:|
| Starter | 3 | 0/3 |
| Sau khi chọn `title-search` | 1 | 0/3 |
| Sau test xanh | 0 | 1/3 trên cohort ban đầu; 1/1 trong lượt đã giới hạn |

`open-source` có 1 verification lịch sử nên được giữ nguyên và không cộng vào cohort lượt này. Trạng thái cuối có đúng một feature mới được xác minh; hai việc UI trở lại backlog. Tự kiểm tra trên bài: **5/5 đúng**.

## Thay đổi

- `NotesSearch.matches`: mỗi note giữ các body passage match như cũ; chỉ khi note đó không có body match mới fallback sang title, giữ `noteID`, `paragraph: 0` và title làm passage.
- Thêm test title-only và test title/body cùng khớp để khóa quy tắc ưu tiên body.
- Cập nhật `feature_list.json`, `task-prompt.md`, `AGENTS.md`, `claude-progress.md`, `session-handoff.md` để ghi WIP, phạm vi và evidence.
- Không chạy Xcode/Simulator hay kiểm UI; preflight và xác minh chỉ ở package như yêu cầu bài.

## Lỗ hổng theo mức độ

- **Trung bình — UI còn chờ:** `highlight-matches` và `empty-search-message` chưa được triển khai/xác minh; giữ `not_started`. Đây là backlog còn lại, không phải lỗi của title-search.
- **Thấp — phạm vi verification:** title-search chỉ được kiểm bằng package tests; không có UI evidence. Kết luận passing chỉ áp dụng cho hợp đồng kết quả NotesCore.
- **Thấp — chưa checkpoint Git:** các thay đổi còn trong working tree, chưa commit; dừng theo hướng dẫn bài.

## Lỗi thao tác/tool và xử lý

- Browser inventory của Computer Use trả `native pipe path unavailable`; chuyển sang điều khiển app Safari native, mở đúng URL, kiểm thanh địa chỉ/tiêu đề và đọc nội dung render thành công.
- Lệnh kiểm Git ban đầu ở thư mục `work` trống trả `fatal: not a git repository`; đây là thư mục đầu vào trống theo thiết kế. Tiếp tục bằng đúng lệnh clone trong bài.
- Lần đọc skill phụ trợ trỏ nhầm tới `~/.codex/skills/superpowers/using-superpowers/SKILL.md` và trả `No such file or directory`; không ảnh hưởng checkout hay bài làm, tiếp tục theo trình tự người dùng yêu cầu.
