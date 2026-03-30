from playwright.sync_api import sync_playwright

url = "https://www.archdaily.com/1039538/chr-tomters-veg-house-rever-and-drage-architects"
results = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto(url, wait_until="networkidle", timeout=30000)

    paragraphs = page.locator("p")
    count = paragraphs.count()

    for i in range(count):
        text = paragraphs.nth(i).inner_text().strip()
        if text:
            results.append(f"{i+1}. {text}")

    browser.close()

with open("output.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(results))

print("已存到 output.txt")