import os

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage"
projects_html_path = os.path.join(base_dir, "projects.html")

with open(projects_html_path, "r", encoding="utf-8") as f:
    content = f.read()

# Let's see the old card markup:
old_card = """<article class="project-card" data-project-id="shree-nath-enclave">
<div class="project-card__media">
<img alt="ShreeNath Enclave — Completed Residential Landmark by Shreeyog Builders" class="project-card__img" loading="lazy" src="images/projects/shree-nath-enclave.svg"/>
<div aria-hidden="true" class="project-card__logo-scrim"></div>
<div class="project-card__logo-badge">
<img alt="ShreeNath Enclave Logo" class="project-card__logo-img" src="images/projects/logos/shree-nath-enclave-logo.svg"/>
</div>
</div>
<div class="project-card__body">
<div class="project-card__details">
<h3 class="project-card__config">Completed Residential Landmark</h3>
<div class="project-card__meta-row">
<span class="project-card__location">
<svg fill="none" height="13" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" width="13"><path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg>
                    Nashik, Maharashtra
                  </span>
<span class="project-card__meta-divider">|</span>
<span class="project-card__status-pill">COMPLETED</span>
</div>
</div>
<div class="project-card__actions">
<button class="project-card__btn-explore project-card__enquire-btn" data-project-name="ShreeNath Enclave" type="button"><span>EXPLORE PROJECT</span><span class="btn-arrow">→</span></button>
<button class="project-card__btn-enquire" data-project-name="ShreeNath Enclave" type="button"><span>ENQUIRE NOW</span></button>
</div>
</div>
</article>"""

new_card = """<article class="project-card" data-project-id="shree-nath-enclave">
<div class="project-card__media">
<img alt="Shree Nath Enclave — Completed Commercial Landmark by Shreeyog Builders" class="project-card__img" loading="lazy" src="images/projects/shree-nath-enclave.jpg"/>
<div aria-hidden="true" class="project-card__logo-scrim"></div>
<div class="project-card__logo-badge">
<img alt="Shree Nath Enclave Logo" class="project-card__logo-img" src="images/projects/logos/shree-nath-enclave-logo.png"/>
</div>
</div>
<div class="project-card__body">
<div class="project-card__details">
<h3 class="project-card__config">Premium Commercial &amp; Office Spaces</h3>
<div class="project-card__meta-row">
<span class="project-card__location">
<svg fill="none" height="13" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" width="13"><path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg>
                    Nashik, Maharashtra
                  </span>
<span class="project-card__meta-divider">|</span>
<span class="project-card__status-pill">COMPLETED</span>
</div>
</div>
<div class="project-card__actions">
<a class="project-card__btn-explore" href="projects/shree-nath-enclave/shree-nath-enclave.html"><span>EXPLORE PROJECT</span><span class="btn-arrow">→</span></a>
<button class="project-card__btn-enquire" data-project-name="Shree Nath Enclave" type="button"><span>ENQUIRE NOW</span></button>
</div>
</div>
</article>"""

# Check count of old_card in content
count = content.count(old_card)
print(f"Found {count} occurrences of old_card")

if count > 0:
    content = content.replace(old_card, new_card)
    with open(projects_html_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Successfully replaced {count} occurrences in projects.html")
else:
    print("Could not find exact old_card string, inspecting actual lines...")
