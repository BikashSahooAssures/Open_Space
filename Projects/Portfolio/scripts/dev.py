"""Start both services using the portfolio's own virtual environment.

Run with any Python: python Projects/Portfolio/scripts/dev.py
Use --check to verify dependencies and migrations without starting servers.
"""
import argparse
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import time
from processes import python_module_command, stop_owned_process

ROOT = Path(__file__).resolve().parents[1]


def use_project_python():
    """An unrelated activated environment must not supply backend dependencies."""
    environment = ROOT / "backend" / ".venv"
    python = environment / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
    if not python.is_file():
        raise SystemExit(
            f"Portfolio environment not found: {python}\n"
            f"Follow the virtual-environment setup in {ROOT / 'README.md'}."
        )
    if Path(sys.prefix).resolve() != environment.resolve():
        print(f"Using portfolio Python: {python}", flush=True)
        try:
            result = subprocess.run([str(python), str(Path(__file__).resolve()), *sys.argv[1:]])
        except KeyboardInterrupt:
            raise SystemExit(130) from None
        raise SystemExit(result.returncode)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check setup without starting servers.")
    args = parser.parse_args()
    use_project_python()
    if not (ROOT / "frontend/node_modules/vite/bin/vite.js").exists():
        raise SystemExit("Run npm.cmd ci in frontend/ first.")
    node = shutil.which("node")
    if not node:
        raise SystemExit("Install Node.js first.")
    dependencies = subprocess.run(
        [sys.executable, "-c", "import alembic.config, uvicorn, app.main"],
        cwd=ROOT / "backend", capture_output=True, text=True,
    )
    if dependencies.returncode:
        raise SystemExit(
            "The portfolio backend dependencies or configuration need attention:\n"
            f"{dependencies.stderr}\nSee backend setup in {ROOT / 'README.md'}."
        )
    for port in ([] if args.check else [8000, 5173]):
        with socket.socket() as check:
            try:
                check.bind(("127.0.0.1", port))
            except OSError:
                raise SystemExit(f"Port {port} is in use. Stop the existing service first.") from None
    subprocess.run([sys.executable, "-m", "alembic", "upgrade", "head"], cwd=ROOT / "backend", check=True)
    if args.check:
        print("Portfolio Python, frontend dependencies, and database migrations are ready.")
        return
    processes = []
    try:
        processes.append(subprocess.Popen(python_module_command("uvicorn", "app.main:app", "--host", "127.0.0.1",
                                           "--port", "8000", "--no-access-log", "--no-proxy-headers"), cwd=ROOT / "backend"))
        processes.append(subprocess.Popen([node, "node_modules/vite/bin/vite.js", "--host", "127.0.0.1"], cwd=ROOT / "frontend"))
        print("\nPortfolio: http://127.0.0.1:5173\nAPI docs: http://127.0.0.1:8000/docs\nCtrl+C stops both services.\n", flush=True)
        while all(process.poll() is None for process in processes):
            time.sleep(0.5)
    except KeyboardInterrupt:
        pass
    finally:
        for process in reversed(processes):
            stop_owned_process(process)


if __name__ == "__main__":
    main()
