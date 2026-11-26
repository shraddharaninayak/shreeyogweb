from PIL import Image, ImageFilter
import numpy as np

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
alpha = np.clip((dist_from_white - 8.0) / (35.0 - 8.0), 0.0, 1.0) * 255.0

# Version 1: Original colors untouched! Un-premultiply white at edges only
v1 = cropped.copy()
v1[:, :, 3] = alpha.astype(np.uint8)
a_norm = np.maximum(alpha / 255.0, 0.01)
for c in range(3):
    unblended = (cropped[:, :, c].astype(float) - (1.0 - a_norm) * 255.0) / a_norm
    v1[:, :, c] = np.clip(unblended, 0, 255).astype(np.uint8)

img_v1 = Image.fromarray(v1)
img_v1.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_orig_colors.png")

# Version 2: Original colors with a subtle dark drop shadow / edge outline for high contrast against any background
# Create a subtle shadow
shadow = Image.new("RGBA", img_v1.size, (0, 0, 0, 0))
# extract alpha of v1
alpha_mask = img_v1.split()[3]
# black image with alpha_mask
black_sil = Image.new("RGBA", img_v1.size, (20, 25, 30, 255))
black_sil.putalpha(alpha_mask)
# blur shadow slightly
blurred_shadow = black_sil.filter(ImageFilter.GaussianBlur(radius=1.5))
# shift shadow by 1px
shadow_canvas = Image.new("RGBA", (img_v1.width + 4, img_v1.height + 4), (0, 0, 0, 0))
shadow_canvas.paste(blurred_shadow, (3, 3), blurred_shadow)

# Composite img_v1 over shadow
v2_comp = Image.new("RGBA", shadow_canvas.size, (0, 0, 0, 0))
v2_comp.paste(shadow_canvas, (0, 0), shadow_canvas)
v2_comp.paste(img_v1, (2, 2), img_v1)
v2_comp.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_orig_with_shadow.png")

# Version 3: Rich original metallic colors (red arrow vivid #EC1C24, silver letters enhanced slightly with clean contrast)
# In original logo: red arrow is R>160, B<120.
# The letters are silver-grey. If we make sure the letters have strong metallic tones (#687078 to #9098A0)
v3 = v1.copy()
is_red = (v3[:, :, 0] > 160) & (v3[:, :, 2] < 120) & (v3[:, :, 3] > 30)
is_text = (~is_red) & (v3[:, :, 3] > 20)
# Original text has mean RGB around 180. If we scale slightly by 0.72, it becomes ~130 (rich metallic chrome)
for c in range(3):
    text_ch = v3[:, :, c].astype(float)
    v3[:, :, c] = np.where(is_text, np.clip(text_ch * 0.72, 70, 160).astype(np.uint8), v3[:, :, c])

img_v3 = Image.fromarray(v3)
img_v3.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_rich_metallic.png")

print("Generated logo_orig_colors.png, logo_orig_with_shadow.png, logo_rich_metallic.png")
