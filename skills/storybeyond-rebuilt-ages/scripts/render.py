"""Render the page frame by frame.

python3 tools/render.py stills t1 t2 ...     Writes build/stills/tNN.N.jpg
python3 tools/render.py video [start end]    Pipes frames to ffmpeg, writes build/video.mp4
python3 tools/render.py sheet                Writes build/sheet.jpg, one frame every 3 s
SIZE=1080x1920 sets the viewport for vertical shorts (default 1920x1080).
"""
import base64
import functools
import http.server
import os
import subprocess
import sys
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build"


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1]


def open_page(p, port):
    b = p.chromium.launch(headless=True, executable_path=os.environ.get("CHROME", "/opt/pw-browsers/chromium"),
                          args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--force-device-scale-factor=1"])
    # SIZE=1080x1920 renders a vertical short; the page must size its canvas to match.
    w, h = (int(v) for v in os.environ.get("SIZE", "1920x1080").split("x"))
    pg = b.new_page(viewport={"width": w, "height": h})
    pg.on("pageerror", lambda e: print("PAGEERROR", e, flush=True))
    pg.on("console", lambda m: print("CONSOLE", m.text, flush=True) if m.type in ("error", "log") else None)
    pg.goto(f"http://127.0.0.1:{port}/{os.environ.get('PAGE', 'src/index.html')}")
    pg.wait_for_function("window.READY===true", timeout=180000)
    return b, pg


def parallel(start, end, n, fps, out):
    """Render [start,end) in 900-frame chunks, n pages at a time; finished chunks are kept (a restart resumes), then joined losslessly."""
    f0, f1 = round(start * fps), round(end * fps); CH = int(os.environ.get("CHUNK", "900"))
    tag = Path(out).stem; parts = []; todo = []
    for a in range(f0, f1, CH):
        b = min(f1, a + CH); part = BUILD / f"_{tag}_{a:06d}.mp4"; parts.append(part)
        if not (part.exists() and part.stat().st_size > 1000): todo.append((a, b, part))
    s = time.time(); running = []
    while todo or running:
        while todo and len(running) < n:
            a, b, part = todo.pop(0); tmp = part.with_suffix(".tmp.mp4")
            env = {**os.environ, "OUT": tmp.name}
            running.append((subprocess.Popen([sys.executable, __file__, "video", f"{a/fps:.6f}", f"{b/fps:.6f}"], env=env, stdout=subprocess.DEVNULL), tmp, part))
        time.sleep(2)
        for r in running[:]:
            if r[0].poll() is not None:
                running.remove(r)
                if r[0].returncode == 0: r[1].rename(r[2]); print(f"chunk done {r[2].name} ({len(parts)-len(todo)-len(running)}/{len(parts)})", flush=True)
                else: sys.exit(f"chunk failed {r[2].name}")
    miss = [p.name for p in parts if not (p.exists() and p.stat().st_size > 1000)]
    if miss: sys.exit(f"missing chunks, not joined (re-run to render them): {miss}")
    lst = BUILD / f"_{tag}_parts.txt"; lst.write_text("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(BUILD / out)], check=True)
    for p in parts: p.unlink()
    el = time.time() - s; print(f"parallel x{n}: {f1-f0} frames in {el:.0f}s = {(f1-f0)/max(el,1):.2f} fps", BUILD / out, flush=True)


def main():
    mode = sys.argv[1]
    if mode == "pvideo":  # WORKERS pages in parallel (one CPU core each with SwiftShader); same pixels as "video"
        n = int(os.environ.get("WORKERS", "4")); fps = int(os.environ.get("FPS", "30"))
        parallel(float(sys.argv[2]), float(sys.argv[3]), n, fps, os.environ.get("OUT", "video.mp4")); return
    port = serve()
    with sync_playwright() as p:
        b, pg = open_page(p, port)
        tl = pg.evaluate("window.TIMELINE")
        print("gears", pg.evaluate("window.GEAR_COUNT"), "duration", tl["duration"], flush=True)
        if mode in ("stills", "sheet"):
            d = BUILD / os.environ.get("STILLS", "stills")
            d.mkdir(parents=True, exist_ok=True)
            ts = [float(a) for a in sys.argv[2:]] if mode == "stills" else [x * 3 + 1.5 for x in range(int(tl["duration"] // 3))]
            for t in ts:
                s = time.time()
                data = pg.evaluate("t=>window.renderAt(t)", t)
                (d / f"t{t:05.1f}.jpg").write_bytes(base64.b64decode(data))
                print(f"t={t} {time.time()-s:.2f}s", flush=True)
            if mode == "sheet":
                files = [str(d / f"t{t:05.1f}.jpg") for t in ts]
                inputs = sum((["-i", f] for f in files), [])
                n = len(files)
                subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex",
                                "".join(f"[{i}:v]scale=640:-1[v{i}];" for i in range(n)) +
                                "".join(f"[v{i}]" for i in range(n)) + f"xstack=inputs={n}:grid=4x{(n+3)//4}:fill=black",
                                "-q:v", "3", str(BUILD / "sheet.jpg")], check=True)
        else:
            start = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
            end = float(sys.argv[3]) if len(sys.argv) > 3 else tl["duration"]
            fps = tl["fps"]
            out = BUILD / os.environ.get("OUT", "video.mp4" if len(sys.argv) <= 2 else f"clip_{start:g}_{end:g}.mp4")
            ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(fps), "-i", "-",
                                   "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-tag:v", "avc1", str(out)], stdin=subprocess.PIPE)
            n0, n1 = round(start * fps), round(end * fps)
            s = time.time()
            for i in range(n0, n1):
                data = pg.evaluate("t=>window.renderAt(t)", i / fps)
                ff.stdin.write(base64.b64decode(data))
                if (i - n0) % 90 == 0:
                    el = time.time() - s
                    print(f"frame {i-n0}/{n1-n0} t={i/fps:.1f}s {(i-n0+1)/max(el,.001):.2f} fps", flush=True)
            ff.stdin.close()
            ff.wait()
            el = time.time() - s
            print(f"done {n1-n0} frames in {el:.0f}s = {(n1-n0)/el:.2f} fps", out, flush=True)
        b.close()


if __name__ == "__main__":
    main()
