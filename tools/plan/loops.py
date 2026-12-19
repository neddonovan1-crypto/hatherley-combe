"""Draws the two small loops on the plan, the Hall's chimney smoke and the rooks over the park, as sheets of inked frames.

They were films (tools/plan/loops/<name>.mp4, grey on white) laid on the sheet in multiply. A browser that drops the
blend for a frame, or shows the film before its first picture is ready, paints the whole white box over the Hall.
Here each frame becomes black ink with the film's darkness as its strength, which on paper is the same as multiply
and has no white in it to show. Every other frame is kept (12 a second), set out in a square of COLS by COLS,
and src/plan.css steps through them.

  python3 tools/plan/loops.py        (wants ffmpeg; writes art/plan/<name>-loop.webp)
"""
import os, subprocess
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..'); OUT = os.path.join(HERE, '..', '..', 'art', 'plan')
COLS = 9                                   # 81 frames; plan.css has the same number
# name: the size of one frame. Both are multiples of 20, so the press's smaller sizes (.6 and .75) cut no frame across a pixel.
LOOPS = {'smoke': (160, 120), 'rooks': (180, 120)}

def main():
    for name, (w, h) in LOOPS.items():
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'loops', name + '.mp4'), '-vf', 'select=not(mod(n\\,2)),scale=%d:%d:flags=lanczos' % (w, h),
                              '-vsync', '0', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
        f = np.frombuffer(raw, 'uint8').reshape(-1, h, w)[:COLS * COLS]
        assert len(f) == COLS * COLS, (name, len(f))
        ink = 255 - f.astype(int); ink[ink < 5] = 0          # the film's white is not quite white everywhere: let the paper alone
        sheet = np.zeros((COLS * h, COLS * w, 4), 'uint8')
        for i, a in enumerate(ink): sheet[i // COLS * h:(i // COLS + 1) * h, i % COLS * w:(i % COLS + 1) * w, 3] = a
        p = os.path.join(OUT, name + '-loop.webp'); Image.fromarray(sheet, 'RGBA').save(p, quality=80, alpha_quality=80, method=6)
        print(name, sheet.shape[1], 'x', sheet.shape[0], os.path.getsize(p), 'bytes, darkest', int(ink.max()))

if __name__ == '__main__': main()
