import os
import subprocess

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"

# Capture from 3000px onwards or with a taller height
out_bottom = os.path.join(out_dir, "shree_nath_plans_and_specs.png")
cmd = [
    edge_path,
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,6500",
    "--virtual-time-budget=3000",
    f"--screenshot={out_bottom}",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html"
]
subprocess.run(cmd, capture_output=True, text=True)
print("Captured shree_nath_plans_and_specs.png:", os.path.exists(out_bottom), os.path.getsize(out_bottom) if os.path.exists(out_bottom) else 0)
