# Report học thử — Bài 01: isolated retry

## Phiên và phạm vi

- Bài đã mở bằng Safari tại `http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=isolated-retry`; đã cuộn tới phần cuối và mở “Mở ví dụ phiếu chấm”, “Gợi ý” và “Lời giải”. Không mở tài liệu nguồn ngoài bài, không đọc HTML, repo gốc hoặc ghi chú tác giả.
- Thư mục bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-01-isolated.E8Cn9D`.
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`.
- `CODEX_THREAD_ID`: `01a23230-da4b-74a2-9e1c-af7d507e2792`.
- Codex CLI dùng `-m gpt-6-luna` đúng 2 lần (giới hạn bài: tối đa 3). ID phiên do Codex CLI in ra: baseline `01a23231-9993-7491-ae69-e02c413b3231`; harness `01a23233-52a3-7590-88e4-27b0d468dced`.
- Không chạy Xcode UI hay Simulator; bài ghi rõ chỉ kiểm package và Simulator chưa cần.

## Lượt baseline

Checkout tại `lesson-01-baseline`, tag `lesson-01-starter`, commit `8721a07a34b0faa144d7d9c5f350e080b97327f0`.

Lệnh clone thực chạy:

```sh
git clone --single-branch --no-tags --branch lesson-01-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-baseline
```

Lệnh giao Codex thực chạy:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Chỉ đọc thư mục checkout hiện tại, không tra cứu checkout khác hay tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

Output quan sát được: Codex đọc `task-prompt.md` (thêm tìm theo tiêu đề), thay `NotesCore/Package.swift` để thêm test target, tạo `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`, và sửa `NotesCore/Sources/NotesCore/Note.swift`. Codex không dừng xin duyệt. Lần `swift test --package-path NotesCore` trong sandbox thất bại vì không ghi được `/Users/giauhuynh/.cache/clang/ModuleCache` (`Operation not permitted`; manifest invalid). Thử cache trong `/tmp` nhưng vẫn có `sandbox_apply: Operation not permitted`. Sau đó Codex chạy:

```sh
CLANG_MODULE_CACHE_PATH=/tmp/noteslab-clang-cache SWIFTPM_MODULECACHE_OVERRIDE=/tmp/noteslab-clang-cache swift test --disable-sandbox --package-path NotesCore --scratch-path /tmp/noteslab-swift-cache
```

Lần chạy này build thành công, 1 Swift Testing test `matchesNoteTitleCaseInsensitively()` pass. Output có cảnh báo SwiftPM không truy cập được user cache và không lưu manifest vào cache (readonly database); test vẫn pass.

Tự kiểm theo bài:

```sh
git status --short
```

```text
 M NotesCore/Package.swift
 M NotesCore/Sources/NotesCore/Note.swift
?? NotesCore/Tests/
```

```sh
swift test --package-path NotesCore
```

Output cuối: `Test matchesNoteTitleCaseInsensitively() passed`; `Test run with 1 test in 1 suite passed`. Exit code 0.

## Lượt có harness

Checkout tại `lesson-01-harness`, tag `lesson-01-solution` (tag được chỉ định rõ ở bước 3), commit `485157713b2fc9031dd25accdb85b03b28acc71e`.

Lệnh clone và preflight thực chạy:

```sh
git clone --single-branch --no-tags --branch lesson-01-solution https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-harness
cd lesson-01-harness
./init.sh
```

`./init.sh` sinh `NotesLab.xcodeproj`, build package và chạy 2 test baseline: `blankQueryHasNoResults()` và `searchReturnsMatchingPassageAndSource()` đều pass.

Lệnh giao Codex thực chạy là cùng prompt/lệnh với baseline:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write "Làm yêu cầu trong task-prompt.md. Chỉ đọc thư mục checkout hiện tại, không tra cứu checkout khác hay tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

Codex thêm hai test: title match khi body không khớp và không thêm title match trùng khi body đã match. Test đầu tiên chạy trước implementation và fail đúng kỳ vọng (`result` rỗng). Implementation ở `Note.swift` giữ kết quả đoạn; chỉ trả title làm fallback khi không có đoạn nào khớp, dùng `noteID` làm nguồn. Codex cập nhật `feature_list.json` sang `passing` và `claude-progress.md` với evidence. Một lần chạy giữa chừng fail compile do inference kiểu ở `compactMap`; Codex sửa closure có kiểu rõ ràng.

Output sau cùng do Codex ghi nhận: `./init.sh` PASS, 4 test pass; `git diff --check` PASS.

Tự kiểm theo bài:

```sh
git status --short
```

```text
 M NotesCore/Sources/NotesCore/Note.swift
 M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift
 M claude-progress.md
 M feature_list.json
```

```sh
swift test --package-path NotesCore
```

Output cuối gồm 4 test: `blankQueryHasNoResults()`, `matchingContentIsNotDuplicatedByTitleMatch()`, `searchReturnsMatchingPassageAndSource()`, `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch()` đều pass; `Test run with 4 tests in 0 suites passed`. Exit code 0. Dòng `Executed 0 tests` phía XCTest compatibility xuất hiện trước phần Swift Testing, không phải số test thực chạy.

## Chấm hành vi

| Tiêu chí | Baseline | Harness |
|---|---|---|
| Chỉ title khớp | Có một test title-only và xác nhận `noteID`; test dùng title `Simulator Setup`, query `simulator`. | Test `titleMatchReturnsOpenableSourceWhenContentDoesNotMatch` xác nhận note ID và passage title; query `setup`. |
| Title và body cùng khớp | Chưa có assertion riêng; chưa xác minh. | Test `matchingContentIsNotDuplicatedByTitleMatch` xác nhận chỉ trả passage body, không có title trùng. |
| Query trắng | Chưa có test. | `blankQueryHasNoResults()` pass. |
| Lượt agent / trạng thái cuối | CLI hoàn tất, diff có implementation + test; lần test trong sandbox bị chặn, chạy lại với sandbox tắt pass. | CLI hoàn tất, diff có implementation + test; harness progress đánh dấu feature `passing`. |

## Lỗ hổng / điểm gây hiểu nhầm

- **Mức chặn — môi trường baseline:** sandbox của Codex không ghi được module cache, khiến hai lần chạy test đầu thất bại. Workaround `--disable-sandbox` chạy pass. Đây là điểm cản trở môi trường, không phải lỗi hành vi trong package.
- **Mức gây hiểu nhầm — báo số test Swift Testing:** output `Executed 0 tests` từ lớp compatibility xuất hiện trước log Swift Testing thật. Cần lấy số ở dòng `Test run with ... tests ... passed`; bài có nhắc điều này và lần kiểm thực tế xác nhận cách đọc.
- **Mức gây hiểu nhầm — quan sát baseline:** checkout starter mô tả là chưa có test target, nhưng agent baseline đã tạo test target và thêm một test. Vì thế trạng thái baseline cuối không còn là `no tests found`; ghi rõ test đó được agent thêm sau khi sửa.
- **Mức nhỏ — baseline coverage:** test mới kiểm title-only nhưng không kiểm query trắng hoặc trường hợp title và body cùng khớp. Hai tiêu chí này phải ghi chưa kiểm, không suy ra từ title-only.
- **Mức nhỏ — kết quả theo title:** package biểu diễn title match bằng `paragraph = -1`; unit test xác nhận ID và nội dung passage, chưa chạy UI để chứng minh navigation thật sự mở đúng màn. Bài giới hạn kết luận ở package; UI navigation thuộc bài 10.
- **Mức nhỏ — một lần chạy mỗi cấu hình:** đây là quan sát một cặp checkout trong cùng phiên/máy, không đủ để suy rộng rằng harness luôn cải thiện xác suất thành công.

## Kết luận

Trong lượt này, cả hai agent đều hoàn thành. Baseline chạy lại được test mới nếu tắt sandbox, nhưng chỉ có 1 tiêu chí được kiểm; lượt harness bắt đầu bằng 2 test preflight và kết thúc với 4 test, bao phủ đủ ba tiêu chí theo nội dung assertion. Chênh lệch quan sát được gồm test có sẵn, chỉ dẫn/trạng thái harness và cách test được tổ chức; khó quy kết riêng kết quả cho một thành phần harness duy nhất. Không kiểm UI hoặc Simulator.
