import os
import pypdf

pdf_path = r"projects/Nath Enclave-brochure/Shree Nath Enclave.pdf"
if os.path.exists(pdf_path):
    reader = pypdf.PdfReader(pdf_path)
    print("Num pages:", len(reader.pages))
    for i, page in enumerate(reader.pages):
        print(f"=== PAGE {i+1} ===")
        txt = page.extract_text()
        if txt:
            print(txt.strip()[:600])
        else:
            print("[No text or scanned]")
else:
    print("PDF not found at", pdf_path)
