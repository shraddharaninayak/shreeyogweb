from PIL import Image
import numpy as np

img = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-nath-enclave-logo.png").convert("RGBA")
arr = np.array(img)

print("Shape:", arr.shape)
# check brightness histogram or unique colors
r, g, b, a = arr[:,:,0], arr[:,:,1], arr[:,:,2], arr[:,:,3]
# Count pixels where r > 245 and g > 245 and b > 245 (white/near-white background)
white_mask = (r > 240) & (g > 240) & (b > 240)
print("Total pixels:", arr.shape[0] * arr.shape[1])
print("Near-white pixels:", np.sum(white_mask))
print("Foreground pixels:", np.sum(~white_mask))

# Look at sample foreground pixels
fg_pixels = arr[~white_mask]
print("Sample foreground pixels (R, G, B, A):")
print(fg_pixels[:10])
