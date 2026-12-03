"""Rebuild PASTE-THIS-PROMPT.md and dist/history-video-studio.zip. Run from the skill root: python tools/pack.py"""
import os, subprocess, zipfile
subprocess.run(["node", "tools/build-paste.mjs"], check=True)
os.makedirs("dist", exist_ok=True)
out = "dist/history-video-studio.zip"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for p in ["SKILL.md", "LICENSE", "README.md"]:
        z.write(p, "history-video-studio/" + p)
    for d in ["references", "templates"]:
        for f in sorted(os.listdir(d)):
            z.write(os.path.join(d, f), f"history-video-studio/{d}/{f}")
    for f in ["render.mjs", "package.json"]:
        z.write("tools/" + f, "history-video-studio/tools/" + f)
print(out, os.path.getsize(out), "bytes")
