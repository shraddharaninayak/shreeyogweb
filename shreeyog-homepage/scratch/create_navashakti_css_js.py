import os

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
src_css = os.path.join(base_dir, "projects", "shree-nath-enclave", "shree-nath-enclave.css")
target_css = os.path.join(base_dir, "projects", "shree-navashakti", "shree-navashakti.css")

with open(src_css, "r", encoding="utf-8") as f:
    css = f.read()

# Replace titles and branding tokens
css = css.replace("SHREE NATH ENCLAVE INTERACTIVE DIGITAL BROCHURE", "SHREE NAVASHAKTI INTERACTIVE DIGITAL BROCHURE")
# Sacred Gold and Crimson Red
css = css.replace("--nk-saffron:           #D32F2F;", "--nk-saffron:           #C41C16;")
css = css.replace("--nk-saffron-hover:     #B71C1C;", "--nk-saffron-hover:     #9A0007;")
css = css.replace("--nk-amber:             #D48B38;", "--nk-amber:             #D4AF37;")

with open(target_css, "w", encoding="utf-8") as f:
    f.write(css)

print("Created shree-navashakti.css:", len(css))

# JS file
src_js = os.path.join(base_dir, "projects", "shree-nath-enclave", "shree-nath-enclave.js")
target_js = os.path.join(base_dir, "projects", "shree-navashakti", "shree-navashakti.js")

with open(src_js, "r", encoding="utf-8") as f:
    js = f.read()

js = js.replace("SHREE NATH ENCLAVE", "SHREE NAVASHAKTI")

with open(target_js, "w", encoding="utf-8") as f:
    f.write(js)

print("Created shree-navashakti.js:", len(js))
