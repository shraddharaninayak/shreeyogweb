import os

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
data_js_path = os.path.join(base_dir, "projects-data.js")

with open(data_js_path, "r", encoding="utf-8") as f:
    content = f.read()

target = """    id: 'shree-nath-enclave',



    name: 'ShreeNath Enclave',



    category: 'completed',



    image: 'images/projects/shree-nath-enclave.svg',



    shortDescription: 'Completed residential enclave by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: '',



    projectDetailsUrl: 'projects/completed/#shree-nath-enclave'"""

replacement = """    id: 'shree-nath-enclave',

    name: 'ShreeNath Enclave',

    category: 'completed',

    logo: 'images/projects/logos/shree-nath-enclave-logo.png',

    image: 'images/projects/shree-nath-enclave.jpg',

    shortDescription: 'Premium commercial and office spaces by Shreeyog Builders and Land Developers.',

    location: 'Behind Archit Centre, Mumbai Naka, Nashik',

    brochure: 'projects/shree-nath-enclave/brochure.pdf',

    projectDetailsUrl: 'projects/shree-nath-enclave/shree-nath-enclave.html'"""

if target in content:
    content = content.replace(target, replacement, 1)
    with open(data_js_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Successfully updated projects-data.js")
else:
    print("Target not found in projects-data.js")
