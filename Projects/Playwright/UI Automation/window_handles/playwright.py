
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)

    context = browser.new_context()
    page = context.new_page()

    page.goto(
        "https://www.selenium.dev/selenium/web/window_switching_tests/page_with_frame.html"
    )

    # Step 1: Parent page is stored in 'page'

    # Step 2: Wait for popup while clicking
    with page.expect_popup() as popup_info:
        page.get_by_text("Open new window").click()

    # Step 3: Get the new Page object
    child_page = popup_info.value

    # Step 4: Interact with child page
    child_page.wait_for_load_state()

    print("Child page title:", child_page.title())

    # Step 5: Close child page
    child_page.close()

    # Step 6: Continue on original page
    print("Parent page title:", page.title())

    browser.close()
    

# A. Get all opened pages
# all_pages = context.pages

# for page in all_pages:
#     print(page.title())
#     print(page.url)


# B. Create a new tab manually
# new_page = context.new_page()
# new_page.goto("https://example.com")
# print(new_page.title())


# C. Wait for any new page in the context
# with context.expect_page() as page_info:
#     page.get_by_text("Open new window").click()
# new_page = page_info.value
# print(new_page.title())


# 6. Practice exercise
# Try this scenario using both Selenium and Playwright:
# 1. Open a browser and navigate to a website.
# 2. Open three tabs.
# 3. Print the titles and URLs of all three tabs.
# 4. Navigate to the second tab and verify its title.
# 5. Close the second tab.
# 6. Return to the original tab and verify it is still accessible.