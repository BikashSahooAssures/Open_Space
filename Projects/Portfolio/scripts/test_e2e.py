"""Run browser tests against temporary services and an isolated SQLite database.

Run with backend/.venv's Python. Requires Node, npm dependencies and a browser.
Set PLAYWRIGHT_CHANNEL=msedge to use installed Microsoft Edge on Windows.
"""
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import tempfile
import time
from urllib.error import URLError
from urllib.request import urlopen
from processes import python_module_command, stop_owned_process

ROOT = Path(__file__).resolve().parents[1]


def wait_ready(url, process):
    for _ in range(100):
        if process.poll() is not None:
            raise RuntimeError(f"Service exited before becoming ready: {url}")
        try:
            with urlopen(url, timeout=1) as response:
                if response.status == 200:
                    return
        except (URLError, TimeoutError, ConnectionError):
            time.sleep(0.2)
    raise RuntimeError(f"Service did not become ready: {url}")


def main():
    # Fail before starting anything if another user's process owns a test port.
    for port in [8765, 8766]:
        with socket.socket() as connection:
            connection.bind(("127.0.0.1", port))
    node = shutil.which("node")
    if not node:
        raise RuntimeError("Install Node.js before running browser tests.")
    local = ROOT / ".local"
    local.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="e2e-", dir=local) as temporary:
        env = {**os.environ, "ENVIRONMENT": "test", "DATABASE_URL": f"sqlite:///{Path(temporary).as_posix()}/test.db",
               "API_PROXY_TARGET": "http://127.0.0.1:8766", "E2E_BASE_URL": "http://127.0.0.1:8765"}
        subprocess.run([sys.executable, "-m", "alembic", "upgrade", "head"], cwd=ROOT / "backend", env=env, check=True)
        processes = []
        try:
            with (local / "e2e-api.log").open("w") as api_log, (local / "e2e-web.log").open("w") as web_log:
                api = subprocess.Popen(python_module_command("uvicorn", "app.main:app", "--host", "127.0.0.1",
                                        "--port", "8766", "--no-access-log", "--no-proxy-headers"),
                                       cwd=ROOT / "backend", env=env, stdout=api_log, stderr=subprocess.STDOUT)
                processes.append(api)
                web = subprocess.Popen([node, "node_modules/vite/bin/vite.js", "--host", "127.0.0.1", "--port", "8765", "--strictPort"],
                                       cwd=ROOT / "frontend", env=env, stdout=web_log, stderr=subprocess.STDOUT)
                processes.append(web)
                wait_ready("http://127.0.0.1:8766/health/ready", api)
                wait_ready("http://127.0.0.1:8765", web)
                result = subprocess.run([sys.executable, "-m", "pytest", "e2e-tests", "-q", *sys.argv[1:]], cwd=ROOT, env=env)
                return result.returncode
        finally:
            for process in reversed(processes):
                stop_owned_process(process)


if __name__ == "__main__":
    raise SystemExit(main())
