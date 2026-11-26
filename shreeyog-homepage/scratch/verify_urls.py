import urllib.request

urls = [
    "http://localhost:8080/projects.html",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.html",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.css",
    "http://localhost:8080/projects/shree-nath-enclave/shree-nath-enclave.js",
    "http://localhost:8080/projects/shree-nath-enclave/brochure.pdf",
    "http://localhost:8080/projects/shree-nath-enclave/assets/logo.png",
    "http://localhost:8080/projects/shree-nath-enclave/assets/images/elevation.jpg",
    "http://localhost:8080/projects/shree-nath-enclave/assets/images/ground-basement-plan.jpg",
    "http://localhost:8080/projects/shree-nath-enclave/assets/images/location-map.jpg",
    "http://localhost:8080/images/projects/shree-nath-enclave.jpg",
    "http://localhost:8080/images/projects/logos/shree-nath-enclave-logo.png"
]

for url in urls:
    try:
        req = urllib.request.Request(url, method='HEAD')
        with urllib.request.urlopen(req) as resp:
            print(f"OK ({resp.status}) - {url} [{resp.headers.get('Content-Length', 'unknown')} bytes]")
    except Exception as e:
        print(f"FAILED - {url}: {e}")
