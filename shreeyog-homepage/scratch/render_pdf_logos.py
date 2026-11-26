import fitz

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\brochure.pdf")
page0 = doc[0] # Page 1

# The logo is around (1680, 680, 2020, 880) on page 1
# Let's inspect the drawings and images in this region
rect = fitz.Rect(1650, 650, 2050, 900)
pix = page0.get_pixmap(clip=rect, dpi=300, alpha=True)
pix.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_p1_crop.png")
print("Saved logo_p1_crop.png, size:", pix.width, pix.height)

# Also check around (480, 150, 680, 280)
rect2 = fitz.Rect(480, 150, 680, 280)
pix2 = page0.get_pixmap(clip=rect2, dpi=300, alpha=True)
pix2.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_p1_crop2.png")
print("Saved logo_p1_crop2.png, size:", pix2.width, pix2.height)

# Also check page 2 (1450, 400, 1800, 600)
page1 = doc[1]
rect3 = fitz.Rect(1450, 400, 1800, 620)
pix3 = page1.get_pixmap(clip=rect3, dpi=300, alpha=True)
pix3.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_p2_crop.png")
print("Saved logo_p2_crop.png, size:", pix3.width, pix3.height)
