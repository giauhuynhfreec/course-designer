# Report bài 08 — Feature list là dữ liệu điều khiển

## Kết quả

Hoàn tất audit `title-search` trên checkout tag `lesson-08-starter`, HEAD `eabff62e5d4e96f2992c7136e2fc33e9e0a2c72e`. Không chạy Xcode/Simulator. Chỉ mở “Lời giải mẫu” trong Safari sau khi hoàn tất các thay đổi và kiểm tra.

Safari xác nhận địa chỉ `http://127.0.0.1:8765/lessons/08-feature-list.html`, tiêu đề cửa sổ/trang `Bài 08 · Feature list là dữ liệu điều khiển`.

## Lệnh và output thực tế

Clone theo bài:

```sh
git clone --single-branch --no-tags --branch lesson-08-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
```

Output: clone thành công, detached HEAD tại `eabff62e5d4e96f2992c7136e2fc33e9e0a2c72e`.

Baseline:

```sh
git status --short
git rev-parse --short HEAD
./init.sh
```

Output: status ban đầu rỗng; revision `eabff62`; `[preflight] READY: package baseline đã kiểm`; Swift Testing báo `Test run with 4 tests in 0 suites passed`.

Gate ban đầu:

```sh
jq '.features[] | select(.id == "title-search")' feature_list.json
jq -er -f scripts/check-feature-list.jq feature_list.json
printf 'gate_exit=%s\n' "$?"
```

Output liên quan: `title-search` có status `passing`, `verification: []`, `evidence: []`; `jq: error ... title-search: thiếu verification`; `gate_exit=5`.

Test hành vi:

```sh
swift test --package-path NotesCore --filter 'titleOnlyMatchReturnsTitleAndSource|titleAndBodyMatchKeepsOnlyMatchingBodyPassages' > ../title-verification.log 2>&1
printf 'test_exit=%s\n' "$?"
rg 'titleOnlyMatch|titleAndBodyMatch|Test run with' ../title-verification.log
```

Output: `test_exit=0`; `titleOnlyMatchReturnsTitleAndSource` pass; `titleAndBodyMatchKeepsOnlyMatchingBodyPassages` pass; `Test run with 2 tests in 0 suites passed`.

Gate sau sửa và phép thử âm:

```sh
jq -er -f scripts/check-feature-list.jq feature_list.json
printf 'gate_exit=%s\n' "$?"
jq '(.features[] | select(.id == "title-search").evidence) = []' feature_list.json | jq -er -f scripts/check-feature-list.jq
printf 'negative_exit=%s\n' "$?"
```

Output: `FEATURE LIST OK`, `gate_exit=0`; phép thử dữ liệu qua stdin báo `title-search: passing thiếu evidence`, `negative_exit=5`. Đọc lại file thật cho thấy evidence vẫn còn.

Đối chiếu:

```sh
git diff --check
git diff --exit-code HEAD -- NotesLab NotesCore NotesLabUITests project.yml
# So sánh các feature khác title-search với bản gốc:
jq -e '[.features[] | select(.id != "title-search")] == [input.features[] | select(.id != "title-search")]' feature_list.json <(git show HEAD:feature_list.json)
git status --short
```

Output: diff check sạch; lệnh kiểm source/test/UI/project không có diff; so sánh feature còn lại trả `true`. Status cuối:

```text
 M claude-progress.md
 M feature_list.json
 M session-handoff.md
```

## Bốn kết quả đo

| Quan sát | Kết quả | Ý nghĩa |
|---|---|---|
| Gate trước sửa | Exit 5 — `title-search: thiếu verification` | Bắt được trạng thái `passing` thiếu trường verification trước khi xét evidence. |
| Verification hành vi | Exit 0 — đúng 2 test pass trong package `NotesCore` | Title-only trả passage `Simulator` và noteID `simulator`; khi title/body cùng khớp, chỉ giữ `Use Simulator.` tại paragraph index 1. |
| Gate sau sửa | Exit 0 — `FEATURE LIST OK` | Record hoàn chỉnh đạt kiểm cấu trúc. |
| Gate với evidence bị bỏ qua stdin | Exit 5 — `title-search: passing thiếu evidence` | Checker chặn trạng thái passing không có evidence; phép thử không làm thay đổi file thật. |

## Thay đổi trong checkout

- `notes-lab/feature_list.json`: chỉ sửa record `title-search`, bổ sung lệnh/tiêu chí verification, evidence gắn HEAD và hai test thực chạy; chuyển record sang `passing` sau khi test xanh.
- `notes-lab/claude-progress.md`: ghi audit, kết quả, phạm vi package và giới hạn UI chưa kiểm.
- `notes-lab/session-handoff.md`: ghi checkpoint, đường dẫn nguồn evidence và việc còn lại.
- Source và test giữ nguyên. Không tạo commit.

## Lỗ hổng theo mức độ

- **Cao — bằng chứng ban đầu không chứng minh trạng thái:** `title-search` tự nhận `passing` dù cả verification và evidence rỗng. Checker phát hiện và chặn; audit đã sửa record.
- **Trung bình — checker cấu trúc không xác minh hành vi:** Gate có thể xác nhận các trường và ràng buộc trạng thái, nhưng không tự chứng minh test đúng tên hoặc assertion đúng. Lần này đã đối chiếu log test và số lượng 2.
- **Trung bình — phạm vi verification chỉ là package:** Hai test SwiftPM chứng minh logic `NotesCore`; chưa có kiểm tra UI cho `highlight-matches` và `empty-search-message`. Hai feature vẫn `not_started`; không suy rộng evidence package thành bằng chứng UI.
- **Thấp — evidence phụ thuộc revision và môi trường:** Evidence ghi starter HEAD đầy đủ, package và macOS arm64; nếu source, fixture hoặc môi trường đổi thì cần chạy lại đúng phép kiểm.

## Sự cố thao tác và phạm vi còn lại

Thao tác gõ URL bằng `typeText` vào Safari ban đầu lỗi vì API chỉ hỗ trợ gõ theo element trên Linux. Đổi sang click, `super+l`, paste URL và Return; trang mở đúng, địa chỉ và title được kiểm tra trực tiếp trong accessibility tree. Đây là lỗi tool thao tác, không ảnh hưởng repo.

Chưa có ID phiên thật nào được cung cấp hoặc hiển thị trong môi trường, nên report không gán ID giả.
