
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)

try:
    driver.get(
        "https://www.selenium.dev/selenium/web/"
        "window_switching_tests/page_with_frame.html"
    )

    # Step 1: Store the parent window handle
    parent_window = driver.current_window_handle

    # Step 2: Click a link that opens a new window
    driver.find_element(
        By.LINK_TEXT, "Open new window"
    ).click()

    # Step 3: Wait until two windows are available
    wait.until(EC.number_of_windows_to_be(2))

    # Step 4: Identify the new window
    child_window = next(
        handle for handle in driver.window_handles
        if handle != parent_window
    )

    # Step 5: Switch to the child window
    driver.switch_to.window(child_window)

    print("Child window title:", driver.title)

    # Step 6: Close the child window
    driver.close()

    # Step 7: Switch back to the parent
    driver.switch_to.window(parent_window)

    print("Parent window title:", driver.title)

finally:
    driver.quit()
