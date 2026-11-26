import os

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
anant_css_path = os.path.join(base_dir, "projects", "anant-brochure", "anant-brochure.css")
target_css_path = os.path.join(base_dir, "projects", "shree-nath-enclave", "shree-nath-enclave.css")

with open(anant_css_path, "r", encoding="utf-8") as f:
    css = f.read()

# Replace header comments and branding colors
css = css.replace("SHREE ANANT INTERACTIVE DIGITAL BROCHURE", "SHREE NATH ENCLAVE INTERACTIVE DIGITAL BROCHURE")
css = css.replace("--nk-saffron:           #F15A24;", "--nk-saffron:           #D32F2F;")
css = css.replace("--nk-saffron-hover:     #D94A17;", "--nk-saffron-hover:     #B71C1C;")
css = css.replace("--nk-saffron-dark:      #B83B0E;", "--nk-saffron-dark:      #9A0007;")
css = css.replace("rgba(241, 90, 36,", "rgba(211, 47, 47,")

with open(target_css_path, "w", encoding="utf-8") as f:
    f.write(css)

print("Created shree-nath-enclave.css:", len(css), "bytes")

# Now JS
anant_js_path = os.path.join(base_dir, "projects", "anant-brochure", "anant-brochure.js")
target_js_path = os.path.join(base_dir, "projects", "shree-nath-enclave", "shree-nath-enclave.js")

with open(anant_js_path, "r", encoding="utf-8") as f:
    js = f.read()

js = js.replace("SHREE ANANT", "SHREE NATH ENCLAVE")

with open(target_js_path, "w", encoding="utf-8") as f:
    f.write(js)

print("Created shree-nath-enclave.js:", len(js), "bytes")
