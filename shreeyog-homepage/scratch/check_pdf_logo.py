import fitz

doc = fitz.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\brochure.pdf")
for i in range(min(3, len(doc))):
    page = doc[i]
    images = page.get_images()
    print(f"Page {i+1} has {len(images)} embedded images:")
    for img_info in images:
        xref = img_info[0]
        base_img = doc.extract_image(xref)
        print(f"  xref {xref}: format {base_img['ext']}, {base_img['width']}x{base_img['height']}, colorspace {base_img['colorspace']}")
