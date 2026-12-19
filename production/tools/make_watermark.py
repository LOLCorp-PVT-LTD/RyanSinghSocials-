"""Draws the two watermark layers for finish.sh (Ryan, 19 Dec).
  wm-tile.png  : faint diagonal "ryansingh.co" repeated over the whole 1080x1920 frame
  wm-badge.png : solid, readable "ryansingh.co" badge (finish.sh moves it around)
Usage: python3 make_watermark.py OUT_DIR
"""
import sys, os
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
FONT = '/usr/share/fonts/opentype/inter/Inter-Black.otf'
if not os.path.exists(FONT):
    FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
W, H, TEXT = 1080, 1920, 'ryansingh.co'

# Tile: rotated rows of text across a canvas bigger than the frame, then crop.
f = ImageFont.truetype(FONT, 46)
big = Image.new('RGBA', (2600, 2600), (0, 0, 0, 0))
d = ImageDraw.Draw(big)
tw = d.textlength(TEXT, font=f)
for row, y in enumerate(range(0, 2600, 230)):
    off = (row % 2) * (tw + 140) / 2
    x = -off
    while x < 2600:
        # dark outline + light fill so it shows on both light and dark scenes
        d.text((x, y), TEXT, font=f, fill=(255, 255, 255, 24), stroke_width=2, stroke_fill=(0, 0, 0, 18))
        x += tw + 140
big = big.rotate(28, resample=Image.BICUBIC)
l, t = (2600 - W) // 2, (2600 - H) // 2
big.crop((l, t, l + W, t + H)).save(f'{out}/wm-tile.png')

# Badge: pill with the domain, ~0.8 opacity.
f2 = ImageFont.truetype(FONT, 38)
d0 = ImageDraw.Draw(Image.new('RGBA', (1, 1)))
bw = int(d0.textlength(TEXT, font=f2)) + 44
badge = Image.new('RGBA', (bw, 62), (0, 0, 0, 0))
db = ImageDraw.Draw(badge)
db.rounded_rectangle((0, 0, bw - 1, 61), radius=31, fill=(14, 16, 24, 170))
db.text((22, 8), TEXT, font=f2, fill=(255, 255, 255, 235))
badge.save(f'{out}/wm-badge.png')

assert Image.open(f'{out}/wm-tile.png').size == (W, H)
print('ok', bw)
