import os
import shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import fitz # PyMuPDF

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
project_dir = os.path.join(base_dir, "projects", "shree-kala")
assets_dir = os.path.join(project_dir, "assets")
images_dir = os.path.join(assets_dir, "images")
os.makedirs(images_dir, exist_ok=True)

# 1. Copy original brochure PDF
pdf_src = os.path.join(base_dir, "projects", "Shree Kala Brochure", "Shree Kala Brochure.pdf")
pdf_dest = os.path.join(project_dir, "brochure.pdf")
if os.path.exists(pdf_src):
    shutil.copy2(pdf_src, pdf_dest)
    print("Copied brochure.pdf, size:", os.path.getsize(pdf_dest))

# 2. Render all 4 pages at high resolution (200 DPI for crisp viewing)
doc = fitz.open(pdf_dest)
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=200)
    out_page = os.path.join(images_dir, f"page-{i+1}.jpg")
    pix.save(out_page)
    print(f"Saved page-{i+1}.jpg: {pix.width}x{pix.height}")

# 3. Clean building elevation
master_render = os.path.join(base_dir, "images", "new images", "ShreeKala.jpg.jpeg")
elevation_dest = os.path.join(images_dir, "elevation.jpg")
projects_card_img = os.path.join(base_dir, "images", "projects", "shree-kala.jpg")

if os.path.exists(master_render):
    orig = Image.open(master_render)
    # Crop inner illustration: x=109..3492, y=397..2306
    clean_elevation = orig.crop((109, 397, 3492, 2306))
    clean_elevation.save(elevation_dest, quality=95)
    clean_elevation.save(projects_card_img, quality=95)
    print("Saved clean elevation to both assets and images/projects/shree-kala.jpg:", clean_elevation.size)

# 4. Extract individual plans from high-res rendered pages
# Page 1: Location Map (left half of page 1 spread)
p1 = Image.open(os.path.join(images_dir, "page-1.jpg"))
w1, h1 = p1.size
location_map = p1.crop((int(w1 * 0.05), int(h1 * 0.08), int(w1 * 0.45), int(h1 * 0.70)))
location_map.save(os.path.join(images_dir, "location-map.jpg"), quality=95)
print("Saved location-map.jpg:", location_map.size)

# Page 2: Wing 1 Floor Plan (Flats 1, 4, 5, 8, 12, 13, 16)
p2 = Image.open(os.path.join(images_dir, "page-2.jpg"))
w2, h2 = p2.size
wing1_plan = p2.crop((int(w2 * 0.52), int(h2 * 0.15), int(w2 * 0.95), int(h2 * 0.85)))
wing1_plan.save(os.path.join(images_dir, "typical-floor-plan-wing1.jpg"), quality=95)
print("Saved typical-floor-plan-wing1.jpg:", wing1_plan.size)

# Page 3: Wing 2 Floor Plan (Flats 2, 3, 6, 7, 10, 11, 14, 15)
p3 = Image.open(os.path.join(images_dir, "page-3.jpg"))
w3, h3 = p3.size
wing2_plan = p3.crop((int(w3 * 0.06), int(h3 * 0.15), int(w3 * 0.48), int(h3 * 0.85)))
wing2_plan.save(os.path.join(images_dir, "typical-floor-plan-wing2.jpg"), quality=95)
print("Saved typical-floor-plan-wing2.jpg:", wing2_plan.size)

# Page 4: Parking Floor Plan (right side of page 4)
p4 = Image.open(os.path.join(images_dir, "page-4.jpg"))
w4, h4 = p4.size
parking_plan = p4.crop((int(w4 * 0.50), int(h4 * 0.20), int(w4 * 0.98), int(h4 * 0.85)))
parking_plan.save(os.path.join(images_dir, "parking-floor-plan.jpg"), quality=95)
print("Saved parking-floor-plan.jpg:", parking_plan.size)

# Page 4: Amenities & Specifications Sheet (left side of page 4)
amenities_sheet = p4.crop((int(w4 * 0.08), int(h4 * 0.20), int(w4 * 0.50), int(h4 * 0.85)))
amenities_sheet.save(os.path.join(images_dir, "amenities-specifications.jpg"), quality=95)
print("Saved amenities-specifications.jpg:", amenities_sheet.size)

# 5. Build Transparent Logos
# User calligraphy logo: media_1795752989493_bd5da114.png
user_logo_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795752989493_bd5da114.png"
calligraphy = Image.open(user_logo_path).convert("RGBA")
bbox = calligraphy.getbbox()
cal_crop = calligraphy.crop(bbox)

# Create two versions:
# A) Dark logo for project card (rich espresso + warm copper gold accents)
# B) Gold luxury logo for sidebar (pure luminous metallic gold)

# Let's create a composite card logo with calligraphy + English typography
# Target size ~1000x560
def create_project_card_logo():
    canvas = Image.new("RGBA", (1100, 620), (0, 0, 0, 0))
    
    # Scale calligraphy to height ~380
    aspect = cal_crop.width / cal_crop.height
    new_h = 380
    new_w = int(new_h * aspect)
    cal_resized = cal_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Recolor strokes to rich deep bronze espresso #3D2614 with warm copper highlight
    cal_arr = np.array(cal_resized)
    alpha = cal_arr[:, :, 3]
    # Keep alpha, set RGB to rich deep bronze
    cal_arr[:, :, 0] = np.clip(60 + (255 - alpha) * 0.1, 0, 255).astype(np.uint8)
    cal_arr[:, :, 1] = np.clip(40 + (255 - alpha) * 0.1, 0, 255).astype(np.uint8)
    cal_arr[:, :, 2] = np.clip(25 + (255 - alpha) * 0.1, 0, 255).astype(np.uint8)
    # Restore actual stroke rgb
    # Where alpha > 30, apply deep warm brown #422B18
    mask = alpha > 30
    cal_arr[mask, 0] = 68
    cal_arr[mask, 1] = 44
    cal_arr[mask, 2] = 26
    
    cal_colored = Image.fromarray(cal_arr)
    
    # Paste centered
    x_pos = (1100 - new_w) // 2
    canvas.paste(cal_colored, (x_pos, 20), cal_colored)
    
    # Add typography below
    draw = ImageDraw.Draw(canvas)
    
    font_bold = ImageFont.truetype(r"C:\Windows\Fonts\georgiab.ttf", 46)
    font_sub = ImageFont.truetype(r"C:\Windows\Fonts\calibri.ttf", 34)
    
    title_text = "SHREE KALA"
    sub_text = "2 BHK LUXURIOUS FLATS"
    
    # Measure text
    tb1 = draw.textbbox((0, 0), title_text, font=font_bold)
    w1 = tb1[2] - tb1[0]
    tb2 = draw.textbbox((0, 0), sub_text, font=font_sub)
    w2 = tb2[2] - tb2[0]
    
    # Draw title in warm rich terracotta-gold #B86B35
    draw.text(((1100 - w1) // 2, 430), title_text, fill=(184, 107, 53, 255), font=font_bold)
    # Draw sub in crisp dark charcoal #2A2421 with letter spacing
    draw.text(((1100 - w2) // 2, 495), sub_text, fill=(48, 40, 36, 235), font=font_sub)
    
    out_card_logo = os.path.join(base_dir, "images", "projects", "logos", "shree-kala-logo.png")
    canvas.save(out_card_logo, "PNG")
    print("Saved shree-kala-logo.png for projects card:", out_card_logo)

# B) Sidebar logo for dark background
def create_sidebar_logo():
    canvas = Image.new("RGBA", (1100, 620), (0, 0, 0, 0))
    
    aspect = cal_crop.width / cal_crop.height
    new_h = 380
    new_w = int(new_h * aspect)
    cal_resized = cal_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    cal_arr = np.array(cal_resized)
    alpha = cal_arr[:, :, 3]
    mask = alpha > 30
    
    # Set to glowing gold #E5C278
    cal_arr[mask, 0] = 232
    cal_arr[mask, 1] = 196
    cal_arr[mask, 2] = 125
    
    cal_gold = Image.fromarray(cal_arr)
    
    x_pos = (1100 - new_w) // 2
    canvas.paste(cal_gold, (x_pos, 20), cal_gold)
    
    draw = ImageDraw.Draw(canvas)
    font_bold = ImageFont.truetype(r"C:\Windows\Fonts\georgiab.ttf", 46)
    font_sub = ImageFont.truetype(r"C:\Windows\Fonts\calibri.ttf", 34)
    
    title_text = "SHREE KALA"
    sub_text = "2 BHK LUXURIOUS FLATS"
    
    tb1 = draw.textbbox((0, 0), title_text, font=font_bold)
    w1 = tb1[2] - tb1[0]
    tb2 = draw.textbbox((0, 0), sub_text, font=font_sub)
    w2 = tb2[2] - tb2[0]
    
    # Draw in warm glowing gold #F3D28E and soft silver-gold #D8D2C4
    draw.text(((1100 - w1) // 2, 430), title_text, fill=(245, 212, 145, 255), font=font_bold)
    draw.text(((1100 - w2) // 2, 495), sub_text, fill=(220, 215, 205, 240), font=font_sub)
    
    out_sidebar_logo = os.path.join(assets_dir, "logo.png")
    canvas.save(out_sidebar_logo, "PNG")
    print("Saved logo.png for detail sidebar:", out_sidebar_logo)

import numpy as np
create_project_card_logo()
create_sidebar_logo()
print("All assets prepared successfully!")
