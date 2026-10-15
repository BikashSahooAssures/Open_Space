import pytest
from playwright.sync_api import Page, Playwright


@pytest.fixture
def browser_page(playwright: Playwright) -> Page:
    """Launch a visible Chromium browser and provide one page to a test."""
    browser = playwright.chromium.launch(channel="chrome", headless=False)
    page = browser.new_page(viewport={"width": 1280, "height": 720})

    yield page

    browser.close()
