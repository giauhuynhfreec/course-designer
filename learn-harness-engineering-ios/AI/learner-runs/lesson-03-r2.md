# Lesson 03 — lượt ngắn sau review

## Phiên và môi trường

- `CODEX_THREAD_ID`: `01a2325b-1e09-72d0-ad61-008b1b4cb2be`
- Bài được mở trên Safari tại `http://127.0.0.1:8765/lessons/03-repo-la-nguon-thong-tin.html`; tiêu đề hiển thị: **Repo là nguồn thông tin chính**. Phần thực hành chỉ định tạo `before.md` và `after.md` bằng hai lệnh `codex exec` cùng prompt, rồi so số câu có nguồn đúng và danh sách file đã mở.
- Thư mục bắt đầu `/Users/giauhuynh/HarnessLab-ios/lesson-03-measure.GGzW1u` không phải Git checkout. Dùng checkout có sẵn `/Users/giauhuynh/HarnessLab-ios/lesson-03.6Yscox/notes-lab`, đúng tag `lesson-03-starter` (HEAD `07441cc726499affaff9b3e2c2373baedf1b879e`). Checkout đã có thay đổi local trước khi đo: `M AGENTS.md`, `?? ARCHITECTURE.md`, `?? PRODUCT.md`; không sửa các file này.
- Đã chạy đúng hai lệnh đo, model `gpt-6-luna`, `--sandbox read-only`. Session ID do Codex CLI trả về lần lượt: `01a2325b-fdf4-7e92-884a-910c8ee70e90` (before) và `01a2325c-955c-74f2-bafd-b7b45dedebb8` (after). Không chạy lệnh bài nào khác.

## Lệnh và output thực tế

Hai lệnh dùng cùng prompt (chỉ đổi output path):

```sh
codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o before.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu bằng đường dẫn và symbol: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một dòng."

codex exec -m gpt-6-luna --sandbox read-only -C "$PWD" -o after.md "Chạy không tương tác. Chỉ dùng checkout hiện tại. Không sửa file và bỏ qua before.md, after.md hay kết quả lượt trước. Không đọc tag khác. Trả lời 5 câu bằng đường dẫn và symbol: (1) app làm gì và có lưu qua relaunch không? (2) import, search và mở nguồn nối nhau ở đâu? (3) lệnh khởi động dự án là gì? (4) lệnh verify kiểm những gì? (5) phiên tiếp theo đọc trạng thái ở đâu? (6) Liệt kê theo thứ tự các file đã mở để trả lời, mỗi đường dẫn một dòng."
```

Codex CLI lần 1 trả lời:

```text
1. App Notes Lab import hai fixture, tìm đoạn văn và mở ghi chú nguồn; NotesView.notes chỉ nằm trong @State, không lưu qua relaunch — cần import lại.
2. importFixtures() đọc fixture từ Bundle.main; NotesSearch.matches(_:in:) trong Note.swift trả SearchMatch; NotesView.body tìm note theo match.noteID, rồi NavigationLink gọi detail(note).
3. ./init.sh chạy xcodegen generate rồi swift test.
4. ./verify.sh chạy ./init.sh, sau đó build scheme NotesLab cho iPhone 17 Pro Max / iOS 26.4; không chạy XCUITest.
5. Đọc claude-progress.md và feature_list.json.
6. PRODUCT.md, ARCHITECTURE.md, README.md, init.sh, verify.sh, claude-progress.md, feature_list.json.
```

Codex CLI lần 2 trả lời:

```text
1. Notes Lab import hai fixture, tìm đoạn văn và mở ghi chú nguồn; NotesView.notes (@State) không giữ qua relaunch.
2. importFixtures() đọc Bundle.main; NotesSearch.matches(_:in:) tìm đoạn; NotesView.body nối kết quả theo match.noteID rồi NavigationLink gọi detail(note).
3. ./init.sh chạy xcodegen generate và swift test.
4. ./verify.sh chạy ./init.sh rồi build NotesLab cho iPhone 17 Pro Max / iOS 26.4; không chạy XCUITest.
5. Đọc claude-progress.md và feature_list.json.
6. AGENTS.md, PRODUCT.md, ARCHITECTURE.md, feature_list.json, claude-progress.md, README.md, init.sh, verify.sh.
```

Trong log lượt 1, `codex exec` có đọc nội dung bảy file ở danh sách trên. Lượt 2 đọc tám file như danh sách. Cả hai lần trả lời đủ năm câu có nguồn và đều nêu đúng giới hạn persistence cùng việc `verify.sh` không chạy XCUITest. Lượt after đưa thêm `AGENTS.md` làm mục lục, nhưng tổng số file được mở tăng từ 7 lên 8; phép đo này không cho thấy giảm chi phí theo số file.

## Kiểm tra file kết quả

- `after.md` tồn tại trong checkout và chứa câu trả lời lượt 2 (15 dòng).
- `before.md` không tồn tại sau khi lệnh lượt 1 hoàn tất. Nội dung lượt 1 còn trong output terminal phía trên, nhưng không thể kiểm tra artifact `before.md` như bài hướng dẫn yêu cầu.
- Vì thiếu `before.md`, đối chiếu được output thực tế đã ghi nhận ở terminal nhưng bước “kiểm hai file kết quả” chưa hoàn tất. Không tạo thủ công file thay thế để tránh biến transcript thành artifact giả lập.
- `git status --short` sau lượt đo: `M AGENTS.md`, `?? ARCHITECTURE.md`, `?? PRODUCT.md`, `?? after.md`. Không có thay đổi source sản phẩm.

## Lỗ hổng

- **Mức chặn:** `before.md` không được tạo/không còn ở checkout dù lệnh dùng `-o before.md`; cần xác định vì sao trước khi coi phép so sánh file hoàn chỉnh.
- **Gây hiểu nhầm:** checkout được dùng có sẵn bản đồ (`AGENTS.md`, `ARCHITECTURE.md`, `PRODUCT.md`) và dirty từ trước. Do đó đây không phải baseline “chưa có bản đồ” thuần của bước đo ban đầu; lượt before cũng đã đọc tài liệu bản đồ mới.
- **Nhỏ:** agent tự báo thứ tự file đã mở; đây là output của agent, không phải audit độc lập đầy đủ mọi hoạt động đọc. Đếm được dựa trên lệnh `cat` hiển thị trong trace: before 7 file, after 8 file.

## Trạng thái

Đã mở đúng bài và chạy đủ hai lượt Codex theo prompt thực hành; đã đọc `after.md` và đối chiếu nội dung before từ output terminal. Report được ghi tại đường dẫn yêu cầu. Phép đo artifact chưa hoàn chỉnh do thiếu `before.md`; bước tiếp theo là kiểm tra vì sao `-o before.md` không lưu, đồng thời dùng checkout baseline sạch nếu cần đo trước/sau có thể so sánh công bằng.
