"""Run Python without Windows venv shims so owned servers stop cleanly."""
import os
import site
import subprocess
import sys


def python_module_command(module, *arguments):
    if os.name != "nt":
        return [sys.executable, "-m", module, *arguments]
    # A Windows venv python.exe is a launcher for a second interpreter. Invoke
    # that interpreter directly with this venv's package directories instead.
    # This keeps Popen.pid attached to the server we need to stop.
    bootstrap = (
        f"import sys, runpy; sys.path[:0] = {site.getsitepackages()!r}; "
        f"sys.argv = {[module, *arguments]!r}; runpy.run_module({module!r}, run_name='__main__')"
    )
    return [sys._base_executable, "-c", bootstrap]


def stop_owned_process(process: subprocess.Popen):
    if process.poll() is not None:
        return
    process.terminate()
    try:
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait()
