"""Prepare browser icons from the existing RADMAN avatar without changing its artwork."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'radman-public'
avatar = Image.open(PUBLIC / 'media/radman-illustration.webp').convert('RGBA')
# Use the waving hand, face, and shoulders so the avatar remains recognizable at tab-icon size.
portrait = avatar.crop((270, 0, 690, 420))
background = Image.new('RGBA', portrait.size, '#faf8f0')
background.alpha_composite(portrait)
icon = background.convert('RGB')
icon.resize((256, 256), Image.Resampling.LANCZOS).save(PUBLIC / 'favicon.webp', quality=95)
icon.resize((192, 192), Image.Resampling.LANCZOS).save(PUBLIC / 'avatar-icon.png')
icon.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / 'apple-touch-icon.png')
icon.save(PUBLIC / 'favicon.ico', sizes=[(16,16), (32,32), (48,48), (64,64)])
