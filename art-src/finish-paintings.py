"""Deterministic local pigment and directional brush finishing of authored plates."""
from pathlib import Path
import math
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'art-src/paintings'


def finish(source, seed, actor=False):
    image = Image.open(source).convert('RGBA')
    pixels = np.array(image).astype(np.float32)
    h, w = pixels.shape[:2]
    rng = np.random.default_rng(seed)
    # Uneven pigment density is tied to the object, not a screen-wide texture tile.
    pigment = np.zeros((h, w), dtype=np.float32)
    for size, amount in [(19, .28), (67, .20), (191, .13)]:
        field = Image.fromarray(rng.integers(0, 255, (max(2,h//size), max(2,w//size)), dtype=np.uint8))
        field = field.resize((w,h), Image.Resampling.BICUBIC)
        pigment += (np.asarray(field).astype(np.float32)-128) * amount/60
    pixels[:,:,:3] += pigment[:,:,None] * np.array([1.05, .93, .69])
    pixels[:,:,:3] = np.clip(pixels[:,:,:3],0,255)
    base = Image.fromarray(pixels.astype('uint8'))
    # Each short brush stroke samples its own local material and stops at contours.
    # This retains exact object edges and affordances, while breaking synthetic fills.
    paint = Image.new('RGBA', (w,h))
    draw = ImageDraw.Draw(paint)
    count = 7000 if actor else 70000
    for i in range(count):
        x=int(rng.integers(2,w-2)); y=int(rng.integers(2,h-2))
        if pixels[y,x,3] < 245:
            continue
        length=float(rng.uniform(2, 8 if actor else 21))
        angle=float(rng.normal(-.12,.25))
        if not actor and y > h*.69:
            angle = math.atan2(y-h*.43, x-w*.5)
        elif actor:
            angle=float(rng.normal(1.2,.3))
        dx=math.cos(angle)*length; dy=math.sin(angle)*length
        ex=int(np.clip(x+dx,0,w-1)); ey=int(np.clip(y+dy,0,h-1))
        if np.linalg.norm(pixels[y,x,:3]-pixels[ey,ex,:3]) > 27 or pixels[ey,ex,3]<245:
            continue
        tint=float(rng.uniform(-32,35))
        color=tuple(int(v) for v in np.clip(pixels[y,x,:3]+tint*np.array([1.06,.98,.77]),0,255))
        width=float(rng.uniform(.5,1.9 if actor else 4.7))
        nx=-math.sin(angle)*width;ny=math.cos(angle)*width
        # Short tapered pigment strokes have broken, directional edges, rather than
        # the broad cloudy screen texture that was rejected in the first inspection.
        draw.polygon([(x+nx*.3,y+ny*.3),(x+dx*.35+nx,y+dy*.35+ny),(ex+nx*.28,ey+ny*.28),(ex-nx*.2,ey-ny*.2),(x+dx*.44-nx*.75,y+dy*.44-ny*.75),(x-nx*.25,y-ny*.25)],fill=(*color,int(rng.integers(65,119))))
    base=Image.alpha_composite(base,paint)
    base.putalpha(image.getchannel('A'))
    return base


for i,name in enumerate([] if '--actors-only' in sys.argv else ['harbor','post-office','clockmaker','arcade','lighthouse']):
    image=finish(SOURCE / f'{name}-underpainting.png',817+i)
    image.convert('RGB').save(ROOT / f'game/assets/painted/{name}.webp','WEBP',quality=92,method=6)
    print(name, image.size, flush=True)

names=['courier','elena']+[f'courier-{p}' for p in ['inspect','use','read_letter','lantern','startled','relieved']]+[f'courier-walk-{f:02}' for f in range(6)]
for i,name in enumerate(names):
    file=ROOT / f'game/assets/integrated/{name}.png'
    image=finish(file,917+i,True)
    image.save(file,optimize=True)
    if name in ['courier','elena']:
        portrait=image.crop((round(image.width*111/340),round(image.height*24/816),round(image.width*227/340),round(image.height*171/816))).resize((300,380),Image.Resampling.LANCZOS)
        ground=Image.new('RGBA',portrait.size,'#3c4a46');ground.alpha_composite(portrait)
        ground.convert('RGB').save(ROOT / f'game/assets/integrated/{name}-portrait.png',optimize=True)
    print(name, image.size, flush=True)
