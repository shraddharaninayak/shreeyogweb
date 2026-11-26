import os
import subprocess
from PIL import Image

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\navashakti_verification"
os.makedirs(out_dir, exist_ok=True)

# 1. Detail page desktop
out_detail = os.path.join(out_dir, "navashakti_detail_desktop.png")
cmd1 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1100",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail}",
    "http://localhost:8080/projects/shree-navashakti/shree-navashakti.html"
]
subprocess.run(cmd1, capture_output=True, text=True)

# 2. Detail page mobile
out_detail_mobile = os.path.join(out_dir, "navashakti_detail_mobile.png")
cmd2 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=375,812",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail_mobile}",
    "http://localhost:8080/projects/shree-navashakti/shree-navashakti.html"
]
subprocess.run(cmd2, capture_output=True, text=True)

# 3. Projects page (with window tall enough to capture Completed Projects section)
out_projects = os.path.join(out_dir, "navashakti_projects_page.png")
cmd3 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,2400",
    "--virtual-time-budget=3000",
    f"--screenshot={out_projects}",
    "http://localhost:8080/projects.html"
]
subprocess.run(cmd3, capture_output=True, text=True)

print("Detail Desktop:", os.path.exists(out_detail), os.path.getsize(out_detail) if os.path.exists(out_detail) else 0)
print("Detail Mobile:", os.path.exists(out_detail_mobile), os.path.getsize(out_detail_mobile) if os.path.exists(out_detail_mobile) else 0)
print("Projects Page:", os.path.exists(out_projects), os.path.getsize(out_projects) if os.path.exists(out_projects) else 0)
