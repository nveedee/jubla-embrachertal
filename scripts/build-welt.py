"""Zerlegt die Jubla-Welt-Grafik in Ebenen für die Animation im Footer.

Aufruf aus dem Projektordner:  python scripts/build-welt.py   (braucht Pillow und numpy)

Die Grafik besteht aus genau drei Blautönen. Regeln, damit nichts doppelt erscheint:
  * Jedes bewegte Teil wird nur dort abgeschnitten, wo sein Drehpunkt liegt
    (Füsse, Bootsrand, Stammfuss) – dort bewegt sich nichts.
  * Was hinter einem bewegten Teil liegt, wird ergänzt.
  * Die Säge selbst ist eine Vektorform in src/components/JublaWelt.jsx.

Reihenfolge im SVG: hinten -> bewegliche Teile -> vorne (nur der dunkelste Ton)
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 2400, 915          # hoch genug, damit das Kanu ganz zu sehen ist
PAD = 16                  # Zugabe rechts, damit beim Baum am Rand keine Lücke entsteht
HINTEN, MITTE, VORNE = (7, 89, 161), (12, 73, 147), (39, 53, 131)
COLORS = (HINTEN, MITTE, VORNE)
OUT = Path('public/welt')

src = Image.open('public/Jubla-Welt_Ebenen_ueberlappend1.png').convert('RGBA')
src = np.array(src.crop((0, 0, 3580, round(H * 3580 / W))).resize((W, H), Image.LANCZOS)).copy()
src[src[..., 3] < 24] = 0   # fast unsichtbarer Schleier vom Verkleinern (sonst Krümel)
rgb, alpha = src[..., :3].astype(int), src[..., 3]
shade = np.argmin([((rgb - c) ** 2).sum(-1) for c in COLORS], axis=0)
yy, xx = np.mgrid[0:H, 0:W]


def smooth(points):
    """Deckkraft 0–255 eines Vielecks mit weicher Kante."""
    big = Image.new('L', (W * 4, H * 4), 0)
    ImageDraw.Draw(big).polygon([(x * 4, y * 4) for x, y in points], fill=255)
    return np.array(big.resize((W, H), Image.BOX))


def poly(points):
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).polygon(points, fill=255)
    return np.array(m) > 0


def box(x0, y0, x1, y1):
    return (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)


def disk(x, y, r):
    return (xx - x) ** 2 + (yy - y) ** 2 <= r * r


def grow(mask, px):
    return np.array(Image.fromarray(mask.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(2 * px + 1))) > 0


def is_shade(color):
    return (shade == COLORS.index(color)) & (alpha > 0)


def solid(color):
    """Zusammenhängende Flächen dieses Tons (1–2 px breite Mischfarben-Ränder fallen weg)."""
    core = Image.fromarray((is_shade(color) & (alpha > 200)).astype(np.uint8) * 255)
    return np.array(core.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))) > 0


SOLID = {c: solid(c) for c in COLORS}
KANTE = grow(SOLID[VORNE], 1) & (alpha > 0) & (shade != 0)   # Randpixel von Zaun und Boot


def select(color, area):
    """Pixel dieses Blautons in der Fläche – samt Randpixeln, die zu keiner anderen Fläche gehören."""
    core = is_shade(color) & area
    others = np.logical_or.reduce([SOLID[c] for c in COLORS if c != color])
    return core | (grow(core, 3) & area & (alpha > 0) & ~others)


def under_front(mask, color, gap=48):
    """Verdeckte Stücke ergänzen: liegt oben und unten das Teil, geht es hinter Zaun/Boot weiter."""
    front = is_shade(color)
    above, below = np.zeros((H, W), int) + 999, np.zeros((H, W), int) + 999
    for y in range(1, H):
        above[y] = np.where(mask[y - 1], 1, np.where(front[y - 1], above[y - 1] + 1, 999))
    for y in range(H - 2, -1, -1):
        below[y] = np.where(mask[y + 1], 1, np.where(front[y + 1], below[y + 1] + 1, 999))
    return front & (above + below <= gap)


parts = {}                               # name -> Bild der beweglichen Ebene
gone = np.zeros((H, W), bool)            # Pixel, die aus dem stehenden Bild verschwinden


def layer_from(mask, color, fill=None):
    img = np.zeros_like(src)
    img[mask] = src[mask]
    if fill is not None:
        img[fill] = (*color, 255)
    return img


# --- Wanderer: ganze Figur, Drehpunkt bei den Füssen; Kopf nickt um den Hals ------
FUSS = 815


def wanderer(name, body, head, neck, extra=()):
    global gone
    x, y, r = neck
    figure = select(MITTE, poly(body))
    head_area = poly(head)        # Unterkante folgt Kinn und Haaren
    top = select(MITTE, head_area)
    pivot = select(MITTE, np.logical_or.reduce([disk(*d) for d in ((x, y, r), *extra)]))   # Überlappung
    rest = figure & ~top
    fill = under_front(figure, VORNE) & poly(body)
    parts[f'{name}-koerper'] = layer_from(rest | pivot, MITTE, fill)
    parts[f'{name}-kopf'] = layer_from(top | pivot, MITTE)
    gone |= figure & (yy < FUSS - 8) & ~KANTE


wanderer('mann', body=[(145, 392), (352, 392), (352, 505), (392, 505), (392, FUSS + 12), (145, FUSS + 12)],
         head=[(261, 390), (348, 390), (348, 468), (297, 468), (290, 462), (278, 461), (272, 451), (261, 451)], neck=(283, 459, 14), extra=[(268, 455, 8)])
wanderer('bub', body=[(422, 484), (552, 484), (552, FUSS + 12), (422, FUSS + 12)],
         head=[(466, 484), (552, 484), (552, 551), (510, 551), (501, 546), (488, 541), (466, 538)], neck=(501, 545, 12))
wanderer('maedchen', body=[(560, 508), (690, 508), (690, 590), (815, 760), (815, FUSS + 30), (560, FUSS + 30)],
         head=[(562, 508), (648, 508), (648, 574), (614, 574), (600, 584), (562, 592)], neck=(605, 574, 12), extra=[(580, 585, 14)])

# --- Paddler: Oberkörper und Paddel, Drehpunkt auf dem Bootsrand ------------------
BORD = 800
for name, area in [
    ('ruderer-1', [(985, 555), (1163, 555), (1163, 680), (1146, 696), (1136, 740), (1128, 790), (1128, 814), (1008, 814), (1008, 766), (996, 756), (985, 700)]),
    ('ruderer-2', [(1318, 540), (1500, 540), (1590, 700), (1622, 744), (1640, 770), (1520, 814), (1318, 814)]),
]:
    figure = (is_shade(VORNE) | KANTE) & poly(area)      # ohne Grashalme dahinter
    parts[name] = layer_from(figure, VORNE)
    gone |= figure & (yy < BORD - 6)
# der Bootsrumpf bleibt vollständig stehen
RUMPF_HECK = [(975, 745), (999, 761), (1012, 774), (1012, H), (975, H)]
RUMPF_BUG = [(1430, 798), (1500, 788), (1560, 774), (1600, 757), (1604, 750), (1617, 741), (1700, 741), (1700, H), (1430, H)]
gone &= ~(poly(RUMPF_HECK) | poly(RUMPF_BUG))

# --- Säge: Hand samt Griffende und Unterarm; das Blatt ist eine Vektorform --------
arm_area = poly([(2112, 580), (2178, 580), (2204, 570), (2204, 628), (2140, 628), (2136, 624), (2112, 624)])
arm = select(MITTE, arm_area)
parts['saege'] = layer_from(arm, MITTE)
gone |= arm & (xx < 2188)
# altes Sägeblatt restlos entfernen
blade = poly([(1868, 642), (2015, 634), (2015, 628), (2108, 622), (2124, 620), (2124, 583), (2142, 583), (2142, 650),
              (2108, 664), (2095, 668), (2022, 671), (2016, 665), (1958, 672), (1868, 669)])
gone |= blade & (alpha > 0) & (is_shade(MITTE) | ~SOLID[HINTEN])

# --- Fähnli -----------------------------------------------------------------------
for name, area in [('faehnli-1', box(54, 295, 106, 353)), ('faehnli-2', box(210, 278, 280, 336))]:
    flag = select(HINTEN, area)
    parts[name] = layer_from(flag, HINTEN)
    gone |= flag & (xx >= (58 if name == 'faehnli-1' else 214))

# --- Baum: Drehpunkt am Stammfuss -------------------------------------------------
STAMM = 726
person = poly([(2000, 460), (2084, 460), (2085, 530), (2096, 555), (2106, 600), (2116, 640), (2104, 760), (2000, 760)])
tree_area = box(2050, 0, W, STAMM + 10) & ~person
noise = box(2040, 575, 2216, 668) & ~SOLID[HINTEN]        # Mischpixel um Hand und Griff
tree = select(HINTEN, tree_area) & ~noise
hidden = is_shade(MITTE) & tree_area & grow(tree, 9) & ~box(2040, 570, 2205, 662)
parts['baum'] = layer_from(tree, HINTEN, hidden)
gone |= tree & (yy < STAMM - 4)
# Umriss der rechten Person samt Randpixeln: bleibt stehen, VOR dem Baum
saeger = grow(SOLID[MITTE], 3) & (alpha > 0) & ~SOLID[HINTEN] & box(2108, 470, 2300, STAMM + 40)
saeger &= ~(arm & (xx < 2188))
gone &= ~saeger
parts['baum'][saeger & ~grow(SOLID[HINTEN] & tree_area, 6)] = 0     # nur wo dahinter Himmel ist

# --- stehendes Bild ----------------------------------------------------------------
front = is_shade(VORNE) & ~gone
back = (alpha > 0) & ~front & ~gone
back_img = layer_from(back, HINTEN)


def paint(mask_alpha, color, where):
    """Fläche hinter einem bewegten Teil ergänzen, ohne Vorhandenes zu überschreiben."""
    hit = where & (mask_alpha > 0) & ~back
    back_img[hit, :3] = color
    back_img[hit, 3] = mask_alpha[hit]


# Zelt: rechte Kante aus den Zeilen messen, in denen sie frei vor dem Himmel liegt
rows, edge = [], []
for y in range(372, 640):
    xs = np.where((shade[y, 200:470] == 0) & (alpha[y, 200:470] >= 128))[0]
    if xs.size:
        x = 200 + xs.max()
        if alpha[y, x + 1:x + 5].max() < 250 and shade[y, x + 1] == 0:
            rows.append(y), edge.append(x + alpha[y, x + 1] / 255)
rows, edge = np.array(rows), np.array(edge)
keep = np.ones(len(rows), bool)
for limit in (3, 2, 1, 1):      # Ausreisser (Stock, Arm) verwerfen
    slope, offset = np.polyfit(rows[keep], edge[keep], 1)
    keep = np.abs(edge - (slope * rows + offset)) < limit
tent = smooth([(0, 392), (48, 372), (92, 380), (200, 367), (slope * 367 + offset + 1, 367),
               (slope * H + offset + 1, H), (0, H)])
removed = grow(gone, 2)
paint(tent, HINTEN, removed)
# hinter Beinen und Paddlern geht die Wiese weiter
meadow = np.zeros((H, W), np.uint8)
meadow[box(150, 778, 830, H)] = 255
paint(meadow, HINTEN, removed)
grass = np.zeros((H, W), np.uint8)
grass[box(985, 772, 1660, H) | box(985, 762, 1060, H) | box(1540, 762, 1660, H)] = 255
paint(grass, MITTE, removed | front)
# mittlere Person und Sägebock hinter dem Blatt
paint(smooth([(2015, 620), (2090, 620), (2090, 690), (2035, 690), (2032, 672), (2016.5, 660)]), HINTEN, blade)
paint(smooth([(2086, 616), (2107, 619), (2108, 640), (2090, 642)]), HINTEN, blade)
log = np.zeros((H, W), np.uint8)
log[box(1958, 652, 2019, 680) | box(2019, 652, 2022, 668)] = 255
paint(log, MITTE, blade)

front_img = layer_from(front, VORNE)
front_img[saeger] = src[saeger]
back_img[saeger & (alpha < 250)] = 0      # Kanten nicht doppelt zeichnen, sonst werden sie rau
# Ebenen 3 px überlappen lassen, sonst blitzt beim Verkleinern das Papier durch
inside = np.array(Image.fromarray(np.where(alpha >= 250, 255, 0).astype(np.uint8)).filter(ImageFilter.MinFilter(3))) > 0
for color in (HINTEN, MITTE):
    near = grow((back_img[..., 3] == 255) & is_shade(color), 3)
    under = front & inside & near & (back_img[..., 3] == 0)
    back_img[under] = (*color, 255)
front_img[H - 4:, :] = (*VORNE, 255)     # sauberer Übergang in den Footer

OUT.mkdir(exist_ok=True)
for old in OUT.glob('*.webp'):
    old.unlink()
Image.fromarray(back_img).save(OUT / 'hinten.webp', lossless=True)
Image.fromarray(front_img).save(OUT / 'vorne.webp', lossless=True)

boxes = {}
for name, img in parts.items():
    if name == 'baum':
        img = np.concatenate([img, np.repeat(img[:, -1:], PAD, axis=1)], axis=1)
    im = Image.fromarray(img)
    x0, y0, x1, y1 = im.getchannel('A').getbbox()
    im.crop((x0, y0, x1, y1)).save(OUT / f'{name}.webp', lossless=True)
    boxes[name] = {'x': x0, 'y': y0, 'width': x1 - x0, 'height': y1 - y0}
Path('src/data/welt.json').write_text(json.dumps(boxes, indent=2) + '\n', encoding='utf-8')
