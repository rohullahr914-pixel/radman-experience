"""Export supplied hand-drawn artwork at its native aspect ratio and resolution."""
from pathlib import Path
from PIL import Image, ImageOps
import json

ROOT = Path(__file__).resolve().parents[1]
MAPPING = {1:'hesabko',2:'emroz',3:'sarchashma',4:'auto-top',5:'soul-x',6:'promptos',7:'darsai',8:'rooh',9:'radmio'}
COLOR_MAPPING = {
    'auto-top': 'Hand-Drawn Auto Parts Website Illustration-3.png',
    'radmio': 'RADMIO AI Business Platform Poster-6.png',
    'hesabko': 'Vibrant HESABKO Accounting Poster-1.png',
    'soul-x': 'Vivid SOUL-X AI Personality Poster-4.png',
    'darsai': 'DARSAI Learning Platform Poster-5.png',
    'emroz': 'EMROZ Daily Planner App Poster-2.png',
}
manifest = {}
for number, project in MAPPING.items():
    sources = list((ROOT/'assist').glob(f'ChatGPT Image * PM-{number}.png'))
    if len(sources) != 1:
        raise RuntimeError(f'Expected one poster for {project}, found {len(sources)}')
    image = ImageOps.exif_transpose(Image.open(sources[0])).convert('RGB')
    width, height = image.size
    for folder in ['cards','monitors']:
        target = ROOT/'radman-public/media'/folder
        target.mkdir(parents=True,exist_ok=True)
        # Native-resolution export; no extra title, filters, stretching, or baked-in fading.
        image.save(target/f'{project}-radman-v2.webp',quality=94,method=6)
    entry = {'source':sources[0].name,'width':width,'height':height,'aspect':width/height,'cards':f'/media/cards/{project}-radman-v2.webp','monitors':f'/media/monitors/{project}-radman-v2.webp'}
    if project in COLOR_MAPPING:
        color_source = ROOT/'assist'/COLOR_MAPPING[project]
        if not color_source.is_file():
            raise RuntimeError(f'Missing color poster for {project}: {color_source}')
        color = ImageOps.exif_transpose(Image.open(color_source)).convert('RGB')
        # Match the monochrome texture's exact UV dimensions without cropping artwork.
        if color.size != (width, height):
            color = color.resize((width, height), Image.Resampling.LANCZOS)
        for folder in ['cards','monitors']:
            color.save(ROOT/'radman-public/media'/folder/f'{project}-color-v1.webp',quality=94,method=6)
        entry.update({'colorSource': color_source.name,'colorWidth':width,'colorHeight':height,'colorCards':f'/media/cards/{project}-color-v1.webp','colorMonitors':f'/media/monitors/{project}-color-v1.webp'})
    manifest[project] = entry
(ROOT/'radman-public/media/project-artwork.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
print(f'Exported {len(manifest)} project posters for both 3D rooms.')

# RHLX was explicitly withdrawn from the portfolio by its owner.
for folder in ['cards','monitors']:
    for name in ['rhlx.webp','rhlx-painted.webp']:
        (ROOT/'radman-public/media'/folder/name).unlink(missing_ok=True)
