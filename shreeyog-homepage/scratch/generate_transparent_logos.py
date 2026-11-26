import cv2
import numpy as np
from PIL import Image

src_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png"
orig = Image.open(src_path).convert("RGBA")
arr = np.array(orig)

# 1. First crop to content bounding box
r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
is_bg = (r > 248) & (g > 248) & (b > 248)
y_idx, x_idx = np.where(~is_bg)
pad = 6
x0 = max(0, x_idx.min() - pad)
x1 = min(arr.shape[1], x_idx.max() + pad + 1)
y0 = max(0, y_idx.min() - pad)
y1 = min(arr.shape[0], y_idx.max() + pad + 1)

cropped = arr[y0:y1, x0:x1].copy()
cr, cg, cb, ca = cropped[:, :, 0], cropped[:, :, 1], cropped[:, :, 2], cropped[:, :, 3]

# Variation A: Clean background keying with smooth anti-aliased edge
# Distance from white
dist_from_white = np.sqrt((255.0 - cr)**2 + (255.0 - cg)**2 + (255.0 - cb)**2)
# Any pixel with dist < 12 is pure background (alpha = 0)
# Transition between 12 and 45
alpha_a = np.clip((dist_from_white - 12.0) / (45.0 - 12.0), 0.0, 1.0) * 255.0

# In antialiased border pixels, un-premultiply white to prevent white fringe:
out_a = cropped.copy()
out_a[:, :, 3] = alpha_a.astype(np.uint8)
# For pixels where alpha > 0, un-blend white:
# C_obs = a * C_fg + (1-a) * 255  =>  C_fg = (C_obs - (1-a)*255) / a
a_norm = np.maximum(alpha_a / 255.0, 0.01)
for c in range(3):
    unblended = (cropped[:, :, c].astype(float) - (1.0 - a_norm) * 255.0) / a_norm
    out_a[:, :, c] = np.clip(unblended, 0, 255).astype(np.uint8)

img_a = Image.fromarray(out_a)
img_a.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_transparent_varA.png")

# Variation B: Enhanced contrast text (makes the light grey text into rich executive charcoal #33383E while keeping red arrow brilliant)
out_b = out_a.copy()
# Identify red arrow vs grey text
# Red arrow has cr > 180 and cb < 100
is_red = (out_b[:, :, 0] > 160) & (out_b[:, :, 2] < 120) & (out_b[:, :, 3] > 30)
# Grey text is non-red visible pixels
is_text = (~is_red) & (out_b[:, :, 3] > 20)
# Scale the text RGB to be darker corporate charcoal (multiply by 0.35 - 0.45 for rich legibility)
for c in range(3):
    text_channel = out_b[:, :, c].astype(float)
    # Darken towards #2A2F35: original grey ~180-210 -> ~45-65
    darkened = text_channel * 0.32
    out_b[:, :, c] = np.where(is_text, np.clip(darkened, 25, 80).astype(np.uint8), out_b[:, :, c])

img_b = Image.fromarray(out_b)
img_b.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_transparent_varB.png")

# Variation C: Medium slate charcoal (balanced: original bevel visible, text #4A5056)
out_c = out_a.copy()
for c in range(3):
    text_channel = out_c[:, :, c].astype(float)
    darkened = text_channel * 0.55
    out_c[:, :, c] = np.where(is_text, np.clip(darkened, 45, 120).astype(np.uint8), out_c[:, :, c])

img_c = Image.fromarray(out_c)
img_c.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_transparent_varC.png")

print("Saved variations A, B, C successfully.")
