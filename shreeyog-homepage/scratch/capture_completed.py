import os
import subprocess
from PIL import Image

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\navashakti_verification"
os.makedirs(out_dir, exist_ok=True)

out_completed = os.path.join(out_dir, "completed_projects_tab.png")
cmd = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,2400",
    "--virtual-time-budget=3000",
    f"--screenshot={out_completed}",
    "http://localhost:8080/projects.html?tab=completed"
]
subprocess.run(cmd, capture_output=True, text=True)

if os.path.exists(out_completed):
    im = Image.open(out_completed)
    print("Full image size:", im.size)
    # Crop the rows of completed projects
    # Let's crop row 2 & 3
    crop = im.crop((80, 800, 1360, 2100))
    crop_path = os.path.join(out_dir, "completed_grid_crop.png")
    crop.save(crop_path)
    print("Cropped successfully to:", crop_path)
