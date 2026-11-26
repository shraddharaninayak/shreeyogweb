import os
import subprocess

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"

# 1. Projects page cards row 2 (Shree Nath Enclave, Shree Samruddhi, Shree Venkatesh)
out_cards = os.path.join(out_dir, "fixed_projects_card.png")
cmd1 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1800",
    "--virtual-time-budget=3000",
    f"--screenshot={out_cards}",
    "http://localhost:8080/projects.html"
]
subprocess.run(cmd1, capture_output=True, text=True)

# 2. Detail page sidebar
out_detail = os.path.join(out_dir, "fixed_detail_sidebar.png")
cmd2 = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,900",
    "--virtual-time-budget=3000",
    f"--screenshot={out_detail}",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html"
]
subprocess.run(cmd2, capture_output=True, text=True)

print("Captured fixed_projects_card.png:", os.path.exists(out_cards), os.path.getsize(out_cards) if os.path.exists(out_cards) else 0)
print("Captured fixed_detail_sidebar.png:", os.path.exists(out_detail), os.path.getsize(out_detail) if os.path.exists(out_detail) else 0)
