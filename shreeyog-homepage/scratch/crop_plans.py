from PIL import Image
import os

images_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\assets\images"

p3 = Image.open(os.path.join(images_dir, "page-3.jpg"))
w, h = p3.size

# Page 3 has Ground Floor Plan (top) and Typical Floor Plan (bottom)
# Let's crop ground floor plan:
# In p3, top half has ground floor plan and watchman's room
ground = p3.crop((0, 0, w, int(h * 0.44)))
ground.save(os.path.join(images_dir, "ground-floor-plan.jpg"))

# Typical floor plan is bottom half:
typical = p3.crop((0, int(h * 0.42), w, h))
typical.save(os.path.join(images_dir, "typical-floor-plan.jpg"))

print("Cropped ground-floor-plan.jpg and typical-floor-plan.jpg")

p4 = Image.open(os.path.join(images_dir, "page-4.jpg"))
w4, h4 = p4.size

# Page 4 has Location Plan on the right, Amenities on the left
# Amenities: left half
amenities = p4.crop((0, 0, int(w4 * 0.58), h4))
amenities.save(os.path.join(images_dir, "amenities-sheet.jpg"))

# Location map: right half
location = p4.crop((int(w4 * 0.54), 0, w4, h4))
location.save(os.path.join(images_dir, "location-map.jpg"))

print("Cropped amenities-sheet.jpg and location-map.jpg")
