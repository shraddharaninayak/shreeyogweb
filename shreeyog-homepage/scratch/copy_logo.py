import shutil

src = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_rich_metallic.png"
dst1 = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\images\projects\logos\shree-nath-enclave-logo.png"

shutil.copyfile(src, dst1)
print(f"Copied {src} to {dst1}")
