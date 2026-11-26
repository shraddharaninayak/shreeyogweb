from PIL import Image
import numpy as np
import os

src_path = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png"
orig = Image.open(src_path).convert("RGBA")
arr = np.array(orig)

# Crop to logo content
r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
is_bg = (r > 245) & (g > 245) & (b > 245)
y_idx, x_idx = np.where(~is_bg)
pad = 6
x0 = max(0, x_idx.min() - pad)
x1 = min(arr.shape[1], x_idx.max() + pad + 1)
y0 = max(0, y_idx.min() - pad)
y1 = min(arr.shape[0], y_idx.max() + pad + 1)

cropped = arr[y0:y1, x0:x1].copy()
cr, cg, cb, ca = cropped[:, :, 0], cropped[:, :, 1], cropped[:, :, 2], cropped[:, :, 3]

# Distance from white
dist_from_white = np.sqrt((255.0 - cr)**2 + (255.0 - cg)**2 + (255.0 - cb)**2)
alpha = np.clip((dist_from_white - 10.0) / (40.0 - 10.0), 0.0, 1.0) * 255.0

# 1. Dark-text version (for card over white scrim)
dark_logo = cropped.copy()
dark_logo[:, :, 3] = alpha.astype(np.uint8)

# Un-premultiply white
a_norm = np.maximum(alpha / 255.0, 0.01)
for c in range(3):
    unblended = (cropped[:, :, c].astype(float) - (1.0 - a_norm) * 255.0) / a_norm
    dark_logo[:, :, c] = np.clip(unblended, 0, 255).astype(np.uint8)

is_red = (dark_logo[:, :, 0] > 160) & (dark_logo[:, :, 2] < 120) & (dark_logo[:, :, 3] > 30)
is_text = (~is_red) & (dark_logo[:, :, 3] > 20)

# Set text to deep corporate charcoal #262B30
for c in range(3):
    text_ch = dark_logo[:, :, c].astype(float)
    dark_logo[:, :, c] = np.where(is_text, np.clip(text_ch * 0.28, 20, 65).astype(np.uint8), dark_logo[:, :, c])

card_logo_img = Image.fromarray(dark_logo)

# 2. White-text version (for dark sidebar)
white_logo = cropped.copy()
white_logo[:, :, 3] = alpha.astype(np.uint8)
for c in range(3):
    white_logo[:, :, c] = np.clip(unblended, 0, 255).astype(np.uint8)

# Text becomes pure white / bright silver #F5F7FA
for c in range(3):
    white_logo[:, :, c] = np.where(is_text, 245, white_logo[:, :, c])

sidebar_logo_img = Image.fromarray(white_logo)

# Save card logo
card_logo_path = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-nath-enclave-logo.png"
card_logo_img.save(card_logo_path)
print(f"Saved {card_logo_path} ({card_logo_img.size})")

# Save sidebar logo
sidebar_logo_path = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\assets\logo.png"
sidebar_logo_img.save(sidebar_logo_path)
print(f"Saved {sidebar_logo_path} ({sidebar_logo_img.size})")

# Also save a copy in assets/ for card preview
card_logo_img.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\assets\logo-dark.png")
