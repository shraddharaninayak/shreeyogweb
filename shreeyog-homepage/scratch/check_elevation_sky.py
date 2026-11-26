from PIL import Image
import numpy as np

img = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\shree-nath-enclave.jpg")
print("Elevation size:", img.size)
arr = np.array(img)
top_left = arr[:150, :250]
print("Top-left mean RGB:", np.mean(top_left, axis=(0,1)))
print("Top-left min RGB:", np.min(top_left, axis=(0,1)))
print("Top-left max RGB:", np.max(top_left, axis=(0,1)))
