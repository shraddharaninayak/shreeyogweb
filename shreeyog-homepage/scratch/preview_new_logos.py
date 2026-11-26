from PIL import Image
import numpy as np

elev = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\shree-nath-enclave.jpg").convert("RGBA")
card_w, card_h = 420, 250
scale = max(card_w / elev.width, card_h / elev.height)
elev_resized = elev.resize((int(elev.width * scale), int(elev.height * scale)), Image.Resampling.LANCZOS)
x_off = (elev_resized.width - card_w) // 2
y_off = int((elev_resized.height - card_h) * 0.48) # center 48%
bg_card = elev_resized.crop((x_off, y_off, x_off + card_w, y_off + card_h))

# Soft white scrim
scrim_arr = np.zeros((card_h, card_w, 4), dtype=np.uint8)
scrim_w_pct = 0.70 * card_w
scrim_h_pct = 0.65 * card_h
for y in range(card_h):
    for x in range(card_w):
        dx = x / scrim_w_pct
        dy = y / scrim_h_pct
        dist = np.sqrt(dx**2 + dy**2)
        if dist < 0.45:
            a = 0.95 - (dist / 0.45) * (0.95 - 0.60)
        elif dist < 0.80:
            a = 0.60 - ((dist - 0.45) / 0.35) * 0.60
        else:
            a = 0.0
        scrim_arr[y, x] = [255, 255, 255, int(a * 255)]
scrim = Image.fromarray(scrim_arr)
base_with_scrim = Image.alpha_composite(bg_card, scrim)

for name in ['orig_colors', 'orig_with_shadow', 'rich_metallic']:
    logo = Image.open(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/logo_{name}.png")
    # scale logo to max height 48px
    scale_l = 48.0 / logo.height
    logo_resized = logo.resize((int(logo.width * scale_l), 48), Image.Resampling.LANCZOS)
    
    comp = base_with_scrim.copy()
    comp.paste(logo_resized, (20, 18), logo_resized)
    comp.save(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/comp_{name}.png")

print("Saved comp_orig_colors.png, comp_orig_with_shadow.png, comp_rich_metallic.png")
