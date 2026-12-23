#!/usr/bin/env python3
"""Chạy evaluator XCUITest với maker Claude Code hoặc Codex cho ca mở nguồn."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import tempfile
from datetime import datetime, timezone

APP = Path("NotesLab/NotesLabApp.swift")
CASE = "NotesLabUITests/OpenSourceTests/testSearchOpensMatchingNote"
CASE_URL = "test://com.apple.xcode/NotesLab/" + CASE
PROJECT_FILES = (
    "NotesLab.xcodeproj/project.pbxproj",
    "NotesLab.xcodeproj/project.xcworkspace/contents.xcworkspacedata",
    "NotesLab.xcodeproj/xcshareddata/xcschemes/NotesLab.xcscheme",
)


def run(command, cwd, output, timeout):
    with output.open("wb") as stream:
        proc = subprocess.Popen(command, cwd=cwd, stdout=stream, stderr=subprocess.STDOUT,
                                start_new_session=True)
        try:
            return proc.wait(timeout=timeout)
        except (subprocess.TimeoutExpired, KeyboardInterrupt) as error:
            try:
                os.killpg(proc.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            proc.wait()
            if isinstance(error, KeyboardInterrupt):
                raise
            return 124


def result_nodes(value, node_type):
    if isinstance(value, dict):
        if value.get("nodeType") == node_type:
            yield value
        for child in value.values():
            yield from result_nodes(child, node_type)
    elif isinstance(value, list):
        for child in value:
            yield from result_nodes(child, node_type)


def verify_result(output, exit_code):
    report = json.loads(output.read_text())
    cases = list(result_nodes(report, "Test Case"))
    if len(cases) != 1 or cases[0].get("nodeIdentifierURL") != CASE_URL:
        return "BLOCKED", "Thiếu đúng một verdict của ca đích"
    messages = [node.get("name", "") for node in result_nodes(report, "Failure Message")]
    if exit_code == 0 and cases[0].get("result") == "Passed" and not messages:
        return "PASS", CASE
    if (exit_code == 65 and cases[0].get("result") == "Failed" and messages
            and all("OpenSourceTests.swift:19:" in message and "XCTAssertTrue failed" in message
                    for message in messages)):
        return "RETRY", messages[0]
    return "BLOCKED", "Verdict lệch hoặc có lỗi ngoài assertion dự kiến"


def maker_command(maker, root, prompt):
    if maker == "claude":
        return [
            "claude", "-p", prompt, "--model", "sonnet",
            "--permission-mode", "dontAsk", "--permission-prompts", "none",
            "--tools", "Read,Glob,Grep,Edit", "--allowedTools", f"Edit(./{APP})",
            "--restricted", "--strict-mcp-config",
        ]
    return ["codex", "-a", "never", "exec", "-m", "gpt-6-luna",
            "--sandbox", "workspace-write", "-C", str(root), prompt]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    parser.add_argument("simulator", help="UUID Simulator khả dụng")
    parser.add_argument("--maker", choices=("codex", "claude"), default="codex",
                        help="agent nhận assertion đỏ (mặc định: codex)")
    parser.add_argument("--budget", type=int, choices=(1, 2), default=1, help="số lượt được gọi maker")
    args = parser.parse_args()
    root = args.checkout.resolve()
    evidence = Path(tempfile.mkdtemp(prefix="noteslab-live-loop-"))
    print(f"evidence={evidence}", flush=True)

    def record(node, verdict, detail, **fields):
        with (evidence / "trace.jsonl").open("a") as stream:
            line = {"at": datetime.now(timezone.utc).isoformat(), "node": node,
                    "verdict": verdict, "detail": detail, **fields}
            stream.write(json.dumps(line, ensure_ascii=False) + "\n")
        print(f"{node}: {verdict} · {detail}", flush=True)

    def block(detail):
        record("controller", "BLOCKED", str(detail))
        return 2

    def git(*command):
        return subprocess.check_output(["git", "-C", str(root), *command]).decode()

    try:
        for tool in ("git", "xcrun", "xcodebuild", "xcodegen", args.maker):
            if not shutil.which(tool):
                return block(f"Thiếu {tool}")
        if args.maker == "claude":
            help_text = subprocess.check_output(["claude", "--help"], text=True, timeout=15)
            if not all(flag in help_text for flag in ("--restricted", "--permission-prompts")):
                return block("Claude Code cần hỗ trợ --restricted và --permission-prompts (2.1.259+)")
        if Path(git("rev-parse", "--show-toplevel").strip()).resolve() != root:
            return block("Truyền đúng thư mục gốc của clone lab")
        head = git("rev-parse", "HEAD").strip()
        if head != git("rev-parse", "refs/tags/lesson-10-solution").strip():
            return block("Bắt đầu ở lesson-10-solution")

        def capture_scope(round_dir, generated=None):
            if git("rev-parse", "HEAD").strip() != head:
                return False
            changed = set(git("diff", "--name-only", "--no-renames", "-z", head).split("\0"))
            untracked = set(git("ls-files", "--others", "--exclude-standard", "-z").split("\0"))
            # So cả untracked và tracked. Path ngoài phạm vi chặn trước khi tin verdict.
            patch = git("diff", "--binary", head)
            (round_dir / "changes.patch").write_text(patch)
            (round_dir / "status.txt").write_text(git("status", "--short"))
            ignored = set(git("ls-files", "--others", "--ignored", "--exclude-standard", "-z").split("\0"))
            if (changed | untracked) - {"", str(APP)} or ignored - {"", *PROJECT_FILES}:
                return False
            if not (root / APP).is_file() or (root / APP).is_symlink():
                return False
            return generated is None or project_fingerprint() == generated

        def project_fingerprint():
            files = [root / name for name in PROJECT_FILES]
            if any(not path.is_file() or path != path.resolve() for path in files):
                raise ValueError("Generated project không đủ đúng ba file hoặc chứa symlink")
            return [hashlib.sha256(path.read_bytes()).hexdigest() for path in files]

        if not capture_scope(evidence):
            return block("Clone có thay đổi ngoài file app được phép")
        sim_state = subprocess.check_output(["xcrun", "simctl", "list", "devices", "available", "-j"], timeout=30)
        devices = json.loads(sim_state)["devices"]
        if not any(d["udid"] == args.simulator for group in devices.values() for d in group):
            return block("UUID Simulator không khả dụng")
        if run(["xcodegen", "generate"], root, evidence / "generate.log", 60):
            return block("XcodeGen không hoàn tất, đọc generate.log")
        generated = project_fingerprint()
        record("preflight", "READY", "Đủ checkout và Simulator", revision=head,
               simulator=args.simulator, budget=args.budget, maker=args.maker)

        for attempt in range(args.budget + 1):
            step = evidence / f"verify-{attempt}"
            step.mkdir()
            if not capture_scope(step, generated):
                return block("Có thay đổi ngoài phạm vi trước verify")
            digest = hashlib.sha256((root / APP).read_bytes()).hexdigest()
            bundle = step / "NotesLab.xcresult"
            code = run(["xcodebuild", "-project", "NotesLab.xcodeproj", "-scheme", "NotesLab",
                        "-destination", f"platform=iOS Simulator,id={args.simulator}",
                        "-destination-timeout", "20", "-parallel-testing-enabled", "NO",
                        "-derivedDataPath", str(evidence / "DerivedData"),
                        "-resultBundlePath", str(bundle), f"-only-testing:{CASE}", "test"],
                       root, step / "xcodebuild.log", 240)
            if code == 124 or not bundle.is_dir():
                return block(f"xcodebuild exit {code}, đọc {step.name}/xcodebuild.log")
            result = step / "tests.json"
            if run(["xcrun", "xcresulttool", "get", "test-results", "tests", "--path", str(bundle)],
                   root, result, 30):
                return block(f"Không đọc được {step.name}/tests.json")
            if not capture_scope(step, generated):
                return block("Phạm vi hoặc generated project lệch sau verify")
            verdict, detail = verify_result(result, code)
            record("verify", verdict, detail, attempt=attempt, xcodebuild_exit=code, app_sha256=digest)
            if verdict == "PASS":
                record("controller", "ACCEPT", CASE)
                return 0
            if verdict == "BLOCKED":
                return block(detail)
            if attempt == args.budget:
                record("controller", "STOP_BUDGET", detail)
                return 1

            prompt = (
                f"Thực thi không tương tác. Chỉ sửa {APP} trong checkout hiện tại. "
                f"XCUITest {CASE} vừa báo: {detail}. "
                "Sửa route của nút Mở nguồn để hiển thị đúng ghi chú của kết quả tìm kiếm. "
                "Giữ nguyên fixture, test, project và tất cả file khác. "
                "Chỉ sửa mã, bộ điều phối sẽ chạy test. Không hỏi lại, không commit, "
                "không đọc checkout khác hoặc tạo agent phụ."
            )
            maker_log = evidence / f"maker-{attempt + 1}.log"
            code = run(maker_command(args.maker, root, prompt), root, maker_log, 240)
            record("maker", "DONE" if code == 0 else "BLOCKED", maker_log.name,
                   maker=args.maker, exit=code)
            if code:
                return block("Maker không hoàn tất")
            if not capture_scope(evidence, generated):
                return block("Maker đổi file ngoài phạm vi")
        return block("Không tìm được kết quả")
    except KeyboardInterrupt:
        return block("Đã ngắt và dừng process group đang chạy")
    except (OSError, subprocess.SubprocessError, ValueError) as error:
        return block(error)


if __name__ == "__main__":
    raise SystemExit(main())
