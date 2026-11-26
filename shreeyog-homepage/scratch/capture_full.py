import os
import subprocess

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"

# Let's take a full page screenshot or specific window size / scroll
out_card = os.path.join(out_dir, "projects_card_nath.png")
cmd = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1800",
    "--virtual-time-budget=3000",
    f"--screenshot={out_card}",
    "http://localhost:8080/projects.html"
]
subprocess.run(cmd, capture_output=True, text=True)

out_detail_full = os.path.join(out_dir, "shree_nath_detail_full.png")
cmd2 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,3000",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail_full}",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html"
]
subprocess.run(cmd2, capture_output=True, text=True)

print("Captured projects_card_nath.png:", os.path.exists(out_card), os.path.getsize(out_card) if os.path.exists(out_card) else 0)
print("Captured shree_nath_detail_full.png:", os.path.exists(out_detail_full), os.path.getsize(out_detail_full) if os.path.exists(out_detail_full) else 0)
