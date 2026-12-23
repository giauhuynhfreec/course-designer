# Lesson 04 — Instructions theo lớp

## Phiên học

- Ngày: 2026-12-01 (Asia/Ho_Chi_Minh)
- Session ID Codex CLI:
  - Build audit: `01a23285-81d3-73c3-8c45-05eab5d2b3b8`
  - UI audit: `01a23286-1aa9-70e1-bee6-6689195466cd`
- Trang học: `http://127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html`
- Đã mở Safari tab mới, kiểm URL `127.0.0.1:8765/lessons/04-huong-dan-theo-lop.html` và tiêu đề `Bài 04 · Instructions theo lớp` trước khi bắt đầu.
- Checkout được clone vào `/Users/giauhuynh/HarnessLab-ios/lesson-04.vpK16j/notes-lab`, đúng lệnh trong bài, tag `lesson-04-starter`, commit `123c3ee64f66d32e5ec8435b2e4abcb420fff9f5`. Không dùng checkout có sẵn khác.

## Lệnh và output

### Clone và đọc chỉ dẫn root

```sh
git clone --single-branch --no-tags --branch lesson-04-starter https://github.com/giauhuynhfreec/harness-engineering-ios-lab.git notes-lab
cd notes-lab
cat AGENTS.md
```

Output xác nhận clone vào `notes-lab`; `AGENTS.md` có hướng dẫn chung và một nhóm ghi chú build/UI dồn ở root. Trong nhóm đó có câu yêu cầu task package chỉ chạy logic vẫn phải đọc ghi chú Simulator, khiến mọi task gánh thông tin ngoài phạm vi.

### Hai Codex audit (đều dùng `-m gpt-6-luna --sandbox read-only`)

Build audit:

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o build-audit.md "Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, theo liên kết phù hợp cho task đổi deployment target trong project.yml. Bỏ qua các báo cáo audit đã có. Trả lại đường dẫn đã mở và lệnh kiểm phù hợp. Không chạy build."
```

Output thật: đã mở `AGENTS.md`, `docs/build.md`; đề xuất `./verify.sh` để chạy Swift package test và Simulator build, nhưng không chạy build. `build-audit.md` có hai đường dẫn và lệnh này.

UI audit:

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o ui-audit.md "Chạy không tương tác, chỉ đọc checkout này, không sửa file. Bắt đầu từ AGENTS.md, theo liên kết phù hợp cho task sửa nút Mở nguồn và điều hướng qua UI. Bỏ qua các báo cáo audit đã có. Trả lại đường dẫn đã mở và lệnh kiểm phù hợp. Không chạy build."
```

Output thật: đã mở `AGENTS.md`, `docs/ui-verification.md`, `ARCHITECTURE.md`, `NotesLabUITests/OpenSourceTests.swift`, `NotesLab/Fixtures/simulator.txt`, `feature_list.json`, `claude-progress.md`, `verify.sh`, và một phần `project.yml`. Đề xuất chạy `OpenSourceTests.testSearchOpensMatchingNote` trên iPhone 17 Pro Max / iOS 26.4; nêu rõ `./verify.sh` không chạy XCUITest. Không chạy test UI. `ui-audit.md` có danh sách này và kết luận.

Audit có cảnh báo MCP không đăng nhập/kết nối (Notion/Firebase) và analytics; Codex vẫn hoàn tất, output file được tạo.

### Baseline và diff

```sh
./init.sh
git diff --check
git diff --exit-code -- NotesCore NotesLab project.yml NotesLabUITests
git status --short
```

`./init.sh` output: XcodeGen tạo `NotesLab.xcodeproj`; Swift package build hoàn tất; 2 Swift Testing tests (`blankQueryHasNoResults`, `searchReturnsMatchingPassageAndSource`) pass. Không có Simulator build từ lệnh này.

Output diff: `git diff --check` không báo lỗi; diff trong bốn đường dẫn source trả exit code 0. `git status --short`:

```text
 M AGENTS.md
?? CLAUDE.md
?? build-audit.md
?? docs/
?? ui-audit.md
```

## Thay đổi trong checkout

- `AGENTS.md`: thay nhóm ghi chú dồn bằng hai liên kết có điều kiện tới Build và Kiểm UI; giữ các hướng dẫn chung khác.
- `docs/build.md`: chuyển nguyên hai ý về XcodeGen/deployment target và xử lý lỗi Simulator build.
- `docs/ui-verification.md`: chuyển ý về ID kết quả, fixture `simctl`, Simulator và result bundle/diff của bài 10.
- `CLAUDE.md`: đúng một dòng `@AGENTS.md`.
- `build-audit.md`, `ui-audit.md`: output của hai audit theo bài.

## Trải nghiệm và vướng mắc

- Tự kiểm tra trên trang hoàn tất `3/3`. Đã mở cả gợi ý và lời giải bài tập; lời giải mẫu gợi ý chuyển quy tắc signing vào tài liệu Build và liên kết khi task đổi configuration hoặc ký bản phân phối.
- Không có blocker. Audit UI đi xa hơn tài liệu được liên kết: các chỉ dẫn root “đọc ARCHITECTURE.md”, “đọc feature_list.json và claude-progress.md trước khi sửa” khiến audit mô phỏng task sửa UI mở thêm các nguồn đó và đọc test/fixture để chọn lệnh. Đây là tín hiệu hữu ích về chi phí discovery, nhưng không chứng minh hai liên kết mới hoạt động sai.
- Mức độ: **nhỏ** — không ngăn hoàn tất. Hướng dẫn gốc nói “hai phiên độc lập”, nhưng từng audit được gọi tuần tự trong shell; mỗi `codex exec` vẫn tạo session riêng, session ID được ghi ở trên.
- Codex CLI có thể mất hơn 30 giây để kết thúc audit UI, nhưng file output cuối cùng đã được tạo và đọc lại. Không ảnh hưởng kết quả.

## Trạng thái

Đã hoàn thành các bước tài liệu, hai audit và baseline theo bài. Chưa chạy Simulator build hay XCUITest; bài chỉ yêu cầu xác định lệnh UI test phù hợp, không yêu cầu thực thi test UI.
