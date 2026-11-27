import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
user_logo_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795752989493_bd5da114.png"

calligraphy = Image.open(user_logo_path).convert("RGBA")
bbox = calligraphy.getbbox()
cal_crop = calligraphy.crop(bbox)

# Target canvas 1100x620
canvas = Image.new("RGBA", (1100, 620), (0, 0, 0, 0))

aspect = cal_crop.width / cal_crop.height
new_h = 380
new_w = int(new_h * aspect)
cal_resized = cal_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)

# Create a rich gold-bronze stroke with crisp white/gold highlights
cal_arr = np.array(cal_resized)
alpha = cal_arr[:, :, 3]
mask = alpha > 25

# Let's create an amber/terracotta gold calligraphy that pops on dark and light backgrounds:
# RGB: 228, 150, 75 (Rich warm gold / copper terracotta)
cal_arr[mask, 0] = 228
cal_arr[mask, 1] = 152
cal_arr[mask, 2] = 78

cal_gold = Image.fromarray(cal_arr)

# Create a subtle soft shadow behind calligraphy for maximum contrast against trees/night sky
shadow_arr = np.zeros_like(cal_arr)
shadow_arr[mask, 0] = 20
shadow_arr[mask, 1] = 15
shadow_arr[mask, 2] = 10
shadow_arr[mask, 3] = (alpha[mask] * 0.75).astype(np.uint8)
shadow_img = Image.fromarray(shadow_arr).filter(ImageFilter.GaussianBlur(4))

x_pos = (1100 - new_w) // 2
canvas.paste(shadow_img, (x_pos + 3, 23), shadow_img)
canvas.paste(cal_gold, (x_pos, 20), cal_gold)

draw = ImageDraw.Draw(canvas)
font_bold = ImageFont.truetype(r"C:\Windows\Fonts\georgiab.ttf", 46)
font_sub = ImageFont.truetype(r"C:\Windows\Fonts\calibrib.ttf", 34)

title_text = "SHREE KALA"
sub_text = "2 BHK LUXURIOUS FLATS"

tb1 = draw.textbbox((0, 0), title_text, font=font_bold)
w1 = tb1[2] - tb1[0]
tb2 = draw.textbbox((0, 0), sub_text, font=font_sub)
w2 = tb2[2] - tb2[0]

# Shadow for title
draw.text(((1100 - w1) // 2 + 2, 432), title_text, fill=(20, 15, 10, 200), font=font_bold)
# Title in warm glowing gold
draw.text(((1100 - w1) // 2, 430), title_text, fill=(245, 192, 115, 255), font=font_bold)

# Shadow for sub
draw.text(((1100 - w2) // 2 + 1, 496), sub_text, fill=(20, 15, 10, 200), font=font_sub)
# Sub in clean crisp off-white
draw.text(((1100 - w2) // 2, 495), sub_text, fill=(255, 250, 240, 255), font=font_sub)

out_card_logo = os.path.join(base_dir, "images", "projects", "logos", "shree-kala-logo.png")
canvas.save(out_card_logo, "PNG")

# Also update sidebar logo in assets
sidebar_logo_path = os.path.join(base_dir, "projects", "shree-kala", "assets", "logo.png")
canvas.save(sidebar_logo_path, "PNG")

print("Saved ultra-visible shree-kala-logo.png and assets/logo.png")
