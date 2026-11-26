from PIL import Image
im = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-vishwa-logo.png")
print("Vishwa:", im.mode, im.size, "corner:", im.getpixel((0,0)))
im2 = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-samruddhi-park-logo.png")
print("Samruddhi:", im2.mode, im2.size, "corner:", im2.getpixel((0,0)))
