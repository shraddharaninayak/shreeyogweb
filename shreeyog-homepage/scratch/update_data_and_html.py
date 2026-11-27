import os

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"

# 1. Update projects-data.js
data_file = os.path.join(base_dir, "projects-data.js")
with open(data_file, "r", encoding="utf-8") as f:
    data_content = f.read()

kala_entry = """  {
    id: 'shree-kala',
    name: 'ShreeKala',
    category: 'completed',
    logo: 'images/projects/logos/shree-kala-logo.png',
    image: 'images/projects/shree-kala.jpg',
    shortDescription: 'Completed 2 BHK luxurious residences at Shree Ram Chowk, Ekta Colony, Rane Nagar, Nashik by Shreeyog Builders.',
    location: 'Rane Nagar, Nashik',
    brochure: 'projects/shree-kala/brochure.pdf',
    projectDetailsUrl: 'projects/shree-kala/shree-kala.html'
  },"""

# Insert before shree-swarup or right after shree-navshakti
if "id: 'shree-kala'" not in data_content:
    if "id: 'shree-navshakti'," in data_content:
        # Insert after shree-navshakti's closing brace
        parts = data_content.split("projectDetailsUrl: 'projects/shree-navashakti/shree-navashakti.html'\n  },")
        if len(parts) == 2:
            data_content = parts[0] + "projectDetailsUrl: 'projects/shree-navashakti/shree-navashakti.html'\n  },\n\n" + kala_entry + parts[1]
            with open(data_file, "w", encoding="utf-8") as f:
                f.write(data_content)
            print("Successfully inserted shree-kala after shree-navshakti in projects-data.js")
        else:
            print("Could not split by shree-navshakti closing")
    else:
        print("shree-navshakti not found in projects-data.js")
else:
    print("shree-kala already in projects-data.js")

# 2. Update projects.html
html_file = os.path.join(base_dir, "projects.html")
with open(html_file, "r", encoding="utf-8") as f:
    html_content = f.read()

card_markup = """<article class="project-card" data-project-id="shree-kala">
<div class="project-card__media" style="background: #EDE7DC !important; padding: 0 !important;">
<img alt="Shree Kala Apartment — Completed Residential Landmark by Shreeyog Builders" class="project-card__img" loading="lazy" src="images/projects/shree-kala.jpg" style="width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: center 30% !important; padding: 0 !important; display: block !important;"/>
<div aria-hidden="true" class="project-card__logo-scrim"></div>
<div class="project-card__logo-badge">
<img alt="Shree Kala Logo" class="project-card__logo-img" src="images/projects/logos/shree-kala-logo.png"/>
</div>
</div>
<div class="project-card__body">
<div class="project-card__details">
<h3 class="project-card__config">2 BHK Luxurious Flats</h3>
<div class="project-card__meta-row">
<span class="project-card__location">
<svg fill="none" height="13" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" width="13"><path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg>
                    Rane Nagar, Nashik
                  </span>
<span class="project-card__meta-divider">|</span>
<span class="project-card__status-pill">COMPLETED</span>
</div>
</div>
<div class="project-card__actions">
<a class="project-card__btn-explore" href="projects/shree-kala/shree-kala.html"><span>EXPLORE PROJECT</span><span class="btn-arrow">→</span></a>
<button class="project-card__btn-enquire" data-project-name="Shree Kala" type="button"><span>ENQUIRE NOW</span></button>
</div>
</div>
</article>"""

if 'data-project-id="shree-kala"' not in html_content:
    # Insert right after shree-navshakti article
    navshakti_close = '</article>\n<article class="project-card" data-project-id="shree-swarup">'
    if navshakti_close in html_content:
        html_content = html_content.replace(navshakti_close, f'</article>\n{card_markup}\n<article class="project-card" data-project-id="shree-swarup">', 1)
        print("Inserted shree-kala card before shree-swarup in projects.html")
    else:
        print("navshakti_close boundary not found in projects.html")
        
    # Also add option to lead project select
    target_option = '<option value="Shree Navshakti">Shree Navshakti (Delivered)</option>'
    if target_option in html_content:
        html_content = html_content.replace(target_option, f'{target_option}\n<option value="Shree Kala">Shree Kala (Delivered)</option>', 1)
        print("Added Shree Kala option to leadProject select in projects.html")

    with open(html_file, "w", encoding="utf-8") as f:
        f.write(html_content)
    print("Saved updated projects.html")
else:
    print("shree-kala card already in projects.html")
