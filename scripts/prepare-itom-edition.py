from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter
import json, subprocess
root=Path('radman-public'); projects=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {projects} from './src/radman-data.js';console.log(JSON.stringify(projects))"]))
fontpath='public/fonts/CabinSketch-Bold.ttf'
def font(n): return ImageFont.truetype(fontpath,n)
def txt(d,xy,text,size,fill='#292722'): d.text(xy,text,font=font(size),fill=fill,anchor='mm')
def sketch(im):
 gray=ImageOps.grayscale(im); inv=ImageOps.invert(gray).filter(ImageFilter.GaussianBlur(7)); import PIL.ImageChops
 # pencil lines with a light paper base
 edge=gray.filter(ImageFilter.FIND_EDGES); edge=ImageOps.invert(edge); return ImageOps.colorize(Image.blend(gray,edge,.7),'#504c44','#faf9f4').convert('RGBA')
def frame(size):
 im=Image.new('RGBA',size,(0,0,0,0)); d=ImageDraw.Draw(im); w,h=size
 d.polygon([(w*.025,h*.015),(w*.97,h*.023),(w*.985,h*.98),(w*.02,h*.99)],fill='#f7f5ee',outline='#55514b',width=3)
 for k in [0,5,10]:d.rectangle((20+k,25+k,w-20-k,h-25-k),outline='#827c70',width=2)
 return im
for i,p in enumerate(projects):
 for typ in ['cards','monitors']:
  size=(768,1536) if typ=='cards' else ((1024,512) if i%3!=2 else (768,1536))
  im=frame(size); w,h=size; d=ImageDraw.Draw(im); txt(d,(w/2,h*.1),p['name'].upper(),min(70,int(w/len(p['name'])*1.35)))
  shot=root/p['images'][0].lstrip('/') if p['images'] else None
  if shot and shot.exists():
   thumb=ImageOps.contain(Image.open(shot).convert('RGBA'),(int(w*.84),int(h*.70)))
   im.alpha_composite(thumb,(int((w-thumb.width)/2),int(h*.19)))
  else:
   txt(d,(w/2,h*.5),p['status'],50); txt(d,(w/2,h*.58),'RADMAN LABS',45)
  out=root/'media'/typ; out.mkdir(exist_ok=True)
  im.save(out/(p['id']+'-painted.webp'))
  sk=sketch(im); sk.putalpha(im.getchannel('A')); sk.save(out/(p['id']+'.webp'))
# Use the RADMAN portrait illustration in the original character positions.
portrait=Image.open(root/'media/radman-illustration.webp').convert('RGBA')
for name in ['textures/corridor/avatar_sketch.webp','textures/entrance/avatar_window.webp','textures/about/awatarnachmurce.webp']+[f'textures/corridor/avatar_anim/{i}.webp' for i in range(1,10)]+['images/avatar-thinking.webp','images/avatar-hero.webp']:
 portrait.save(root/name)
# Personal hanging sign, preserving its size and pivot placement.
im=frame((1802,901)); d=ImageDraw.Draw(im); txt(d,(901,420),'RADMAN',210); txt(d,(901,650),'STEP INTO MY WORLD',65); im.save(root/'textures/entrance/sign.webp')
# Replace academic affiliation art with RADMAN journey labels while retaining islands.
# The island silhouette remains the original environment; text is overlaid on a paper label.
for name,label in [('uowyspa.webp','INDEPENDENT LEARNING'),('freelancewyspa.webp','RADMAN LABS')]:
 p=root/'textures/about'/name; im=Image.open(Path('public/textures/about')/name).convert('RGBA'); d=ImageDraw.Draw(im); w,h=im.size; d.rectangle((w*.19,h*.12,w*.81,h*.32),fill='#f8f5ec'); txt(d,(w*.5,h*.22),label,int(w*.037)); im.save(p)

# Supplied project posters supersede the generated preview cards.
import runpy
runpy.run_path(str(Path(__file__).resolve().parent / "prepare-project-posters.py"))
