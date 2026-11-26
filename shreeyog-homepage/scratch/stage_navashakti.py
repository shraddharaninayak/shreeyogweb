import os
import shutil
import fitz # PyMuPDF
from PIL import Image

BASE_DIR = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
TARGET_DIR = os.path.join(BASE_DIR, "projects", "shree-navashakti")
ASSETS_DIR = os.path.join(TARGET_DIR, "assets")
IMAGES_DIR = os.path.join(ASSETS_DIR, "images")

os.makedirs(IMAGES_DIR, exist_ok=True)

# 1. Copy the PDF brochure into projects/shree-navashakti/brochure.pdf
src_pdf = os.path.join(BASE_DIR, "projects", "Shree Navashakti Brochure", "Shree Navashakti Brochure .pdf")
dest_pdf = os.path.join(TARGET_DIR, "brochure.pdf")
if os.path.exists(src_pdf):
    shutil.copyfile(src_pdf, dest_pdf)
    print("Copied brochure.pdf successfully.")
else:
    print("Source PDF not found:", src_pdf)

# 2. Extract high-res pages from the PDF
doc = fitz.open(dest_pdf)
print(f"Extracting {len(doc)} pages from brochure...")

for idx, page in enumerate(doc):
    page_num = idx + 1
    pix = page.get_pixmap(dpi=150)
    out_file = os.path.join(IMAGES_DIR, f"page-{page_num}.jpg")
    pix.save(out_file)
    print(f"Saved page {page_num}: {pix.width}x{pix.height}")

doc.close()

# 3. Copy building elevation
user_elev = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795710858799_714fd1a0.jpg"
dest_elev = os.path.join(IMAGES_DIR, "elevation.jpg")
shutil.copyfile(user_elev, dest_elev)
# Also copy to images/projects/
shutil.copyfile(user_elev, os.path.join(BASE_DIR, "images", "projects", "shree-navshakti.jpg"))
print("Copied elevation.jpg successfully.")
