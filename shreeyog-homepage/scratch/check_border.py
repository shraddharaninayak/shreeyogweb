from PIL import Image
im = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\shree-nath-enclave.jpg")
print("Size:", im.size)
print("Top left (0,0):", im.getpixel((0,0)))
print("Middle left (0, 300):", im.getpixel((0, 300)))
print("Bottom left (0, 600):", im.getpixel((0, 600)))
print("Top right (w-1, 0):", im.getpixel((im.width-1, 0)))
print("Middle right (w-1, 300):", im.getpixel((im.width-1, 300)))
