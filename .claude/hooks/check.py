#!/usr/bin/env python3
"""Deterministic hooks: `format` formats the file just edited; `stop` runs the fast check when files changed.

`stop` speaks only when the check fails (exit 2 hands the output back to the agent), and only once per turn.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

root = Path(os.environ.get("CLAUDE_PROJECT_DIR", "."))
try:
    event = json.load(sys.stdin)
except ValueError:
    event = {}

if sys.argv[1:] == ["format"]:
    path = Path(event.get("tool_input", {}).get("file_path", ""))
    biome = root / "node_modules/.bin/biome"
    if path.is_file() and path.suffix == ".rs":
        subprocess.run(["rustfmt", "--edition", "2021", str(path)], capture_output=True)
    elif path.is_file() and path.suffix in {".ts", ".tsx", ".js", ".json", ".css"} and biome.exists():
        subprocess.run([str(biome), "format", "--write", str(path)], cwd=root, capture_output=True)
elif not event.get("stop_hook_active"):
    changed = subprocess.run(["git", "status", "--porcelain"], cwd=root, capture_output=True, text=True).stdout.strip()
    if changed and (root / "scripts/check.sh").is_file():
        result = subprocess.run(["scripts/check.sh", "--fast"], cwd=root, capture_output=True, text=True)
        if result.returncode:
            print(result.stdout[-4000:] + result.stderr[-1000:], file=sys.stderr)
            sys.exit(2)
