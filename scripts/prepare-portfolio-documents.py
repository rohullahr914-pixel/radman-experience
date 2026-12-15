from pathlib import Path
import shutil
import pymupdf
from PIL import Image,ImageOps
root=Path('radman-public'); media=root/'media'; docs=root/'documents'; docs.mkdir(exist_ok=True)
for name in ['Academic_CV','Founder_CV','Professional_CV','NeuroFive_Certificate_2024','NexByte_Certificate','Rohullah_Membership_Documments']:
    source=Path('assist')/(name+'.pdf'); shutil.copy2(source,docs/source.name)
    with pymupdf.open(source) as pdf:
        for i,p in enumerate(pdf):
            pix=p.get_pixmap(matrix=pymupdf.Matrix(1.8,1.8),alpha=False)
            Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(media/f'{name}-{i+1}.webp',quality=90)
shutil.copy2('assist/AI_Certificate (1).webp',docs/'AI_Certificate.webp')
# Export the supplied artwork as four individual panels without resampling its lettering.
banner=Image.open('assist/Rohullah Radman Social Media Banner.png')
for name,box in zip(['instagram','tiktok','youtube','x'],[(65,250,560,670),(585,250,1080,670),(1105,250,1600,670),(1620,250,2120,670)]):
    panel=banner.crop(box); panel.save(media/f'social-{name}.webp',quality=94)
for i,key in enumerate(['132220','132212','132203']):
    p=next(p for p in Path('assist').glob('*.jpeg') if key in p.name and 'Copy' not in p.name)
    im=ImageOps.exif_transpose(Image.open(p)); im.thumbnail((1400,1800)); im.save(media/f'darsai-{i+1:02}.webp',quality=90)
