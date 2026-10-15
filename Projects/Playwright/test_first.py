from playwright.sync_api import Page, expect

def test_demo(browser_page: Page):
    browser_page.goto("https://dev.gensomsolar.com/login")
    expect(browser_page).to_have_title("Login")
    print("Chromium opened successfully.")
