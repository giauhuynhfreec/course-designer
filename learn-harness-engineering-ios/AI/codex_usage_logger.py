#!/usr/bin/env python3
"""Ghi hạn mức Codex (cửa sổ 5 giờ và 7 ngày) mỗi 3 phút vào codex-usage.csv.

Nguồn: sự kiện token_count.rate_limits mới nhất trong ~/.codex/sessions/**/*.jsonl.
Chỉ ghi dòng mới khi số liệu đổi, hoặc 30 phút một lần để biết logger còn sống.
"""
import glob, json, os, time, datetime

ROOT = os.path.expanduser("~/.codex/sessions")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "codex-usage.csv")
VN = datetime.timezone(datetime.timedelta(hours=7))


def vn(ts):
    return datetime.datetime.fromtimestamp(ts, VN).strftime("%Y-%m-%d %H:%M")


def latest():
    files = sorted(glob.glob(os.path.join(ROOT, "**/*.jsonl"), recursive=True),
                   key=os.path.getmtime, reverse=True)[:8]
    best = None
    for path in files:
        try:
            with open(path, "rb") as f:
                f.seek(max(0, os.path.getsize(path) - 400_000))
                lines = f.read().decode("utf-8", "replace").splitlines()
        except OSError:
            continue
        for line in reversed(lines):
            if '"rate_limits"' not in line:
                continue
            try:
                d = json.loads(line)
            except ValueError:
                continue
            rl = (d.get("payload") or {}).get("rate_limits") or {}
            if not rl.get("primary"):
                continue
            if best is None or d.get("timestamp", "") > best[0]:
                best = (d.get("timestamp", ""), os.path.basename(path)[-42:-6], rl)
            break
    return best


if not os.path.exists(OUT):
    with open(OUT, "w") as f:
        f.write("gio_vn,su_kien_luc_utc,session,5h_used_pct,5h_reset_vn,7d_used_pct,7d_reset_vn\n")

last_key, last_write = None, 0
while True:
    b = latest()
    if b:
        ts, sid, rl = b
        p, s = rl["primary"], rl.get("secondary") or {}
        key = (p.get("used_percent"), s.get("used_percent"), p.get("resets_at"))
        now = time.time()
        if key != last_key or now - last_write > 1800:
            with open(OUT, "a") as f:
                f.write(",".join(str(x) for x in [
                    vn(now), ts[:19], sid, p.get("used_percent"),
                    vn(p["resets_at"]) if p.get("resets_at") else "",
                    s.get("used_percent"),
                    vn(s["resets_at"]) if s.get("resets_at") else ""]) + "\n")
            last_key, last_write = key, now
    time.sleep(180)
