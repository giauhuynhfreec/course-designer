#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

fail() {
  printf '[audit] BLOCKED: %s\n' "$1" >&2
  exit 1
}

[[ "$(git rev-parse --show-prefix 2>/dev/null)" == "" ]] &&
  git rev-parse --show-toplevel >/dev/null 2>&1 ||
  fail 'chạy trong checkout Git có harness/ ở root'

for path in AGENTS.md harness/config.sh harness/init.sh harness/verify.sh \
  harness/features.tsv harness/handoff.md harness/quality.md harness/evidence/feature.md; do
  [[ -s "$path" ]] || fail "thiếu hoặc rỗng: $path"
done
source harness/config.sh

if [[ -n "$AUDIT_REQUIRED_AGENTS_LINE" ]]; then
  grep -Fxq -- "$AUDIT_REQUIRED_AGENTS_LINE" AGENTS.md ||
    fail "AGENTS.md thiếu dòng: $AUDIT_REQUIRED_AGENTS_LINE"
fi

registry=harness/features.tsv
IFS= read -r header < "$registry" || fail "$registry thiếu header"
[[ "$header" == $'id\tstatus\tevidence' ]] || fail "$registry sai header"
row_pattern='^([A-Z][A-Z0-9-]*)'$'\t''(planned|in_progress|blocked|passing)'$'\t''([^[:space:]]+)$'
commit_pattern='^commit: ([a-f0-9]{7,64})$'
seen=' '
line_number=1

while IFS= read -r row || [[ -n "$row" ]]; do
  line_number=$((line_number + 1))
  [[ "$row" =~ $row_pattern ]] || fail "$registry dòng $line_number sai định dạng"
  id="${BASH_REMATCH[1]}"
  state="${BASH_REMATCH[2]}"
  evidence="${BASH_REMATCH[3]}"
  [[ "$seen" != *" $id "* ]] || fail "$registry trùng ID $id"
  seen+="$id "

  if [[ "$state" != passing && "$evidence" == - ]]; then
    continue
  fi
  [[ "$evidence" == "harness/evidence/$id.md" ]] ||
    fail "$id có đường dẫn evidence sai: $evidence"
  [[ -s "$evidence" && ! -L "$evidence" ]] || fail "$id thiếu evidence: $evidence"
  grep -Fxq -- "feature: $id" "$evidence" || fail "$evidence thiếu feature: $id"

  if [[ "$state" == passing ]]; then
    grep -Fxq -- 'result: PASS' "$evidence" || fail "$evidence thiếu result: PASS"
    commit_line="$(grep '^commit: ' "$evidence")" || fail "$evidence thiếu commit"
    [[ "$commit_line" =~ $commit_pattern ]] || fail "$evidence cần một Git commit SHA"
    git cat-file -e "${BASH_REMATCH[1]}^{commit}" 2>/dev/null ||
      fail "$evidence trỏ tới commit không có trong checkout"
  fi
done < <(tail -n +2 "$registry")

printf '%s\n' '[audit] PASS: cấu trúc, quy tắc đã cấu hình và tham chiếu evidence đạt'
