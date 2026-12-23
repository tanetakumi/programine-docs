"""Capture the built Programine demo from a temporary loopback origin."""
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copyfile
from subprocess import check_call, check_output
from threading import Thread

root = Path(__file__).resolve().parents[1]
demo = root.parent / "programine/workers/programine-demo/dist"
output = root / "src/assets/demo/editor.png"


def orca(*args):
    command = os.environ.get("ORCA_CLI_COMMAND", "orca-ide")
    return json.loads(check_output([command, *args, "--json"], timeout=45))["result"]


if not (demo / "index.html").is_file():
    raise SystemExit("先に programine-demo で pnpm build を実行してください。")

with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=demo)) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    page = orca("tab", "create", "--url", url)["browserPageId"]
    try:
        orca("viewport", "--page", page, "--width", "1280", "--height", "800")
        orca("wait", "--page", page, "--selector", "[role=treeitem]")
        if orca("tab", "show", "--page", page)["tab"]["url"] != url:
            raise RuntimeError("撮影対象の URL が異なります")
        orca("wait", "--page", page, "--timeout", "900")  # 入場アニメーション
        shot = orca("screenshot", "--page", page)
        output.parent.mkdir(parents=True, exist_ok=True)
        copyfile(shot["path"], output)
        check_call(["node", str(root / "scripts/optimize-images.mjs"), str(output)], cwd=root)
    finally:
        orca("tab", "close", "--page", page)
        server.shutdown()
