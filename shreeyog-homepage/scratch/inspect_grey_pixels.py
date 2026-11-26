from PIL import Image
import numpy as np

img = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-nath-enclave-logo.png").convert("RGBA")
arr = np.array(img)
r, g, b, a = arr[:,:,0], arr[:,:,1], arr[:,:,2], arr[:,:,3]

# Grey text pixels
grey_mask = (abs(r.astype(int) - g.astype(int)) < 15) & (abs(g.astype(int) - b.astype(int)) < 15) & (r < 220)
print("Grey text pixels count:", np.sum(grey_mask))
print("Sample grey pixels:", arr[grey_mask][:10])
