from PIL import Image
import numpy as np

im = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-samruddhi-park-logo.png")
print("Samruddhi logo size:", im.size)
arr = np.array(im)
print("Channels:", arr.shape[2])
# Check non-transparent pixels
alpha = arr[:, :, 3]
fg = arr[alpha > 20]
print("Min alpha:", np.min(alpha), "Max alpha:", np.max(alpha))
print("Sample fg pixels (R, G, B, A):")
for p in fg[::len(fg)//10]:
    print(" ", p)
