from PIL import Image
import numpy as np

src_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png"
img = Image.open(src_path).convert("RGBA")
arr = np.array(img, dtype=float)

# In media_1795698016510_e3c745bd.png, pure white is 255,255,255
# For each pixel, distance from white:
# Max brightness diff from 255 across channels or 255 - min(R,G,B)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

# For the red arrow: r is high (~235), but g and b are low (~30, ~36).
# For grey text: r, g, b are all around 160-200.
# For white background: r, g, b are all 255.

# Calculate distance from white (255, 255, 255)
# In white: 255 - r = 0, 255 - g = 0, 255 - b = 0.
# For red: 255 - g = 225.
# For grey text: 255 - min(r,g,b) ~ 60 to 120.

diff_from_white = 255.0 - np.minimum(r, np.minimum(g, b))

# Let's inspect the distribution of diff_from_white
print("Min diff:", np.min(diff_from_white), "Max diff:", np.max(diff_from_white))
print("Diff < 5 (pure white):", np.sum(diff_from_white < 5))
print("Diff between 5 and 30:", np.sum((diff_from_white >= 5) & (diff_from_white < 30)))
print("Diff >= 30 (clear foreground):", np.sum(diff_from_white >= 30))
