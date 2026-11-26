import os
import subprocess
import time

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\nath_verification"
os.makedirs(out_dir, exist_ok=True)

targets = [
    {
        "name": "desktop_overview.png",
        "url": "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html",
        "size": "1440,900"
    },
    {
        "name": "desktop_plans.png",
        "url": "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html#ground-plan",
        "size": "1440,900"
    },
    {
        "name": "desktop_specs.png",
        "url": "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html#specifications",
        "size": "1440,900"
    },
    {
        "name": "mobile_overview.png",
        "url": "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html",
        "size": "375,812"
    },
    {
        "name": "projects_card.png",
        "url": "http://localhost:8080/projects.html#highlighted",
        "size": "1440,900"
    }
]

for t in targets:
    out_file = os.path.join(out_dir, t["name"])
    cmd = [
        edge_path,
        "--headless=new",
        "--disable-gpu",
        f"--window-size={t['size']}",
        "--virtual-time-budget=4000",
        f"--screenshot={out_file}",
        t["url"]
    ]
    print(f"Capturing {t['name']} from {t['url']} at {t['size']}...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if os.path.exists(out_file) and os.path.getsize(out_file) > 0:
        print(f" -> SUCCESS: {out_file} ({os.path.getsize(out_file)} bytes)")
    else:
        print(f" -> FAILED: {out_file}")

print("All screenshots captured.")
