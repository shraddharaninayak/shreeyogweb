import os
import shutil
import fitz # PyMuPDF
from PIL import Image

BASE_DIR = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
TARGET_DIR = os.path.join(BASE_DIR, "projects", "shree-nath-enclave")
ASSETS_DIR = os.path.join(TARGET_DIR, "assets")
IMAGES_DIR = os.path.join(ASSETS_DIR, "images")

os.makedirs(IMAGES_DIR, exist_ok=True)

# 1. Copy user uploaded logo and elevation
user_logo = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png"
user_elev = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698036280_476c89a5.jpg"

dest_logo = os.path.join(ASSETS_DIR, "logo.png")
dest_elev = os.path.join(IMAGES_DIR, "elevation.jpg")
shutil.copyfile(user_logo, dest_logo)
shutil.copyfile(user_elev, dest_elev)

# Also update images/projects/
shutil.copyfile(user_elev, os.path.join(BASE_DIR, "images", "projects", "shree-nath-enclave.jpg"))
shutil.copyfile(user_logo, os.path.join(BASE_DIR, "images", "projects", "logos", "shree-nath-enclave-logo.png"))

print("Copied user logo and elevation successfully.")

# 2. Copy PDF brochure
src_pdf = os.path.join(BASE_DIR, "projects", "Nath Enclave-brochure", "Shree Nath Enclave.pdf")
dest_pdf = os.path.join(TARGET_DIR, "brochure.pdf")
if os.path.exists(src_pdf):
    shutil.copyfile(src_pdf, dest_pdf)
    print("Copied brochure.pdf successfully.")
else:
    print("Source PDF not found:", src_pdf)

# 3. Extract high-res page images using PyMuPDF
doc = fitz.open(dest_pdf)
print(f"Extracting {len(doc)} pages from brochure...")

page_names = {
    1: "page-1-cover.jpg",
    2: "page-2-branding.jpg",
    3: "page-3-vision.jpg",
    4: "ground-basement-plan.jpg",
    5: "first-second-floor-plan.jpg",
    6: "third-fourth-floor-plan.jpg",
    7: "location-map.jpg"
}

for page_idx in range(len(doc)):
    page_num = page_idx + 1
    page = doc[page_idx]
    # Render page at 2x resolution (144 DPI) for crisp quality
    pix = page.get_pixmap(dpi=150)
    filename = page_names.get(page_num, f"page-{page_num}.jpg")
    out_path = os.path.join(IMAGES_DIR, filename)
    pix.save(out_path)
    print(f"Saved page {page_num} -> {filename} ({pix.width}x{pix.height})")

doc.close()
print("All assets prepared successfully.")
