"""Cuts the conservatory's ground out of the model farm.

The model farm's kitchen plot runs up to where the conservatory stands at the end of the Hall's new wing. With the
wing built, the farm is laid over the Hall (src/plan.js, piecesOn), since the winged Hall carries a breadth of plain
ground that would otherwise wipe the farm's nearer range; and where there is a conservatory the farm must leave it be.
This takes whatever the conservatory drawings changed in the winged Hall, in any season and on either front, and
removes that from the model farm, filing the result as modelfarm-cons-<season>.

  python3 tools/hall/farm.py        (reads and writes art/plan/f; wants src/planart.js for the boxes)
"""
import os, re
import numpy as np
from PIL import Image, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..'); F = os.path.join(ROOT, 'art', 'plan', 'f')
BOX = {m[0]: [float(x) for x in m[1].split(',')] for m in re.findall(r"'([\w-]+)':\[([\d., ]+)\]", open(os.path.join(ROOT, 'src', 'planart.js')).read())}
def piece(name, n): return Image.open(os.path.join(F, '%s-%d.webp' % (name, n))).convert('RGBA')

def main():
    hb, fb = BOX['hall-old-cons'], BOX['modelfarm']
    ch = None
    for front in ('old', 'front'):
        for n in range(4):
            a, b = piece('hall-%s-wing' % front, n), piece('hall-%s-cons' % front, n)
            d = np.abs(np.asarray(a.convert('RGB').filter(ImageFilter.GaussianBlur(3)), int) - np.asarray(b.convert('RGB').filter(ImageFilter.GaussianBlur(3)), int)).max(axis=2) > 30
            d &= np.asarray(b)[:, :, 3] > 128
            ch = d if ch is None else ch | d
    hw, hh = ch.shape[1], ch.shape[0]
    ch[:, :int(hw * .6)] = False                       # the conservatory is at the wing's end; nothing west of it counts
    m = Image.fromarray((ch * 255).astype('uint8')).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(13))
    for n in range(4):
        farm = piece('modelfarm', n); fw, fh = farm.size
        # the Hall's mask, carried into the farm's own box
        sx, sy = hw / hb[2], hh / hb[3]                # Hall pixels to a hundredth of the sheet
        box = ((fb[0] - hb[0]) * sx, (fb[1] - hb[1]) * sy, (fb[0] + fb[2] - hb[0]) * sx, (fb[1] + fb[3] - hb[1]) * sy)
        cut = m.transform((fw, fh), Image.EXTENT, box, Image.BILINEAR).filter(ImageFilter.GaussianBlur(2))
        a = np.asarray(farm).copy(); a[:, :, 3] = (a[:, :, 3].astype(float) * (1 - np.asarray(cut, float) / 255)).astype('uint8')
        Image.fromarray(a, 'RGBA').save(os.path.join(F, 'modelfarm-cons-%d.webp' % n), quality=90, method=6)
        print('modelfarm-cons-%d' % n, 'cut', int((np.asarray(cut) > 128).sum()), 'of', fw * fh)

if __name__ == '__main__': main()
