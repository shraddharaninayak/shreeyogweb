from PIL import Image

for name in ['orig_colors', 'orig_with_shadow', 'rich_metallic']:
    im = Image.open(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/comp_{name}.png")
    # crop top-left (0, 0, 220, 100)
    crop = im.crop((0, 0, 220, 100))
    crop_2x = crop.resize((crop.width * 2, crop.height * 2), Image.Resampling.NEAREST)
    crop_2x.save(f"d:/INTERNSHIPS/SOCIAL MEDIA MANANGMENT[SKILLNEX]/WEBSITES/ShreeyogBuilders/shreeyog-homepage/scratch/zoom_{name}.png")

print("Saved zoomed crops.")
