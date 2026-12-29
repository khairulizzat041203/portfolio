"""Paints the hero landscape: original artwork, made only from noise and simple shapes.

Needs Python with numpy, scipy and pillow. Run from the project folder:
    python scripts/paint-landscape.py [output folder]
Every colour stays dark (night) or pale (day) enough for the text on top.
"""
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

OUT = sys.argv[1] if len(sys.argv) > 1 else "src/app/landscape"
SIZES = {"wide": (2400, 1200), "tall": (900, 1600)}

THEMES = {
    "night": dict(
        bg="#0e100f", sky=["#0b1216", "#10212a", "#1d3841"], cloud=("#28434b", 0.42),
        ranges=[("#1e3a45", "#274650"), ("#17303a", "#213e46"), ("#11262d", "#1b3639"), ("#0d1d21", "#17302f")],
        meadow=[("#132823", "#1b352a"), ("#10211b", "#192f22")], pine="#08110f", grass="#3a5a3c",
        flower=["#c03f62", "#8f9a8c"], light="#e9ead8", glow=0.16, stars=True,
    ),
    "day": dict(
        bg="#f2f4f1", sky=["#d5e4ea", "#e1ebec", "#eef2ec"], cloud=("#f8faf6", 0.8),
        ranges=[("#d3e0e3", "#e4ebea"), ("#cbdadd", "#dfe8e6"), ("#c9d8d6", "#dde6e0"), ("#c8d6cf", "#dbe5da")],
        meadow=[("#d0dcca", "#dfe7d5"), ("#d4dfca", "#e4ebda")], pine="#b3c5bb", grass="#c0cfae",
        flower=["#e08ba2", "#ffffff"], light="#fffdf0", glow=0.5, stars=False,
    ),
}


def rgb(value):
    return np.array([int(value[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def cloth(rng, h, w, cells_y, cells_x, octaves=4):
    """Soft 2D noise from 0 to 1."""
    total = np.zeros((h, w), np.float32)
    for o in range(octaves):
        cy, cx = int(cells_y * 2**o) + 2, int(cells_x * 2**o) + 2
        layer = zoom(rng.random((cy, cx), np.float32), (h / cy, w / cx), order=1 if o > 2 else 3, grid_mode=True, mode="nearest")
        total += layer[:h, :w] * 0.5**o
    low, high = np.percentile(total, [1, 99])
    return np.clip((total - low) / (high - low), 0, 1)


def ridge(rng, xs, cells, roughness=0.5, octaves=8):
    """A mountain outline: sharp peaks from folded noise, about 0 to 1."""
    line = np.zeros_like(xs)
    for o in range(octaves):
        n = int(cells * 2**o) + 3
        knots = rng.random(n)
        value = np.interp(xs * cells * 2**o, np.arange(n), knots)
        line += (1 - np.abs(2 * value - 1)) * roughness**o
    return line / sum(roughness**o for o in range(octaves))


def mix(image, colour, alpha):
    image += (colour - image) * alpha[..., None]


def pine(mask, rng, x, base, height):
    """One spruce: a narrow triangle with drooping, uneven branches."""
    h, w = mask.shape
    top = int(base - height)
    layers = max(5, int(height / 11))
    lean = rng.uniform(-0.02, 0.02)
    left_jag, right_jag = rng.uniform(0.6, 1.1, (2, layers + 1))
    for y in range(max(0, top), min(h, int(base))):
        t = (y - top) / height
        step = t * layers
        i, f = int(step), step % 1
        reach = height * 0.17 * t**0.85 * (0.42 + 0.58 * f)
        cx = x + lean * height * t
        a, b = cx - reach * left_jag[i] - 0.7, cx + reach * right_jag[i] + 0.7
        mask[y, max(0, int(a)):max(0, min(w, int(b) + 1))] = 1


def forest(rng, h, w, outline, count, size):
    """Small pines standing along an outline."""
    mask = np.zeros((h, w), np.float32)
    clumps = np.convolve(rng.random(w + 160), np.ones(161) / 161, "valid")
    chance = np.clip((clumps - np.percentile(clumps, 35)) * 25, 0.03, 1)
    for x in rng.choice(w, count, p=chance / chance.sum()):
        pine(mask, rng, x, outline[x] + size * 0.25, size * rng.uniform(0.45, 1.15))
    return gaussian_filter(mask, 0.6)


def paint(theme, shape):
    t = THEMES[theme]
    w, h = SIZES[shape]
    wide = shape == "wide"
    rng = np.random.default_rng(41)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u, v = xx / w, yy / h
    xs = np.linspace(0, 1, w)
    px = h / 1200  # sizes below are for a 1200px tall picture

    # Sky
    stops = [rgb(c) for c in t["sky"]]
    image = np.stack([np.interp(v, [0, 0.3, 0.62], [s[c] for s in stops]) for c in range(3)], -1).astype(np.float32)
    if t["stars"]:
        night = np.random.default_rng(5)  # its own dice, so night and day share the same mountains
        for _ in range(300 if wide else 190):
            x, y = night.integers(2, w - 2), int(night.random() ** 1.4 * h * 0.5)
            image[y:y + 2, x:x + 2] += night.uniform(0.06, 0.42) * (1 - y / (h * 0.5)) * (0.4 if y < h * 0.11 else 1)  # dimmer behind the menu
    mx, my, mr = (0.71 * w, 0.155 * h, 34) if wide else (0.79 * w, 0.115 * h, 44)
    distance = np.hypot(xx - mx, yy - my)
    mix(image, rgb(t["light"]), np.exp(-distance / (190 * px)) * t["glow"])
    if t["stars"]:  # A crescent
        disc = np.clip(mr - distance, 0, 1.5) / 1.5
        bite = np.clip(np.hypot(xx - mx + mr * 0.48, yy - my + mr * 0.2) - mr * 0.94, 0, 1.5) / 1.5
        mix(image, rgb(t["light"]), disc * bite * 0.93)
    else:
        mix(image, rgb(t["light"]), np.clip(mr - distance, 0, 3) / 3)

    # Long, torn paper clouds
    colour, strength = t["cloud"]
    puff = cloth(rng, h, w, 9, 4 if wide else 2, 6)
    band = np.exp(-((v - 0.27) / 0.13) ** 2)
    keep = 1 - 0.95 * np.exp(-(distance / (mr * 2.6)) ** 2)
    for cut, amount in ((0.60, 0.5), (0.70, 0.5)):
        mix(image, rgb(colour), np.clip((puff * (0.55 + 0.45 * band) - cut * 0.86) * 28, 0, 1) * band * strength * amount * keep)

    # Mountains: high on the left, opening to the right
    wash = cloth(rng, h, w, 7, 9 if wide else 4, 5)
    fine = cloth(rng, h, w, h // 9, w // 9, 2)
    cells = 5 if wide else 2.3
    slope = 0.60 * (1 - xs) ** 1.6 + 0.42 * xs**5
    levels = [(0.47, 0.20, 0.24), (0.56, 0.17, 0.25), (0.65, 0.12, 0.24), (0.725, 0.07, 0.19)]
    for i, ((level, rise, lift), (dark, pale)) in enumerate(zip(levels, t["ranges"])):
        line = ridge(rng, xs, cells * (1 + 0.3 * i), 0.47)
        outline = (level - (line - 0.5) * rise * 1.5 - (slope - 0.2) * lift) * h
        shade = np.clip((yy - outline) / (0.27 * h), 0, 1)
        shade = np.clip(shade + (wash - 0.5) * 0.45, 0, 1)
        body = rgb(dark) + (rgb(pale) - rgb(dark)) * shade[..., None]
        body = body * (1 + (fine - 0.5)[..., None] * 0.05)
        cover = np.clip(yy - outline + 0.5, 0, 1)
        if i:
            cover = np.maximum(cover, forest(rng, h, w, outline, int(w * (0.18 + 0.05 * i)), (13 + 11 * i) * px))
        image += (body - image) * cover[..., None]
        # Mist gathering in the valley
        mist = np.exp(-((yy - outline - 0.15 * h) / (0.055 * h)) ** 2) * wash * (0.30 if t["stars"] else 0.5)
        mix(image, rgb(t["ranges"][0][1]), mist)

    # Meadow
    for i, (dark, pale) in enumerate(t["meadow"]):
        roll = np.sin(xs * (4.2 if wide else 2.4) + 0.6 + i * 2.1) * 0.022
        outline = (0.785 + i * 0.075 + roll - 0.11 * (np.abs(xs - 0.52) * 2) ** 2.4) * h
        blades = gaussian_filter(rng.random((h, w)).astype(np.float32), (4.5 * px, 0.7))
        blades = np.clip((blades - blades.mean()) / blades.std() * 0.25 + 0.5, 0, 1)
        edge = np.clip((yy - outline + (rng.random(w) * 9 * px)) / 1.5, 0, 1)
        light = np.clip(0.75 - (yy - outline) / (0.16 * h), 0, 1) * (0.35 + 0.65 * wash)
        body = rgb(dark) + (rgb(pale) - rgb(dark)) * np.clip(light + (blades - 0.5) * 0.5, 0, 1)[..., None]
        mix(body, rgb(t["grass"]), np.clip(blades - 0.62, 0, 1) * light * 1.1)
        image += (body - image) * edge[..., None]
        flowers = np.zeros((2, h, w), np.float32)
        for _ in range(int(w * 0.16)):
            x = int(np.clip(rng.normal(rng.choice([0.13, 0.5, 0.88]), 0.10), 0.005, 0.99) * w)
            y = int(outline[x] + rng.random() ** 1.3 * 0.12 * h + 6)
            size = int(rng.integers(2, 4) * max(1, px))
            if y < h - 4:
                flowers[int(rng.random() > 0.6), y:y + size + 1, x:x + size] = rng.uniform(0.35, 0.95)
        for mask, colour in zip(flowers, t["flower"]):
            mix(image, rgb(colour), gaussian_filter(mask, 0.6))

    # Tall pines frame the two edges
    near = np.zeros((h, w), np.float32)
    sides = [(0.105, 0.17), (0.165, 0.115), (0.06, 0.235), (0.02, 0.2), (0.135, 0.09), (0.895, 0.2), (0.94, 0.26), (0.855, 0.12), (0.985, 0.21), (0.92, 0.13)]
    if not wide:
        sides = [(0.03, 0.17), (0.1, 0.11), (0.97, 0.19), (0.9, 0.12), (0.16, 0.07)]
    for x, tall in sides:
        tree = np.zeros((h, w), np.float32)
        base = (0.86 + rng.uniform(-0.01, 0.02)) * h
        pine(tree, rng, x * w, base, tall * h * 1.15)
        # The lowest branches disappear into the grass.
        near = np.maximum(near, tree * np.clip((base - yy) / (0.05 * h) - blades * 0.5, 0, 1))
    mix(image, rgb(t["pine"]), gaussian_filter(near, 0.7) * 0.94)

    # Paper grain, then a fade into the page
    image += (rng.random((h, w, 1), np.float32) - 0.5) * 0.014
    fade = np.clip((v - 0.80) / 0.19, 0, 1)
    fade = fade * fade * (3 - 2 * fade)
    mix(image, rgb(t["bg"]), fade)
    return Image.fromarray((np.clip(image, 0, 1) * 255).round().astype(np.uint8))


def save(job):
    theme, shape = job
    paint(theme, shape).save(f"{OUT}/{theme}-{shape}.webp", quality=76, method=6)


if __name__ == "__main__":
    with Pool(4) as pool:
        pool.map(save, [(theme, shape) for theme in THEMES for shape in SIZES])
