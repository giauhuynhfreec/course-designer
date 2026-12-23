# Spec · Thống nhất thuật ngữ khoá Harness Engineering cho iOS

Tạo: 2026-12-03 · Repo: `learn-harness-engineering-ios` · Nhánh: `master`

## 1. Overview

### Mục tiêu chính

- Lập bảng toàn bộ từ kỹ thuật dùng trong khoá, mỗi từ có: dạng tiếng Anh, dạng tiếng Việt tương ứng, khoá **đang dùng** dạng nào (có số liệu), và **gợi ý nên dùng** dạng nào kèm lý do.
- Sau khi user duyệt bảng, sửa chữ trong bài học để cả khoá dùng một dạng thống nhất cho mỗi khái niệm.

Bối cảnh: khoá đang dùng lẫn hai dạng cho cùng khái niệm, ví dụ "lớp" (L01, chẩn đoán) và "subsystem" (L02, cấu tạo) dễ bị hiểu là một; "bằng chứng" và "evidence" xuất hiện xen kẽ.

### Phạm vi

- In-scope: `lessons/01-*.html` … `lessons/15-*.html` và `index.html` (gồm bảng 📖 Từ điển nhanh).
- Out-of-scope: `resources/`, `resources/starter-kit/`, `advanced/`, `AI/`, `sources.md`, `lessons/_template.html`; tên file, lệnh, field, symbol trong `<code>`/`<pre>` (giữ nguyên, không dịch); trang Notion của user.

## Clarifications

### Session 2026-12-03
- Q: Phạm vi quét? → A: 15 bài + `index.html` (D2)
- Q: Có sửa bài sau khi có bảng? → A: Bảng trước, duyệt rồi mới sửa (D3)
- Q: Lưu spec ở đâu? → A: `AI/thuat-ngu-spec.md` (D4)
- Q: Quyết định cho từng thuật ngữ? → A: User duyệt trên `AI/thuat-ngu.html`, đã ghi vào cột Quyết định của `AI/thuat-ngu.md` (103 dòng, 23 khác gợi ý; ảnh hưởng: Phase 2 Done, Phase 3 Input)
- Q: Có đổi tiêu đề bài theo quyết định (handoff, capstone)? → A: Giữ nguyên tiêu đề (`<title>`, `<h1>`, `index.html`), chỉ sửa thân bài (gỡ: OQ2, ảnh hưởng: Phase 3, Constraints)
- Q: Tiêu chí gợi ý EN/VN? → A: EN cho thuật ngữ, VN cho từ thường, thuật ngữ riêng của harness có giải thích VN lần đầu mỗi bài (gỡ: D1 soft, ảnh hưởng: Phase 1)

### Session 2026-12-04
- Q: Giải thích EN+ có dày quá không, nới quy tắc? → A: Giữ giải thích lần đầu trong mỗi bài (ảnh hưởng: Phase 3)
- Q: Giải thích lệch bảng chung theo ngữ cảnh (router deeplink, attention budget, audit)? → A: Giữ theo ngữ cảnh (ảnh hưởng: Phase 3)
- Q: "blocked" trong câu tiếng Việt đọc gượng? → A: Chấp nhận (ảnh hưởng: Phase 3)
- Q: SVG lộ trình index "Giao việc → Kiểm chứng → Bàn giao" và "Chốt ca bắt buộc" bài 14? → A: Theo đề xuất của AI: giữ nguyên cả hai (tên chặng; nghĩa chốt test case, không phải clock-out)

## 2. Requirements

### Functional Requirements

- FR1. Mỗi dòng của bảng gồm các cột: Từ tiếng Anh · Từ tiếng Việt · Đang dùng (số lần EN / số lần VN, các bài xuất hiện) · Gợi ý (EN / VN / EN kèm giải thích VN lần đầu) · Lý do.
- FR2. Nhóm từ theo chủ đề (vd khái niệm harness, trạng thái/bàn giao, kiểm chứng, iOS/công cụ, loop/graph).
- FR3. Đánh dấu riêng các cặp **dễ nhầm hai khái niệm** (vd lớp ↔ subsystem) và các từ **đang dùng lẫn lộn** (cả EN lẫn VN cho cùng nghĩa).
- FR4. Ghi bài gặp lần đầu của từ để đối chiếu với Từ điển nhanh trong `index.html`.
- FR5. Phase sửa bài chỉ áp dụng các dòng user đã duyệt.

### Non-functional Requirements

- NFR1. Số liệu "đang dùng" phải đếm bằng lệnh thật trên text đã bỏ thẻ HTML, double-check bằng cách thứ hai trước khi đưa vào bảng.
- NFR2. Viết tiếng Việt có dấu; thuật ngữ, tên file, lệnh giữ nguyên.
- NFR3. Sửa bài tối thiểu: chỉ đổi từ ngữ theo bảng, không đổi ý, số liệu, link, hình.

### Constraints

- Không đổi chữ bên trong `<code>`, `<pre>`, thuộc tính HTML, `data-*`, URL.
- Không đổi tiêu đề bài (`<title>`, `<h1>`, danh sách bài trong `index.html`) và tên file.
- Đổi theo nghĩa, không thay hàng loạt: "lớp" chỉ đổi ở nghĩa 5 lớp chẩn đoán của L01, không đổi "lớp" theo nghĩa instructions theo lớp (bài 04, progressive disclosure); "check" giữ EN khi là tên phép kiểm cụ thể (diff check, architecture check).
- Trước khi sửa, đếm lại mọi biến thể VN của từng thuật ngữ (vd "phép kiểm" cho check, Phase 1 chỉ đếm "kiểm tra") để DoD đo đúng.
- Giữ đúng thuật ngữ của khoá gốc khi đó là tên khái niệm chính (vd "five defense layers" của L01, "five subsystems" của L02).
- Không commit/push khi user chưa yêu cầu.

### Assumptions

- A1. Người đọc là iOS dev senior: quen thuật ngữ dev phổ biến (build, test, diff, commit, Simulator), chưa quen thuật ngữ riêng của harness engineering.
- A2. Tiêu chí gợi ý EN/VN theo D1 (đã chốt).

## 3. Phase Planning

- Phase 1: Discovery và lập bảng thuật ngữ
  - Mục tiêu: có bảng đầy đủ theo FR1–FR4 cho 15 bài + `index.html`.
  - Input: 15 file bài học, `index.html`, tiêu chí D1.
  - Output mong muốn: file `AI/thuat-ngu.md` chứa bảng; tóm tắt các cặp dễ nhầm và từ dùng lẫn lộn.
  - Definition of Done:
    - Mọi thuật ngữ trong Từ điển nhanh của `index.html` có trong bảng.
    - Mỗi dòng có số lần EN/VN đếm bằng lệnh, đã double-check cách thứ hai.
    - Mỗi dòng có gợi ý + lý do theo D1.
  - Blocked by: —
  - Trạng thái: Done (2026-12-03) · kết quả: `AI/thuat-ngu.md`, 103 thuật ngữ, 23 từ lẫn lộn
- Phase 2: User duyệt bảng
  - Mục tiêu: chốt dạng dùng cho từng thuật ngữ.
  - Input: trang duyệt `AI/thuat-ngu.html` (mở qua `bash serve.sh` → http://localhost:8765/AI/thuat-ngu.html), dữ liệu giống `AI/thuat-ngu.md`.
  - Output mong muốn: user chọn quyết định cho từng dòng (EN / EN + giải thích / VN / Giữ nguyên), bấm "📋 Copy kết quả" và dán vào chat; AI ghi kết quả vào cột "Quyết định" của `AI/thuat-ngu.md`.
  - Definition of Done: không còn dòng nào trống cột "Quyết định" trong `AI/thuat-ngu.md`.
  - Blocked by: —
  - Trạng thái: Done (2026-12-03) · 103/103 dòng có quyết định, 23 dòng khác gợi ý
- Phase 3: Sửa bài học theo bảng đã duyệt
  - Mục tiêu: các bài dùng thống nhất một dạng cho mỗi khái niệm đã duyệt.
  - Input: bảng đã duyệt ở Phase 2.
  - Output mong muốn: diff HTML chỉ đổi từ ngữ; cập nhật Từ điển nhanh nếu cần.
  - Definition of Done:
    - Đếm lại: dạng bị loại không còn xuất hiện ngoài `<code>`/`<pre>` (trừ chỗ cố ý giải thích, có ghi chú).
    - Mở thử vài bài trên trình duyệt, không vỡ layout.
    - User review diff.
  - Blocked by: —
  - Trạng thái: Done (2026-12-04) · 16 file sửa, số liệu trước/sau ở mục "Sau Phase 3" của `AI/thuat-ngu.md`

## 4. Phase Checklist

(Chưa có checklist active.)

## 5. Decision Log

| # | Quyết định | Lý do | Ảnh hưởng | Trạng thái |
|---|---|---|---|---|
| D1 | Tiêu chí gợi ý: **giữ EN** khi là tên công cụ/file/lệnh, thuật ngữ dev phổ biến, hoặc tên khái niệm chính của khoá gốc mà tiếng Việt dịch dễ lệch nghĩa; **dùng VN** khi là từ thông thường có từ Việt tự nhiên, rõ nghĩa; với thuật ngữ EN riêng của harness, lần đầu xuất hiện trong mỗi bài ghi kèm giải thích VN | Khớp quy tắc chung của user ("thuật ngữ kỹ thuật giữ tiếng Anh") và người đọc là dev senior | Quyết định cột Gợi ý ở Phase 1 | Đã chốt 2026-12-03 |
| D2 | Phạm vi: 15 bài + `index.html` | User chọn ngày 2026-12-03 | Phase 1, Phase 3 | Đã chốt |
| D3 | Làm bảng trước, sửa bài sau khi duyệt | User chọn ngày 2026-12-03 | Thứ tự phase | Đã chốt |
| D5 | Phase 2 duyệt bằng trang HTML local `AI/thuat-ngu.html`: chọn sẵn theo gợi ý, tự lưu localStorage (key `thuat-ngu-v1`), kết quả trả về bằng nút Copy | User chọn ngày 2026-12-03, không đưa dữ liệu ra ngoài máy | Phase 2 | Đã chốt |
| D4 | Spec lưu tại `AI/thuat-ngu-spec.md`, bảng tại `AI/thuat-ngu.md` | User chọn tên spec; bảng tách file để dễ đọc và duyệt | — | Đã chốt |

## 6. Archived Checklists

#### Phase 1
- [x] Trích text hiển thị của 15 bài + `index.html` (bỏ thẻ HTML, bỏ `<code>`/`<pre>`, `<script>`, `<style>`), lưu tạm ở scratchpad (AI, script trích + file text)
- [x] Lấy danh sách gốc: toàn bộ thuật ngữ trong 📖 Từ điển nhanh của `index.html` và các bảng "từ điển nhanh" trong từng bài (AI, danh sách nguồn)
- [x] Quét bổ sung: từ tiếng Anh xuất hiện ngoài code (token Latin không dấu), lọc bỏ tên riêng/tên file/lệnh, gom thành ứng viên thuật ngữ (AI, danh sách ứng viên + số lần)
- [x] Ghép mỗi thuật ngữ với dạng tiếng Việt khoá đang dùng (tra ngữ cảnh trong bài), ghi bài gặp lần đầu (AI, cột EN/VN/Lần đầu)
- [x] Đếm số lần EN và VN theo từng bài bằng script; double-check bằng `grep -o … | wc -l` trên vài từ đại diện, hai cách phải khớp (AI, bảng số liệu + lệnh đã chạy)
- [x] Điền cột Gợi ý + Lý do theo D1 (AI, `AI/thuat-ngu.md`)
- [x] Đánh dấu cặp dễ nhầm hai khái niệm và từ đang dùng lẫn lộn, viết phần tóm tắt đầu file (AI, `AI/thuat-ngu.md`)
- [x] Thêm cột "Quyết định" để trống cho Phase 2 (AI, `AI/thuat-ngu.md`)
- [x] Đối chiếu DoD Phase 1: mọi từ trong Từ điển nhanh có trong bảng; mọi dòng có số liệu + gợi ý (AI, kết quả đối chiếu)
- Ghi chú thực thi: hai cách đếm lệch ở handoff (do `grep -w` tính tên file `session-handoff.md`) và bằng chứng (chữ dính do trích HTML); đã sửa script trích, hai cách khớp lại. Script và text tạm nằm trong scratchpad của phiên, không commit.

#### Phase 3
Ghi chú thực thi: baseline 748 chỗ cần xét (VN→EN cho quyết định EN/EN+, EN→VN cho quyết định VN), bản gốc 16 file lưu ở `scratchpad/orig/`. Chữ hiển thị trong SVG (`<text>`, `<title>`) cũng sửa cho khớp. Thuật ngữ EN+ đã có câu định nghĩa trong bài (`p.define` hoặc "X là …") thì không chèn giải thích.

Quy ước áp dụng quyết định:
- **EN**: chỗ đang viết VN (cùng nghĩa thuật ngữ) đổi sang EN.
- **EN + giải thích**: dùng EN; lần đầu xuất hiện trong mỗi bài ghi kèm giải thích VN ngắn, dạng `handoff (bàn giao)`; các lần sau chỉ EN.
- **VN**: chỗ đang viết EN (ngoài code, ngoài tên riêng) đổi sang VN.
- **Giữ nguyên**: không đổi.

- [x] Đếm lại baseline với regex mở rộng cho mọi biến thể VN/EN (vd check ↔ "kiểm tra" + "phép kiểm"; handoff ↔ "bàn giao"; layer ↔ "lớp" chỉ nghĩa 5 lớp chẩn đoán L01), xuất danh sách từng chỗ cần xét: file, dòng, ngữ cảnh, thuật ngữ, hướng đổi (AI, `scratchpad/candidates.tsv` + bảng tổng hợp số liệu mới)
- [x] Phân loại từng chỗ: **đổi** / **giữ** (nằm trong tiêu đề bài, code, tên riêng như diff check, nghĩa thông thường, câu cố ý giải thích thuật ngữ); chỗ giữ ghi lý do (AI, cột `action` + `reason` trong `candidates.tsv`)
- [x] Làm mẫu bài 01 (user duyệt 2026-12-04): áp dụng toàn bộ quyết định, gửi diff cho user duyệt cách viết (đặc biệt dạng "EN (giải thích VN)" lần đầu mỗi bài) rồi mới làm tiếp (AI + user, `git diff lessons/01-doi-chung.html`)
- [x] Áp dụng cho 14 bài còn lại + `index.html` (gồm 📖 Từ điển nhanh), sửa từng chỗ theo `candidates.tsv`, không thay hàng loạt (AI, diff `lessons/` + `index.html`)
- [x] Đếm lại sau khi sửa bằng 2 cách (script + `grep`): dạng bị loại không còn ngoài code, trừ các chỗ "giữ" đã ghi lý do; liệt kê ngoại lệ (AI, bảng trước/sau + danh sách ngoại lệ)
- [x] Kiểm không đụng code/thuộc tính/tiêu đề: diff chỉ đổi text node, `<title>`/`<h1>`/`<code>`/`<pre>`/`href`/`data-*` không đổi (AI, script so sánh trước/sau)
- [x] Mở bài 01, 07, 15 và `index.html` trên trình duyệt (localhost:8765), không vỡ layout (AI, screenshot/đọc trang)
- Ghi chú thực thi 2026-12-04: 14 bài + index sửa bằng 4 fork song song theo cùng bảng giải thích EN+; `protect.py` so với `scratchpad/orig/`: 0 file đổi thẻ/thuộc tính/title/h1/code/pre; đếm lại bằng `recount.py` (vd evidence VN 74→4, verify VN 40→0, handoff VN 73→20, phần còn lại là chú thích trong ngoặc, tên bài, ví dụ đời thường, nghĩa thường); thêm biến thể "chứng cứ" cho evidence; 4 trang mở trên trình duyệt không vỡ layout.
- [x] User review diff; cập nhật cột "Đang dùng" trong `AI/thuat-ngu.md` theo số liệu mới, đánh dấu Phase 3 Done (user + AI, `AI/thuat-ngu.md`, spec)

## 7. Open Questions

| # | Câu hỏi | Owner | Chặn phase | Ảnh hưởng nếu chưa giải quyết |
|---|---|---|---|---|
| OQ1 | Có thêm bảng "Từ điển nhanh" riêng cho từng bài như đề cương `AI/phase-1-outline.md` yêu cầu không? (hiện chỉ `index.html` có) | user | — | Không chặn phase nào; nếu làm sẽ là việc ngoài scope spec này |
