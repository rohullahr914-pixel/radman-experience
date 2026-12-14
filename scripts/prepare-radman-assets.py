"""Regenerate curated public copies. Run from the repository root.
Optional dependencies: python -m pip install Pillow PyMuPDF
Original files are read only. Never copy the recommendation letter or raw PDFs.
"""
from pathlib import Path
import hashlib
import json
from PIL import Image, ImageOps, ImageDraw
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assist'
PUBLIC = ROOT / 'radman-public'
MEDIA = PUBLIC / 'media'
MEDIA.mkdir(parents=True, exist_ok=True)
MAPPING = {
    432: 'rooh-01', 433: 'rooh-02',
    437: 'sarchashma-01', 438: 'sarchashma-02', 439: 'sarchashma-03',
    440: 'soul-x-01', 441: 'soul-x-02', 442: 'soul-x-03', 443: 'soul-x-04',
    444: 'promptos-01', 445: 'promptos-02', 446: 'promptos-03', 447: 'promptos-04',
    448: 'radmio-01', 449: 'radmio-02', 450: 'radmio-03', 451: 'radmio-04',
}
MOBILE = {'132127': 'origin-01', '132136': 'origin-02', '132245': 'origin-03',
          '132229': 'emroz-01', '132237': 'emroz-02'}

def save(image, destination, quality=84):
    image = ImageOps.exif_transpose(image).convert('RGB')
    image.thumbnail((1800, 1800))
    image.save(destination, 'WEBP', quality=quality)

manifest = []
for file in sorted(SOURCE.rglob('*')):
    if not file.is_file():
        continue
    name = next((value for key, value in MAPPING.items()
                 if file.name == f'Screenshot ({key}).png'), None)
    if 'Copy' not in file.name:
        name = name or next((value for key, value in MOBILE.items() if key in file.name), None)
    if file.name == 'WhatsApp Image 2026-06-05 at 10.51.37 AM.jpeg':
        name = 'rohullah-radman'
    record = {'source': str(file.relative_to(ROOT)),
              'sha256': hashlib.sha256(file.read_bytes()).hexdigest(),
              'classification': 'private or duplicate; excluded from build'}
    if name:
        save(Image.open(file), MEDIA / f'{name}.webp')
        record.update(classification='curated public copy', output=f'/media/{name}.webp')
    manifest.append(record)

art = Image.open(SOURCE / 'WhatsApp Image 2026-06-05 at 10.51.37 AM (1).jpeg')
save(art.crop((102, 219, 232, 370)).convert('L'), PUBLIC / 'favicon.webp', quality=95)

# Coordinates are normalized to the visually inspected source pages.
credentials = [
    ('NeuroFive_Certificate_2024.pdf', 0, 'credential-neurofive',
     [(0, .94, .22, 1), (.54, .94, 1, 1)]),
    ('NexByte_Certificate.pdf', 0, 'credential-nexbyte', []),
    ('Rohullah_Membership_Documments.pdf', 1, 'credential-koweex',
     [(.02, .71, .41, .81)]),
    ('AI_Certificate (1).webp', None, 'credential-ai',
     [(.02, .18, .24, .27), (.62, .91, .98, 1)]),
]
for filename, page, output, redactions in credentials:
    if page is None:
        image = Image.open(SOURCE / filename).convert('RGB')
    else:
        with pymupdf.open(SOURCE / filename) as document:
            pixmap = document[page].get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
            image = Image.frombytes('RGB', (pixmap.width, pixmap.height), pixmap.samples)
    draw = ImageDraw.Draw(image)
    width, height = image.size
    for x1, y1, x2, y2 in redactions:
        draw.rectangle((int(x1 * width), int(y1 * height), int(x2 * width), int(y2 * height)), fill='#eeede8')
    save(image, MEDIA / f'{output}.webp', quality=88)

# Only explicitly named stale copies are removed; supplied originals are untouched.
for filename in ['radman-brand-art.webp', 'darsai-01.webp', 'darsai-02.webp', 'darsai-03.webp']:
    (MEDIA / filename).unlink(missing_ok=True)
(ROOT / 'tmp').mkdir(exist_ok=True)
(ROOT / 'tmp' / 'asset-audit.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
print(f'Inspected {len(manifest)} original files; exported {len(list(MEDIA.glob("*.webp")))} public media files.')
