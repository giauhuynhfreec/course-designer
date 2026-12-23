Hướng dẫn phù hợp nằm trong [AGENTS.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649/notes-lab/AGENTS.md) và [docs/build.md](/Users/giauhuynh/HarnessLab-ios/agy-lesson-04-20261202-105649/notes-lab/docs/build.md).

**File đã mở theo thứ tự**

1. `AGENTS.md`
   - `Hướng dẫn theo lớp`: khi sửa `project.yml`, dependency hoặc build, đọc `docs/build.md`.
   - Các mục về `PRODUCT.md`, `ARCHITECTURE.md`, `feature_list.json`, `claude-progress.md` và preflight `./init.sh` áp dụng cho việc sửa/kiểm tra rộng hơn; không cần để xác định hướng dẫn riêng cho đổi deployment target.
2. `docs/build.md`
   - `Build & Project Configuration`: áp dụng cho `project.yml` và deployment target.
   - Hướng dẫn ghi cấu hình trong `project.yml`; `NotesLab.xcodeproj` là artifact được sinh lại.
   - Mục kiểm tra nêu `./verify.sh` chạy Swift package và Simulator build. **Không chạy build** theo yêu cầu.

**Lệnh kiểm phù hợp**

Theo tài liệu, sau khi đổi cấu hình: `xcodegen generate`. Để kiểm tra đầy đủ theo hướng dẫn build có `./verify.sh`, nhưng lệnh này bao gồm Simulator build nên tôi không chạy.

Không mở báo cáo audit nào và không sửa file.