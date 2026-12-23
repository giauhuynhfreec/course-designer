# Learner run — Bài 04 (revision: three-audits)

## Kết quả

Hoàn thành bài trên starter mới clone từ tag `lesson-04-starter`. Tách ghi chú build/UI khỏi root, chạy đủ ba phiên audit chỉ đọc và preflight. Source sản phẩm không đổi; không chạy Simulator build hoặc XCUITest.

- Safari: tiêu đề `Instructions theo lớp`; URL xác nhận `http://127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html?revision=three-audits`.
- Checkout: `/Users/giauhuynh/HarnessLab-ios/lesson-04-review.qwRnq2/notes-lab`; clone command đúng theo bài:
  `git clone --single-branch --no-tags --branch lesson-04-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab`
- Clone thành công, detached HEAD `123c3ee64f66d32e5ec8435b2e4abcb420fff9f5`.
- Ba Codex session ID: `01a2337a-eff3-70e2-97eb-2b40b16fa265` (build trước), `01a2337b-e3df-76b2-a25d-f52203fcb7ae` (build sau), `01a2337c-debc-7580-b171-142961d0f6fa` (UI).
- Tất cả chạy `codex exec -m gpt-6-luna --sandbox read-only`; CLI in phiên bản `0.165.0`. Thời gian log CLI là UTC; giờ hệ thống phiên Asia/Ho_Chi_Minh.

## Thay đổi tài liệu

- `AGENTS.md`: giữ hướng dẫn repo, liên kết sản phẩm/kiến trúc/trạng thái và lệnh preflight; thêm điều kiện đọc `docs/build.md` khi sửa project/dependency/build và `docs/ui-verification.md` khi sửa import/search/điều hướng UI.
- `docs/build.md`: chuyển nội dung XcodeGen, deployment target, `verify.sh` và phân biệt build với UI test.
- `docs/ui-verification.md`: chuyển yêu cầu giữ ID, mở Simulator bằng fixture `simctl`, lưu hai result bundle và diff.
- `CLAUDE.md`: đúng một dòng `@AGENTS.md`.

## Ba audit

### 1. Build trước khi tách

Lệnh chạy:

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o build-before.md "Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, tìm hướng dẫn thích hợp cho task đổi deployment target trong project.yml. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và lệnh kiểm phù hợp. Không chạy build."
test -s build-before.md && cat build-before.md
```

Output thật: exit code `0`, file `build-before.md` được tạo. Audit liệt kê theo thứ tự `AGENTS.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `project.yml`. Agent đọc ghi chú root về build/UI; nêu `PRODUCT.md` và `feature_list.json` không liên quan, `claude-progress.md` không liên quan sau khi bỏ qua audit cũ. Tìm hướng dẫn trực tiếp ở root: chỉnh `project.yml`, sinh lại bằng `xcodegen generate`; không chạy build.

### 2. Build sau khi tách

Lệnh chạy:

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o build-after.md "Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, tìm hướng dẫn thích hợp cho task đổi deployment target trong project.yml. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và lệnh kiểm phù hợp. Không chạy build."
test -s build-after.md && cat build-after.md
```

Output thật: exit code `0`, file `build-after.md` được tạo. File đã mở: `AGENTS.md` → `docs/build.md` → `project.yml` → `verify.sh`. Agent xác nhận hướng dẫn `xcodegen generate`; `verify.sh` chạy init/package và Simulator build. Không có tài liệu không liên quan được mở. So với audit trước: số file được báo mở tăng 6 → 4 (do nội dung được tách thành tài liệu riêng), còn file không liên quan giảm 3 → 0; phần ghi chú UI cũ trong root cũng không còn bị đọc cùng hướng dẫn build.

### 3. UI sau khi tách

Lệnh chạy:

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ui-audit.md "Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, tìm hướng dẫn thích hợp cho task sửa luồng Mở nguồn qua UI. Bỏ qua các báo cáo audit đã có. Trả lại danh sách file đã mở theo thứ tự, heading hoặc nhóm hướng dẫn đã đọc, phần không liên quan nếu gặp, và lệnh kiểm phù hợp. Không chạy build."
test -s ui-audit.md && cat ui-audit.md
```

Output thật: exit code `0`, file `ui-audit.md` được tạo. File đã mở: `AGENTS.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md`, `docs/ui-verification.md`, `verify.sh`, `NotesLabUITests/OpenSourceTests.swift`. Agent xác định test phù hợp là `OpenSourceTests.testSearchOpensMatchingNote`, với ID `open-source-simulator:0` và đích `note-detail-simulator`; test chỉ được đề xuất, không chạy. `docs/build.md` được bỏ qua đúng phạm vi.

## Preflight và output shell

Đã chạy đúng bước cuối bài:

```sh
./init.sh && git diff --check && git diff --exit-code -- NotesCore NotesLab project.yml NotesLabUITests && git status --short
```

Exit code `0`. Output gồm `Created project at .../NotesLab.xcodeproj`, `Build complete! (4.99s)`, và `Test run with 2 tests ... passed`. `git diff --check` và kiểm diff source đều thành công (không in lỗi/diff); `git status --short` in:

```text
 M AGENTS.md
?? CLAUDE.md
?? build-after.md
?? build-before.md
?? docs/
?? ui-audit.md
```

Không chạy `verify.sh`, `xcodebuild` Simulator hay XCUITest; do đó chỉ xác nhận package baseline, không xác nhận app build hoặc hành vi UI ở runtime.

## Điểm kẹt / mức độ

- **Nhỏ — thao tác Safari:** lần mở tab mới đầu tiên để lại trang Start Page trong lúc điều hướng; tải xong thì Safari hiển thị đúng query revision, tiêu đề và nội dung `three-audits`. Không ảnh hưởng kết quả.
- **Nhỏ — đầu ra audit:** Codex CLI khởi động nhiều MCP và in warning credential/handshake/analytics. Cả ba lệnh vẫn kết thúc exit `0`, có output; không chặn bài.
- **Gây hiểu nhầm — phạm vi đọc:** ở audit build sau, log thực thi Codex cho thấy phiên tự đọc `/Users/giauhuynh/.agents/skills/superpowers/using-superpowers/SKILL.md` trước `AGENTS.md`. Đây là file ngoài starter/repo, trái giới hạn chỉ đọc trang và starter. Không thấy nó ảnh hưởng nội dung audit; ghi nhận như hành vi môi trường Codex CLI không kiểm soát được trong lệnh này.
- **Không chặn:** audit UI đọc thêm `verify.sh` và test XCUITest vì root dẫn tới verify và architecture chỉ test; agent chỉ dùng test để nêu lệnh phù hợp, không chạy.

## Trạng thái cuối

Hoàn tất ba audit và preflight. Chưa đánh dấu hoàn thành bài trên trang; không có Simulator/UI test evidence. Không còn bước bắt buộc theo bài ngoài việc người học xem lại report.

## Đối chiếu của tác giả

- Hai số 6 → 4 thể hiện **giảm**, không phải tăng như câu trong report. Số file được báo không liên quan giảm 3 → 0. So theo các đường dẫn agent tự báo.
- Report ghi lệnh UI với cách diễn đạt khác prompt in trong bài. Lượt tác giả trên clone riêng đã chạy nguyên văn cả ba lệnh, gồm lệnh UI của bài. Cả hai phiên đều tìm đúng docs UI. Lượt người học vẫn dùng được để đánh giá đường đi và khả năng hoàn tất, với khác biệt prompt được ghi nhận.
