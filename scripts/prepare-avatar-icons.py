"""Prepare transparent browser icons from the existing waving RADMAN avatar."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'radman-public'
avatar = Image.open(PUBLIC / 'media/radman-illustration.webp').convert('RGBA')
# Use the waving hand, face, and shoulders so the avatar remains recognizable at tab-icon size.
portrait = avatar.crop((270, 0, 690, 420))
icon = portrait.resize((256, 256), Image.Resampling.LANCZOS)
icon.save(PUBLIC / 'favicon.webp', quality=95, method=6)
icon.resize((192, 192), Image.Resampling.LANCZOS).save(PUBLIC / 'avatar-icon.png', optimize=True)
icon.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / 'apple-touch-icon.png', optimize=True)
icon.save(PUBLIC / 'favicon.ico', sizes=[(16,16), (32,32), (48,48), (64,64)])
