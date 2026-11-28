#!/usr/bin/env python3
"""Files a redrawn cut for the age ladder (see tools/ageing/BRIEF.md).
  age.py file <cut> <rung 0-5> <url>   fetch a redraw, match its greys to the old cut, save 900x600.
                                       rung 0 writes art/events/<cut>.jpg; 1-5 write <cut>@<rung>.jpg
  age.py base <cut> <rung>             make <cut>@<rung>.jpg the plain <cut>.jpg as well
  age.py sheet <out.jpg> <cut> ...     old cut and every new one side by side, a row to a cut
The old cut is always read from the commit before the ladder (9dab875, main on the evening of 28 Nov), so a second go is matched to the same greys."""
import sys, io, os, subprocess, urllib.request, shutil
import numpy as np
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DIR = os.environ.get('AGEDIR', 'events')  # AGEDIR=undertakings for the other folder
EV = os.path.join(ROOT, 'art', DIR)
def old(cut):
    b = subprocess.run(['git', '-C', ROOT, 'show', '9dab875:art/%s/%s.jpg' % (DIR, cut)], capture_output=True, check=True).stdout
    return Image.open(io.BytesIO(b)).convert('L')
def match(src, ref):
    s, r = np.asarray(src), np.asarray(ref)
    sh = np.bincount(s.ravel(), minlength=256).cumsum() / s.size
    rh = np.bincount(r.ravel(), minlength=256).cumsum() / r.size
    lut = np.interp(sh, rh, np.arange(256))
    return Image.fromarray(lut[s].astype('uint8'))
def name(cut, rung): return os.path.join(EV, cut + ('@%d' % rung if rung else '') + '.jpg')
def main():
    a = sys.argv[1:]
    if a[0] == 'file':
        cut, rung, url = a[1], int(a[2]), a[3]
        req = urllib.request.Request(url, headers={'User-Agent': 'curl/8'})
        im = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=120).read())).convert('L').resize((900, 600), Image.LANCZOS)
        match(im, old(cut).resize((900, 600))).save(name(cut, rung), quality=82)
        print('filed', name(cut, rung))
    elif a[0] == 'base':
        shutil.copyfile(name(a[1], int(a[2])), name(a[1], 0)); print('base', a[1], 'is rung', a[2])
    elif a[0] == 'sheet':
        rows = []
        for cut in a[2:]:
            ims = [('old', old(cut))]
            for r in range(0, 6):
                p = name(cut, r)
                if r == 0:
                    if os.path.exists(p) and not any(os.path.exists(name(cut, k)) for k in range(1, 6)): ims.append(('new', Image.open(p)))
                elif os.path.exists(p): ims.append(('@%d' % r, Image.open(p)))
            row = Image.new('L', (450 * 6, 322), 255); d = ImageDraw.Draw(row)
            for i, (lab, im) in enumerate(ims[:6]):
                row.paste(im.convert('L').resize((446, 297)), (i * 450, 0)); d.text((i * 450 + 4, 300), cut + ' ' + lab, fill=0)
            rows.append(row)
        s = Image.new('L', (2700, 322 * len(rows)), 255)
        for i, r in enumerate(rows): s.paste(r, (0, i * 322))
        s.save(a[1], quality=78); print('sheet', a[1])
main()
