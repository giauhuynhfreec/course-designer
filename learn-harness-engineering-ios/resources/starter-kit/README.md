# iOS Starter Kit

Bộ file này là một harness nhỏ dùng chung cho Claude Code và Codex trong repo iOS. Bắt đầu bằng Git và Bash, sau đó nối vào scheme và test thực tế của dự án.

| File | Dùng khi |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Chỉ cửa vào cho coding agent và quy tắc cập nhật kết quả |
| [CLAUDE.md](CLAUDE.md) | Nhập AGENTS.md cho Claude Code |
| [config.sh](harness/config.sh) | Chọn workspace hoặc project, scheme, test và quy tắc cấu trúc riêng |
| [init.sh](harness/init.sh) | Kiểm đầu vào trước khi sửa và trả `READY` hoặc `BLOCKED` |
| [verify.sh](harness/verify.sh) | Chạy phép kiểm đã cấu hình, lưu log theo từng lượt test iOS |
| [audit.sh](harness/audit.sh) | Kiểm file bắt buộc, định dạng feature list, quy tắc và tham chiếu evidence |
| [features.tsv](harness/features.tsv) | Ghi feature ID, trạng thái và đường dẫn evidence bằng ba cột phân cách bằng tab |
| [evidence/feature.md](harness/evidence/feature.md) · [handoff.md](harness/handoff.md) | Mẫu ghi kết quả cho một feature và bàn giao cho phiên kế |
| [quality.md](harness/quality.md) · [initializer-prompt.md](initializer-prompt.md) | Checklist kiểm theo phạm vi và prompt để agent tìm đúng đường chạy |

## Lab ngắn: thêm một quy tắc và thử lại từ clone mới

**1. Tạo repo tạm.** Chạy từ root của khóa học. Hai commit trong bài nằm ở repo tạm.

```bash
kit="$PWD/resources/starter-kit"
lab="$(mktemp -d "${TMPDIR:-/tmp}/ios-harness-lab.XXXXXX")"
git init -q "$lab/repo"
cp "$kit/AGENTS.md" "$kit/CLAUDE.md" "$lab/repo/"
cp -R "$kit/harness" "$lab/repo/"
cd "$lab/repo"
git add AGENTS.md CLAUDE.md harness
git -c commit.gpgsign=false -c user.name='Starter Kit Lab' -c user.email='lab@example.invalid' \
  commit -qm 'Add iOS harness'
bash harness/init.sh
bash harness/verify.sh
```

Bạn sẽ thấy `READY` và `PASS` với `mode docs`. Ở mode này, phạm vi kiểm gồm cấu trúc harness và `git diff --check HEAD`.

**2. Đo audit đỏ rồi xanh.** Chạy hai khối lệnh lần lượt và đọc lỗi đầu tiên.

```bash
printf "\nAUDIT_REQUIRED_AGENTS_LINE='%s'\n" \
  '- Ghi rõ UUID Simulator trong evidence của mọi lượt XCUITest.' >> harness/config.sh
bash harness/audit.sh
printf 'exit=%s\n' "$?"
```

Audit báo `BLOCKED`, exit 1 vì thiếu dòng quy tắc trong `AGENTS.md`.

```bash
printf '\n%s\n' '- Ghi rõ UUID Simulator trong evidence của mọi lượt XCUITest.' >> AGENTS.md
bash harness/audit.sh
printf 'exit=%s\n' "$?"
```

Audit báo `PASS`, exit 0. Phép kiểm xác nhận dòng quy tắc có mặt. Khi giao việc thật, người review đối chiếu UUID ghi trong evidence với kết quả test.

**3. Nhận lại từ clone mới.** Tạo một checkpoint của quy tắc trong repo tạm, clone vào thư mục khác và chạy lại bằng đúng các file đã commit.

```bash
git add AGENTS.md harness/config.sh
git -c commit.gpgsign=false -c user.name='Starter Kit Lab' -c user.email='lab@example.invalid' \
  commit -qm 'Require Simulator UUID in evidence'
git clone -q "$lab/repo" "$lab/receiver"
cd "$lab/receiver"
bash harness/audit.sh
bash harness/init.sh
bash harness/verify.sh
git status --short
```

Đạt khi cả ba script trả exit 0 và `git status --short` rỗng. Mở `harness/handoff.md` như người nhận và điền lệnh đầu tiên nếu muốn nối lab này vào phiên thứ hai.

## Mang sang dự án iOS

1. Chép `harness/` vào root Git của dự án và đưa các dòng liên quan từ `AGENTS.md` mẫu vào file hướng dẫn hiện có. Thêm `@AGENTS.md` vào `CLAUDE.md` nếu repo chưa có dòng đó. Giữ chỉ dẫn dùng chung trong `AGENTS.md` và các tài liệu mà nó trỏ tới. Nếu dự án đã có thư mục cùng tên, đối chiếu file rồi tích hợp từng phần. Chọn một feature có test rõ để thử.
2. Đọc lệnh build/test hoặc CI của dự án. Chọn `HARNESS_MODE=ios`, đúng `IOS_CONTAINER_FLAG`, đường dẫn container và shared scheme trong `harness/config.sh`. Nếu dùng XcodeGen hoặc một bước chuẩn bị có sẵn, đặt đúng lệnh vào `prepare_ios`. Config được thực thi như Bash nên đưa vào quy trình review như các script khác.
3. Chọn `IOS_ONLY_TESTING` theo phạm vi feature và đặt `IOS_MIN_PASSED` theo số case cần có. Lấy UUID thật bằng `xcrun simctl list devices available` rồi chạy lần lượt `SIM_UDID="$udid" bash harness/init.sh` và `SIM_UDID="$udid" bash harness/verify.sh`, với `udid` là UUID vừa chọn. Mode iOS dùng Xcode có `xcresulttool get test-results summary` và `jq`. `READY` xác nhận đầu vào, toolchain và container. `verify.sh` mới kiểm đích chạy và kết quả test.
4. Đọc đường dẫn in ra cho `run.txt`, `build.log`, `Tests.xcresult` hoặc `summary.json` trong `harness/runs/`. Mỗi lượt dùng DerivedData riêng. Git bỏ qua thư mục output để giữ artifact cục bộ. Ghi vị trí người nhận truy cập được khi cần bàn giao bằng chứng sang máy khác.
5. Thêm hàng mới vào `features.tsv` hoặc thay `IOS-101` bằng ID của bạn. Dùng trạng thái `planned`, `in_progress`, `blocked` hoặc `passing`. Cột evidence nhận `-` khi chưa có bản ghi hoặc đường dẫn `harness/evidence/<FEATURE-ID>.md`. Trước khi đặt `passing`, kiểm checkout chứa đúng thay đổi và lưu một commit SHA tương ứng với snapshot đã kiểm. Ghi ID, `result: PASS`, commit và bằng chứng thật vào file rồi chạy audit. Audit kiểm tham chiếu trong checkout. Người review chịu trách nhiệm đối chiếu nội dung artifact với feature.

Các buổi bàn giao cần chạy trên checkout có commit đầu tiên. Nếu log cho thấy cấu hình hoặc dependency chỉ có trên máy tác giả, đưa lệnh chuẩn bị đã được dự án duyệt vào harness và xác nhận lại từ clone mới.

## Thử bàn giao giữa hai agent

1. Giao Claude Code prompt khởi tạo hoặc một task iOS có scope nhỏ. Sau khi chạy verify, lưu revision, command, exit code và phạm vi vào evidence rồi ghi bước kế trong `harness/handoff.md`.
2. Mở phiên Codex mới ở clone của checkpoint và chỉ giao lời nhắn “Đọc AGENTS.md và harness/handoff.md. Chỉ ra lệnh đầu tiên, evidence theo revision và bước kế trong phạm vi”. Đối chiếu câu trả lời với record đã commit. Có thể đổi vai rồi lặp lại với cùng tiêu chí.

Code, lệnh build và evidence vẫn nằm trong Git hoặc kho artifact mà hai phiên đều truy cập được. [Claude Code · Nhập file chỉ dẫn](https://code.claude.com/docs/en/memory).
