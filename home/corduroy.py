"""Generate the original copper corduroy surround. Requires NumPy and Pillow."""
from pathlib import Path

import numpy as np
from PIL import Image

rng = np.random.default_rng(1042)
y, x = np.mgrid[0:680, 0:1440]
# Slight bends across tightly spaced raised wales follow the broader fabric folds.
bend = 17 * np.sin(y / 240 + x / 440) + 8 * np.sin(y / 130 - x / 340)
across = x + bend + y * .115
rib = (.5 + .5 * np.cos(across * 2 * np.pi / 6.1)) ** .58
fold = np.sin(across / 87 + .7 * np.cos(y / 195))
light = .75 + .24 * fold + .12 * np.sin((x - y) / 285)
nap = rng.normal(0, .05, x.shape) + .025 * np.sin(y * 2.9 + np.sin(across))
shade = light * (.68 + .38 * rib) + nap
rgb = shade[:, :, None] * np.array([157, 102, 74]) + np.array([12, 8, 6])
out = Path(__file__).parent / "assets" / "copper-corduroy.webp"
Image.fromarray(rgb.clip(0, 255).astype("uint8")).save(out, quality=78, method=6)
