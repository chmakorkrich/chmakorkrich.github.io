"""Makes the Angkor Wat layer behind the avatar and the Bayon face in the footer.

  uv run --no-project --with numpy --with opencv-python-headless python scripts/khmer-photos.py ANGKOR.jpg BAYON.jpg

Sources, both CC0 on Wikimedia Commons (full size):
  ANGKOR  "Façade Ouest de la Grande Pagode MET DP151650.jpg", Émile Gsell, 1866, The Met
  BAYON   "Angkor Thom Bayon (9725019051).jpg" (1920 px wide)
"""
import sys
from pathlib import Path
import cv2
import numpy as np

out = Path(__file__).resolve().parent.parent / "src/assets/khmer"

# --- Angkor Wat: red = shape, green = light and shade ---
im = cv2.imread(sys.argv[1])[534:1272, 787:1982]
H, W = im.shape[:2]
# the sky is smooth and bright, and can be reached from the top
mask = np.zeros((H + 2, W + 2), np.uint8)
soft = cv2.bilateralFilter(im, 9, 30, 9)
for x in range(0, W, 40):
    if mask[1, x + 1] == 0:
        cv2.floodFill(soft, mask, (x, 2), 0, (3, 3, 3), (3, 3, 3), 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
fig = cv2.morphologyEx((mask[1:-1, 1:-1] == 0).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
_, lab, st, _ = cv2.connectedComponentsWithStats(fig, connectivity=8)
fig = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(1 - fig, connectivity=4)
for i in range(1, n):
    if st[i, 4] < 4000 and st[i, 1] > 5:
        fig[lab == i] = 1
tone = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
# paint out the flagpole in front of the left tower
pole = np.zeros((H, W), np.uint8)
cv2.line(pole, (183, 250), (205, H), 1, 11)
tone = cv2.inpaint(tone, pole, 5, cv2.INPAINT_TELEA)
# a palm hides the foot of the right tower: the temple is symmetrical, so borrow the left one
def mirror(a):
    return cv2.warpAffine(a[:, ::-1], np.float32([[1, 0, 1210 - W], [0, 1, 14]]), (W, H), borderMode=cv2.BORDER_REPLICATE)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
use = np.clip((yy - 378) / 16, 0, 1) * np.clip((xx - 770) / 40, 0, 1)
tone = tone * (1 - use) + mirror(tone) * use
shape = fig * (1 - use) + mirror(fig) * use
tone = cv2.createCLAHE(2.4, (6, 6)).apply(tone.astype(np.uint8)).astype(np.float32)
lo, hi = np.percentile(tone[fig == 1], (4, 95))
tone = np.clip((tone - lo) / (hi - lo), 0, 1)
# cloud covers its feet and sides
shape = cv2.GaussianBlur(shape.astype(np.float32), (0, 0), 0.8)
shape *= 1 - np.clip((yy - 430) / 150, 0, 1) ** 0.8
side = np.clip((np.minimum(xx, W - 1 - xx) - 70) / 60, 0, 1)
shape *= np.where(yy > 385, side, 1)
shape[:, :60] = 0
SCALE, CX, TOP = 0.45, 1036, 628
layer = np.zeros((1280, 1280, 3), np.float32)
M = np.float32([[SCALE, 0, CX - 596 * SCALE], [0, SCALE, TOP - 30 * SCALE]])
put = lambda a: cv2.warpAffine(cv2.GaussianBlur(a.astype(np.float32), (0, 0), 0.8), M, (1280, 1280), flags=cv2.INTER_AREA)
layer[..., 2], layer[..., 1] = put(shape) * 255, put(tone) * 255
cv2.imwrite(str(out / "temple.webp"), layer.astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])

# --- Bayon face as ink dots, stored as transparency. The dots thin out towards the text on the left ---
g = cv2.cvtColor(cv2.imread(sys.argv[2]), cv2.COLOR_BGR2GRAY)[60:1240]
h, w = g.shape
g = cv2.createCLAHE(1.3, (3, 3)).apply(cv2.bilateralFilter(g, 15, 40, 15)).astype(np.float32)
lo, hi = np.percentile(g, (4, 72))
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
ramp = np.clip(xx / (w * 0.34), 0, 1) ** 1.4
dark = cv2.GaussianBlur(np.clip((hi - g) / (hi - lo), 0, 1) * ramp, (0, 0), 2.6)
CELL, a = 12.0, np.pi / 4
u, v = xx * np.cos(a) + yy * np.sin(a), -xx * np.sin(a) + yy * np.cos(a)
u0, v0 = np.round(u / CELL) * CELL, np.round(v / CELL) * CELL
cx, cy = u0 * np.cos(a) - v0 * np.sin(a), u0 * np.sin(a) + v0 * np.cos(a)
d = cv2.remap(dark.astype(np.float32), cx.astype(np.float32), cy.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
ink = np.clip(CELL * 0.74 * np.power(np.clip(d - 0.05, 0, 1), 0.8) - np.hypot(xx - cx, yy - cy) + 0.5, 0, 1)
ink = cv2.resize(ink, (1500, round(1500 * h / w)), interpolation=cv2.INTER_AREA)
alpha = (np.round(ink * 5) * 51).astype(np.uint8)
z = np.zeros_like(alpha)
cv2.imwrite(str(out / "bayon.webp"), np.dstack([z, z, z, alpha]), [cv2.IMWRITE_WEBP_QUALITY, 101])
