import pypdf

pdf_path = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\Shree Navashakti Brochure\Shree Navashakti Brochure .pdf"
reader = pypdf.PdfReader(pdf_path)
for i, page in enumerate(reader.pages):
    print(f"******************** PAGE {i+1} ********************")
    print(page.extract_text())
