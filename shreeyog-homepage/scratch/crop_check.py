from PIL import Image
import os

out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\navashakti_verification"
img_path = os.path.join(out_dir, "navashakti_projects_page.png")

im = Image.open(img_path)
print("Image size:", im.size)

# The projects page has 3 columns. Let's see rows around y=1100 to y=1900
crop1 = im.crop((100, 1100, 1340, 1800))
crop1.save(os.path.join(out_dir, "completed_row_crop.png"))

# Let's also do a crop of just the cards
crop2 = im.crop((100, 1500, 1340, 2200))
crop2.save(os.path.join(out_dir, "completed_row2_crop.png"))
