from PIL import Image
import numpy as np

elev = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\shree-nath-enclave.jpg").convert("RGBA")
# Target card media is 400x250 with cover object-fit
card_w, card_h = 420, 250
# Resize elevation to cover 420x250
# elev is 787x656
scale = max(card_w / elev.width, card_h / elev.height)
elev_resized = elev.resize((int(elev.width * scale), int(elev.height * scale)), Image.Resampling.LANCZOS)
# Center crop to 420x250
x_off = (elev_resized.width - card_w) // 2
y_off = int((elev_resized.height - card_h) * 0.18) # 18-20% object-position
bg_card = elev_resized.crop((x_off, y_off, x_off + card_w, y_off + card_h))

# Create white scrim: radial-gradient(ellipse at 0% 0%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0) 80%)
scrim = Image.new("RGBA", (card_w, card_h), (255, 255, 255, 0))
scrim_arr = np.zeros((card_h, card_w, 4), dtype=np.uint8)
scrim_w_pct = 0.70 * card_w
scrim_h_pct = 0.65 * card_h
for y in range(card_h):
    for x in range(card_w):
        # ellipse normalized dist
        dx = x / scrim_w_pct
        dy = y / scrim_h_pct
        dist = np.sqrt(dx**2 + dy**2)
        if dist < 0.45:
            a = 0.92 - (dist / 0.45) * (0.92 - 0.50)
        elif dist < 0.80:
            a = 0.50 - ((dist - 0.45) / 0.35) * 0.50
        else:
            a = 0.0
        scrim_arr[y, x] = [255, 255, 255, int(a * 255)]
scrim = Image.fromarray(scrim_arr)

# Composite scrim over bg_card
base_with_scrim = Image.alpha_composite(bg_card, scrim)

# Now composite each logo variation at top: 1.15rem (~18px), left: 1.25rem (~20px)
for var_name in ['A', 'B', 'C']:
    logo = Image.open(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/logo_transparent_var{var_name}.png")
    # scale logo so max height is ~48px
    logo_scale = 48.0 / logo.height
    logo_resized = logo.resize((int(logo.width * logo_scale), 48), Image.Resampling.LANCZOS)
    
    comp = base_with_scrim.copy()
    comp.paste(logo_resized, (20, 18), logo_resized)
    comp.save(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/preview_card_var{var_name}.png")

print("Saved preview_card_varA.png, preview_card_varB.png, preview_card_varC.png")
