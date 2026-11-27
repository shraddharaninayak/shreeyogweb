import os
import subprocess
from PIL import Image

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\kala_verification"
os.makedirs(out_dir, exist_ok=True)

# 1. Detail page desktop overview
out_detail = os.path.join(out_dir, "kala_detail_desktop.png")
cmd1 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1100",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail}",
    "http://localhost:8080/projects/shree-kala/shree-kala.html"
]
subprocess.run(cmd1, capture_output=True, text=True)

# 1b. Detail page footer
out_footer = os.path.join(out_dir, "kala_detail_footer.png")
cmd1b = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1100",
    "--virtual-time-budget=3000",
    f"--screenshot={out_footer}",
    "http://localhost:8080/projects/shree-kala/shree-kala.html#compliance"
]
subprocess.run(cmd1b, capture_output=True, text=True)

# 2. Detail page mobile
out_detail_mobile = os.path.join(out_dir, "kala_detail_mobile.png")
cmd2 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=375,812",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail_mobile}",
    "http://localhost:8080/projects/shree-kala/shree-kala.html"
]
subprocess.run(cmd2, capture_output=True, text=True)

# 3. Completed Projects Tab showing Shree Kala Card
out_completed = os.path.join(out_dir, "completed_projects_tab.png")
cmd3 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,2400",
    "--virtual-time-budget=3000",
    f"--screenshot={out_completed}",
    "http://localhost:8080/projects.html?tab=completed"
]
subprocess.run(cmd3, capture_output=True, text=True)

# 4. Crop the grid row containing Shree Kala
if os.path.exists(out_completed):
    im = Image.open(out_completed)
    print("Full completed projects screenshot:", im.size)
    # The completed projects are lower down on the page
    # Let's crop from y=1200 to 2300
    crop = im.crop((80, 1100, 1360, 2200))
    crop_path = os.path.join(out_dir, "completed_kala_crop.png")
    crop.save(crop_path)
    print("Saved completed_kala_crop.png")

print("Detail Desktop:", os.path.exists(out_detail), os.path.getsize(out_detail) if os.path.exists(out_detail) else 0)
print("Detail Mobile:", os.path.exists(out_detail_mobile), os.path.getsize(out_detail_mobile) if os.path.exists(out_detail_mobile) else 0)
print("Completed Tab:", os.path.exists(out_completed), os.path.getsize(out_completed) if os.path.exists(out_completed) else 0)
