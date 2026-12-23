# Report Học thử — Bài 12: Bàn giao sạch và capstone

- Ngày: 2026-12-02 (Asia/Ho_Chi_Minh)
- ID phiên Codex Học thử: `01a233e1-69e7-75a2-896d-0b87ef973fb5`
- Checkout: `/Users/giauhuynh/HarnessLab-ios/lesson-12-clean.XPf1NS/work/notes-lab`
- Nhánh: `capstone-handoff`
- HEAD cuối: `2479c711170bb9679ac24b23f77e1028829afbe8`
- URL đã đọc trên Safari: `http://127.0.0.1:8765/lessons/12-ban-giao-sach.html`
- Tiêu đề Safari: `Bài 12 · Bàn giao sạch và capstone`

## Kết quả

Hoàn tất harness, evidence và handoff; không sửa source app/package/fixture/UI test/`project.yml`. Diff app so với starter rỗng. Hai commit local trên `capstone-handoff`:

- `f60301c` — `Bàn giao Notes Lab sau verify`
- `2479c71` — `Ghi nhận kết quả clone tiếp nhận` (đồng bộ tài liệu sau khi Codex nhận và clone mới đã được kiểm)

Working tree của checkout nguồn sạch. `feature_list.json` gate trả `FEATURE LIST OK`.

## Trước và sau

| Điều kiện | Trước khi đổi harness | Sau khi đổi harness |
|---|---|---|
| Build | `./init.sh` và package preflight đạt; `xcodebuild ... build` exit 0, `BUILD SUCCEEDED`. | `verify.sh` chạy app build trong test action và kết thúc `TEST SUCCEEDED`. |
| Tests | 5 package tests pass; chưa có lượt XCUITest mới. | 5 package tests và 2 XCUITest pass; 0 UI failure. |
| Tiến độ | Chưa có handoff; progress nói app đã build ở phiên trước; feature `open-source`/`long-fixture-tail` chưa có evidence của lượt này. | Progress, quality, checklist, handoff và feature evidence ghi cùng revision/destination/kết quả; Codex nhận đầu tiên tìm được việc kế `highlight-matches`. |
| Artifact | `debug-session.log` còn tracked; không có verify `.xcresult` mới. | Scratch log chuyển ra `../debug-session.saved.log`; verify log và `.xcresult` ở ngoài checkout; cleanup chạy 2 lần đều exit 0. |
| Startup | Starter chạy được sau init, nhưng chưa kiểm từ clone sạch của checkpoint. | Clone mới ở HEAD cuối chưa có project/build artifacts; `./init.sh` trả `READY` và 5 package tests pass. Git status sau init sạch. |

## Lệnh và kết quả thực tế

Clone đúng lệnh trong bài:

```sh
git clone --single-branch --no-tags --branch lesson-12-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

Starter HEAD: `4925a0526a8f37f4cfe07b6401283bd19a2ba274`; `git status --short` ban đầu rỗng. Chọn iPhone 17 Pro Max / iOS 26.4, UUID `F945DC36-159E-457A-8E93-DC0D4C826563` từ `xcrun simctl list devices available`.

Baseline chạy theo bài:

```sh
./init.sh
xcodebuild -project NotesLab.xcodeproj -scheme NotesLab \
  -destination "platform=iOS Simulator,id=$SIM_ID" \
  -destination-timeout 20 -derivedDataPath .build-ios build > ../build-before.log 2>&1
printf 'build_exit=%s\n' "$?"
rg 'BUILD SUCCEEDED|BUILD FAILED|error:' ../build-before.log
```

Kết quả: `READY` sau 5 package tests pass; `build_exit=0`, `** BUILD SUCCEEDED **`. Log: `../build-before.log`.

Tạo `.swiftlint.yml` với các rule `force_cast`, `force_try`, `trailing_whitespace`; thay `verify.sh` theo mẫu bài. Script nhận UUID, chạy init/package, `swiftlint lint --strict`, rồi `xcodebuild ... -parallel-testing-enabled NO -resultBundlePath ... test`. Lệnh verify thực tế:

```sh
SIM_ID='F945DC36-159E-457A-8E93-DC0D4C826563'
./verify.sh "$SIM_ID" > ../verify-after.log 2>&1
printf 'verify_exit=%s\n' "$?"
rg 'Result bundle|Test run with|Done linting|TEST SUCCEEDED|verify.*READY' ../verify-after.log
```

Kết quả: `verify_exit=0`; package 5 tests pass; `Done linting! Found 0 violations, 0 serious in 6 files.`; 2 XCUITest pass; `** TEST SUCCEEDED **`; script in `READY`. Hai ca là `ImportTailTests.testSearchFindsImportedTail` và `OpenSourceTests.testSearchOpensMatchingNote`.

```sh
bundle="$(sed -n 's/^\[verify\] Result bundle: //p' ../verify-after.log)"
xcrun xcresulttool get test-results summary --path "$bundle" \
  | jq '{result, totalTestCount, passedTests, failedTests}'
```

Summary: `Passed`, `totalTestCount: 2`, `passedTests: 2`, `failedTests: 0`. Bundle: `/tmp/noteslab-verify.VUJYWI/NotesLab.xcresult`.

Gate và cleanup theo bài:

```sh
jq -er -f scripts/check-feature-list.jq feature_list.json
if test -f debug-session.log && test ! -e ../debug-session.saved.log; then
  mv debug-session.log ../debug-session.saved.log
fi
test ! -e debug-session.log && test -f ../debug-session.saved.log
printf 'cleanup_exit=%s\n' "$?"
```

Gate trả `FEATURE LIST OK`; cleanup lần một và lần hai đều `cleanup_exit=0`. Đối chiếu byte cho thấy bản lưu trùng với `debug-session.log` của starter. Scratch log được stage như deletion, không xóa fixture hay log verify/result bundle.

Checkpoint:

```sh
git diff --check
git diff --exit-code "$(cat ../starter.sha)" -- NotesLab NotesCore NotesLabUITests project.yml
git switch -c capstone-handoff
git add -A -- AGENTS.md verify.sh .swiftlint.yml feature_list.json claude-progress.md \
  session-handoff.md docs/clean-state-checklist.md docs/quality-document.md \
  docs/build.md ARCHITECTURE.md debug-session.log
git diff --cached --check
git diff --cached --stat
git -c user.name='Notes Lab Learner' -c user.email='learner@noteslab.example' \
  commit -m 'Bàn giao Notes Lab sau verify'
git status --short
git rev-parse HEAD
```

Diff source app/package/UI tests và `project.yml` rỗng; commit đầu có 11 file, chỉ harness/docs và việc chuyển scratch log. Commit thứ hai chỉ cập nhật ghi chép handoff sau khi có kết quả phiên nhận.

Clone tiếp nhận ban đầu đúng lệnh bài:

```sh
git clone --no-local --single-branch --branch capstone-handoff "$PWD" ../notes-receiver
cd ../notes-receiver
git rev-parse HEAD
git status --short
test ! -e NotesLab.xcodeproj && test ! -e .build-ios && test ! -e debug-session.log
printf 'fresh_exit=%s\n' "$?"
```

Kết quả: HEAD `f60301c7b9940afd59575747258be3057fb3c8b0`, `fresh_exit=0`, status ban đầu sạch. Codex read-only theo prompt bài đã hoàn tất, ghi `../receiver.md`; nhận diện startup/verify/evidence/gaps và `highlight-matches`. Codex session ID: `01a233e5-55b1-7422-baea-dd9cf56c5a66`. Sau đó `./init.sh` ở clone này trả `READY` với 5 package tests pass; `git status --short` vẫn rỗng vì generated output được ignore.

Sau commit tài liệu cuối `2479c711170bb9679ac24b23f77e1028829afbe8`, clone mới `../notes-receiver-final` cũng có `fresh_exit=0`; `./init.sh` trả `READY` và 5 package tests pass. Tuy nhiên lần chạy lại Codex read-only trên clone cuối không tạo được `receiver-final.md`: CLI báo `Your workspace is out of credits`. Đây là bước chưa hoàn tất trên đúng HEAD cuối; lần Codex đọc thành công ở trên là commit trước đó, trước một commit chỉ đồng bộ tài liệu. ID phiên Codex lần chạy lại: `01a233e6-ba8a-77e3-87fd-90badda7aeb6`.

## Artifact được tạo

- `AGENTS.md`: startup/verify nhận UUID và liên kết tài liệu.
- `.swiftlint.yml`, `verify.sh`: lint strict và test runner có result bundle riêng.
- `docs/clean-state-checklist.md`, `docs/quality-document.md`, `session-handoff.md`.
- `claude-progress.md`, `feature_list.json`: cập nhật evidence; `open-source` và `long-fixture-tail` chuyển `passing`; giữ evidence lịch sử.
- `docs/build.md`, `ARCHITECTURE.md`: trỏ tới lệnh verify mới.
- `../debug-session.saved.log`, `../build-before.log`, `../verify-after.log`, `../receiver.md`.
- `/tmp/noteslab-verify.VUJYWI/NotesLab.xcresult`.

## Lỗ hổng còn lại theo mức độ

- **Thấp — handoff Codex trên HEAD cuối:** lần Codex thứ hai dừng do workspace hết credits; không có `receiver-final.md`. Codex đã đọc và trả lời đầy đủ ở commit ngay trước đó, rồi clone HEAD cuối vẫn khởi động package pass. Commit cuối chỉ đồng bộ mô tả evidence/session sau lần nhận đầu.
- **Trung bình — phạm vi runtime chưa bao phủ:** chưa chạy app trên iPhone thật, chưa kiểm Release configuration hoặc state qua relaunch. UI evidence hiện chỉ áp dụng cho 2 XCUITest trên Simulator đã ghi.
- **Thấp — cảnh báo môi trường Codex CLI:** lần chạy read-only đầu có cảnh báo OAuth cho Notion và lỗi khởi tạo Firebase MCP, nhưng tác vụ vẫn hoàn tất. Lần chạy sau báo hết credits; không có output để kiểm trên HEAD cuối.
- **Không còn lỗ hổng đã biết ở scope bài:** checkout source sạch, diff sản phẩm rỗng, package/lint/UI pass, cleanup idempotent và startup clone mới pass.

Sau khi tự hoàn tất lab, đã mở “Lời giải mẫu” trên Safari. Nội dung khuyên lưu harness theo tag `lesson-12-solution`, rồi chọn build configuration, ca cần bảo vệ và artifact tương ứng khi áp dụng vào app khác; kết quả thực tế của lab bám đúng hướng đó.

Một thao tác UI ban đầu bấm nhầm node văn bản thay vì nút Copy do dùng chỉ số accessibility cũ; đã đọc lại accessibility tree, bấm đúng Copy và tiếp tục. Không làm thay đổi source/artifact ngoài ý muốn.
