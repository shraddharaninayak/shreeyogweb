import os
import subprocess

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"

out_mobile_card = os.path.join(out_dir, "fixed_projects_card_mobile.png")
cmd = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=375,2500",
    "--virtual-time-budget=3000",
    f"--screenshot={out_mobile_card}",
    "http://localhost:8080/projects.html"
]
subprocess.run(cmd, capture_output=True, text=True)
print("Captured mobile card:", os.path.exists(out_mobile_card))
