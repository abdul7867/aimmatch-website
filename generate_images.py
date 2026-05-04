#!/usr/bin/env python3
"""
Generate AIMatch brand images
Creates:
1. aimmatch-logo-transparent.png - Brand logo
2. aimmatch-video-thumbnail.png - Video thumbnail
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Create output directory if needed
output_dir = "public"
os.makedirs(output_dir, exist_ok=True)

# Colors
DARK_GOLD = (200, 134, 10)  # #C8860A
LIGHT_GOLD = (240, 192, 64)  # #F0C040
BLACK = (10, 10, 10)  # #0A0A0A
OFF_WHITE = (232, 234, 237)  # #E8EAED

# ===== 1. CREATE LOGO PNG =====
print("Creating AIMatch logo PNG...")

logo_size = (512, 256)
logo_img = Image.new('RGBA', logo_size, (0, 0, 0, 0))
logo_draw = ImageDraw.Draw(logo_img)

# Draw letter A (geometric style)
# Left stroke
logo_draw.line([(60, 80), (100, 200)], fill=DARK_GOLD, width=12)
# Right stroke  
logo_draw.line([(140, 80), (100, 200)], fill=DARK_GOLD, width=12)
# Crossbar
logo_draw.line([(75, 130), (125, 130)], fill=LIGHT_GOLD, width=8)

# Draw letter M (geometric style)
# Left vertical
logo_draw.line([(170, 200), (170, 80)], fill=DARK_GOLD, width=12)
# Left diagonal
logo_draw.line([(170, 80), (230, 140)], fill=DARK_GOLD, width=12)
# Right diagonal
logo_draw.line([(230, 140), (290, 80)], fill=DARK_GOLD, width=12)
# Right vertical
logo_draw.line([(290, 80), (290, 200)], fill=DARK_GOLD, width=12)
# Accent line
logo_draw.line([(180, 140), (280, 140)], fill=LIGHT_GOLD, width=5)

# Add wordmark text below
try:
    font = ImageFont.truetype("arial.ttf", 36)
except:
    font = ImageFont.truetype("/Windows/Fonts/arial.ttf", 36)

text = "AIMMATCH"
bbox = logo_draw.textbbox((0, 0), text, font=font)
text_width = bbox[2] - bbox[0]
text_x = (logo_size[0] - text_width) // 2
logo_draw.text((text_x, 210), text, fill=DARK_GOLD, font=font)

# Save logo
logo_path = os.path.join(output_dir, "aimmatch-logo-transparent.png")
logo_img.save(logo_path, 'PNG')
print(f"✓ Logo saved: {logo_path}")

# ===== 2. CREATE VIDEO THUMBNAIL =====
print("Creating video thumbnail PNG...")

thumb_size = (1280, 720)
thumb_img = Image.new('RGB', thumb_size, BLACK)
thumb_draw = ImageDraw.Draw(thumb_img)

# Draw gradient background using lines
for y in range(thumb_size[1]):
    ratio = y / thumb_size[1]
    # Gradient from #0A0A0A to #1a1200
    r = int(10 + (26 - 10) * ratio)
    g = int(10 + (18 - 10) * ratio)
    b = int(10 + (0 - 10) * ratio)
    thumb_draw.line([(0, y), (thumb_size[0], y)], fill=(r, g, b))

# Add subtle gold gradient circles (decoration)
center_x, center_y = thumb_size[0] // 2, thumb_size[1] // 2

# Draw title
try:
    title_font = ImageFont.truetype("arial.ttf", 90)
    subtitle_font = ImageFont.truetype("arial.ttf", 48)
except:
    try:
        title_font = ImageFont.truetype("/Windows/Fonts/arial.ttf", 90)
        subtitle_font = ImageFont.truetype("/Windows/Fonts/arial.ttf", 48)
    except:
        title_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()

# Title
title_text = "Virtual Assessment"
title_bbox = thumb_draw.textbbox((0, 0), title_text, font=title_font)
title_width = title_bbox[2] - title_bbox[0]
title_x = (thumb_size[0] - title_width) // 2
thumb_draw.text((title_x, 150), title_text, fill=DARK_GOLD, font=title_font)

# Subtitle
subtitle_text = "Transform Your Hiring"
subtitle_bbox = thumb_draw.textbbox((0, 0), subtitle_text, font=subtitle_font)
subtitle_width = subtitle_bbox[2] - subtitle_bbox[0]
subtitle_x = (thumb_size[0] - subtitle_width) // 2
thumb_draw.text((subtitle_x, 280), subtitle_text, fill=LIGHT_GOLD, font=subtitle_font)

# Play button circle (gold gradient simulation)
play_x, play_y = center_x, center_y + 150
play_size = 60
# Outer circle
thumb_draw.ellipse([play_x - play_size, play_y - play_size, 
                     play_x + play_size, play_y + play_size], 
                    fill=DARK_GOLD)
# Inner circle (lighter)
thumb_draw.ellipse([play_x - play_size + 5, play_y - play_size + 5, 
                     play_x + play_size - 5, play_y + play_size - 5], 
                    fill=LIGHT_GOLD)

# Play triangle (white)
triangle_points = [
    (play_x - 25, play_y - 35),
    (play_x - 25, play_y + 35),
    (play_x + 35, play_y)
]
thumb_draw.polygon(triangle_points, fill=BLACK)

# Save thumbnail
thumb_path = os.path.join(output_dir, "aimmatch-video-thumbnail.png")
thumb_img.save(thumb_path, 'PNG')
print(f"✓ Thumbnail saved: {thumb_path}")

print("\n✅ All images created successfully!")
print(f"   - Logo: {logo_path}")
print(f"   - Thumbnail: {thumb_path}")
