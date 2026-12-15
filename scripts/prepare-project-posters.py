"""Export supplied hand-drawn artwork at its native aspect ratio and resolution."""
from pathlib import Path
from PIL import Image, ImageOps
import json

ROOT = Path(__file__).resolve().parents[1]
MAPPING = {1:'hesabko',2:'emroz',3:'sarchashma',4:'auto-top',5:'soul-x',6:'promptos',7:'darsai',8:'rooh',9:'radmio'}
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
    manifest[project] = {'source':sources[0].name,'width':width,'height':height,'aspect':width/height,'cards':f'/media/cards/{project}-radman-v2.webp','monitors':f'/media/monitors/{project}-radman-v2.webp'}
(ROOT/'radman-public/media/project-artwork.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
print(f'Exported {len(manifest)} project posters for both 3D rooms.')

# RHLX was explicitly withdrawn from the portfolio by its owner.
for folder in ['cards','monitors']:
    for name in ['rhlx.webp','rhlx-painted.webp']:
        (ROOT/'radman-public/media'/folder/name).unlink(missing_ok=True)
