import os
import pypdf

pdf_path = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\Shree Navashakti Brochure\Shree Navashakti Brochure .pdf"

if os.path.exists(pdf_path):
    reader = pypdf.PdfReader(pdf_path)
    print("Num pages in Shree Navashakti PDF:", len(reader.pages))
    for i, page in enumerate(reader.pages):
        print(f"=== PAGE {i+1} ===")
        txt = page.extract_text()
        if txt:
            print(txt.strip()[:600])
        else:
            print("[No text / scanned image]")
else:
    print("PDF not found at", pdf_path)
