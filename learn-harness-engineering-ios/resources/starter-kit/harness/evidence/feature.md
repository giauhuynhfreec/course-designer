# Mẫu evidence cho một feature

Sao chép file này thành `<FEATURE-ID>.md`. Điền ba dòng dưới đây bằng dữ liệu thật. Giữ nguyên tên trường để audit đọc.

feature: IOS-101
result: NOT_RUN
commit: SHA

- Hành vi và tiêu chí chấp nhận: [mô tả ngắn]
- Phạm vi diff và trạng thái checkout khi chạy: [module/file, clean hoặc diff kèm theo]
- Môi trường: [Xcode, scheme, configuration, simulator UUID và runtime nếu liên quan]
- Lệnh đã chạy và exit code: [mỗi lớp kiểm một dòng]
- Tóm tắt test: [ID test hoặc suite, số pass/fail/skip, assertion đã quan sát]
- Artifact: [link CI hoặc vị trí có thể đọc lại, ghi thời hạn nếu có]
- Kiểm tra còn thiếu: [ca chưa chạy hoặc blocker]
