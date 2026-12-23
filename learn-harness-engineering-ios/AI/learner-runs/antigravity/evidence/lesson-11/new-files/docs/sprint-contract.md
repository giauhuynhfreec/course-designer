# Sprint contract · Đoạn cuối bị mất

- Phạm vi: log biên import và search; parsing từ text sang `Note` trong `NotesCore`.
- Đạt khi (Verification): thấy mốc mất dữ liệu trước sửa; sau sửa `tailmarker` xuất hiện, package pass và ca UI ban đầu (`ImportTailTests/testSearchFindsImportedTail`) pass.
- Loại trừ: giữ fixture (`NotesLab/Fixtures`), test UI (`NotesLabUITests`), route và project configuration (`project.yml`).
- Evidence: mốc bắt đầu, UUID Simulator (`F945DC36-159E-457A-8E93-DC0D4C826563`), log runtime, test log, `.xcresult` và diff.
