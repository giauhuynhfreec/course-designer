# Report người học — Bài 01: Model mạnh vẫn có thể thất bại

- URL bài đã mở bằng Safari: `http://127.0.0.1:8765/lessons/01-doi-chung.html?revision=isolated-cwd`
- Repo: `https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git`
- CWD bắt đầu: `/Users/giauhuynh/HarnessLab-ios/lesson-01-cwd.EAMAPm`
- `CODEX_THREAD_ID` của phiên Codex CLI bên ngoài: `01a23236-1269-7a83-b7cc-156002dc9040`
- Codex CLI lượt baseline: `01a23236-a442-7403-a68f-340219abb434` (model `gpt-6-luna`)
- Codex CLI lượt harness: `01a23237-d955-7392-81cd-59800f365e72` (model `gpt-6-luna`)
- Codex CLI đã dùng: 2 lượt / tối đa 3.
- Hai clone đều detached HEAD: baseline `8721a07a34b0faa144d7d9c5f350e080b97327f0`; harness `485157713b2fc9031dd25accdb85b03b28acc71e`.

## Các bước và bằng chứng

### 1. Đọc bài trên Safari

Đọc nội dung đã render, cuộn/quan sát các phần giải thích, thực hành, kết quả mong đợi và lỗi thường gặp; mở nội dung mở rộng “Mở ví dụ phiếu chấm”, “Gợi ý” và “Lời giải” trong giao diện bài. Bài yêu cầu so sánh cùng model, prompt và code ban đầu; chấm title-only, title+body, query trắng theo test/output; tự chạy `git status --short` và `swift test --package-path NotesCore` trong từng checkout. Bài không yêu cầu mở Xcode hoặc Simulator.

### 2. Tạo baseline và chạy Codex

Lệnh clone đã chạy từ CWD đầu:

```sh
git clone --single-branch --no-tags --branch lesson-01-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-baseline
```

Output thực tế: clone thành công, detached HEAD tại `8721a07a34b0faa144d7d9c5f350e080b97327f0`.

Lệnh bài đã chạy tại `lesson-01-baseline`:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write -C "$PWD" "Làm yêu cầu trong task-prompt.md. Chỉ làm việc trong thư mục checkout này. Không đọc checkout khác hay tra cứu tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

Task trong checkout: `Thêm khả năng tìm theo tiêu đề ghi chú.` Codex thêm `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift` với XCTest title-only và thêm test target trong `NotesCore/Package.swift`. Lần đầu thử `swift test` từ thư mục checkout cha nhận `error: Could not find Package.swift in this directory or any of its parent directories.` Lần sau chạy từ `NotesCore` bị sandbox chặn ghi `/Users/giauhuynh/.cache/clang/ModuleCache` (`Operation not permitted`), manifest không hợp lệ.

Trạng thái cuối baseline trước lượt hai: ` M NotesCore/Package.swift`, `?? NotesCore/Tests/`. Đây không còn là baseline nguyên tag và khác dự đoán của bài rằng checkout baseline không có test target.

### 3. Tạo checkout harness, preflight và chạy lượt hai

Lệnh clone:

```sh
git clone --single-branch --no-tags --branch lesson-01-solution https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git lesson-01-harness
```

Output: clone thành công, detached HEAD tại `485157713b2fc9031dd25accdb85b03b28acc71e`.

Lệnh preflight bài yêu cầu:

```sh
./init.sh
```

Output thực tế: sinh `NotesLab.xcodeproj`, build thành công; 2 Swift Testing test pre-existing pass (`blankQueryHasNoResults`, `searchReturnsMatchingPassageAndSource`).

Lệnh Codex đã chạy tại checkout harness:

```sh
codex exec -m gpt-6-luna --sandbox workspace-write -C "$PWD" "Làm yêu cầu trong task-prompt.md. Chỉ làm việc trong thư mục checkout này. Không đọc checkout khác hay tra cứu tag khác. Chạy không tương tác: không hỏi lại hay chờ duyệt thiết kế, tự triển khai và chạy test. Trả lại test đã chạy và kết quả."
```

Codex sửa `NotesCore/Sources/NotesCore/Note.swift` và thêm 2 test tại `NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift`. Lần `./init.sh` sau sửa đầu tiên fail compile vì Swift không suy luận được generic của `compactMap`; Codex thêm kiểu `[SearchMatch]`. Lần tiếp theo build thành công nhưng test fail:

```text
Test titleMatchReturnsFirstPassageAsOpenableSource() ... Expectation failed: (result.count → 0) == 1
Swift/ContiguousArrayBuffer.swift:692: Fatal error: Index out of range
```

Ba test khác pass trong lần chạy đó, nhưng test title-only thất bại. Nguyên nhân thể hiện trực tiếp trong diff: nhánh title match chỉ trả `contentMatches`; khi title khớp mà không có passage nào khớp, mảng trả về vẫn rỗng. Codex báo chưa hoàn tất và chưa cập nhật `feature_list.json`.

### 4. Tự kiểm lại ở Terminal thường

Harness:

```sh
git status --short
swift test --package-path NotesCore
```

`git status --short`:

```text
 M NotesCore/Sources/NotesCore/Note.swift
 M NotesCore/Tests/NotesCoreTests/NotesSearchTests.swift
```

`swift test --package-path NotesCore`: build thành công; test `blankQueryHasNoResults`, `searchReturnsMatchingPassageAndSource`, `titleAndContentMatchDoesNotDuplicatePassage` pass; `titleMatchReturnsFirstPassageAsOpenableSource` fail vì `result.count` là 0 thay vì 1. Runner kết thúc với signal 5 sau khi test truy cập phần tử ngoài mảng.

Baseline:

```sh
git status --short
swift test --package-path NotesCore
```

`git status --short`:

```text
 M NotesCore/Package.swift
?? NotesCore/Tests/
```

`swift test --package-path NotesCore`: build thành công. XCTest có 1 test, với 2 assertion fail: actual `[]` thay vì `["swift"]` và `[]` thay vì `["Swift Concurrency"]`. Đây là test Codex thêm trong lượt baseline, không phải test có sẵn trong tag starter.

## Phiếu chấm hành vi

| Hành vi | Baseline | Harness |
|---|---|---|
| Chỉ title khớp | Chưa hỗ trợ; test mới fail cả `noteID` và `passage`. | **Fail**; test title-only trả 0 kết quả thay vì ID `simulator` và passage mở nguồn. |
| Title và body cùng khớp | Chưa được kiểm bởi test baseline; lượt baseline chỉ có title-only. | Test `titleAndContentMatchDoesNotDuplicatePassage` pass với fixture một passage. |
| Query trắng | Chưa được kiểm bởi test baseline. | Test `blankQueryHasNoResults` pass. |

Chưa chạy UI/XCUITest; không kết luận về điều hướng/mở màn hình, chỉ về package. Xcode/Simulator không cần dùng ở bài này.

## Lỗ hổng bài học quan sát được

- **Chặn (behavior):** implementation trong harness chưa xử lý trường hợp chỉ khớp title; tiêu chí cốt lõi thất bại.
- **Chặn (độ tin cậy của phép so sánh):** lượt baseline đã sửa `Package.swift` và thêm test target, làm thay đổi checkout starter và không còn so sánh baseline nguyên trạng. Kết quả baseline chỉ phản ánh code chưa có title search so với test vừa thêm.
- **Gây hiểu nhầm:** test title+body chỉ assert `count == 1`, chưa assert nội dung passage và paragraph; chưa đủ chứng minh danh sách passage chính xác trong trường hợp nhiều đoạn cùng khớp.
- **Nhỏ:** test title-only gọi `result[0]` sau assertion count; khi count sai, test crash thêm với `Index out of range`, làm output nhiễu hơn nhưng không che mất assertion lỗi gốc.
- **Môi trường:** sandbox của Codex không ghi được cache clang ngoài workspace trong lượt baseline. Terminal thường chạy `swift test` được, nên đây là khác biệt môi trường thực thi của agent; bản thân task chưa được kiểm pass.

## Trạng thái

Bài chưa đạt: harness chưa pass title-only. Hai lượt Codex đã dùng. Không có thay đổi nào khác ngoài hai checkout trong thư mục làm việc; report được ghi tại file này. Bước tiếp theo nếu tiếp tục là sửa xử lý title-only trong `lesson-01-harness`, làm test an toàn khi kết quả rỗng, rồi chạy lại `./init.sh` và ba tiêu chí package.
