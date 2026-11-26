import fitz
import numpy as np
from PIL import Image

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\brochure.pdf")
p0 = doc[0]

# High-resolution render (300 DPI) of the logo area
rect = fitz.Rect(1100, 320, 1500, 560)
pix = p0.get_pixmap(clip=rect, dpi=300, alpha=True)
crop_raw = Image.frombytes("RGBA", [pix.width, pix.height], pix.samples)

arr = np.array(crop_raw)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

# The background color is around (214, 216, 217)
bg_r, bg_g, bg_b = 214.0, 216.0, 217.0
dist_from_bg = np.sqrt((r.astype(float) - bg_r)**2 + (g.astype(float) - bg_g)**2 + (b.astype(float) - bg_b)**2)

# Antialiased alpha transition
# Pixels with dist < 6 are pure background (alpha = 0)
# Transition between 6 and 32
alpha = np.clip((dist_from_bg - 6.0) / (32.0 - 6.0), 0.0, 1.0) * 255.0

# 1. Card Logo (Original colors: Red tilak, yellow bindi, gold script, charcoal SHREE and 2&3 BHK)
card_logo = arr.copy()
card_logo[:, :, 3] = alpha.astype(np.uint8)

# Un-premultiply background color to prevent grey fringe
a_norm = np.maximum(alpha / 255.0, 0.01)
for c, bg_c in enumerate([bg_r, bg_g, bg_b]):
    unblended = (arr[:, :, c].astype(float) - (1.0 - a_norm) * bg_c) / a_norm
    card_logo[:, :, c] = np.clip(unblended, 0, 255).astype(np.uint8)

# Crop to non-transparent bounding box
alpha_chan = card_logo[:, :, 3]
y_idx, x_idx = np.where(alpha_chan > 15)
pad = 8
x0 = max(0, x_idx.min() - pad)
x1 = min(card_logo.shape[1], x_idx.max() + pad + 1)
y0 = max(0, y_idx.min() - pad)
y1 = min(card_logo.shape[0], y_idx.max() + pad + 1)

cropped_card_logo = Image.fromarray(card_logo[y0:y1, x0:x1])
cropped_card_logo.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-navshakti-logo.png")
print("Saved card logo:", cropped_card_logo.size)

# 2. Sidebar Logo (for dark background: white "SHREE" and "2 & 3 BHK", glowing gold "Navshakti" and red tilak)
sidebar_logo_arr = card_logo[y0:y1, x0:x1].copy()
sr, sg, sb, sa = sidebar_logo_arr[:, :, 0], sidebar_logo_arr[:, :, 1], sidebar_logo_arr[:, :, 2], sidebar_logo_arr[:, :, 3]

# Charcoal text has low r, g, b (r < 70, g < 70, b < 70) and is visible
is_charcoal = (sr < 75) & (sg < 75) & (sb < 75) & (sa > 30)

# Make charcoal text white/silver #F0F4F8 for dark sidebar
sidebar_logo_arr[is_charcoal, 0] = 245
sidebar_logo_arr[is_charcoal, 1] = 247
sidebar_logo_arr[is_charcoal, 2] = 250

cropped_sidebar_logo = Image.fromarray(sidebar_logo_arr)
cropped_sidebar_logo.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\assets\logo.png")
print("Saved sidebar logo:", cropped_sidebar_logo.size)
