"""Splits src/assets/avatar.jpg into the two layers the home page animates.

Run after changing the avatar (needs https://docs.astral.sh/uv):
  uv run --no-project --with numpy --with opencv-python-headless python scripts/cut-avatar.py

It relies on this picture's look: an inked figure on a blue and white sky.
"""
from pathlib import Path
import cv2
import numpy as np

root = Path(__file__).resolve().parent.parent / "src/assets"
im = cv2.imread(str(root / "avatar.jpg"))
H, W = im.shape[:2]
b, g, r = [c.astype(int) for c in cv2.split(im)]

# Sky is never dark and never warmer than it is blue. Everything the border can reach is sky.
sky = ((np.minimum(b, g) > 118) & (b >= r - 6)).astype(np.uint8)
_, lab = cv2.connectedComponents(sky, connectivity=4)
edge = np.unique(np.r_[lab[0], lab[:, 0], lab[:, -1], lab[-1, 900:]])
fig = (~np.isin(lab, edge[edge > 0])).astype(np.uint8)
_, lab2, st, _ = cv2.connectedComponentsWithStats(fig, connectivity=8)
fig = (lab2 == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
# Sky trapped inside the sword guard and beside the sheath
for x, y in ((900, 900), (554, 1262)):
    if lab[y, x]:
        fig[lab == lab[y, x]] = 0

# Soft edge, then the figure with its own colours stretched outwards so no sky fringe shows
alpha = cv2.GaussianBlur(cv2.erode(fig * 255, np.ones((2, 2), np.uint8)), (0, 0), 0.8)
core = cv2.erode(fig, np.ones((3, 3), np.uint8))
near = cv2.dilate(fig, np.ones((9, 9), np.uint8)) & (1 - core)
solid = cv2.inpaint(im, near, 3, cv2.INPAINT_TELEA)
solid[core == 1] = im[core == 1]
cv2.imwrite(str(root / "hero/figure.webp"), np.dstack([solid, alpha]), [cv2.IMWRITE_WEBP_QUALITY, 86])

# Sky: paint the hole smoothly from its surroundings, small brush at the rim and wider further in.
# Only a thin band beside the figure is ever seen.
hole = cv2.dilate(fig, np.ones((13, 13), np.uint8))
know = (1 - hole).astype(np.float32)
f = im.astype(np.float32)
fill, done = np.zeros_like(f), np.zeros((H, W), np.float32)
for s in (10, 20, 40, 80, 160, 320):
    k = cv2.GaussianBlur(know, (0, 0), s)
    v = cv2.GaussianBlur(f * know[..., None], (0, 0), s) / np.maximum(k, 1e-6)[..., None]
    w = (1 - done) * (1 if s == 320 else np.clip(k / 0.3, 0, 1))
    fill += v * w[..., None]
    done += w
fill = cv2.GaussianBlur(fill, (0, 0), 6)
m = cv2.GaussianBlur(cv2.dilate(hole, np.ones((13, 13), np.uint8)).astype(np.float32), (0, 0), 4)[..., None]
plate = np.where(hole[..., None] == 1, fill, f * (1 - m) + fill * m)
plate = np.clip(plate, 0, 255).astype(np.uint8)
cv2.imwrite(str(root / "hero/sky.webp"), cv2.resize(plate, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 82])
