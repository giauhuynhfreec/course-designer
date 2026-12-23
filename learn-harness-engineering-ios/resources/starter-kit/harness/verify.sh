#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

bash harness/init.sh
source harness/config.sh
git diff --check HEAD

if [[ "$HARNESS_MODE" == docs ]]; then
  printf '%s\n' '[verify] PASS: audit và git diff --check HEAD (mode docs)'
  exit 0
fi

umask 077
run_dir="$(mktemp -d "$PWD/harness/runs/test.XXXXXX")"
bundle="$run_dir/Tests.xcresult"
printf '[verify] metadata=%s/run.txt\n[verify] log=%s/build.log\n[verify] bundle=%s\n' \
  "$run_dir" "$run_dir" "$bundle"
{
  printf 'commit: %s\n' "$(git rev-parse HEAD)"
  printf 'simulator: %s\n' "$SIM_UDID"
  printf 'scheme: %s\nconfiguration: %s\n' "$IOS_SCHEME" "$IOS_CONFIGURATION"
  printf 'only-testing: %s\n' "$IOS_ONLY_TESTING"
  git status --short
} > "$run_dir/run.txt"

command_args=(xcodebuild "$IOS_CONTAINER_FLAG" "$IOS_CONTAINER"
  -scheme "$IOS_SCHEME" -configuration "$IOS_CONFIGURATION"
  -destination "platform=iOS Simulator,id=$SIM_UDID"
  -parallel-testing-enabled NO
  -derivedDataPath "$run_dir/DerivedData" -resultBundlePath "$bundle")
if [[ -n "$IOS_ONLY_TESTING" ]]; then
  command_args+=("-only-testing:$IOS_ONLY_TESTING")
fi
command_args+=(test)

test_exit=0
"${command_args[@]}" 2>&1 | tee "$run_dir/build.log" || test_exit=$?
printf 'xcodebuild pipeline exit: %s\n' "$test_exit" >> "$run_dir/run.txt"

summary_ok=false
if [[ -d "$bundle" ]] &&
  xcrun xcresulttool get test-results summary --path "$bundle" > "$run_dir/summary.json"; then
  printf '[verify] summary=%s/summary.json\n' "$run_dir"
  if jq -e --argjson minimum "$IOS_MIN_PASSED" \
    '(.passedTests | type == "number") and .passedTests >= $minimum and .failedTests == 0' \
    "$run_dir/summary.json" >/dev/null; then
    summary_ok=true
  fi
fi

if (( test_exit != 0 )) || [[ "$summary_ok" != true ]]; then
  printf '[verify] FAIL: exit=%s, cần ít nhất %s test pass và 0 test fail trong summary\n' \
    "$test_exit" "$IOS_MIN_PASSED" >&2
  exit 1
fi
printf '%s\n' '[verify] PASS: test action đạt ngưỡng đã cấu hình'
