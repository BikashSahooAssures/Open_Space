from playwright.sync_api import sync_playwright, Page



def init_broswer(): 
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        context1 = browser.new_context()
        page = context1.new_page()
    
    
    