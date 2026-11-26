from PIL import Image
import numpy as np

im_user = Image.open(r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\.user_uploaded\media_1795698016510_e3c745bd.png")
print("User uploaded logo size:", im_user.size)

im_pdf = Image.open(r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\scratch\logo_p2_crop.png")
print("PDF Page 2 crop size:", im_pdf.size)
