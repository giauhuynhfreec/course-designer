#!/usr/bin/env bash
# Mở khoá học qua http://localhost để tiến độ dùng chung giữa các trang, trên mọi trình duyệt.
# Dùng: bash serve.sh [port]   (Ctrl+C để tắt). Lần nào cũng dùng cùng một port, vì tiến độ lưu theo địa chỉ trang.
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${1:-8766}"  # khoá AgentsRoom dùng 8765; khoá này dùng 8766 để chạy song song
URL="http://localhost:$PORT/index.html"
echo "Khoá học: $URL  (Ctrl+C để tắt)"
( sleep 1; open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null || true ) &
# http.server trả .md là "text/markdown" không kèm charset nên trình duyệt đọc tiếng Việt sai bảng mã; thêm charset=utf-8 cho mọi file text/*.
# POST /__save-screenshot?path=/assets/screenshots/<file> nhận ảnh từ nút 📋 Paste trong bài và ghi đúng file của ô đó.
exec python3 - "$PORT" "$DIR" <<'PY'
import functools, http.server, json, os, sys, urllib.parse
port, root = int(sys.argv[1]), sys.argv[2]
root = os.path.realpath(root)
SHOTS = os.path.join("assets", "screenshots")
class Handler(http.server.SimpleHTTPRequestHandler):
    def guess_type(self, path):
        t = super().guess_type(path)
        return f"{t}; charset=utf-8" if t.startswith("text/") and "charset" not in t else t
    def end_headers(self):
        # Không cho trình duyệt giữ bản cũ của JS/CSS/ảnh sau khi sửa hoặc Paste.
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()
    def reply(self, code, msg):
        body = json.dumps({"ok": code == 200, "message": msg}, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def do_POST(self):
        url = urllib.parse.urlparse(self.path)
        if url.path != "/__save-screenshot":
            return self.reply(404, "Không có endpoint này")
        rel = urllib.parse.parse_qs(url.query).get("path", [""])[0].lstrip("/")
        target = os.path.realpath(os.path.join(root, rel))
        folder = os.path.dirname(target)
        if not target.startswith(root + os.sep) or not (os.sep + folder[len(root) + 1:]).endswith(os.sep + SHOTS) or not os.path.isdir(folder) or os.path.splitext(target)[1].lower() not in (".png", ".jpg", ".jpeg", ".webp"):
            return self.reply(400, "Chỉ lưu được ảnh .png/.jpg/.webp trong assets/screenshots/")
        size = int(self.headers.get("Content-Length") or 0)
        if not 0 < size <= 25 * 1024 * 1024:
            return self.reply(400, "Ảnh rỗng hoặc lớn hơn 25 MB")
        with open(target, "wb") as f:
            f.write(self.rfile.read(size))
        self.reply(200, os.path.relpath(target, root))
try:
    http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=root)).serve_forever()
except KeyboardInterrupt:
    pass
PY
