import fitz

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\brochure.pdf")
p0 = doc[0]
rect = fitz.Rect(1000, 150, 1600, 600)
pix = p0.get_pixmap(clip=rect, dpi=200, alpha=True)
pix.save(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\navashakti_pdf_logo_crop.png")
print("Saved navashakti_pdf_logo_crop.png")
