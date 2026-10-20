from pathlib import Path
import re
from playwright.sync_api import expect


def test_desktop_navigation_projects_download_and_theme(page, site_url, tmp_path):
    page.set_viewport_size({"width": 1440, "height": 1000})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(site_url)
    expect(page.get_by_role("heading", level=1)).to_have_text("Confidence inevery release.")
    hero_tool = page.locator(".quality-studio .studio-playwright")
    expect(hero_tool).to_have_attribute("href", "https://playwright.dev/")
    hero_tool.hover()
    expect(hero_tool.locator("img")).to_have_css("transform", re.compile(r"matrix\(1\.12"))
    expect(page.get_by_text("Hi, I’m Bikash Chandra Sahoo.")).to_be_visible()
    page.get_by_role("navigation").get_by_role("link", name="About", exact=True).click()
    expect(page).to_have_url(re.compile(r"#about$"))
    expect(page.get_by_text("I'm Bikash, a QA engineer", exact=False)).to_be_visible()
    expect(page.get_by_role("link", name="LinkedIn").first).to_have_attribute(
        "href", "https://www.linkedin.com/in/bikash-sahoo-57b0b6213")
    page.get_by_role("navigation").get_by_role("link", name="Expertise", exact=True).click()
    expect(page.locator("#expertise").get_by_text("Playwright", exact=True)).to_be_visible()
    expect(page.locator("#expertise").get_by_text("Behave BDD", exact=True)).to_be_visible()
    page.get_by_role("navigation").get_by_role("link", name="Experience", exact=True).click()
    expect(page.get_by_role("heading", name="QA Engineer", exact=True)).to_be_visible()
    page.get_by_text("Explore performance & security work").click()
    expect(page.get_by_text("Ran JMeter load tests", exact=False)).to_be_visible()
    solar = page.get_by_role("article", name="Solar operations platform")
    expect(solar.get_by_role("heading", name="The outcome")).to_be_visible()
    expect(solar.get_by_text("95%+ test coverage", exact=False)).to_be_visible()
    power = page.get_by_role("article", name="Power trading & energy management")
    expect(power.get_by_text("100+ modules", exact=False)).to_be_visible()
    expect(page.locator("#work .project-visual")).to_have_count(0)
    page.get_by_role("button", name="03 Page objects").click()
    expect(page.get_by_text("Page Object Model separates", exact=False)).to_be_visible()
    with page.expect_download() as download:
        page.get_by_role("link", name="Download resume").click()
    assert download.value.suggested_filename.endswith(".docx")
    download.value.save_as(tmp_path / "resume.docx")
    assert (tmp_path / "resume.docx").stat().st_size > 1000
    page.get_by_role("button", name="Switch to light theme").click()
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    page.get_by_role("button", name="Switch to dark theme").click()
    assert not errors


def test_contact_validation_and_real_submission(page, site_url):
    page.goto(site_url + "/#contact")
    form = page.get_by_role("form", name="Contact Bikash")
    form.get_by_role("button", name="Send message").click()
    expect(form.get_by_text("Please enter at least 2 characters.")).to_be_visible()
    form.get_by_label("Your name").fill("Portfolio E2E Test")
    form.get_by_label("Email address").fill("qa-check@example.com")
    form.get_by_label("What’s on your mind?").fill("Automated integration check")
    form.get_by_label("Your message").fill("This is a synthetic end-to-end test of the portfolio contact workflow.")
    expect(form.get_by_role("checkbox")).to_have_count(0)
    form.get_by_role("button", name="Send message").click()
    expect(form.get_by_role("status")).to_contain_text("has been saved")
    expect(form.get_by_label("Your name")).to_have_value("")


def test_contact_error_preserves_input(page, site_url):
    page.route("**/api/contact", lambda route: route.fulfill(status=503, json={"detail": "Unavailable"}))
    page.goto(site_url + "/#contact")
    form = page.get_by_role("form", name="Contact Bikash")
    form.get_by_label("Your name").fill("Test Recruiter")
    form.get_by_label("Email address").fill("recruiter@example.com")
    form.get_by_label("What’s on your mind?").fill("Testing failure")
    form.get_by_label("Your message").fill("Please preserve this message if the backend cannot save it.")
    expect(form.get_by_role("checkbox")).to_have_count(0)
    form.get_by_role("button", name="Send message").click()
    expect(form.get_by_role("status")).to_contain_text("could not be saved")
    expect(form.get_by_label("Your name")).to_have_value("Test Recruiter")


def test_mobile_navigation_keyboard_and_no_overflow(page, site_url):
    page.set_viewport_size({"width": 390, "height": 844})
    page.emulate_media(reduced_motion="reduce")
    page.goto(site_url)
    page.keyboard.press("Tab")
    expect(page.get_by_role("link", name="Skip to content")).to_be_focused()
    page.get_by_role("button", name="Open menu").click()
    page.get_by_role("navigation").get_by_role("link", name="Work", exact=True).click()
    expect(page.get_by_role("button", name="Open menu")).to_have_attribute("aria-expanded", "false")
    expect(page).to_have_url(re.compile(r"#work$"))
    expect(page.get_by_role("article", name="Solar operations platform")).to_be_visible()
    for width in [320, 390, 768, 1024, 1440]:
        page.set_viewport_size({"width": width, "height": 900})
        overflow = page.evaluate("""() => [...document.querySelectorAll('body *')].filter(el => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.right > innerWidth + 1;
        }).map(el => ({tag: el.tagName, class: el.className, right: el.getBoundingClientRect().right})).slice(0, 15)""")
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Overflow at {width}px: {overflow}"


def test_capture_previews(page, site_url):
    directory = Path(__file__).resolve().parents[1] / "docs" / "images"
    directory.mkdir(parents=True, exist_ok=True)
    page.set_viewport_size({"width": 1440, "height": 1000})
    page.emulate_media(reduced_motion="reduce")
    page.goto(site_url)
    expect(page.get_by_role("heading", level=1)).to_be_visible()
    # Fetch the local logo assets too: masked SVGs don't appear in document.images.
    for tool in ["python", "selenium", "playwright", "postman", "pytest", "jmeter", "zap",
                 "vscode", "github", "gitlab", "postgresql", "jira", "jenkins", "excel",
                 "chatgpt", "codex", "claudecode"]:
        response = page.request.get(f"{site_url}/logos/{tool}.svg")
        assert response.ok and "<svg" in response.text(), f"Missing logo: {tool}"
    page.locator(".tool-logo img").evaluate_all("(images) => images.forEach(img => img.loading = 'eager')")
    page.wait_for_function("Array.from(document.querySelectorAll('.tool-logo img')).every(img => img.complete && img.naturalWidth > 0)")
    page.screenshot(path=str(directory / "desktop-hero.png"), animations="disabled")
    page.screenshot(path=str(directory / "desktop.png"), full_page=True, animations="disabled")
    page.locator(".tool-showcase").screenshot(path=str(directory / "desktop-toolkit.png"), animations="disabled",
                                             style=".site-header { visibility: hidden !important; }")
    page.set_viewport_size({"width": 390, "height": 844})
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=str(directory / "mobile-hero.png"), animations="disabled")
    page.screenshot(path=str(directory / "mobile.png"), full_page=True, animations="disabled")
    page.locator(".tool-showcase").screenshot(path=str(directory / "mobile-toolkit.png"), animations="disabled",
                                             style=".site-header { visibility: hidden !important; }")
    page.evaluate("window.scrollTo(0, 0)")
    page.get_by_role("button", name="Switch to light theme").click()
    page.set_viewport_size({"width": 1440, "height": 1000})
    page.screenshot(path=str(directory / "light.png"), full_page=True, animations="disabled")
