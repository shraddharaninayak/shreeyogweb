import asyncio
import os
from playwright.async_api import async_playwright

output_dir = r"C:\Users\nshra\.gemini\antigravity\brain\cca13ce3-cf97-425b-b874-fae51c471588\navashakti_verification"
os.makedirs(output_dir, exist_ok=True)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        
        # 1. Desktop Detail Page
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("http://localhost:8080/projects/shree-navashakti/shree-navashakti.html", wait_until="networkidle")
        await page.screenshot(path=os.path.join(output_dir, "desktop_detail_overview.png"))
        
        # Scroll to floor plans
        await page.evaluate("window.scrollTo(0, 1600)")
        await asyncio.sleep(0.5)
        await page.screenshot(path=os.path.join(output_dir, "desktop_detail_plans.png"))
        
        # Scroll to amenities
        await page.evaluate("window.scrollTo(0, 3200)")
        await asyncio.sleep(0.5)
        await page.screenshot(path=os.path.join(output_dir, "desktop_detail_amenities.png"))
        
        # 2. Mobile Detail Page
        page_mobile = await browser.new_page(viewport={"width": 375, "height": 812})
        await page_mobile.goto("http://localhost:8080/projects/shree-navashakti/shree-navashakti.html", wait_until="networkidle")
        await page_mobile.screenshot(path=os.path.join(output_dir, "mobile_detail_overview.png"))
        
        # 3. Projects Page - Completed Projects section showing Shree Navashakti card
        projects_page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await projects_page.goto("http://localhost:8080/projects.html", wait_until="networkidle")
        
        # Switch to Completed tab
        completed_tab = await projects_page.query_selector("button[data-filter='completed']")
        if completed_tab:
            await completed_tab.click()
            await asyncio.sleep(0.5)
            
        # Target the shree-navshakti card
        card = await projects_page.query_selector("article[data-project-id='shree-navshakti']")
        if card:
            await card.scroll_into_view_if_needed()
            await asyncio.sleep(0.5)
            await card.screenshot(path=os.path.join(output_dir, "navashakti_projects_card.png"))
            
            # Also capture the whole viewport with surrounding cards (like Samruddhi Park / Shree Swarup)
            await projects_page.screenshot(path=os.path.join(output_dir, "projects_completed_grid.png"))
            
        await browser.close()
        print("Screenshots captured successfully!")

asyncio.run(main())
