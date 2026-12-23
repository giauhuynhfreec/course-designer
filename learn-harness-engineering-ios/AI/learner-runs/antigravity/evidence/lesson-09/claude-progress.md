# Tiến độ Notes Lab

- Bài 08 đã kiểm hợp đồng title-search của NotesCore và gắn evidence vào feature_list.json.
- Evidence open-source từ bài 10 thuộc checkpoint lịch sử, chưa áp dụng cho source hiện tại.
- Bài 09 đã audit claim luồng `open-source` trên revision `8d1596a` (`iPhone 17 Pro Max / iOS 26.4`): lớp tĩnh + `./init.sh` (4 package test pass) + Simulator build `BUILD SUCCEEDED`, nhưng XCUITest `NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote` fail (`ui_exit=65`, alert `"Không đọc được ghi chú mẫu"`, fail đầu tại `OpenSourceTests.swift:17` đợi `open-source-simulator:0`). Phán quyết theo DoD: **Revise** (xem `docs/evaluator-rubric.md`). Giữ nguyên source, test và fixture.
