import re
from playwright.sync_api import Page, expect

def test_has_title(page: Page):
    page.goto("https://playwright.dev/")

    # Expect a title "to contain" a substring.
    expect(page).to_have_title(re.compile("Playwright"))

def test_get_started_link(page: Page):
    page.goto("https://playwright.dev/")

    # Click the get started link.
    page.get_by_role("link", name="Get started").click()

    # Expects page to have a heading with the name of Installation.
    expect(page.get_by_role("heading", name="Installation")).to_be_visible()
    


def test_example(page: Page) -> None:
    page.goto("https://dev.gensomsolar.com/login")
    page.get_by_role("textbox", name="Email Address Password").click()
    page.get_by_role("textbox", name="Email Address Password").fill("bikash.sahoo@sharajman.com")
    page.get_by_role("textbox", name="Password", exact=True).click()
    page.get_by_role("textbox", name="Password", exact=True).fill("Stplnoida@1234")
    page.locator("a").click()
    page.get_by_role("button", name="Login").click()
    expect(page.locator("h1")).to_contain_text("Good Evening, Bikash Sahoo")
    expect(page.locator("app-solar-plant-dashboard").get_by_text("Overview Dashboard")).to_be_visible()
    # expect(page.locator("app-solar-plant-dashboard")).to_match_aria_snapshot("- text: /\\d+/")
    page.get_by_text("RT-RJ-JOD").click()
    page.get_by_text("Inverter 1").click()
    page.goto("https://dev.gensomsolar.com/single-plant/1")
    page.get_by_role("button", name="Weather Dashboard").click()
    page.get_by_role("tab", name="Next 7 Days Forecast").click()
    page.locator("a").filter(has_text="Dashboard").nth(2).click()
    page.get_by_role("link", name=" Inverter Performance").click()
    page.get_by_text("Kishangarh").click()
    expect(page.locator("app-inverter-performance-dashboard")).to_contain_text("Inverter Specific Yield Performance")
    page.locator("li:nth-child(6) > .nav-link").click()
    page.get_by_role("button").nth(4).click()
    expect(page.get_by_role("alert", name="Successfully logged out.")).to_contain_text("Successfully logged out.")
    

def testautomationsite(page:Page):
    
    
    
    pass
