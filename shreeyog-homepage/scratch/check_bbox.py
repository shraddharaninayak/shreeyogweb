from PIL import Image
import numpy as np

src_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png"
img = Image.open(src_path).convert("RGBA")
arr = np.array(img, dtype=np.uint8)

# Find bounding box of foreground (non-white)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
non_white = (r < 245) | (g < 245) | (b < 245)
y_indices, x_indices = np.where(non_white)
print(f"BBox: X [{x_indices.min()}, {x_indices.max()}], Y [{y_indices.min()}, {y_indices.max()}]")
print(f"Content dimensions: {x_indices.max() - x_indices.min() + 1} x {y_indices.max() - y_indices.min() + 1}")
