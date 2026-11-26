from PIL import Image

logo_path = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-nath-enclave-logo.png"
img = Image.open(logo_path)
print("Mode:", img.mode, "Size:", img.size)

# Check corners
if img.mode == 'RGBA':
    print("Corner top-left pixel:", img.getpixel((0, 0)))
elif img.mode == 'RGB':
    print("Corner top-left pixel (no alpha!):", img.getpixel((0, 0)))
