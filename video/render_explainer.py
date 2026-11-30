from pathlib import Path
import json
import textwrap
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import imageio.v2 as imageio

ROOT = Path(__file__).resolve().parent
PLAN = json.loads((ROOT / 'video-plan.json').read_text(encoding='utf-8'))
W, H, FPS = 1280, 720, 24
BG, WHITE, GREEN, DIM = '#050806', '#F5F7F2', '#6CFF8F', '#36C966'

def font(size, bold=False):
    if bold:
        names = ['C:/Windows/Fonts/arialbd.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', 'DejaVuSans-Bold.ttf']
    else:
        names = ['C:/Windows/Fonts/arial.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', 'DejaVuSans.ttf']
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default(size=size)

def wrapped(draw, text, face, width):
    lines = []
    for paragraph in text.split('\n'):
        words = paragraph.split()
        line = ''
        for word in words:
            candidate = (line + ' ' + word).strip()
            if draw.textlength(candidate, font=face) <= width:
                line = candidate
            else:
                if line:
                    lines.append(line)
                line = word
        if line:
            lines.append(line)
    return lines

def render_scene(scene, index):
    image = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(image)
    draw.text((64, 48), 'PCRL / POLYTECHNIC CYBER RESEARCH LAB', font=font(20, True), fill=GREEN)
    draw.text((1120, 48), f'{index + 1:02d} / 06', font=font(18), fill=DIM)
    draw.line((64, 96, 1216, 96), fill=DIM, width=2)
    title_font = font(58, True)
    lines = wrapped(draw, scene['onScreen'], title_font, 1050)
    y = max(150, 310 - len(lines) * 34)
    for line in lines:
        draw.text((64, y), line, font=title_font, fill=WHITE)
        y += 74
    draw.line((64, 556, 1216, 556), fill=GREEN, width=3)
    narration = wrapped(draw, scene['narration'], font(25), 850)
    for line_index, line in enumerate(narration[:3]):
        draw.text((64, 590 + line_index * 36), line, font=font(25), fill=GREEN)
    logo = ROOT.parent / 'poster' / 'pci-logo.png'
    if logo.exists():
        mark = Image.open(logo).convert('RGBA')
        mark.thumbnail((240, 90))
        image.paste(mark, (976, 626), mark)
    return image

writer = imageio.get_writer(ROOT / 'explainer.mp4', fps=FPS, codec='libx264', quality=8)
for index, scene in enumerate(PLAN['scenes']):
    frame = render_scene(scene, index)
    count = int((scene['end'] - scene['start']) * FPS)
    for n in range(count):
        fade = min(1, (n + 1) / 10, (count - n) / 10)
        adjusted = ImageEnhance.Brightness(frame).enhance(fade)
        writer.append_data(np.asarray(adjusted))
writer.close()
print(ROOT / 'explainer.mp4')
