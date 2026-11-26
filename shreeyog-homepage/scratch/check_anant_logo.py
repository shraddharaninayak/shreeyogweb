from PIL import Image
import numpy as np

im = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\anant-brochure\assets\logo.png")
arr = np.array(im)
# Find non-transparent pixels
alpha = arr[:, :, 3]
visible = arr[alpha > 100]
print("Visible pixels in anant logo:", len(visible))
print("Sample visible (R, G, B, A):", visible[:5])
print("Mean RGB of visible:", np.mean(visible[:, :3], axis=0))
