#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

block() {
    printf 'BLOCKED: %s\n' "$1" >&2
    exit 2
}

mode="${1:-}"
budget="${2:-}"
case "$mode" in
    normal|stuck) ;;
    *) block 'mode phải là normal hoặc stuck' ;;
esac
case "$budget" in
    1|2|3) ;;
    *) block 'budget phải nằm trong 1..3' ;;
esac

run_dir="$(mktemp -d /tmp/noteslab-loop.XXXXXX)" || block 'không tạo được thư mục lượt chạy'
printf 'run_dir=%s\n' "$run_dir" || block 'không ghi được đường dẫn lượt chạy'
trace="$run_dir/loop-state.tsv"
printf 'round\tinput_feedback\tverdict\n' > "$trace" || block 'không tạo được trace'

record() {
    printf "$@" | tee -a "$trace" || block 'không ghi được trace'
}

feedback=start
for ((round = 1; round <= budget; round++)); do
    candidate="$run_dir/candidate-$round.json"
    if ! scripts/make-loop-candidate.sh "$mode" "$feedback" > "$candidate"; then
        record '%s\t%s\tBLOCKED_MAKER\n' "$round" "$feedback"
        exit 2
    fi
    if ! verdict="$(scripts/evaluate-loop-candidate.sh "$candidate")"; then
        record '%s\t%s\tBLOCKED_EVALUATOR\n' "$round" "$feedback"
        exit 2
    fi

    record '%s\t%s\t%s\n' "$round" "$feedback" "$verdict"
    case "$verdict" in
        PASS) record '%s\n' ACCEPT; exit 0 ;;
        "RETRY "*) feedback="${verdict#RETRY }" ;;
        *) record '%s\n' BLOCKED_VERDICT; exit 2 ;;
    esac
done

record '%s\n' STOP_BUDGET
exit 1
