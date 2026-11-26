import os
import subprocess
from PIL import Image

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"

# 1. Projects page screenshot
full_shot = os.path.join(out_dir, "live_projects_page.png")
cmd1 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1800",
    "--virtual-time-budget=3000",
    f"--screenshot={full_shot}",
    "http://localhost:8080/projects.html"
]
subprocess.run(cmd1, capture_output=True, text=True)

if os.path.exists(full_shot):
    im = Image.open(full_shot)
    print("Full shot size:", im.size)
    # The cards are located around y: 900 to 1500, x: 80 to 1360
    # Let's crop cards 4 (Nath) and 5 (Samruddhi)
    # At 1440px wide, 3 columns:
    # Col 1: x ~100 to 480
    # Col 2: x ~510 to 890
    # Row 2 y: ~1100 to 1600
    crop_nath_sam = im.crop((80, 1100, 920, 1620))
    side_by_side_path = os.path.join(out_dir, "side_by_side_nath_and_samruddhi.png")
    crop_nath_sam.save(side_by_side_path)
    print("Saved side-by-side comparison:", side_by_side_path)
