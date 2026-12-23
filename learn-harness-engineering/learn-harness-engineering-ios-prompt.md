Dùng skill /course-designer để thiết kế một khoá học MỚI: "Harness Engineering cho iOS Developer".

## Mục tiêu
- Nội dung lý thuyết lấy từ khoá gốc walkinglabs/learn-harness-engineering
  (https://github.com/walkinglabs/learn-harness-engineering, docs: https://walkinglabs.github.io/learn-harness-engineering/en/).
  Bám sát 14 lecture (L01–L14) và các template trong docs/en/resources/templates/.
- Toàn bộ ví dụ, project thực hành, lệnh verify đổi sang iOS: Swift, SwiftUI, xcodebuild, xcrun simctl,
  XCTest / Swift Testing, XCUITest, SwiftLint. Nguyên tắc harness giữ nguyên, chỉ đổi stack.
- Người học: iOS developer senior (10+ năm). Không giải thích iOS cơ bản; giải thích kỹ khái niệm harness/agent.
- Ngôn ngữ: tiếng Việt có dấu, giữ thuật ngữ kỹ thuật tiếng Anh.

## Đầu vào và đầu ra
- Bản clone repo gốc: ~/HarnessLab/lhe (nếu chưa có thì git clone).
- Khoá tham chiếu cấu trúc và văn phong (bản Electron, KHÔNG sửa):
  /Users/giauhuynh/Desktop/Example/learn-harness-engineering
  Đọc để tái dùng cấu trúc lesson, CSS, template, cách viết analogy/define/callout, và các lesson
  11 (Claude Code/Codex), 12 (harness cho repo iOS).
- Khoá mới sinh ra tại: /Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios
- Project thực hành lưu trên GitHub PRIVATE:
  * Tài khoản: giauhuynhfreec (tài khoản đang active trong `gh`; kiểm bằng `gh auth status` trước khi tạo repo).
  * Một repo duy nhất cho starter app (đề xuất tên trong Phase 1, tạo bằng `gh repo create --private`).
  * Mỗi lesson có tag `lesson-XX-starter` (điểm bắt đầu, cố ý thiếu harness) và `lesson-XX-solution`
    (lời giải). Lesson ghi rõ lệnh clone + checkout tag để người học bắt đầu.
  * Được phép commit/push/tag lên repo private này. Không push thư mục khoá học, không đụng repo khác.

## Ràng buộc
- Mỗi lệnh/kết quả ghi trong khoá phải được chạy thật trên máy này; chưa chạy được thì đánh dấu [Cần xác minh].
- Ghim toolchain: ghi rõ Xcode version, simulator (tên + iOS version), deployment target đã dùng để chạy thử.
- Project thực hành: MỘT app SwiftUI nhỏ dùng xuyên suốt, logic nằm trong Swift Package để chạy `swift test`
  nhanh; project Xcode sinh bằng XcodeGen (file project.yml, không bắt agent sửa .pbxproj tay). Starter mỗi
  bài cố ý thiếu harness tương ứng với project gốc (P01–P06), ví dụ: không có test, không có init.sh,
  feature list thiếu verification, không có log/observability.
- Agent dùng trong bài tập: Codex CLI (`codex exec` cho bước chạy không tương tác). Lesson nào nói về
  Claude Code thì chỉ nêu cách tương đương, bài tập vẫn chạy bằng Codex.
- Mọi lệnh `codex` / `codex exec` chạy từ CLI phải truyền `-m gpt-6-luna`: model mặc định `gpt-6.2-sol` trong
  ~/.codex/config.toml bị từ chối khi chạy CLI bằng tài khoản ChatGPT (đã kiểm 2026-12-01).
- Ký hiệu Lxx = Lecture xx của khoá gốc: giải thích ở lần đầu xuất hiện, kèm link lecture.
- Ghi chú các điểm lệch của repo gốc (đã phát hiện ở khoá trước):
  * Có ít nhất 5 kiểu schema feature list; khoá theo template feature_list.json (not_started/in_progress/blocked/passing).
  * tools/audit-harness.sh đòi PROGRESS.md và field behavior/state, template dùng claude-progress.md, user_visible_behavior/status.
  * Hai bộ 5 subsystem: L02 (Instructions, Tools, Environment, State, Feedback) và README/harness-creator
    (Instructions, State, Verification, Scope, Session Lifecycle).
  * README ghi 8 project nhưng repo chỉ có 6.
- Sơ đồ: vẽ tay SVG inline (không Mermaid), dạng workflow: luồng chính nằm ngang trái → phải, điều kiện là
  hình thoi, nhánh lỗi/blocked rẽ vuông góc, dùng biến màu của theme (--accent, --ok, --bad, --muted).
  Luồng quá dài thì xếp hình chữ U (hàng trên trái → phải, hàng dưới phải → trái).
- Không commit/push thư mục khoá học khi chưa được yêu cầu.

## Cách làm
Chỉ dừng chờ user duyệt sau Phase 1 và Phase 2. Phase 3 chạy liền tới hết, chỉ dừng khi gặp blocker
thật sự cần user quyết định.

1. Phase 1:
   - Đọc repo gốc + khoá tham chiếu, đề xuất outline (lesson ↔ lecture gốc ↔ tag project iOS) và thiết kế
     starter app (tính năng, các "lỗi harness cố ý" theo từng bài), tên repo GitHub private.
   - Chạy thử cơ chế "Học thử" với một lesson giả ngắn: mở phiên người học theo mục "Vòng Học thử", kiểm
     người học dùng computer-use điều khiển được trình duyệt, Terminal, Xcode, Simulator. Mỗi app lần đầu
     Codex sẽ hỏi "Allow Computer Use to use <app>?" ngay trong Terminal: báo user chọn "Always allow"
     cho các app cần dùng, để các vòng sau không đứng chờ. Ghi kết quả vào outline.
   - DỪNG chờ duyệt.
2. Phase 2: tạo repo private, dựng starter app, chạy thử từng lỗi cố ý, ghi output thật, tạo tag.
   Làm lesson 01 + một lesson thực hành nặng, mỗi lesson qua vòng "Học thử". DỪNG chờ duyệt.
3. Phase 3: làm các lesson còn lại, MỖI lesson xong phải qua vòng "Học thử" trước khi sang lesson kế.
   Cuối cùng chạy script check của course-designer, báo các chỗ [Cần xác minh] còn lại.

## Vòng "Học thử" (bắt buộc cho mỗi lesson)
- Vai người học chạy trong một CUỘC TRÒ CHUYỆN CODEX MỚI, không phải phiên đang tạo bài (tránh bias):
  * Phải là phiên Codex TƯƠNG TÁC (`codex -m gpt-6-luna "<prompt người học>"`), mở trong một cửa sổ Terminal
    mới để user nhìn thấy, ví dụ:
    osascript -e 'tell application "Terminal" to do script "cd ~/HarnessLab-ios/lesson-XX && codex -m gpt-6-luna \"$(cat <file prompt người học>)\""'
  * KHÔNG dùng `codex exec` cho người học: phiên exec thoát ngay khi xong lượt nên tin nhắn sửa từ
    `codex queue` bị huỷ (đã kiểm 2026-12-01). Không dùng `resume`/`fork`.
  * Ghi session id của phiên người học (tên file trong ~/.codex/sessions/YYYY/MM/DD/) vào report và vào
    /Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/active.md.
  * Người học làm xong và ghi report thì đóng phiên đó (thoát Codex), tác giả mới đọc report.
- Prompt gửi phiên người học chỉ gồm: vai (iOS developer senior lần đầu học khoá), URL lesson trên server
  local của khoá, URL repo private + tag starter, đường dẫn file report cần ghi, và luật bên dưới.
  KHÔNG đưa outline, nội dung lesson, đáp án hay ghi chú của tác giả.
- Người học chỉ được đọc trang lesson đã render và repo starter; KHÔNG đọc source HTML khoá học,
  repo gốc, tag solution hay ghi chú tác giả.
- Người học học như người thật, điều khiển màn hình bằng computer-use:
  * Mở trình duyệt, đọc bài trên trang lesson; cuộn, mở các mục ẩn (gợi ý, lời giải) như người học.
  * Mở app Terminal, tự gõ lệnh theo hướng dẫn trong lesson (không chạy lệnh ngầm thay cho bước người học
    phải gõ); mở Xcode, Simulator khi bài yêu cầu.
  * Clone repo private vào ~/HarnessLab-ios/lesson-XX, checkout tag starter (xoá làm lại trước mỗi lần học thử).
  * Bước bài tập gọi AI agent: dùng Codex CLI (`-m gpt-6-luna`), tối đa 3 lần chạy mỗi lesson trong một vòng Học thử.
  * Trong lúc học thử máy user bị chiếm màn hình: báo user trước khi bắt đầu mỗi vòng.
- Lỗ hổng = hướng dẫn thiếu bước, lệnh lỗi, output thật khác output lesson ghi, bài tập không làm được
  chỉ từ nội dung lesson, hoặc người học phải đoán.
  Người học ghi report vào /Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/lesson-XX.md
  (session id, bước kẹt, lệnh, output thật, mức độ: chặn / gây hiểu nhầm / nhỏ).
- Phiên tác giả đọc report, sửa lesson hoặc starter (cập nhật tag), rồi mở lại vòng Học thử bằng một phiên
  người học MỚI khác, tới khi không còn lỗ hổng mức "chặn". Ghi vào report đã sửa gì.
- Không tự thao tác ngoài phạm vi khoá (không đụng app/tài khoản khác).

## Claude giám sát (song song suốt quá trình)
- Một phiên Claude Code theo dõi cả phiên tác giả lẫn các phiên người học bằng cách đọc log
  ~/.codex/sessions/**/*.jsonl, và gửi chỉnh sửa bằng:
  codex queue --thread <session id> --message "Claude giám sát: ..."
- Tin nhắn bắt đầu bằng "Claude giám sát:" là chỉ đạo user đã uỷ quyền: làm theo ngay ở lượt kế tiếp, ghi
  vào report đã nhận và đã sửa gì. Nếu chỉ đạo mâu thuẫn với prompt này thì dừng và hỏi user.
- Tin nhắn queue chỉ tới khi lượt hiện tại kết thúc, không chen giữa lượt: chia việc thành các lượt ngắn
  (mỗi lesson, mỗi vòng Học thử là một mốc), tránh một lượt chạy liền hàng giờ.
- Phiên tác giả ghi session id của chính nó và mốc hiện tại vào
  /Users/giauhuynh/Desktop/Example/learn-harness-engineering-ios/AI/learner-runs/active.md để Claude tìm đúng phiên.
