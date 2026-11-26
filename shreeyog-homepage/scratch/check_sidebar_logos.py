from PIL import Image

for path in [
    r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\anant-brochure\assets\logo.png",
    r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\bramhand-brochure\assets\logo.png",
    r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\safalya-brochure\assets\images\safalya-logo.png"
]:
    try:
        im = Image.open(path)
        print(path, im.mode, im.size, "corner:", im.getpixel((0,0)))
    except Exception as e:
        print(path, e)
