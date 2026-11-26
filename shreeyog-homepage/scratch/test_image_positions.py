from PIL import Image

img = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\shree-nath-enclave.jpg")
print("Elevation size:", img.size)

# Let's test different object-position crops at container aspect ratios (380x250, 420x250)
for w, h in [(380, 250), (420, 250)]:
    for pos_pct in [0.0, 0.15, 0.25, 0.35, 0.50, 0.70, 1.0]:
        scale = max(w / img.width, h / img.height)
        new_w = int(img.width * scale)
        new_h = int(img.height * scale)
        scaled = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        # position
        x_crop = int((new_w - w) * 0.5)
        y_crop = int((new_h - h) * pos_pct)
        
        cropped = scaled.crop((x_crop, y_crop, x_crop + w, y_crop + h))
        cropped.save(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/crop_{w}x{h}_pos{int(pos_pct*100)}.png")

print("Saved test crops.")
