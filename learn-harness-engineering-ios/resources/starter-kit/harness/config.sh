# Cấu hình đã review và commit cùng harness. Mode docs chỉ kiểm Git và cấu trúc.
HARNESS_MODE=docs

# Đường dẫn tính từ root repo. Dùng -workspace nếu đó là entry point của dự án.
IOS_CONTAINER_FLAG=-project
IOS_CONTAINER=App.xcodeproj
IOS_SCHEME=App
IOS_CONFIGURATION=Debug
# Dùng target, suite hoặc một test ID. Bỏ trống để chạy test action của scheme.
IOS_ONLY_TESTING=''
IOS_MIN_PASSED=1

# Thêm một dòng nguyên văn từ AGENTS.md để audit kiểm quy tắc của dự án.
AUDIT_REQUIRED_AGENTS_LINE=''

# Có thể thay ':' bằng lệnh chuẩn của repo, ví dụ: xcodegen generate
# Nếu dùng nhiều lệnh, đảm bảo lỗi của bước đầu được truyền ra (ví dụ dùng &&).
prepare_ios() {
  :
}
