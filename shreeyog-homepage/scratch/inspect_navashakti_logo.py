from PIL import Image
import numpy as np

src_logo = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795710824661_29d8d863.png"
im = Image.open(src_logo).convert("RGBA")
print("Mode:", im.mode, "Size:", im.size)
arr = np.array(im)

# Inspect background color (top-left)
print("Top-left pixel (0,0):", arr[0, 0])
print("Top-right pixel (w-1,0):", arr[0, im.width-1])
print("Center top pixel:", arr[0, im.width//2])

# Find unique background colors
bg = arr[0, 0, :3]
diff_from_bg = np.sqrt(np.sum((arr[:, :, :3].astype(float) - bg.astype(float))**2, axis=2))
print("Pixels very close to bg (dist < 5):", np.sum(diff_from_bg < 5))
print("Pixels distinct from bg (dist > 20):", np.sum(diff_from_bg > 20))
