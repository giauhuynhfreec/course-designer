#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

blocked() {
  printf '[init] BLOCKED: %s\n' "$1" >&2
  exit 1
}

bash harness/audit.sh || blocked 'sửa lỗi audit ở trên rồi chạy lại'
source harness/config.sh
commit="$(git rev-parse --verify --short HEAD 2>/dev/null)" || blocked 'checkout cần có commit đầu tiên'
printf '[init] repo=%s commit=%s mode=%s\n' "$PWD" "$commit" "$HARNESS_MODE"
git status --short

case "$HARNESS_MODE" in
  docs)
    printf '%s\n' '[init] READY: cấu trúc harness đã kiểm (mode docs)'
    ;;
  ios)
    [[ "$IOS_CONTAINER_FLAG" == -project || "$IOS_CONTAINER_FLAG" == -workspace ]] ||
      blocked 'đặt IOS_CONTAINER_FLAG thành -project hoặc -workspace'
    [[ -n "$IOS_CONTAINER" && -n "$IOS_SCHEME" && -n "$IOS_CONFIGURATION" ]] ||
      blocked 'điền IOS_CONTAINER, IOS_SCHEME và IOS_CONFIGURATION trong harness/config.sh'
    [[ "$IOS_MIN_PASSED" =~ ^[1-9][0-9]*$ ]] || blocked 'IOS_MIN_PASSED phải là số nguyên dương'
    uuid_pattern='^[[:xdigit:]]{8}-[[:xdigit:]]{4}-[[:xdigit:]]{4}-[[:xdigit:]]{4}-[[:xdigit:]]{12}$'
    [[ "${SIM_UDID:-}" =~ $uuid_pattern ]] ||
      blocked 'đặt SIM_UDID bằng UUID từ xcrun simctl list devices available'
    command -v jq >/dev/null || blocked 'thiếu jq để đọc test summary'
    xcodebuild -version || blocked 'Xcode build tool chưa sẵn sàng'
    xcrun xcresulttool get test-results summary --help >/dev/null ||
      blocked 'xcresulttool chưa hỗ trợ get test-results summary'
    prepare_ios || blocked 'lệnh chuẩn bị dự án thất bại'
    [[ -d "$IOS_CONTAINER" ]] || blocked "không tìm thấy $IOS_CONTAINER"
    printf '[init] READY: Xcode và container đã kiểm, SIM_UDID đúng định dạng (%s)\n' "$SIM_UDID"
    ;;
  *)
    blocked "HARNESS_MODE=$HARNESS_MODE. Dùng docs hoặc ios"
    ;;
esac
