# Bảng thuật ngữ · Harness Engineering cho iOS

Phase 1 của [thuat-ngu-spec.md](thuat-ngu-spec.md) · Lập ngày 2026-12-03 · Phạm vi: `lessons/01–15` + `index.html`

## Tóm tắt

- Tổng: **103 thuật ngữ**, chia 8 nhóm. ★ = có trong 📖 Từ điển nhanh của `index.html` (10/10 từ đều có trong bảng).
- **23 từ đang dùng lẫn lộn** cả EN và VN cho cùng nghĩa: instructions (15/36), tools (36/22), state (58/105), system of record (1/2), handoff (41/73), progress (31/20), checkpoint (73/45), clock-in / clock-out (7/5), clean state (3/1), WIP (10/7), passing / pass (83/67), priority (10/12), evidence (149/71), verification / verify (84/40), completion evidence (2/1), end-to-end / E2E (5/2), check (21/28), contract (11/16), node (28/10), edge (8/19), tag (git) (23/15), starter / solution (41/24), dependency (8/11).
- **27 từ có gợi ý khác cách đang dùng** (cần đổi hoặc chốt một dạng ở Phase 3): instructions, tools, state, task, system of record, handoff, progress, checkpoint, clock-in / clock-out, clean state, capstone, WIP, passing / pass, priority, evidence, verification / verify, completion evidence, acceptance criteria, end-to-end / E2E, check, trace / trace ID, contract, node, edge, tag (git), starter / solution, dependency.
- Không bài nào có bảng "Từ điển nhanh" riêng, dù đề cương (`AI/phase-1-outline.md`) yêu cầu mỗi bài có. Chỉ `index.html` có bảng 10 từ.

### Cặp dễ nhầm thành một khái niệm

| Cặp | Khác nhau ở đâu | Gợi ý |
|---|---|---|
| lớp (L01) ↔ subsystem (L02) | 5 lớp dùng để **chẩn đoán** một lượt lỗi (đặc tả, context, môi trường, verification, state); 5 subsystem mô tả **cấu tạo** harness (Instructions, Tools, Environment, State, Feedback). Hai bộ không khớp một-một | Giữ cả hai, không dùng thay nhau; bài 01 đã có callout phân biệt |
| Tools / Environment / State (tên subsystem) ↔ công cụ / môi trường / trạng thái (từ thường) | Viết hoa EN khi là tên subsystem, VN khi nói nghĩa thường | Quy ước: tên subsystem giữ EN viết hoa |
| evaluator ↔ verify / verification ↔ review ↔ audit | evaluator = vai chấm kết quả (L09/L13); verify = chạy phép kiểm; review = người đọc lại diff; audit = script kiểm cấu trúc harness | Giữ EN, mỗi từ một nghĩa |
| evidence ↔ bằng chứng | Cùng nghĩa, đang dùng lẫn lộn (149 / 71) | Chốt một dạng (gợi ý EN vì là tên field/thư mục `evidence/`) |
| handoff ↔ bàn giao | Cùng nghĩa (41 / 73); tên bài dùng "bàn giao" | Chốt VN, chỉ giữ EN trong tên file |
| checkpoint ↔ mốc | Cùng nghĩa (73 / 45) | Chốt EN (có trong Từ điển nhanh) |

### Cách đếm và giới hạn

- Đếm trên chữ hiển thị đã bỏ thẻ HTML, bỏ `<code>`, `<pre>`, `<script>`, `<style>`, `<svg>`. Không phân biệt hoa thường. Từ dính gạch nối (vd `session-handoff.md`) không tính.
- Double-check bằng `grep` trên cùng text: evidence 149/149, bằng chứng 71/71, handoff 41/41, checkpoint 73/73, fixture 85/85.
- Cột VN = 0 kèm "—" nghĩa là khoá chưa dùng dạng VN nào. Dòng có † đếm cả nghĩa thường của từ Việt (vd "trạng thái", "phiên", "đạt", "nhãn"), số VN chỉ mang tính tham khảo.
- Cột "Đang dùng": EN/VN = chỉ một dạng; "Chủ yếu" = một dạng chiếm ≥ 80%; "Lẫn lộn" = còn lại.
- Gợi ý theo tiêu chí D1 trong spec: EN cho thuật ngữ, VN cho từ thường; thuật ngữ riêng của harness ghi kèm giải thích VN lần đầu mỗi bài.

## Harness

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| ★ harness | bộ khung quanh agent | 45 / — | EN | Bài 01 · 10 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm chính của khoá, không có từ Việt tương đương gọn | **EN, kèm giải thích VN lần đầu mỗi bài** |
| agent / coding agent | tác tử | 128 / 0 | EN | Bài 01 · 16 | EN | Dev quen, 'tác tử' xa lạ | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| model | mô hình | 51 / 3 | Chủ yếu EN | Bài 01 · 11 | EN | Thuật ngữ AI phổ biến, dùng như tên | **EN** |
| subsystem | hệ thống con | 19 / 0 | EN | Bài 01 · 4 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L02; cần phân biệt với 'lớp' (L01) | **EN, kèm giải thích VN lần đầu mỗi bài** |
| layer (L01) | lớp † | 0 / 45 | VN | Bài 01 · 14 | VN | Từ thường, rõ nghĩa; giữ 'lớp' cho 5 lớp chẩn đoán của L01, không trộn với subsystem | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| instructions | hướng dẫn / chỉ dẫn | 15 / 36 | Lẫn lộn | Bài 01 · 11 | EN | Tên subsystem L02 và tên file (AGENTS.md); khi nói chung chung có thể dùng 'hướng dẫn' | **EN** |
| tools | công cụ † | 36 / 22 | Lẫn lộn | Bài 01 · 14 | VN | Từ thường; giữ 'Tools' khi là tên subsystem | **VN** |
| environment | môi trường † | 8 / 39 | Chủ yếu VN | Bài 01 · 13 | VN | Từ thường; giữ 'Environment' khi là tên subsystem | **VN** |
| state | trạng thái † | 58 / 105 | Lẫn lộn | Bài 01 · 16 | VN | Từ thường; giữ 'State' khi là tên subsystem, 'clean state' là cụm thuật ngữ | **VN** |
| feedback | phản hồi | 41 / 6 | Chủ yếu EN | Bài 01 · 9 | EN | Tên subsystem L02, 'phản hồi' dễ hiểu là reply | **EN** |
| context | ngữ cảnh / bối cảnh | 22 / 1 | Chủ yếu EN | Bài 01 · 6 | EN | Thuật ngữ LLM (context window); 'bối cảnh' dùng cho nghĩa thường | **EN** |
| diagnostic loop | vòng chẩn đoán | 1 / 0 | EN | Bài 01 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L01 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| ablation | thử bỏ thành phần | 1 / — | EN | Bài 02 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ thực nghiệm, không có từ Việt gọn | **EN, kèm giải thích VN lần đầu mỗi bài** |
| artifact | sản phẩm phụ / tệp kết quả | 47 / — | EN | Bài 01 · 13 | EN | Dev quen (build artifact), dịch dễ lệch | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| prompt | lời nhắc | 15 / 0 | EN | Bài 01 · 7 | EN | Dev quen | **EN** |
| session | phiên † | 14 / 246 | Chủ yếu VN | Bài 01 · 16 | VN | 'phiên' tự nhiên, khoá đang dùng nhiều | **VN** |
| task | việc / nhiệm vụ | 48 / 5 | Chủ yếu EN | Bài 01 · 12 | VN | Từ thường; giữ EN trong tên file (task-prompt.md) | **EN** ⚠ khác gợi ý |
| scope | phạm vi | 16 / 102 | Chủ yếu VN | Bài 01 · 16 | VN | Từ thường; giữ 'scope surface' là cụm thuật ngữ | **VN** |

## Repo & instructions

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| repository / repo | kho mã | 72 / 0 | EN | Bài 01 · 16 | EN | Dev quen | **EN** |
| system of record | nguồn thông tin chính | 1 / 2 | Lẫn lộn | Bài 03 · 2 | VN | Tên bài 03 đã dùng VN, rõ nghĩa | **Giữ nguyên** ⚠ khác gợi ý |
| knowledge visibility gap | khoảng trống kiến thức | 1 / — | EN | Bài 03 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L03 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| progressive disclosure | đưa thông tin theo lớp | 1 / — | EN | Bài 03 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ UX/doc có sẵn | **EN, kèm giải thích VN lần đầu mỗi bài** |
| doc rot | tài liệu lỗi thời | 2 / — | EN | Bài 03 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L03 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| instruction bloat | hướng dẫn phình | 2 / — | EN | Bài 04 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L04 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| router (instructions) | bộ định tuyến | 6 / — | EN | Bài 05 · 2 | EN | Dev quen | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |

## Phiên & bàn giao

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| handoff | bàn giao | 41 / 73 | Lẫn lộn | Bài 01 · 14 | VN | Tên bài 05/12 đã dùng 'bàn giao', tự nhiên; giữ EN trong tên file handoff.md | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| progress | tiến độ | 31 / 20 | Lẫn lộn | Bài 01 · 10 | VN | Từ thường; giữ EN trong tên file (claude-progress.md) | **Giữ nguyên** ⚠ khác gợi ý |
| ★ checkpoint | mốc † | 73 / 45 | Lẫn lộn | Bài 01 · 16 | EN | Có trong Từ điển nhanh, dev quen (git/game) | **EN** |
| continuity | tính liên tục | 3 / 0 | EN | Bài 05 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L05 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| clock-in / clock-out | vào ca / chốt ca | 7 / 5 | Lẫn lộn | Bài 01 · 6 | EN, kèm giải thích VN lần đầu mỗi bài | Tên thủ tục L05 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| ★ preflight | kiểm đầu phiên | 40 / 2 | Chủ yếu EN | Bài 01 · 11 | EN, kèm giải thích VN lần đầu mỗi bài | Có trong Từ điển nhanh, tên bài 06 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| startup readiness checklist | danh sách sẵn sàng khởi động | 5 / — | EN | Bài 06 · 2 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L06 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| blocked / BLOCKED | bị chặn | 34 / 5 | Chủ yếu EN | Bài 01 · 8 | EN | Là giá trị trạng thái và output script | **EN** |
| blocker | điểm chặn | 10 / 0 | EN | Bài 06 · 5 | EN | Dev quen | **EN** |
| ★ clean state | trạng thái sạch | 3 / 1 | Lẫn lộn | Bài 12 · 2 | EN, kèm giải thích VN lần đầu mỗi bài | Có trong Từ điển nhanh, tên khái niệm L12 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| capstone | bài tổng hợp | 4 / 0 | EN | Bài 12 · 3 | VN | Từ học thuật, người đọc VN ít quen | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |

## Feature & phạm vi

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| feature | tính năng | 52 / 4 | Chủ yếu EN | Bài 01 · 13 | EN | Dev quen, gắn với feature list | **EN** |
| feature list | danh sách feature | 18 / 2 | Chủ yếu EN | Bài 01 · 8 | EN | Tên khái niệm L08 và file | **EN** |
| ★ WIP | việc đang làm dở | 10 / 7 | Lẫn lộn | Bài 03 · 5 | EN, kèm giải thích VN lần đầu mỗi bài | Có trong Từ điển nhanh | **EN, kèm giải thích VN lần đầu mỗi bài** |
| scope surface | bản đồ phạm vi | 1 / — | EN | Bài 07 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L07 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| ★ pass-state gating | chặn trạng thái passing | 2 / — | EN | Bài 08 · 2 | EN, kèm giải thích VN lần đầu mỗi bài | Có trong Từ điển nhanh | **EN, kèm giải thích VN lần đầu mỗi bài** |
| passing / pass | đạt † | 83 / 67 | Lẫn lộn | Bài 01 · 16 | EN | Là giá trị trạng thái/kết quả test | **EN** |
| fail | hỏng / không đạt | 63 / 6 | Chủ yếu EN | Bài 01 · 13 | EN | Là kết quả test | **EN** |
| priority | ưu tiên † | 10 / 12 | Lẫn lộn | Bài 01 · 10 | VN | Từ thường; giữ EN khi là field JSON | **Giữ nguyên** ⚠ khác gợi ý |

## Kiểm chứng

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| evidence | bằng chứng | 149 / 71 | Lẫn lộn | Bài 01 · 16 | EN | Tên field/artifact; đang dùng lẫn lộn cả hai dạng, cần chốt một | **EN** |
| verification / verify | kiểm chứng / xác minh | 84 / 40 | Lẫn lộn | Bài 01 · 16 | EN | Tên field và lệnh verify.sh; nghĩa thường dùng 'xác minh' | **EN** |
| completion evidence | bằng chứng hoàn tất | 2 / 1 | Lẫn lộn | Bài 07 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L07 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| ★ Definition of Done | điều kiện hoàn tất | 12 / 0 | EN | Bài 01 · 4 | EN | Có trong Từ điển nhanh, thuật ngữ Agile phổ biến | **EN** |
| acceptance criteria | tiêu chí chấp nhận | 0 / 1 | VN | Bài 06 · 1 | EN | Thuật ngữ Agile phổ biến | **EN** |
| criteria | tiêu chí † | 2 / 69 | Chủ yếu VN | Bài 01 · 12 | VN | Từ thường | **VN** |
| rubric | bảng tiêu chí chấm | 15 / 0 | EN | Bài 09 · 4 | EN, kèm giải thích VN lần đầu mỗi bài | Tên template khoá gốc | **EN, kèm giải thích VN lần đầu mỗi bài** |
| evaluator | người chấm / bộ chấm | 53 / 1 | Chủ yếu EN | Bài 01 · 8 | EN | Tên vai trong L09/L13 | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| generator / maker | người làm | 42 / 4 | Chủ yếu EN | Bài 01 · 9 | EN | Tên vai trong L09/L13 | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| verdict (Accept / Revise / Reject) | phán quyết | 14 / 2 | Chủ yếu EN | Bài 09 · 4 | EN | Giá trị output cố định | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| assertion | khẳng định | 80 / 1 | Chủ yếu EN | Bài 01 · 12 | EN | Thuật ngữ test | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| fixture | dữ liệu mẫu | 85 / 0 | EN | Bài 01 · 14 | EN | Thuật ngữ test | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| ★ regression / regression test | hồi quy / test hồi quy | 10 / 0 | EN | Bài 06 · 5 | EN | Có trong Từ điển nhanh, thuật ngữ test | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| end-to-end / E2E | đầu cuối | 5 / 2 | Lẫn lộn | Bài 09 · 2 | EN | Thuật ngữ test | **EN** |
| component boundary defect | lỗi ở ranh giới thành phần | 1 / 0 | EN | Bài 10 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L10 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| testing adequacy gradient | thang độ đủ của test | 1 / — | EN | Bài 10 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L10 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| review feedback promotion | nâng nhận xét thành test | 2 / — | EN | Bài 10 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Tên khái niệm L10 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| test | kiểm thử | 348 / 0 | EN | Bài 01 · 16 | EN | Dev quen | **EN** |
| check | kiểm / kiểm tra † | 21 / 28 | Lẫn lộn | Bài 01 · 15 | VN | Từ thường; giữ EN trong tên lệnh | **VN** |
| audit | rà soát | 31 / 0 | EN | Bài 02 · 7 | EN | Tên script audit.sh | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| review | rà soát / xem lại | 39 / 3 | Chủ yếu EN | Bài 01 · 12 | EN | Dev quen (code review) | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |

## Runtime

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| ★ runtime observability | khả năng quan sát lúc chạy | 4 / 0 | EN | Bài 11 · 2 | EN, kèm giải thích VN lần đầu mỗi bài | Có trong Từ điển nhanh | **EN, kèm giải thích VN lần đầu mỗi bài** |
| log | nhật ký | 111 / 2 | Chủ yếu EN | Bài 01 · 16 | EN | Dev quen | **EN** |
| trace / trace ID | dấu vết | 20 / 5 | Chủ yếu EN | Bài 01 · 5 | VN | 'dấu vết' tự nhiên khi nói chung; giữ 'trace ID', 'span' khi nói OpenTelemetry | **VN** |
| invariant | bất biến | 11 / 1 | Chủ yếu EN | Bài 01 · 6 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ CS | **EN, kèm giải thích VN lần đầu mỗi bài** |
| contract | hợp đồng † | 11 / 16 | Lẫn lộn | Bài 03 · 10 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ thiết kế (contract node/edge) | **EN, kèm giải thích VN lần đầu mỗi bài** |

## Loop & graph

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| ★ goal loop / loop | vòng lặp | 27 / 5 | Chủ yếu EN | Bài 01 · 5 | EN | Có trong Từ điển nhanh, tên bài 13 | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| stop condition / điểm dừng | điểm dừng / điều kiện dừng | 0 / 15 | VN | Bài 01 · 7 | VN | Tên bài 13 đã dùng 'điểm dừng' | **VN** |
| budget | giới hạn lượt / ngân sách | 25 / 3 | Chủ yếu EN | Bài 07 · 4 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ L13 | **EN, kèm giải thích VN lần đầu mỗi bài** |
| retry | thử lại | 16 / 3 | Chủ yếu EN | Bài 10 · 3 | EN | Là nhánh route cố định | **EN** |
| candidate | ứng viên | 32 / 3 | Chủ yếu EN | Bài 13 · 3 | EN | Thuật ngữ L13 | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| controller | bộ điều khiển | 24 / 1 | Chủ yếu EN | Bài 05 · 4 | EN | Dev quen | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| graph | đồ thị | 23 / 1 | Chủ yếu EN | Bài 07 · 5 | EN | Tên khái niệm L14 | **EN** |
| node | nút † | 28 / 10 | Lẫn lộn | Bài 09 · 6 | EN | Thuật ngữ graph; 'nút' trùng nghĩa button | **EN** |
| edge | cạnh † | 8 / 19 | Lẫn lộn | Bài 02 · 7 | EN | Thuật ngữ graph; 'cạnh' dễ hiểu sai | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| routing / route | định tuyến | 22 / 5 | Chủ yếu EN | Bài 03 · 8 | EN | Thuật ngữ L14 | **EN, kèm giải thích VN lần đầu mỗi bài** ⚠ khác gợi ý |
| shared state | trạng thái dùng chung | 2 / 0 | EN | Bài 14 · 1 | EN, kèm giải thích VN lần đầu mỗi bài | Thuật ngữ L14 | **EN, kèm giải thích VN lần đầu mỗi bài** |

## iOS & công cụ

| Từ tiếng Anh | Từ tiếng Việt | Số lần EN / VN | Đang dùng | Lần đầu · số bài | Gợi ý | Lý do | Quyết định |
|---|---|---|---|---|---|---|---|
| build | biên dịch / dựng | 139 / 1 | Chủ yếu EN | Bài 01 · 16 | EN | Dev quen | **EN** |
| compile | biên dịch | 23 / 1 | Chủ yếu EN | Bài 01 · 10 | EN | Dev quen | **EN** |
| checkout | bản checkout | 101 / — | EN | Bài 01 · 14 | EN | Thuật ngữ git | **EN** |
| commit | commit | 27 / — | EN | Bài 01 · 11 | EN | Thuật ngữ git | **EN** |
| clone | bản sao | 36 / 0 | EN | Bài 01 · 9 | EN | Thuật ngữ git | **EN** |
| diff | khác biệt | 73 / — | EN | Bài 01 · 15 | EN | Thuật ngữ git | **EN** |
| tag (git) | nhãn † | 23 / 15 | Lẫn lộn | Bài 01 · 15 | EN | Thuật ngữ git | **EN** |
| starter / solution | bản bắt đầu / lời giải † | 41 / 24 | Lẫn lộn | Bài 01 · 16 | EN | Tên tag lesson-NN-starter/solution | **EN** |
| package / Swift Package | gói | 133 / 3 | Chủ yếu EN | Bài 01 · 15 | EN | Thuật ngữ SwiftPM | **EN** |
| target / deployment target | đích | 36 / — | EN | Bài 01 · 14 | EN | Thuật ngữ Xcode | **EN** |
| destination | đích chạy | 51 / — | EN | Bài 02 · 12 | EN | Tham số xcodebuild | **EN** |
| scheme | scheme | 19 / — | EN | Bài 01 · 9 | EN | Thuật ngữ Xcode | **EN** |
| result bundle / xcresult | gói kết quả | 19 / — | EN | Bài 04 · 7 | EN | Thuật ngữ Xcode | **EN** |
| exit code | mã thoát | 24 / 1 | Chủ yếu EN | Bài 01 · 13 | EN | Dev quen | **EN** |
| output | đầu ra / kết quả † | 65 / 12 | Chủ yếu EN | Bài 01 · 14 | EN | Dev quen | **EN** |
| wiring | nối dây / kết nối | 5 / 0 | EN | Bài 01 · 3 | EN | Thuật ngữ UI dev | **EN** |
| accessibility identifier | định danh accessibility | 5 / — | EN | Bài 09 · 3 | EN | API XCUITest | **EN** |
| sandbox | hộp cát | 5 / 0 | EN | Bài 01 · 2 | EN | Dev quen | **EN** |
| cache | bộ nhớ đệm | 14 / 0 | EN | Bài 01 · 5 | EN | Dev quen | **EN** |
| dependency | phụ thuộc † | 8 / 11 | Lẫn lộn | Bài 02 · 9 | VN | Từ thường khi nói quan hệ; giữ EN khi nói package dependency | **VN** |
| snapshot | ảnh chụp trạng thái | 4 / — | EN | Bài 07 · 4 | EN | Dev quen | **EN** |
| lab | phòng thí nghiệm / bài thực hành | 93 / 2 | Chủ yếu EN | Bài 01 · 16 | EN | Tên repo/Notes Lab | **EN** |

## Sau Phase 3 (2026-12-04)

Đếm lại sau khi sửa bài (text hiển thị, bỏ code/pre/svg/title), chỉ các thuật ngữ có dạng bị loại. Số còn lại của dạng bị loại gồm: chú thích trong ngoặc ở lần đầu mỗi bài, tên bài (`<h1>`, mục lục), ví dụ đời thường, nghĩa thường (vd "đạt bài", "bên cạnh", "lớp" không theo nghĩa L01), tên riêng (Tools/Environment/State, diff check, trace ID). Biến thể VN bổ sung khi đếm: check gồm "kiểm tra", "phép kiểm", "bước kiểm"; evidence gồm "chứng cứ".

| # | Thuật ngữ | Quyết định | EN trước → sau | VN trước → sau |
|---|---|---|---|---|
| 3 | model | EN | 51 → 55 | 3 → 2 |
| 5 | layer (L01) | EN + giải thích | 0 → 8 | 45 → 39 |
| 6 | instructions | EN | 15 → 44 | 36 → 7 |
| 7 | tools | VN | 36 → 7 | 22 → 51 |
| 8 | environment | VN | 8 → 8 | 39 → 46 |
| 9 | state | VN | 58 → 26 | 105 → 137 |
| 10 | feedback | EN | 41 → 46 | 6 → 1 |
| 11 | context | EN | 22 → 23 | 1 → 0 |
| 16 | session | VN | 14 → 9 | 246 → 258 |
| 17 | task | EN | 48 → 51 | 5 → 2 |
| 18 | scope | VN | 16 → 3 | 102 → 115 |
| 26 | handoff | EN + giải thích | 41 → 107 | 73 → 20 |
| 28 | checkpoint | EN | 73 → 79 | 45 → 39 |
| 30 | clock-in / clock-out | EN + giải thích | 7 → 7 | 5 → 5 |
| 31 | preflight | EN + giải thích | 40 → 40 | 2 → 2 |
| 33 | blocked / BLOCKED | EN | 34 → 38 | 5 → 1 |
| 35 | clean state | EN + giải thích | 3 → 4 | 1 → 0 |
| 37 | feature | EN | 52 → 56 | 4 → 0 |
| 38 | feature list | EN | 18 → 20 | 2 → 0 |
| 39 | WIP | EN + giải thích | 10 → 11 | 7 → 7 |
| 42 | passing / pass | EN | 83 → 90 | 67 → 59 |
| 43 | fail | EN | 63 → 64 | 6 → 5 |
| 45 | evidence | EN | 149 → 219 | 74 → 4 |
| 46 | verification / verify | EN | 84 → 124 | 40 → 0 |
| 47 | completion evidence | EN + giải thích | 2 → 3 | 1 → 0 |
| 49 | acceptance criteria | EN | 0 → 1 | 1 → 0 |
| 50 | criteria | VN | 2 → 2 | 69 → 71 |
| 52 | evaluator | EN + giải thích | 53 → 54 | 1 → 0 |
| 53 | generator / maker | EN + giải thích | 42 → 43 | 4 → 4 |
| 54 | verdict (Accept / Revise / | EN + giải thích | 14 → 16 | 2 → 0 |
| 55 | assertion | EN + giải thích | 80 → 80 | 1 → 1 |
| 58 | end-to-end / E2E | EN | 5 → 7 | 2 → 0 |
| 63 | check | VN | 21 → 5 | 74 → 90 |
| 65 | review | EN + giải thích | 39 → 39 | 3 → 3 |
| 67 | log | EN | 111 → 111 | 2 → 2 |
| 68 | trace / trace ID | VN | 20 → 6 | 5 → 19 |
| 69 | invariant | EN + giải thích | 11 → 11 | 1 → 1 |
| 70 | contract | EN + giải thích | 11 → 27 | 16 → 0 |
| 71 | goal loop / loop | EN + giải thích | 27 → 30 | 5 → 6 |
| 73 | budget | EN + giải thích | 25 → 28 | 3 → 3 |
| 74 | retry | EN | 16 → 18 | 3 → 1 |
| 75 | candidate | EN + giải thích | 32 → 35 | 3 → 3 |
| 76 | controller | EN + giải thích | 24 → 24 | 1 → 3 |
| 77 | graph | EN | 23 → 24 | 1 → 0 |
| 78 | node | EN | 28 → 30 | 10 → 10 |
| 79 | edge | EN + giải thích | 8 → 21 | 19 → 8 |
| 80 | routing / route | EN + giải thích | 22 → 23 | 5 → 7 |
| 82 | build | EN | 139 → 140 | 1 → 0 |
| 83 | compile | EN | 23 → 24 | 1 → 0 |
| 88 | tag (git) | EN | 23 → 23 | 15 → 15 |
| 89 | starter / solution | EN | 41 → 41 | 24 → 24 |
| 90 | package / Swift Package | EN | 133 → 133 | 3 → 3 |
| 95 | exit code | EN | 24 → 25 | 1 → 0 |
| 96 | output | EN | 65 → 75 | 12 → 10 |
| 101 | dependency | VN | 8 → 6 | 11 → 13 |
| 103 | lab | EN | 93 → 93 | 2 → 2 |
