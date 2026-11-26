from PIL import Image
import numpy as np

img = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_p2_crop.png").convert("RGBA")
arr = np.array(img)
# background in logo_p2_crop is around (229, 230, 232)
# Let's find pixels where brightness is significantly darker than background
gray = np.mean(arr[:, :, :3], axis=2)
bg_gray = np.mean(arr[:10, :10, :3])
print("Page 2 logo crop bg gray:", bg_gray)
fg_mask = gray < (bg_gray - 20)
print("Foreground pixels count:", np.sum(fg_mask))
fg_pixels = arr[fg_mask]
print("Sample fg RGB:", fg_pixels[:5, :3])
print("Mean fg RGB:", np.mean(fg_pixels[:, :3], axis=0))
