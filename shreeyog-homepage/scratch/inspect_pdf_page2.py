import fitz

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\brochure.pdf")
page = doc[1] # Page 2 (0-indexed)
print("Page 2 rect:", page.rect)
# Extract drawings or text
blocks = page.get_text("blocks")
for b in blocks:
    print("Block:", b)

# Also check page 0 (Page 1 cover)
page0 = doc[0]
print("Page 1 rect:", page0.rect)
blocks0 = page0.get_text("blocks")
for b in blocks0:
    print("Page 1 Block:", b)
