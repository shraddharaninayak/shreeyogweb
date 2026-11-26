from PIL import Image
import glob
import os

logos = glob.glob(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\*.png")
for l in logos:
    im = Image.open(l)
    print(os.path.basename(l), im.mode, im.size, "corner:", im.getpixel((0,0)))
