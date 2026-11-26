import fitz

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\brochure.pdf")
p0 = doc[0]
rect = fitz.Rect(0, 0, p0.rect.width, p0.rect.height)
blocks = p0.get_text("blocks")
for b in blocks:
    if "Navshakti" in b[4] or "SHREE" in b[4] or "LUXURIOUS" in b[4]:
        print("Block:", b)
